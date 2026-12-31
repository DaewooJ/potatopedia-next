import Link from "next/link";
import { SERIF, MKICK } from "@/components/MagazineUI";
import { APP, PAGE, appLive, cover, pagesLine, period, sheetHref } from "@/lib/sheets";

// Shared pieces of /sheets and /sheets/<slug> (31 Dec 2026). Server components, inline styles.

export const SHADOW = "0 22px 40px -22px rgba(22,20,15,.6), 0 0 0 1px rgba(22,20,15,.10)";
const picture = { width: "100%", height: "auto", display: "block", background: "#fff", borderRadius: 3, boxShadow: SHADOW };

export const issueLine = (e) => `No. ${e.number} · ${period(e)}`;

export function Cover({ e, eager = false }) {
  return <img src={cover(e)} alt={`${e.title}, No. ${e.number}, first page`} width={900} height={1263} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} style={picture} />;
}

// A free page. The first one also exists small (the cover), which a phone takes; a tap opens the page at full size.
export function FreePage({ e, page }) {
  const first = page.n === 1;
  return (
    <a href={page.src} target="_blank" rel="noopener" aria-label={`Open page ${page.n} at full size`} style={{ display: "block" }}>
      <img src={page.src} srcSet={first ? `${cover(e)} 900w, ${page.src} ${PAGE.width}w` : undefined} sizes={first ? "(max-width: 860px) 60vw, 860px" : undefined} alt={`${e.title}, No. ${e.number}, page ${page.n}`} width={PAGE.width} height={PAGE.height} loading={first ? "eager" : "lazy"} style={picture} />
    </a>
  );
}

export function SheetCard({ e }) {
  return (
    <li style={{ listStyle: "none", minWidth: 0 }}>
      <Link href={sheetHref(e)} style={{ display: "block", textDecoration: "none", color: "inherit" }}>
        <Cover e={e} />
        <span style={{ display: "block", padding: "14px 2px 0" }}>
          <span style={{ display: "block", fontFamily: SERIF, fontSize: "clamp(18px, 1.8vw, 21px)", lineHeight: 1.2, color: "var(--ink)" }}>{e.title}</span>
          <span style={{ display: "block", marginTop: 5, fontSize: 13, color: "var(--mute2)" }}>{issueLine(e)}</span>
          {e.changed?.[0] && <span style={{ display: "block", marginTop: 7, fontSize: 14.5, lineHeight: 1.5, color: "var(--ink2)" }}>{e.changed[0]}</span>}
        </span>
      </Link>
    </li>
  );
}

export const SheetGrid = ({ children }) => (
  <ul style={{ margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(clamp(150px, 20vw, 240px), 1fr))", gap: "36px clamp(16px, 3vw, 32px)" }}>{children}</ul>
);

export function WhatChanged({ e }) {
  if (!e.changed?.length) return null;
  return (
    <div style={{ borderTop: "1px solid var(--line)", paddingTop: 16, marginTop: 22 }}>
      <p style={{ ...MKICK, fontSize: 11.5, color: "var(--gold)", margin: "0 0 10px" }}>What changed</p>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
        {e.changed.slice(0, 3).map((line) => <li key={line} style={{ fontSize: "clamp(17px, 1.7vw, 19px)", lineHeight: 1.5, color: "var(--ink)" }}>{line}</li>)}
      </ul>
    </div>
  );
}

// Nothing is said of the app until both store links work (lib/sheets.js, APP).
export function InTheApp({ e }) {
  if (!appLive()) return null;
  const badge = { height: 48, width: "auto", display: "block" };
  return (
    <aside aria-label="The Potatopedia app" style={{ background: "var(--card)", border: "1px solid var(--line)", borderRadius: 14, padding: "20px 20px 22px", marginTop: 28 }}>
      <p style={{ margin: "0 0 14px", fontSize: 16, lineHeight: 1.6, color: "var(--ink2)" }}>
        {e && e.pages > e.free_pages ? `The full sheet of ${e.pages} pages, and every new issue, come with Potatopedia Premium in our app for Android and iPhone.` : "Every sheet and every new issue is in the Potatopedia app for Android and iPhone."}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <a href={APP.google} target="_blank" rel="noopener"><img src="/badges/google-play.png" alt="Get it on Google Play" width={563} height={168} style={badge} /></a>
        <a href={APP.apple} target="_blank" rel="noopener"><img src="/badges/app-store.png" alt="Download on the App Store" width={480} height={160} style={badge} /></a>
      </div>
    </aside>
  );
}

export const PagesLine = ({ e }) => <p style={{ margin: "18px 0 0", fontSize: 14.5, color: "var(--mute)" }}>{pagesLine(e)}</p>;
