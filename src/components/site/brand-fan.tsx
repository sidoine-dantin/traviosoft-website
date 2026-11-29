import type { BrandFanText } from '@/content/types';

/**
 * Home: the stacked-card showcase (owner's reference, 28 Nov 2026), built the reference's way:
 * one card design (a travel proposal cover), duplicated, each copy in its own colour, turned a
 * little and overlapped, the middle one in front, with soft shadows.
 * The colours mean something: each card is a trip of another brand of the agency, and a proposal
 * carries the colours of its brand (the app's "logo and colours per brand").
 * Card anatomy follows the reference: logo top left, document name top right, the trip large in
 * the middle, a contrasting band at the bottom with the travellers, the dates and the total.
 */
const LOOK = ['sand', 'deep', 'yellow', 'paper', 'green'] as const;
// Each card turned on its own centre, as in the reference: alternate directions, middle one turned too, outer ones most.
const TURN = [-10, 7, -7, 5, 13];
const LIFT = [2.6, 0.6, 0, 1.2, 3.2];

export function BrandFan({ d, agency, kind, locale }: { d: BrandFanText; agency: string; kind: string; locale: string }) {
  const eur = (v: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(v);
  const n = d.cards.length;
  return (
    <div className="bfan" role="img" aria-label={d.aria}>
      {d.cards.map((c, i) => {
        const off = i - (n - 1) / 2;
        return (
          <div key={i} className={`bf-slot bf-${LOOK[i % LOOK.length]}`} aria-hidden="true" style={{
            '--i': i,
            // the reference's stack: every card turned, the middle one highest and in front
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
  );
}
