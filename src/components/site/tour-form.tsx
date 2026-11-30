'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@/i18n/navigation';
import type { TourText } from '@/content/types';
import { FREE_MAIL } from '@/lib/tour';

type Props = { t: TourText; locale: string; video: string; pause: string; play: string };
type Field = 'firstName' | 'lastName' | 'email' | 'jobTitle' | 'company' | 'companyType' | 'phone';
const REQUIRED: Field[] = ['firstName', 'lastName', 'email', 'jobTitle', 'company', 'companyType'];

/**
 * The tour form. Every field is empty at first (no pre-filled answers). On send, the details go to
 * /api/tour (worker/index.ts), and the overview video takes the form's place and starts, with the
 * demo link under it. The "website" field is hidden from people and only bots fill it.
 */
export function TourForm({ t, locale, video, pause, play }: Props) {
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'error' | 'done'>('idle');
  const videoRef = useRef<HTMLVideoElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const next: Partial<Record<Field, string>> = {};
    for (const k of REQUIRED) if (!v(k)) next[k] = t.requiredError;
    const email = v('email').toLowerCase();
    const domain = email.split('@')[1] ?? '';
    if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || FREE_MAIL.includes(domain))) next.email = t.workEmailError;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = REQUIRED.find(k => next[k]) ?? 'email';
      document.getElementById(`tour-${first}`)?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/tour', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: v('firstName'), lastName: v('lastName'), email, jobTitle: v('jobTitle'),
          company: v('company'), companyType: v('companyType'), phone: v('phone'),
          monthly: f.get('monthly') === 'on', locale, website: v('website'), ms: Date.now() - started.current
        })
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('done');
      requestAnimationFrame(() => {
        const el = videoRef.current;
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el?.play().catch(() => {});
      });
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="tour-done">
        <h2 className="h3" style={{ color: 'var(--green)' }}>{t.doneTitle}</h2>
        <video ref={videoRef} className="tour-video" src={`${video}.mp4`} poster={`${video}.webp`} controls playsInline preload="auto" aria-label={t.videoLabel} title={`${pause} / ${play}`} />
        <p className="muted" style={{ maxWidth: '52ch' }}>{t.doneBody}</p>
        <p><Link className="btn yellow" href="/demo">{t.demoCta}</Link></p>
      </div>
    );
  }

  const field = (k: Field, label: string, opts: { type?: string; auto?: string; optional?: boolean; hint?: string } = {}) => (
    <div className="tour-field">
      <label htmlFor={`tour-${k}`} className="lbl">{label}{opts.optional && <span className="muted" style={{ fontWeight: 400 }}> ({t.optional})</span>}</label>
      <input
        id={`tour-${k}`} name={k} type={opts.type ?? 'text'} autoComplete={opts.auto}
        required={!opts.optional} aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `tour-${k}-err` : opts.hint ? `tour-${k}-hint` : undefined}
        maxLength={120}
      />
      {opts.hint && !errors[k] && <span id={`tour-${k}-hint`} className="tour-hint muted">{opts.hint}</span>}
      {errors[k] && <span id={`tour-${k}-err`} className="tour-err">{errors[k]}</span>}
    </div>
  );

  const [before, after] = t.privacyLine.split('{privacy}');

  return (
    <div className="tour-grid">
      <form className="tour-form" onSubmit={submit} noValidate>
        <h2 className="h3" style={{ color: 'var(--green)' }}>{t.formTitle}</h2>
        <div className="tour-row">
          {field('firstName', t.firstName, { auto: 'given-name' })}
          {field('lastName', t.lastName, { auto: 'family-name' })}
        </div>
        {field('email', t.email, { type: 'email', auto: 'email' })}
        <div className="tour-row">
          {field('jobTitle', t.jobTitle, { auto: 'organization-title' })}
          {field('company', t.company, { auto: 'organization' })}
        </div>
        <div className="tour-field">
          <label htmlFor="tour-companyType" className="lbl">{t.companyType}</label>
          <select id="tour-companyType" name="companyType" required defaultValue="" aria-invalid={errors.companyType ? true : undefined} aria-describedby={errors.companyType ? 'tour-companyType-err' : undefined}>
            <option value="" disabled>{t.choose}</option>
            {t.types.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}
          </select>
          {errors.companyType && <span id="tour-companyType-err" className="tour-err">{errors.companyType}</span>}
        </div>
        {field('phone', t.phone, { type: 'tel', auto: 'tel', optional: true, hint: t.phoneHint })}
        <div className="tour-trap" aria-hidden="true">
          <label htmlFor="tour-website">Website</label>
          <input id="tour-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="tour-check">
          <input type="checkbox" name="monthly" />
          <span>{t.monthly}</span>
        </label>
        <p className="tour-hint muted">{before}<Link href="/legal/privacy">{t.privacyLink}</Link>{after}</p>
        {state === 'error' && <p className="tour-err" role="alert">{t.sendError}</p>}
        <p><button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.submit}</button></p>
      </form>
      <div className="tour-shows">
        <h2 className="h3" style={{ color: 'var(--green)' }}>{t.showsTitle}</h2>
        <ul>
          {t.shows.map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </div>
  );
}
