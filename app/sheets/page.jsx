import Link from "next/link";
import { notFound } from "next/navigation";
import { SHELVES, getSheets, kind, sheetHref } from "@/lib/sheets";
import { SITE } from "@/lib/newsletters";
import { POTATOPEDIA_PUBLISHER } from "@/lib/authors";
import { Crumbs, crumbsLd, JsonLd } from "@/components/NewsUI";
import { SERIF, MWRAP, MKICK, mbtn, SectionLabel } from "@/components/MagazineUI";
import { Cover, InTheApp, SheetCard, SheetGrid, WhatChanged, issueLine } from "@/components/SheetUI";

// /sheets — the newest issue of every released sheet of the Potatopedia app. With none released the address does not exist.
export const revalidate = 86400;

const TITLE = "Potato Price and Trade Sheets";
const DESC = "Dated, numbered sheets on potato prices and trade: world market prices, frozen fries and flakes, and country trade. Read the first pages free.";
const crumbs = [{ name: "Home", href: "/" }, { name: "Sheets", href: "/sheets" }];
const NAMES = { Prices: "Prices", Trade: "Trade by country", Reference: "Reference" };

export async function generateMetadata() {
  if (!(await getSheets()).length) return { title: "Page not found", robots: { index: false } };
  return {
    title: TITLE,
    description: DESC,
    alternates: { canonical: `${SITE}/sheets` },
    openGraph: { title: `${TITLE} — Potatopedia`, description: DESC, type: "website", url: `${SITE}/sheets`, images: ["/og-image.png"] },
    twitter: { card: "summary_large_image", title: `${TITLE} — Potatopedia`, description: DESC },
  };
}

export default async function SheetsPage() {
  const sheets = await getSheets();
  if (!sheets.length) notFound();
  const lead = sheets[0].edition;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${SITE}/sheets#page`, url: `${SITE}/sheets`, name: TITLE, description: DESC, inLanguage: "en", publisher: { "@id": `${SITE}/#publisher` }, mainEntity: { "@id": `${SITE}/sheets#list` } },
      { "@type": "ItemList", "@id": `${SITE}/sheets#list`, itemListElement: sheets.map(({ edition: e }, i) => ({ "@type": "ListItem", position: i + 1, name: e.title, url: SITE + sheetHref(e) })) },
      crumbsLd(crumbs),
      POTATOPEDIA_PUBLISHER,
    ],
  };
  return (
    <div style={{ paddingBottom: 72 }}>
      <JsonLd data={ld} />
      <header style={{ background: "var(--paper)", borderBottom: "1px solid var(--line)", padding: "28px 0 52px" }}>
        <div style={MWRAP}>
          <Crumbs items={crumbs} />
          <h1 style={{ fontSize: "clamp(36px, 5.6vw, 60px)", lineHeight: 1.05, letterSpacing: "-.02em", fontFamily: SERIF, fontWeight: 400, color: "var(--ink)", margin: "24px 0 14px" }}>Potato price and trade sheets</h1>
          <p style={{ margin: 0, fontSize: "clamp(17px, 1.7vw, 19px)", lineHeight: 1.6, color: "var(--ink2)", maxWidth: 680 }}>What potatoes, fries and flakes cost and where they go, on a few dated, numbered pages. The first pages of every sheet are free to read here.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "34px 56px", alignItems: "center", marginTop: 40 }}>
            <Link href={sheetHref(lead)} aria-label={`Open the ${lead.title}`} style={{ display: "block", flex: "0 1 340px", minWidth: 0 }}><Cover e={lead} eager /></Link>
            <div style={{ flex: "1 1 420px", minWidth: 0 }}>
              <p style={{ ...MKICK, color: "var(--gold)", margin: "0 0 12px" }}>{issueLine(lead)}</p>
              <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(28px, 3.6vw, 40px)", lineHeight: 1.12, color: "var(--ink)", margin: "0 0 12px" }}>{lead.title}</h2>
              {kind(lead).about && <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.6, color: "var(--ink2)" }}>{kind(lead).about}</p>}
              <WhatChanged e={lead} />
              <Link href={sheetHref(lead)} style={{ ...mbtn("var(--ink)", "var(--bg)"), marginTop: 24 }}>Read the free pages <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </header>
      <div style={{ ...MWRAP, paddingTop: 48 }}>
        {SHELVES.map((shelf) => {
          const on = sheets.filter(({ edition: e }) => e.shelf === shelf && e.id !== lead.id);
          return on.length > 0 && (
            <section key={shelf} aria-labelledby={`shelf-${shelf}`} style={{ marginBottom: 60 }}>
              <SectionLabel id={`shelf-${shelf}`}>{NAMES[shelf]}</SectionLabel>
              <SheetGrid>{on.map(({ edition: e }) => <SheetCard key={e.id} e={e} />)}</SheetGrid>
            </section>
          );
        })}
        <InTheApp />
      </div>
    </div>
  );
}
