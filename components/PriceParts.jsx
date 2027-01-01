import Link from "next/link";
import { freePages, pagesLine, period, sheetHref } from "@/lib/sheets";
import { changeOf, dayOf, monthOf, nameOf, shortDay, usd } from "@/lib/live-prices";

// The pieces the front page and /prices share (31 Dec 2026): dots, price tiles, tables, sheet covers. Colours from lib/theme.js, so dark pages work.
export const SERIF6 = { fontFamily: "var(--hp-serif), Georgia, serif", fontWeight: 600, letterSpacing: "-.3px" };

/** Twelve months as dots; the newest is gold. A month without a price has no dot. */
export function Dots({ shape = [], w = 150, h = 40 }) {
  const held = shape.map((v, i) => [v, i]).filter(([v]) => v != null), last = held.at(-1)?.[1];
  if (held.length < 2) return null;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" style={{ display: "block", width: "100%", maxWidth: w, height: "auto" }}>
      {held.map(([v, i]) => <circle key={i} cx={(6 + (i * (w - 12)) / (shape.length - 1)).toFixed(1)} cy={(h - 6 - v * (h - 12)).toFixed(1)} r={i === last ? 5 : 3} style={{ fill: i === last ? "#C8993E" : "var(--ink)" }} />)}
    </svg>
  );
}

export function SecHead({ title, sub, href, more, id }) {
  return (
    <div className="lp-head">
      <div><h2 id={id}>{title}</h2>{sub && <p>{sub}</p>}</div>
      {href && <Link href={href}>{more}</Link>}
    </div>
  );
}

export const PriceTile = ({ m }) => (
  <Link href="/prices" className="lp-tile">
    <span className="lp-tile-n">{nameOf(m.name)}</span>
    <span className="lp-tile-v">USD {usd(m.value)}</span>
    <span className="lp-tile-g"><Dots shape={m.shape} /></span>
    <span className="lp-tile-d">{[changeOf(m.change), shortDay(m.day)].filter(Boolean).join(", ")}</span>
  </Link>
);

export const RackCover = ({ e }) => (
  <Link href={sheetHref(e)} className="lp-cover">
    <span className="lp-cover-p"><img src={`/covers/${e.id}`} alt="" width={500} height={702} loading="lazy" /></span>
    <span className="lp-cover-t">{e.title}</span>
    <span className="lp-cover-d">{period(e)}</span>
    <span className="lp-cover-f">{e.pages > e.free_pages ? `${e.pages} pages, ${e.free_pages} free` : pagesLine(e)}</span>
  </Link>
);

export function MarketTable({ rows }) {
  return (
    <table className="lp-t">
      <thead><tr><th scope="col">Country</th><th scope="col">USD a tonne</th><th scope="col">Change</th><th scope="col" className="lp-w">Day</th><th scope="col" className="lp-w lp-l">Twelve months</th></tr></thead>
      <tbody>{rows.map((m) => (
        <tr key={m.market}>
          <th scope="row">{nameOf(m.name)}<span className="lp-n">{dayOf(m.day)}</span></th>
          <td className="lp-v">{usd(m.value)}</td><td>{changeOf(m.change)}</td><td className="lp-w lp-s">{dayOf(m.day)}</td><td className="lp-w lp-g"><Dots shape={m.shape} h={36} /></td>
        </tr>
      ))}</tbody>
    </table>
  );
}

export function ExportTable({ rows }) {
  return (
    <table className="lp-t">
      <thead><tr><th scope="col">Country</th><th scope="col">USD a tonne</th><th scope="col" className="lp-w">Tonnes that month</th><th scope="col">Month</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.market}><th scope="row">{r.name}<span className="lp-n">{usd(r.tonnes)} tonnes</span></th><td className="lp-v">{usd(r.value)}</td><td className="lp-w lp-s">{usd(r.tonnes)}</td><td className="lp-s">{monthOf(r.day)}</td></tr>
      ))}</tbody>
    </table>
  );
}

export function SheetBand({ e }) {
  return (
    <section className="lp-sheet"><div className="lp-in">
      <Link href={sheetHref(e)} className="lp-sheet-p" aria-label={e.title}><img src={`/covers/${e.id}`} alt="" width={500} height={702} loading="lazy" /></Link>
      <div>
        <p className="lp-k">No. {e.number} · {period(e)}</p>
        <h2>{e.title}</h2>
        {e.changed?.[0] && <p className="lp-sheet-x">{e.changed[0]}</p>}
        <Link href={sheetHref(e)} className="lp-b">{freePages(e).length > 1 ? "Read the free pages" : "Read the free page"}</Link>
      </div>
    </div></section>
  );
}

export const LP_CSS = `
.lp-in { max-width: 1240px; margin: 0 auto; padding: 0 40px; box-sizing: border-box; }
.lp-sec { padding: 52px 0; background: var(--bg); color: var(--ink); }
.lp-sec + .lp-sec { padding-top: 12px; }
.lp-k { margin: 0; font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: 1.1px; text-transform: uppercase; color: var(--gold); }
.lp-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 20px; border-bottom: 1px solid var(--ink); padding-bottom: 10px; margin-bottom: 24px; }
.lp-head h2, .lp-sheet h2 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; letter-spacing: -.3px; font-size: 30px; line-height: 37px; color: var(--ink); }
.lp-head p { margin: 4px 0 0; font-size: 15px; line-height: 22px; color: var(--mute2); }
.lp-head a { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 500; color: var(--gold); text-decoration: none; }
.lp-tiles { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 28px 24px; }
.lp-tile { display: block; color: var(--ink); text-decoration: none; border-top: 2px solid var(--ink); padding-top: 12px; }
.lp-tile > span { display: block; }
.lp-tile-n { font-size: 16px; line-height: 22px; font-weight: 500; }
.lp-tile-v { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 27px; line-height: 34px; }
.lp-tile-g { margin: 8px 0; min-height: 34px; }
.lp-tile-d { font-size: 14px; line-height: 19px; color: var(--mute2); }
.lp-rack { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
.lp-cover { display: block; color: var(--ink); text-decoration: none; }
.lp-cover > span { display: block; }
.lp-cover-p { background: var(--paper); padding: 9% 9% 0; aspect-ratio: 1/1; overflow: hidden; box-sizing: border-box; }
.lp-cover-p img { display: block; width: 100%; max-width: 230px; height: auto; margin: 0 auto; box-shadow: 0 2px 14px rgba(17,17,13,.18); }
.lp-cover-t { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 20px; line-height: 26px; margin-top: 14px; }
.lp-cover-d { font-size: 14px; line-height: 20px; color: var(--mute2); margin-top: 2px; }
.lp-cover-f { font-size: 14px; line-height: 20px; color: var(--gold); font-weight: 500; margin-top: 4px; }
.lp-t { width: 100%; border-collapse: collapse; }
.lp-t thead th { text-align: right; padding: 0 12px 8px; font-size: 13px; font-weight: 600; color: var(--mute2); border-bottom: 1px solid var(--ink); white-space: nowrap; }
.lp-t thead th:first-child { text-align: left; padding-left: 0; }
.lp-t thead th.lp-l { text-align: left; padding-left: 28px; }
.lp-t tbody tr { border-bottom: 1px solid var(--line); }
.lp-t tbody th { text-align: left; padding: 13px 12px 13px 0; font-size: 17px; font-weight: 600; color: var(--ink); }
.lp-t td { text-align: right; padding: 13px 12px; font-size: 15px; white-space: nowrap; color: var(--ink); }
.lp-t td.lp-v { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 21px; }
.lp-t td.lp-s { color: var(--mute2); }
.lp-t td.lp-g { padding: 6px 0 6px 28px; width: 170px; }
.lp-n { display: none; font-size: 14px; line-height: 19px; font-weight: 400; color: var(--mute2); }
.lp-note { margin: 14px 0 0; font-size: 14px; line-height: 21px; color: var(--mute2); }
.lp-b { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 22px; margin-top: 22px; border-radius: 3px; background: var(--ink); color: var(--bg) !important; font-size: 16px; font-weight: 600; text-decoration: none; }
.lp-sheet { background: var(--paper); padding: 56px 0; }
.lp-sheet .lp-in { display: flex; flex-wrap: wrap; gap: 36px 52px; align-items: center; }
.lp-sheet .lp-in > div { flex: 1 1 380px; }
.lp-sheet-p { flex: 0 1 250px; }
.lp-sheet-p img { display: block; width: 100%; height: auto; box-shadow: 0 2px 16px rgba(17,17,13,.2); }
.lp-sheet h2 { font-size: 34px; line-height: 41px; margin-top: 4px; }
.lp-sheet-x { margin: 12px 0 0; font-size: 18px; line-height: 27px; max-width: 560px; color: var(--ink); }
@media (max-width: 760px) {
  .lp-in { padding: 0 20px; } .lp-sec { padding: 36px 0; } .lp-sec + .lp-sec { padding-top: 8px; }
  .lp-head h2 { font-size: 25px; line-height: 31px; } .lp-sheet h2 { font-size: 27px; line-height: 33px; }
  .lp-tiles, .lp-rack { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 20px; }
  .lp-w { display: none; } .lp-n { display: block; }
  .lp-t td, .lp-t thead th { padding-left: 6px; padding-right: 0; } .lp-t tbody th { font-size: 16px; padding-right: 6px; }
  .lp-sheet { padding: 40px 0; }
}`;
