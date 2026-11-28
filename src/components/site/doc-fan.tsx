import type { DocFanText } from '@/content/types';

/**
 * Home: the documents one trip produces, fanned out in the order they go out (quote, payment
 * request, deposit invoice, hotel booking request, guide's service sheet, final invoice).
 * The tilt has a reason: these are separate documents of the same trip, laid out side by side in
 * time order (DESIGN.md 5, the named exception to "product cards stay straight").
 * Figures come from the hero's sample trip: total 2,660, 30% deposit 798, balance 1,862 (EUR, they add up).
 */
export function DocFan({ d, agency, trip, meta, total, vatIncl, locale }: {
  d: DocFanText; agency: string; trip: string; meta: string[]; total: string; vatIncl: string; locale: string;
}) {
  const eur = (v: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(v);
  // The tab on top names the document, all in one colour (a colour per tab would read as a meaning).
  const head = (kind: string) => (
    <>
      <p className="df-to">{kind}</p>
      <p className="df-head"><span className="df-ag"><b />{agency}</span></p>
    </>
  );
  const status = (t: string) => <p className="df-status"><i />{t}</p>;
  const money = (v: number) => <span className="df-money">{eur(v)} <small>EUR</small></span>;

  const cards = [
    <article key="q" className="doc">
      {head(d.quote)}
      <h3>{trip}</h3>
      <p className="df-sub">{meta.join(' · ')}</p>
      <p className="df-foot"><span>{total}<small>{vatIncl}</small></span>{money(2660)}</p>
    </article>,
    <article key="p" className="doc">
      {head(d.payKind)}
      <h3>{d.payTitle}</h3>
      <p className="df-sub">{d.payDue}</p>
      <p className="df-big">{money(798)}</p>
      <p className="df-btn">{d.payButton}</p>
    </article>,
    <article key="di" className="doc">
      {head(d.depositInvoice)}
      <h3>{trip}</h3>
      <p className="df-row"><span>{d.depositLine}</span>{money(798)}</p>
      {status(d.paid)}
    </article>,
    <article key="b" className="doc">
      {head(d.bookingKind)}
      <h3>{d.bookingTitle}</h3>
      <p className="df-sub">{d.bookingDates}</p>
      <p className="df-sub">{d.bookingRoom}</p>
      {status(d.confirmed)}
    </article>,
    <article key="s" className="doc">
      {head(d.sheetKind)}
      <h3>{d.sheetTitle}</h3>
      <p className="df-sub">{d.sheetWhen}</p>
      <p className="df-sub">{d.sheetMeet}</p>
      <p className="df-sub">{d.sheetPax}</p>
    </article>,
    <article key="f" className="doc">
      {head(d.finalInvoice)}
      <h3>{trip}</h3>
      <p className="df-row"><span>{d.tripTotal}</span>{money(2660)}</p>
      <p className="df-row"><span>{d.depositLine}</span><span className="df-money">−{eur(798)} <small>EUR</small></span></p>
      <p className="df-row df-due"><span>{d.balanceDue}</span>{money(1862)}</p>
    </article>
  ];

  return (
    <div className="fan" role="img" aria-label={d.aria}>
      {cards.map((c, i) => (
        <div key={i} className="fan-slot" aria-hidden="true" style={{
          '--i': i,
          // a gentle arc: the middle documents sit highest, the outer ones turn and drop a little; each later document lies on the one before, so every left edge (where the text starts) stays readable
          '--r': `${((i - 2.5) * 2.6).toFixed(2)}deg`,
          '--y': `${(Math.pow(i - 2.5, 2) * 0.32).toFixed(2)}cqw`,
          '--z': i + 1,
        } as React.CSSProperties}>{c}</div>
      ))}
    </div>
  );
}
