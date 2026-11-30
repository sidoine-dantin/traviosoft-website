/*
 * traviosoft.com is a static site: every page is a prebuilt HTML file in the static assets
 * (see next.config.ts), served by Cloudflare without running this Worker. This Worker only
 * runs for addresses that have no file, and does almost no work, so it stays far below the
 * Workers CPU limit:
 * - "/" and addresses without a language go to the visitor's language (cookie, then browser
 *   language, then Spanish), as the next-intl middleware did before;
 * - any other address gets the site's 404 page in its language, with a 404 status.
 */
const LOCALES = ['es', 'en', 'fr', 'it', 'pt'] as const;
const DEFAULT_LOCALE = 'es';

interface Env {
  ASSETS: { fetch(input: Request | string): Promise<Response> };
  /** Brevo (EU) API key: secret, set with `wrangler secret put BREVO_API_KEY` */
  BREVO_API_KEY?: string;
  /** Brevo list for people who ticked the monthly email box */
  BREVO_MONTHLY_LIST_ID?: string;
  /** where the new-lead notice goes, and the verified Brevo sender it comes from */
  LEAD_NOTIFY_TO?: string;
  LEAD_SENDER?: string;
}

/* ---------- Tour form: POST /api/tour ---------- */

const COMPANY_TYPES = ['tailor-made', 'dmc', 'mice', 'groups', 'tour-operator', 'other'];
/** Same list as src/lib/tour.ts: the form asks for the agency's own address. */
const FREE_MAIL = [
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.es', 'hotmail.fr', 'hotmail.it', 'outlook.com', 'outlook.es', 'outlook.fr',
  'live.com', 'live.fr', 'msn.com', 'yahoo.com', 'yahoo.es', 'yahoo.fr', 'yahoo.it', 'ymail.com', 'icloud.com', 'me.com', 'mac.com',
  'aol.com', 'gmx.com', 'gmx.fr', 'gmx.de', 'proton.me', 'protonmail.com', 'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr', 'laposte.net',
  'libero.it', 'virgilio.it', 'tiscali.it', 'alice.it', 'sapo.pt', 'telefonica.net', 'mail.com', 'yandex.com'
];

type Lead = {
  firstName: string; lastName: string; email: string; jobTitle: string; company: string;
  companyType: string; phone: string; monthly: boolean; locale: string; website: string; ms: number;
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

function clean(v: unknown, max = 120): string {
  return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';
}

function readLead(raw: Record<string, unknown>): Lead | null {
  const lead: Lead = {
    firstName: clean(raw.firstName), lastName: clean(raw.lastName), email: clean(raw.email, 200).toLowerCase(),
    jobTitle: clean(raw.jobTitle), company: clean(raw.company), companyType: clean(raw.companyType, 30),
    phone: clean(raw.phone, 40), monthly: raw.monthly === true, locale: isLocale(clean(raw.locale, 2)) ? clean(raw.locale, 2) : DEFAULT_LOCALE,
    website: clean(raw.website), ms: typeof raw.ms === 'number' ? raw.ms : 0
  };
  const domain = lead.email.split('@')[1] ?? '';
  if (!lead.firstName || !lead.lastName || !lead.jobTitle || !lead.company) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || FREE_MAIL.includes(domain)) return null;
  if (!COMPANY_TYPES.includes(lead.companyType)) return null;
  if (lead.phone && !/^\+?[0-9 ().-]{6,25}$/.test(lead.phone)) lead.phone = '';
  return lead;
}

async function brevo(env: Env, path: string, body: unknown): Promise<Response> {
  return fetch(`https://api.brevo.com/v3${path}`, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY!, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body)
  });
}

async function tourLead(request: Request, env: Env): Promise<Response> {
  // Same-site posts only.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { ok: false });
  if (!env.BREVO_API_KEY || !env.LEAD_NOTIFY_TO || !env.LEAD_SENDER) return json(503, { ok: false });
  let raw: Record<string, unknown>;
  try { raw = await request.json(); } catch { return json(400, { ok: false }); }
  const lead = readLead(raw ?? {});
  if (!lead) return json(400, { ok: false });
  // Bots fill the hidden field or send in under two seconds: answer as if it worked, store nothing.
  if (lead.website || lead.ms < 2000) return json(200, { ok: true });

  const now = new Date().toISOString();
  const listId = Number(env.BREVO_MONTHLY_LIST_ID);
  const contact = await brevo(env, '/contacts', {
    email: lead.email,
    updateEnabled: true,
    attributes: {
      FIRSTNAME: lead.firstName, LASTNAME: lead.lastName, JOB_TITLE: lead.jobTitle, COMPANY: lead.company,
      COMPANY_TYPE: lead.companyType, PHONE_TEXT: lead.phone, LANGUAGE: lead.locale, SOURCE: 'tour', TOUR_AT: now,
      ...(lead.monthly ? { MONTHLY_CONSENT_AT: now } : {})
    },
    ...(lead.monthly && listId ? { listIds: [listId] } : {})
  });
  if (!contact.ok && contact.status !== 204) return json(502, { ok: false });

  const lines = [
    `${lead.firstName} ${lead.lastName}, ${lead.jobTitle}`,
    `${lead.company} (${lead.companyType})`,
    lead.email,
    lead.phone ? `Phone: ${lead.phone}` : 'Phone: not given',
    `Site language: ${lead.locale}`,
    `Monthly email: ${lead.monthly ? 'yes' : 'no'}`,
    `Sent: ${now}`
  ];
  // The notice is for us only; a failure here does not stop the visitor from watching.
  await brevo(env, '/smtp/email', {
    sender: { name: 'Traviosoft website', email: env.LEAD_SENDER },
    to: [{ email: env.LEAD_NOTIFY_TO }],
    replyTo: { email: lead.email, name: `${lead.firstName} ${lead.lastName}` },
    subject: `Tour watched: ${lead.firstName} ${lead.lastName}, ${lead.company}`,
    textContent: lines.join('\n')
  }).catch(() => undefined);

  return json(200, { ok: true });
}

function isLocale(value: string | undefined): value is (typeof LOCALES)[number] {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** The visitor's language: the NEXT_LOCALE cookie, then Accept-Language by preference, then Spanish. */
function pickLocale(request: Request): string {
  const cookie = request.headers.get('cookie')?.match(/(?:^|;\s*)NEXT_LOCALE=([a-z]{2})/)?.[1];
  if (isLocale(cookie)) return cookie;
  const ranked = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map(part => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.find(p => p.trim().startsWith('q='));
      return { lang: tag.split('-')[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter(entry => entry.q > 0)
    .sort((a, b) => b.q - a.q);
  return ranked.find(entry => isLocale(entry.lang))?.lang ?? DEFAULT_LOCALE;
}

async function notFound(request: Request, env: Env, locale: string): Promise<Response> {
  const page = await env.ASSETS.fetch(new Request(new URL(`/${locale}/404`, request.url), request));
  return new Response(request.method === 'HEAD' ? null : page.body, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' }
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/tour') {
      return request.method === 'POST' ? tourLead(request, env) : json(405, { ok: false });
    }
    const first = url.pathname.split('/')[1];

    if (isLocale(first)) return notFound(request, env, first);

    // Files (anything with a dot in its last part) are never pages: no language redirect.
    const last = url.pathname.split('/').pop() ?? '';
    const locale = pickLocale(request);
    if (last.includes('.')) return notFound(request, env, locale);

    const path = url.pathname === '/' ? '' : url.pathname.replace(/\/+$/, '');
    return new Response(null, {
      status: 307,
      headers: { location: `/${locale}${path}${url.search}`, vary: 'accept-language, cookie' }
    });
  }
};
