import { Link } from '@/i18n/navigation';
import type { BrandFanText } from '@/content/types';

/**
 * Home: the stacked-card showcase, built like the owner's reference (Figma "Stacked Card Showcase", 28 Nov 2026):
 * 1. one card design (a travel proposal cover): logo top left, document name top right, the trip in the
 *    middle, a contrasting band at the bottom with the travellers, the dates and the total;
 * 2. duplicated, each copy in its own colour with a soft glow (here the colour of one of the agency's brands);
 * 3. each card turned a little on its own centre, alternate directions, overlapping, the middle one
 *    highest and in front, soft coloured shadows;
 * 4. placed on a framed layout: a small top bar, the title large and centred, the cards over its foot and
 *    running past the frame's sides, a dark pill button under them, a quiet bottom row.
 */
const LOOK = ['sand', 'deep', 'yellow', 'paper', 'green'] as const;
// measured on the reference's cards, left to right (degrees, and how far each sits below the middle one)
const TURN = [-10, 5, -11, 3, 14];
const LIFT = [3.4, 1.4, 0, 0.9, 3];

export function BrandFan({ d, agency, kind, locale, cta }: { d: BrandFanText; agency: string; kind: string; locale: string; cta: string }) {
  const eur = (v: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(v);
  const n = d.cards.length;
  const brands = d.cards.map((c) => c.brand).filter(Boolean);
  return (
    <div className="bfan">
      <div className="bf-bar" aria-hidden="true">
        <span className="bf-logo"><b />{agency}</span>
        <span className="bf-links">{brands.map((b) => <span key={b}>{b}</span>)}</span>
      </div>
      <h2 className="bf-title" data-reveal>{d.title}</h2>
      <div className="bf-stage" role="img" aria-label={d.aria}>
        {d.cards.map((c, i) => {
          const off = i - (n - 1) / 2;
          return (
            <div key={i} className={`bf-slot bf-${LOOK[i % LOOK.length]}`} aria-hidden="true" style={{
              '--i': i,
              '--r': `${TURN[i % TURN.length]}deg`,
              '--y': `${LIFT[i % LIFT.length]}cqw`,
              '--z': 10 - Math.round(Math.abs(off) * 2) - (off > 0 ? 1 : 0),
            } as React.CSSProperties}>
              <article className="bf-card">
                <p className="bf-top"><span className="bf-ag"><b />{agency}{c.brand && <em>{c.brand}</em>}</span><span className="bf-kind">{kind}</span></p>
                <h3>{c.trip}</h3>
                <div className="bf-band">
                  <p><b>{c.who}</b><span>{c.dates}</span></p>
                  <p className="bf-total">{eur(c.total)} <small>EUR</small></p>
                </div>
              </article>
            </div>
          );
        })}
      </div>
      <p className="bf-cta"><Link href="/demo" className="bf-btn">{cta}</Link></p>
      <p className="bf-foot">{d.lead}</p>
    </div>
  );
}
