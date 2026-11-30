import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { buildMetadata } from '@/lib/seo';
import { TourForm } from '@/components/site/tour-form';
import { tourVideo, TOUR_READY } from '@/lib/tour';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale).tour;
  const meta = buildMetadata({ locale, path: '/tour', title: t.metaTitle, description: t.metaDescription });
  return TOUR_READY ? meta : { ...meta, robots: { index: false, follow: false } };
}

/** The tour: a short form, then the overview video plays in its place, with the demo link under it. */
export default async function TourPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale);
  const t = c.tour;
  return (
    <>
      <section className="wrap" style={{ paddingBlock: 'clamp(56px, 8vw, 100px) 40px' }}>
        <h1 className="h1" style={{ color: 'var(--green)', maxWidth: '15ch' }}>{t.title}</h1>
        <p className="lead muted" style={{ marginTop: 22 }}>{t.lead}</p>
      </section>
      <section className="wrap" style={{ paddingBottom: 'clamp(64px, 8vw, 110px)' }}>
        <TourForm t={t} locale={locale} video={tourVideo(locale)} pause={c.common.pauseVideo} play={c.common.playVideo} />
      </section>
    </>
  );
}
