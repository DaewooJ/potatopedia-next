import Link from "next/link";
import { NEWSLETTERS, MAGAZINE_TITLES, FORTNIGHTLY, SITE, bySlug, issueLabel, fmtDate, dayStr } from "@/lib/newsletters";
import { magazineIssues, magHref, magTitleHref, magazineOf } from "@/lib/magazine";
import { POTATOPEDIA_PUBLISHER } from "@/lib/authors";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Crumbs, crumbsLd, JsonLd, TrustLine, LINK } from "@/components/NewsUI";
import { SERIF, MWRAP, MKICK, mbtn, SectionLabel, MagCard, TitleCover, magPeriodicalId, magIssueLd, magName, MagFaq, faqLd, ADS_MAILTO } from "@/components/MagazineUI";
import MagazineShare from "@/components/MagazineShare";

// /magazines — every magazine title and every edition, newest first (14 Nov 2026). Data: issues with a magazine.
export const revalidate = 86400;

// Titles/H1 from the 4 Dec 2026 keyword brief (Pers/commands/prompts/2026-12-04-potatopedia-magazines): "potato magazine"
// on the hub, "agri magazines in India" in the India block, FAQ for "potato journal" / frozen-processing AI queries.
const TITLE = "Free potato industry magazines";
const SEO_TITLE = "Potato Magazine: Free Potato Industry Magazines, PDF + Flipbook";
const DESC = "Free potato and food processing magazines on processing, seed and trade, global and India. Flip online or download the PDF; share it with your team.";

export const metadata = {
  title: { absolute: SEO_TITLE },
  description: DESC.slice(0, 158),
  alternates: { canonical: `${SITE}/magazines` },
  openGraph: { title: SEO_TITLE, description: DESC, type: "website", url: `${SITE}/magazines`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: SEO_TITLE, description: DESC },
};

// The words each title page owns, used as anchor text on the hub.
const ANCHOR = {
  "potatopedia-magazine": "seed, field, processing and trade",
  "potato-processing-weekly": "potato processing and fries",
  "seed-potato-field": "seed and growing",
  "potato-prices-trade": "prices and potato trade",
};

const READERS = [
  ["Processors and QA", "Fry, chip, flake and starch plants: capacity, lines, raw material and quality."],
  ["Seed growers and FPOs", "Varieties, certified seed, disease pressure and storage, season by season."],
  ["Traders and cold stores", "Prices by market, export and import flows, stocks and freight."],
  ["Machinery and input companies", "Who is building, expanding and buying, and where the next orders come from."],
];

// "What each edition covers" tiles (value-chain words: food technology, food machinery/equipment, packaging, cold chain,
// farm machinery). Copy only, no figures.
const COVERS = [
  ["Food processing and technology", "Fries, chips, flakes, starch and dehydrated potato, and the food technology behind them.", "potato-processing-weekly"],
  ["Food machinery and equipment", "Peelers, fryers, optical sorters, slicers and whole plant lines: the food equipment that runs a potato plant.", "potato-processing-weekly"],
  ["Packaging", "Frozen-fry packs, chip packs and the lines that fill and seal them.", "potato-processing-weekly"],
  ["Cold storage and cold chain", "Cold stores, storage losses and the reefer trade that moves potatoes across borders.", "potato-prices-trade"],
  ["Farm machinery and seed", "Planters, harvesters, graders and certified seed, from the field to the store.", "seed-potato-field"],
  ["Prices and trade", "Mandi rates, exports and imports, and the world markets that set them.", "potato-prices-trade"],
];

const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);

function hubFaq() {
  const [ppw, spf, ppt] = NEWSLETTERS;
  return [
    {
      q: "Is there a free potato magazine?",
      a: `Yes. Potatopedia Magazine comes out every other Tuesday and covers seed, field, processing and trade. Back issues of ${ppw.name}, ${spf.name} and ${ppt.name} stay free too. Every edition can be read online as a flipbook, page by page, or downloaded as a PDF to read offline and pass around your team. There is no subscription fee and no paywall.`,
    },
    {
      q: "Which trade publications cover the frozen potato processing industry?",
      a: `${ppw.name} covers the frozen potato processing industry: French fries, flakes and chips, plant openings and expansions, processing technology and the frozen-fry trade. It is free from Potatopedia and comes out ${lc(ppw.cadenceLabel)} as a newsletter and a magazine edition, while ${ppt.name} adds frozen-fry export prices and volumes.`,
      node: <><Link href={magTitleHref(ppw.slug)} style={LINK}>{ppw.name}</Link> covers the frozen potato processing industry: French fries, flakes and chips, plant openings and expansions, processing technology and the frozen-fry trade. It is free from Potatopedia and comes out {lc(ppw.cadenceLabel)} as a newsletter and a magazine edition, while <Link href={magTitleHref(ppt.slug)} style={LINK}>{ppt.name}</Link> adds frozen-fry export prices and volumes.</>,
    },
    {
      q: "How do I download the PDF of a potato magazine?",
      a: "Open any edition, enter your name and email in the PDF box, and we email you a download link. The link works for 7 days and you can forward it to colleagues. Company and role are optional, and the newsletter is a separate tick box: you only receive it if you confirm.",
    },
    {
      q: "Are there free agriculture magazines in India for the potato trade?",
      a: "Yes. All three Potatopedia magazines are free and written for India's potato trade as much as the world's: processors, seed growers, cold stores, traders and FPOs. Each edition carries Indian news, seed rules and prices next to world markets, in English, as a flipbook online or a PDF you can download and share.",
    },
    {
      q: "How often does each potato magazine come out?",
      a: `Potatopedia Magazine comes out every other Tuesday. It brings together what ${ppw.name}, ${spf.name} and ${ppt.name} covered; their back issues stay online.`,
    },
    {
      q: "How can my company advertise or be featured in a potato magazine?",
      a: "Write to hi@potatopedia.com with your company, the title or titles you want and the edition or month. Ads and sponsored pages in the next edition reach processors, seed growers and traders in India and abroad, always clearly labelled. Rates are on request, and the ad options are set out on our advertise page.",
      node: <>Write to <a href={ADS_MAILTO("Advertising in Potatopedia magazines")} style={LINK}>hi@potatopedia.com</a> with your company, the title or titles you want and the edition or month. Ads and sponsored pages in the next edition reach processors, seed growers and traders in India and abroad, always clearly labelled. Rates are on request, and the ad options are set out on our <Link href="/advertise" style={LINK}>advertise page</Link>.</>,
    },
    {
      q: "Is there a free food processing magazine for potato products?",
      a: `Yes. ${ppw.name} is a free food processing magazine for potato-based foods: French fries, chips and snacks, flakes, starch and dehydrated potato, with the plant machinery that makes them and the frozen trade that ships them. It comes out ${lc(ppw.cadenceLabel)}, as a flipbook online and a PDF you can download.`,
      node: <>Yes. <Link href={magTitleHref(ppw.slug)} style={LINK}>{ppw.name}</Link> is a free food processing magazine for potato-based foods: French fries, chips and snacks, flakes, starch and dehydrated potato, with the plant machinery that makes them and the frozen trade that ships them. It comes out {lc(ppw.cadenceLabel)}, as a flipbook online and a PDF you can download.</>,
    },
    {
      q: "Which food industry trade publications cover potatoes?",
      a: `Potatopedia's three free titles cover potatoes across the food industry. ${ppw.name} covers processing, food technology, machinery and packaging. ${spf.name} covers seed, varieties and farm machinery. ${ppt.name} covers prices, exports, imports and cold-store stocks. Each comes as a newsletter and a magazine edition.`,
      node: <>Potatopedia&apos;s three free titles cover potatoes across the food industry. <Link href={magTitleHref(ppw.slug)} style={LINK}>{ppw.name}</Link> covers processing, food technology, machinery and packaging. <Link href={magTitleHref(spf.slug)} style={LINK}>{spf.name}</Link> covers seed, varieties and farm machinery. <Link href={magTitleHref(ppt.slug)} style={LINK}>{ppt.name}</Link> covers prices, exports, imports and cold-store stocks. Each comes as a newsletter and a magazine edition.</>,
    },
  ];
}

export default async function MagazinesHub() {
  const all = await magazineIssues();
  const latest = all.find((i) => i.newsletter === FORTNIGHTLY.slug) || all[0] || null;
  const lm = latest ? magazineOf(latest) : null;
  const ln = latest ? bySlug(latest.newsletter) : null;
  const crumbs = [{ name: "Home", href: "/" }, { name: "Magazines", href: "/magazines" }];
  const faq = hubFaq();
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE}/magazines#page`,
        url: `${SITE}/magazines`,
        name: TITLE,
        description: DESC,
        publisher: { "@id": SITE + "/#publisher" },
        hasPart: MAGAZINE_TITLES.map((n) => ({ "@id": magPeriodicalId(n.slug) })),
      },
      ...MAGAZINE_TITLES.map((n) => ({ "@type": "Periodical", "@id": magPeriodicalId(n.slug), name: magName(n), url: SITE + magTitleHref(n.slug), inLanguage: "en", isAccessibleForFree: true, publisher: { "@id": SITE + "/#publisher" } })),
      faqLd(faq, `${SITE}/magazines#faq`),
      ...all.slice(0, 30).map(magIssueLd),
      crumbsLd(crumbs),
      POTATOPEDIA_PUBLISHER,
    ],
  };

  return (
    <div style={{ paddingBottom: 72 }}>
      <JsonLd data={ld} />
      <header style={{ background: "var(--paper)", borderBottom: "1px solid var(--line)", padding: "28px 0 48px" }}>
        <div style={MWRAP}>
          <Crumbs items={crumbs} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "30px 56px", alignItems: "center", marginTop: 8 }}>
            <div style={{ flex: "1 1 480px", minWidth: 0 }}>
              <p style={{ ...MKICK, color: "var(--gold)", margin: "0 0 14px" }}>Potatopedia magazines</p>
              <h1 style={{ fontSize: "clamp(34px, 5.4vw, 60px)", lineHeight: 1.04, letterSpacing: "-.02em", fontFamily: SERIF, fontWeight: 400, color: "var(--ink)", margin: "0 0 18px" }}>Free potato industry magazines</h1>
              <p style={{ margin: 0, fontSize: "clamp(17px, 1.7vw, 19px)", lineHeight: 1.6, color: "var(--ink2)", maxWidth: 620 }}>
                One fortnightly potato magazine for seed, field, processing and trade. Turn the pages on screen, or get the PDF by email to read offline and pass to your team. Free, with every figure traced to its primary source.
              </p>
              {latest && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                  <Link href={magHref(latest)} style={mbtn("var(--accent-bg)", "#fff")}>Read the latest edition <span aria-hidden="true">→</span></Link>
                  {lm?.pdf?.file && <Link href={`${magHref(latest)}#pdf`} style={mbtn("var(--ink)", "var(--bg)")}>Download the PDF</Link>}
                  <a href="#titles" style={mbtn("transparent", "var(--ink)", "1.5px solid var(--ink)")}>Browse the titles</a>
                </div>
              )}
            </div>
            {latest && (
              <Link href={magHref(latest)} aria-label={`Latest: ${magName(ln)}, ${issueLabel(latest.issue_no)}`} style={{ flex: "0 1 330px", minWidth: 0, display: "block", textDecoration: "none" }}>
                <img src={lm.pages[0].src} alt={`${magName(ln)}, ${issueLabel(latest.issue_no)}, front cover`} width={lm.pages[0].w} height={lm.pages[0].h} style={{ width: "min(100%, 330px)", height: "auto", display: "block", margin: "0 auto", borderRadius: 4, boxShadow: "0 34px 60px -26px rgba(22,20,15,.65)", transform: "rotate(1.5deg)" }} />
                <span style={{ display: "block", textAlign: "center", marginTop: 16, fontSize: 13.5, color: "var(--mute)" }}>Latest · {ln.name} · {issueLabel(latest.issue_no)} · {fmtDate(dayStr(latest.issue_date))}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <div style={{ ...MWRAP, paddingTop: 52 }}>
        <section id="titles" aria-labelledby="titles-h" style={{ scrollMarginTop: 90 }}>
          <SectionLabel id="titles-h">The titles</SectionLabel>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}>
            {MAGAZINE_TITLES.filter((n) => n.magazineOnly || all.some((i) => i.newsletter === n.slug)).map((n) => {
              const mine = all.filter((i) => i.newsletter === n.slug);
              const top = mine[0];
              const tm = top ? magazineOf(top) : null;
              return (
                <li key={n.slug} style={{ background: "var(--card)", border: "1px solid var(--line)", borderTop: `4px solid ${n.accent}`, borderRadius: 3, padding: 20, display: "flex", gap: 18, minWidth: 0 }}>
                  <Link href={magTitleHref(n.slug)} tabIndex={-1} aria-hidden="true" style={{ flex: "0 0 104px", display: "block", textDecoration: "none" }}>
                    {tm ? <img src={tm.pages[0].src} alt="" width={tm.pages[0].w} height={tm.pages[0].h} loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: 3, boxShadow: "0 14px 26px -16px rgba(22,20,15,.6)" }} /> : <TitleCover n={n} compact />}
                  </Link>
                  <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3 style={{ margin: 0, fontFamily: SERIF, fontWeight: 400, fontSize: 22, lineHeight: 1.2 }}><Link href={magTitleHref(n.slug)} style={{ color: "var(--ink)", textDecoration: "none" }}>{n.name} <span style={{ color: "var(--mute)", fontSize: 17 }}>— {ANCHOR[n.slug]}</span></Link></h3>
                    <p style={{ margin: 0, fontSize: 13, color: `color-mix(in srgb, ${n.accent} 62%, var(--ink))`, fontWeight: 600 }}>{n.magazineOnly ? n.cadenceLabel : "Earlier title · back issues"}</p>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "var(--mute)" }}>{n.covers.slice(0, 3).join(" · ")}</p>
                    <p style={{ margin: "auto 0 0", paddingTop: 6, fontSize: 13.5, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                      <Link href={magTitleHref(n.slug)} style={LINK}>{mine.length ? `${mine.length} ${mine.length === 1 ? "edition" : "editions"} →` : "First edition coming soon →"}</Link>
                      {tm?.pdf?.file && <Link href={`${magHref(top)}#pdf`} aria-label={`${n.name}: download the latest PDF`} style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: ".08em", color: "#fff", background: n.accent, borderRadius: 3, padding: "4px 10px", textDecoration: "none" }}>PDF</Link>}
                    </p>
                    <MagazineShare url={SITE + magTitleHref(n.slug)} title={magName(n)} label="" compact />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="covers-h" style={{ marginTop: 56 }}>
          <SectionLabel id="covers-h">What each edition covers</SectionLabel>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
            {COVERS.map(([head, line]) => {
              const t = FORTNIGHTLY;
              return (
                <li key={head} style={{ background: "var(--card)", border: "1px solid var(--line)", borderLeft: `4px solid ${t.accent}`, borderRadius: 3, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 16, fontWeight: 600, color: "var(--ink)" }}>{head}</span>
                  <span style={{ fontSize: 14.5, lineHeight: 1.5, color: "var(--ink2)" }}>{line}</span>
                  <Link href={magTitleHref(t.slug)} style={{ ...LINK, fontSize: 13.5, marginTop: "auto", paddingTop: 4 }}>In {t.name} →</Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="all-h" style={{ marginTop: 64 }}>
          <SectionLabel id="all-h" right={<span style={{ fontSize: 13, color: "var(--mute)" }}>Newest first</span>}>All editions</SectionLabel>
          {all.length ? (
            <ul style={{ margin: 0, padding: 0, display: "grid", gap: "32px 22px", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 230px), 1fr))" }}>
              {all.map((i) => <MagCard key={i.id} issue={i} showTitle />)}
            </ul>
          ) : (
            <p style={{ margin: 0, fontSize: 15.5, color: "var(--mute)" }}>The first magazine edition is being laid out. Subscribe below and it reaches you first.</p>
          )}
        </section>

        <section aria-labelledby="india-h" style={{ marginTop: 64, display: "flex", flexWrap: "wrap", gap: "24px 48px" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <p style={{ ...MKICK, color: "var(--gold)", margin: "0 0 10px" }}>India and the world</p>
            <h2 id="india-h" style={{ margin: "0 0 14px", fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(26px, 3.4vw, 36px)", lineHeight: 1.15, color: "var(--ink)" }}>For India&apos;s potato and agri trade</h2>
            <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.7, color: "var(--ink2)", maxWidth: 640 }}>
              Indian processors, seed growers, cold-store owners and traders get the same editions as the rest of the world, free. Each issue sets Indian plant news, seed rules and mandi prices beside the global fry, flake and export markets, so the local season and the world price sit on one page. Among agri magazines in India, these are the ones given wholly to the potato, and among the few food processing magazines in India written for the potato trade.
            </p>
            {/* sister title on indianpotato.com (Devendra, 5 Dec 2026) */}
            <a href="https://indianpotato.com/bulletin/" style={{ marginTop: 18, display: "flex", gap: 14, alignItems: "center", background: "var(--card)", border: "1px solid var(--line)", borderRadius: 3, padding: "14px 16px", textDecoration: "none", maxWidth: 640 }}>
              <img src="https://weekly-potato-bulletin.vercel.app/2026-12-05/og.jpg" alt="Weekly Potato Bulletin cover" width={120} height={63} loading="lazy" style={{ flex: "0 0 120px", width: 120, height: "auto", borderRadius: 3 }} />
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 16, fontWeight: 600, color: "var(--ink)" }}>Weekly Potato Bulletin <span style={{ color: "var(--mute)", fontWeight: 400 }}>— by IndianPotato</span></span>
                <span style={{ display: "block", marginTop: 3, fontSize: 14, lineHeight: 1.5, color: "var(--mute)" }}>India&apos;s mandi prices state by state, every Saturday, free in English, Hindi, Bengali and Gujarati →</span>
              </span>
            </a>
          </div>
          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
            <h2 style={{ ...MKICK, color: "var(--mute2)", margin: "0 0 14px" }}>Who reads these magazines</h2>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
              {READERS.map(([who, what]) => (
                <li key={who} style={{ background: "var(--card)", border: "1px solid var(--line)", borderRadius: 3, padding: "12px 16px" }}>
                  <span style={{ display: "block", fontSize: 15.5, fontWeight: 600, color: "var(--ink)" }}>{who}</span>
                  <span style={{ display: "block", marginTop: 2, fontSize: 14, lineHeight: 1.5, color: "var(--mute)" }}>{what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <MagFaq id="faq-h" items={faq} />

        <section aria-labelledby="ads-h" style={{ marginTop: 64, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 3, padding: "26px 24px" }}>
          <h2 id="ads-h" style={{ margin: "0 0 10px", fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.2, color: "var(--ink)" }}>Advertise in a potato magazine</h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--ink2)", maxWidth: 720 }}>Ads and sponsored pages in the next edition reach processors, seed growers and traders in India and abroad. Made for food machinery and food equipment makers, packaging, cold-chain and farm machinery companies, and seed and input firms. Rates on request.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
            <a href={ADS_MAILTO("Advertising in Potatopedia magazines")} style={mbtn("var(--accent-bg)", "#fff")}>Email hi@potatopedia.com</a>
            <Link href="/advertise" style={mbtn("transparent", "var(--ink)", "1.5px solid var(--ink)")}>See ad options</Link>
          </div>
        </section>

        <section id="subscribe" aria-label="Subscribe" style={{ margin: "64px auto 0", maxWidth: 760, scrollMarginTop: 90 }}>
          <NewsletterSignup compact defaults={[NEWSLETTERS[0].slug]} title="Get every new edition by email" intro="Free. Tick the titles you want; one email to confirm, one-click unsubscribe." source="magazines" />
        </section>
        <footer style={{ marginTop: 40, borderTop: "1px solid var(--line)", paddingTop: 18, display: "grid", gap: 8 }}>
          <TrustLine />
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--mute)" }}>
            <Link href="/newsletters" style={{ color: "var(--gold)" }}>Potato newsletter</Link> · <Link href="/news" style={{ color: "var(--gold)" }}>Potato news</Link> · <Link href="/advertise" style={{ color: "var(--gold)" }}>Advertise in a magazine</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
