import { notFound } from "next/navigation";
import { freePages, getSheets, kind, pageSlug, period, sheetHref, cover } from "@/lib/sheets";
import { SITE } from "@/lib/newsletters";
import { POTATOPEDIA_PUBLISHER } from "@/lib/authors";
import { Crumbs, crumbsLd, JsonLd } from "@/components/NewsUI";
import { SERIF, MWRAP, MKICK, SectionLabel } from "@/components/MagazineUI";
import { FreePage, InTheApp, PagesLine, SheetCard, SheetGrid, WhatChanged, issueLine } from "@/components/SheetUI";

// /sheets/<slug> — one released sheet, always its newest issue: what changed, the free pages, the sources.
export const revalidate = 86400;
export const generateStaticParams = () => [];               // made at the first visit, then kept for a day

async function find(params) {
  const { slug } = await params;
  const sheets = await getSheets();
  return { sheets, sheet: sheets.find((s) => pageSlug(s.edition) === slug) };
}

export async function generateMetadata({ params }) {
  const { sheet } = await find(params);
  if (!sheet) return { title: "Page not found", robots: { index: false } };
  const e = sheet.edition;
  const title = `${e.title.replace(": ", " ")}, ${period(e)}`;
  const description = [e.changed?.[0], kind(e).about].filter(Boolean).join(" ");
  const url = SITE + sheetHref(e);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "article", url, images: ["/og-image.png"] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SheetPage({ params }) {
  const { sheets, sheet } = await find(params);
  if (!sheet) notFound();
  const { edition: e, earlier } = sheet;
  const { about, sources } = kind(e);
  const url = SITE + sheetHref(e);
  const crumbs = [{ name: "Home", href: "/" }, { name: "Sheets", href: "/sheets" }, { name: e.title, href: sheetHref(e) }];
  const others = sheets.map((s) => s.edition).filter((x) => x.slug !== e.slug);
  const more = [...others.filter((x) => x.shelf === e.shelf), ...others.filter((x) => x.shelf !== e.shelf)].slice(0, 4);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Report",
        "@id": `${url}#sheet`,
        name: e.title,
        headline: `${e.title}, No. ${e.number}`,
        reportNumber: String(e.number),
        datePublished: e.issue_date,
        description: [about, ...(e.changed || [])].filter(Boolean).join(" "),
        url,
        image: cover(e),
        inLanguage: "en",
        isAccessibleForFree: e.pages <= e.free_pages,
        author: { "@id": `${SITE}/#publisher` },
        publisher: { "@id": `${SITE}/#publisher` },
        ...(sources.length ? { isBasedOn: sources.map((s) => ({ "@type": "CreativeWork", name: s.label, ...(s.url ? { url: s.url } : {}) })) } : {}),
      },
      crumbsLd(crumbs),
      POTATOPEDIA_PUBLISHER,
    ],
  };
  return (
    <div style={{ paddingBottom: 72 }}>
      <JsonLd data={ld} />
      <header style={{ background: "var(--paper)", borderBottom: "1px solid var(--line)", padding: "28px 0 40px" }}>
        <div style={{ ...MWRAP, maxWidth: 892 }}>
          <Crumbs items={crumbs} />
          <p style={{ ...MKICK, color: "var(--gold)", margin: "26px 0 12px" }}>{issueLine(e)}</p>
          <h1 style={{ fontSize: "clamp(34px, 5.2vw, 54px)", lineHeight: 1.06, letterSpacing: "-.02em", fontFamily: SERIF, fontWeight: 400, color: "var(--ink)", margin: "0 0 14px" }}>{e.title}</h1>
          {about && <p style={{ margin: 0, fontSize: "clamp(17px, 1.7vw, 19px)", lineHeight: 1.6, color: "var(--ink2)", maxWidth: 680 }}>{about}</p>}
          <WhatChanged e={e} />
          <PagesLine e={e} />
        </div>
      </header>
      <div style={{ ...MWRAP, maxWidth: 892, paddingTop: 36 }}>
        <div style={{ display: "grid", gap: 28 }}>{freePages(e).map((page) => <FreePage key={page.n} e={e} page={page} />)}</div>
        <InTheApp e={e} />
        {sources.length > 0 && (
          <p style={{ margin: "28px 0 0", fontSize: 14, lineHeight: 1.7, color: "var(--mute)" }}>
            Sources: {sources.map((s, i) => <span key={s.label}>{i > 0 && "; "}{s.url ? <a href={s.url} target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>{s.label}</a> : s.label}</span>)}. Analysis: Potatopedia.
          </p>
        )}
        {earlier.length > 0 && <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.7, color: "var(--mute)" }}>Earlier issues: {earlier.slice(0, 12).map((x) => `No. ${x.number}, ${period(x)}`).join("; ")}.</p>}
      </div>
      {more.length > 0 && (
        <section aria-labelledby="more-h" style={{ ...MWRAP, paddingTop: 64 }}>
          <SectionLabel id="more-h">More sheets</SectionLabel>
          <SheetGrid>{more.map((x) => <SheetCard key={x.id} e={x} />)}</SheetGrid>
        </section>
      )}
    </div>
  );
}
