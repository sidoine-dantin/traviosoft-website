import type { Locale } from '@/content/types';

/**
 * The overview video behind the tour form, per language (public/videos/<l>/overview.mp4 + overview.webp).
 * A language without its own cut plays the English one, which has burned-in English captions.
 * TOUR_READY stays false until the video is approved: the tour page still builds (for review on the
 * test address) but nothing links to it and search engines are asked not to index it.
 */
export const TOUR_READY = false;

const CUTS: Partial<Record<Locale, string>> = { en: '/videos/en/overview' };

export function tourVideo(locale: string): string {
  return CUTS[locale as Locale] ?? CUTS.en!;
}

/** Free mailbox domains: the form asks for the agency's own address. Same list in worker/index.ts. */
export const FREE_MAIL = [
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.es', 'hotmail.fr', 'hotmail.it', 'outlook.com', 'outlook.es', 'outlook.fr',
  'live.com', 'live.fr', 'msn.com', 'yahoo.com', 'yahoo.es', 'yahoo.fr', 'yahoo.it', 'ymail.com', 'icloud.com', 'me.com', 'mac.com',
  'aol.com', 'gmx.com', 'gmx.fr', 'gmx.de', 'proton.me', 'protonmail.com', 'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr', 'laposte.net',
  'libero.it', 'virgilio.it', 'tiscali.it', 'alice.it', 'sapo.pt', 'telefonica.net', 'mail.com', 'yandex.com'
];
