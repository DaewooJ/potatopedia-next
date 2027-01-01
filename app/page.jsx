import Link from "next/link";
import { getSiteStats } from "../lib/site-stats";
import { POTATOPEDIA_PUBLISHER, POTATOPEDIA_WEBSITE } from "../lib/authors";
import { VARIETIES } from "../lib/varieties-data";
import { COUNTRIES, KNOWLEDGE_TITLES } from "../lib/data";
import ANSWERS from "../lib/answers-baked.json";
import AskRoots from "../components/AskRoots";
import WebStage from "../components/WebStage";
import { LP_CSS, PriceTile, RackCover, SecHead } from "../components/PriceParts";
import { byPrice, dayOf, getStage, getStories, photo, photoSet, slidesOf } from "../lib/live-prices";
import { getSheets } from "../lib/sheets";
import ChainSection from "../components/ChainSection";
import LeadForm from "../components/LeadForm";
import NewsletterSignup from "../components/NewsletterSignup";
import { NEWSLETTERS } from "../lib/newsletters";
import { sans } from "../lib/fonts";

// Front page in the look of the app (Devendra, 31 Dec 2026): the Ask box beside the moving pictures, prices, sheets, news,
// then the answers, the potato chain and the offers to companies. Everything shown is real: live prices, released sheets,
// published stories and a published answer whose opening names its source.

export const revalidate = 21600;


export const metadata = {
  title: { absolute: "Potatopedia — Ask Anything About Potatoes: Varieties, Machines, Data" },
  description: "Ask any question about potatoes and get an answer grown from its sources: FAOSTAT, USDA, CIP, UN Comtrade and peer-reviewed research. Free and neutral.",
  alternates: { canonical: "https://www.potatopedia.com" },
  openGraph: {
    type: "website",
    url: "https://www.potatopedia.com",
    title: "Potatopedia — Ask Anything About Potatoes",
    description: "Every answer grows from its sources: FAOSTAT, USDA, CIP, UN Comtrade and peer-reviewed research.",
    images: ["/og-image.png"],
  },
};

const DAY = 86400_000;
const SOURCE_NAMES = "FAOSTAT|USDA FoodData Central|USDA NASS|USDA ERS|USDA FAS|USDA|FAO|CIP|UN Comtrade|ICAR-CPRI|CPRI|Europatat";
const hasSource = (t) => new RegExp(`\\b(${SOURCE_NAMES})\\b`).test(t);

function clean(md) {
  return String(md || "").replace(/^#+\s.*$/gm, "").replace(/\*\*|__|`/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").trim();
}

// First paragraph, cut at a sentence end near `max` words; never splits a decimal.
function excerpt(md, max = 70) {
  const para = clean(md).split(/\n\s*\n/).map((p) => p.trim()).find((p) => p.length > 60) || "";
  let out = "";
  for (const s of para.split(/(?<=[.!?])\s+(?=[A-Z"“(])/)) {
    if (out && (out + " " + s).split(/\s+/).length > max) break;
    out = out ? `${out} ${s}` : s;
  }
  return out.trim();
}

const RACK_FIRST = ["world-potato-price-sheet", "fries-and-flakes-sheet", "country-nld-potato-trade-sheet", "country-deu-potato-trade-sheet"];
const first = (s) => String(s || "").split(/(?<=[a-z)][.!?])\s+(?=[A-Z])/)[0];

function pickPopular(all) {
  const want = [/best .*frying|french fries/i, /nutrition|protein/i, /largest .*import|import the most/i, /how long .*cold storage/i];
  return want.map((re) => all.find((a) => re.test(a.question) || re.test(a.slug))).filter(Boolean);
}

async function getStats() {
  const st = await getSiteStats();
  return { points: st.dataPoints, sources: st.sources };
}

export default async function HomePage() {
  const [stats, stage, stories, sheets] = await Promise.all([getStats(), getStage(), getStories(), getSheets()]);
  const all = Object.values(ANSWERS);
  const leads = all
    .map((a) => ({ a, e: excerpt(a.answer) }))
    .filter(({ a, e }) => a.confidence === "high" && e.length > 80 && /[.!?)"”]$/.test(e) && hasSource(e));
  const day = Math.floor(Date.now() / DAY);
  const { a: lead, e: leadText } = leads[day % leads.length];
  const popular = pickPopular(all);

  const markets = byPrice(stage.markets.filter((m) => m.market !== "IND")).slice(0, 6), slides = slidesOf(stage, stories);
  const rack = RACK_FIRST.map((slug) => sheets.find((s) => s.edition.slug === slug)?.edition).filter(Boolean);
  const [top, ...rest] = stories, more = rest.slice(0, 4);
  const to = (s) => (s.link ? new URL(s.link).pathname : "/news");

  return (
    <div className={`hp ${sans.variable}`}>
      <style>{LP_CSS + CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [POTATOPEDIA_PUBLISHER, POTATOPEDIA_WEBSITE] }) }} />

      {/* ── Ask, beside the moving pictures ── */}
      <section className="hp-hero">
        <div className="hp-hero-in">
          <div className="hp-hero-ask">
            <p className="hp-eyebrow">The neutral reference on potatoes</p>
            <h1 className="hp-h1">Ask anything about potatoes</h1>
            <p className="hp-lede">Prices, trade, varieties, storage and the companies behind them. Every answer names its sources.</p>
            <AskRoots chips={popular.slice(0, 3).map((a) => a.question)} />
          </div>
          <WebStage slides={slides} />
        </div>
      </section>

      {markets.length > 0 && (
        <section className="lp-sec" aria-labelledby="hp-p"><div className="lp-in">
          <SecHead id="hp-p" title="Potato prices today" sub="Fresh potatoes, US dollars a tonne, market price, change on the week" href="/prices" more="All prices" />
          <div className="lp-tiles">{markets.map((m) => <PriceTile key={m.market} m={m} />)}</div>
        </div></section>
      )}

      {rack.length > 0 && (
        <section className="lp-sec" aria-labelledby="hp-r"><div className="lp-in">
          <SecHead id="hp-r" title="The Rack" sub="Price and trade sheets. The first pages are free to read" href="/sheets" more={`All ${sheets.length} sheets`} />
          <div className="lp-rack">{rack.map((e) => <RackCover key={e.id} e={e} />)}</div>
        </div></section>
      )}

      {top && (
        <section className="lp-sec" aria-labelledby="hp-n"><div className="lp-in">
          <SecHead id="hp-n" title="News" href="/news" more="All stories" />
          <div className="hp-news">
            <Link href={to(top)} className="hp-top">
              <img src={photo(top.photo)} srcSet={photoSet(top.photo)} sizes="(max-width: 760px) 100vw, 600px" alt="" width={900} height={520} loading="lazy" />
              <span className="lp-k">{dayOf(top.day)}</span>
              <span className="hp-top-h">{top.headline}</span>
              <span className="hp-top-s">{first(top.summary)}</span>
            </Link>
            <div className="hp-more">
              {more.map((s) => (
                <Link key={s.id} href={to(s)}><img src={photo(s.photo)} srcSet={photoSet(s.photo)} sizes="132px" alt="" width={132} height={88} loading="lazy" /><span><span className="lp-k">{dayOf(s.day)}</span><b>{s.headline}</b></span></Link>
              ))}
            </div>
          </div>
          <p className="lp-note">Photographs on this page: library, Adobe Stock.</p>
        </div></section>
      )}

      {/* ── Today's answer ── */}
      <section className="hp-today" aria-labelledby="hp-t"><div className="lp-in">
        <p className="lp-k">Today&apos;s question</p>
        <h2 id="hp-t">{lead.question}</h2>
        <p className="hp-today-a">{leadText}</p>
        <Link href={`/answers/${lead.slug}`} className="lp-b">Read the full answer</Link>
      </div></section>

      <section className="lp-sec" aria-labelledby="hp-l" style={{ paddingTop: 56 }}><div className="lp-in">
        <SecHead id="hp-l" title="Look it up" />
        <div className="hp-ref">
          {[["/countries", COUNTRIES.length, "countries", "Crop, trade, companies and prices"], ["/varieties", VARIETIES.length, "varieties", "Skin, flesh, use and breeder"], ["/answers", all.length, "answers", "The questions people ask most"], ["/knowledge", Object.keys(KNOWLEDGE_TITLES).length, "guides", "Seed, storage, processing, trade"]].map(([href, n, name, x]) => (
            <Link key={href} href={href}><span className="hp-ref-n">{n}</span><b>{name}</b><span>{x}</span></Link>
          ))}
        </div>
        {stats && <p className="lp-note">Answers are drawn from {stats.points.toLocaleString("en-US")} data points in {stats.sources.toLocaleString("en-US")} sources, among them FAOSTAT, USDA, CIP, UN Comtrade, CPRI and Europatat.</p>}
      </div></section>

      {/* ── The chain ── */}
      <section className="hp-chain" aria-labelledby="hp-chain-h">
        <div className="hp-wrap">
          <div className="hp-split">
            <div>
              <p className="hp-eyebrow hp-eyebrow-dk">The potato chain</p>
              <h2 id="hp-chain-h" className="hp-h2">Where in the chain are you?</h2>
            </div>
            <p className="hp-aside">Pick a stage. Ask about it, find the companies that serve it, or learn how to choose the right machine.</p>
          </div>
          <ChainSection />
        </div>
      </section>

      {/* ── Most asked ── */}
      <section className="hp-asked" aria-labelledby="hp-asked-h">
        <div className="hp-wrap hp-asked-in">
          <div className="hp-asked-head">
            <h2 id="hp-asked-h" className="hp-h3">Most asked</h2>
            <Link href="/answers" className="hp-gold-link">All {all.length} answers <span className="hp-arrow">→</span></Link>
          </div>
          <ol className="hp-list">
            {popular.map((a, i) => (
              <li key={a.slug}>
                <Link href={`/answers/${a.slug}`} className="hp-row">
                  <span className="hp-list-n">0{i + 1}</span>
                  <span className="hp-list-q">{a.question}</span>
                  <span className="hp-arrow">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── For companies ── */}
      <section id="companies" className="hp-co" aria-labelledby="hp-co-h">
        <div className="hp-wrap hp-co-in">
          <div style={{ flex: 1.1 }}>
            <p className="hp-eyebrow">For companies</p>
            <h2 id="hp-co-h" className="hp-h2">Be the name inside the answer.</h2>
            <p className="hp-co-lede">Growers, processors and traders come here for neutral, sourced answers. Makers, breeders and suppliers reach them through placements that are always labelled. Paid content never changes a fact.</p>
            <ul className="hp-offers">
              <li>Featured maker at a stage</li>
              <li>Own a question</li>
              <li>Breeder variety set</li>
              <li>Publish with us</li>
              <li>Newsletter sponsor</li>
              <li>AI visibility report</li>
            </ul>
          </div>
          <div className="hp-glass hp-co-form">
            <LeadForm
              dark
              type="advertise_call"
              title="Book a 15-minute call"
              intro="We'll send the media kit and rates."
              submitLabel="Book the call"
              askMessage={false}
              compact
              extra={[{ name: "product_interest", label: "Interested in", options: ["Featured maker", "Own a question", "Breeder set", "Publish with us", "Newsletter sponsor", "AI visibility report", "Not sure yet"] }]}
            />
          </div>
        </div>
      </section>

      {/* ── Newsletters (the footer itself is shared) ── */}
      <section className="hp-foot" aria-label="Newsletters">
        <div className="hp-wrap hp-foot-top">
          <div style={{ flex: 1 }}>
            <p className="hp-foot-t">Three potato newsletters, free</p>
            <p className="hp-foot-s">From the Potatopedia news desk. Primary sources, global coverage.</p>
            <ul style={{ listStyle: "none", margin: "18px 0 0", padding: 0, display: "grid", gap: 12 }}>
              {NEWSLETTERS.map((n) => (
                <li key={n.slug} style={{ borderLeft: "2px solid #C8993E", paddingLeft: 12 }}>
                  <Link href={`/newsletters/${n.slug}`} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>{n.name}</Link>
                  <span style={{ display: "block", fontSize: 13, color: "#CFD2CB", marginTop: 2 }}>{n.cadenceLabel} · {n.covers.slice(0, 3).join(", ").toLowerCase()}</span>
                </li>
              ))}
            </ul>
            <p style={{ margin: "14px 0 0", fontSize: 14 }}><Link href="/newsletters" style={{ color: "#C8993E", textDecoration: "none" }}>All newsletters and the magazine →</Link> · <Link href="/news" style={{ color: "#C8993E", textDecoration: "none" }}>Potato news</Link></p>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <NewsletterSignup compact id="signup-home" title="" intro="" />
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.hp { --ivory:var(--bg); --ivory-card:var(--card); --ivory-ink:var(--ink); --ivory-mute:var(--mute); --ivory-line:var(--line); --ivory-gold:var(--gold); --gold-faint:var(--gold-line);
  font-family: var(--hp-sans), system-ui, sans-serif; background: var(--bg); color: var(--ink); overflow-x: clip; }
/* the top of the page is ink, as in the app, in both themes */
.hp-hero { --bg:#11110D; --ink:#FFFFFF; --ink2:#E4E5DF; --mute:#CFD2CB; --mute2:#B4B6AE; --gold:#C8993E; --gold-faint:rgba(200,153,62,.45); --glass:#1B1B16; --glass-line:#33322D; --chip-line:#55544D; --card:#1B1B16; --line:#33322D; --input:#FFFFFF; --shadow:none; background: var(--bg); color: var(--ink); }
.hp a { color: inherit; }
.hp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.hp em { font-style: normal; color: inherit; }
@keyframes hpRise { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
@keyframes hpGlow { 0%,100% { opacity: .6 } 50% { opacity: 1 } }
@keyframes arGrow { from { stroke-dashoffset: 520 } to { stroke-dashoffset: 0 } }
@keyframes arPop { 0%,40% { opacity: 0; transform: translateY(12px) } 100% { opacity: 1; transform: none } }
@keyframes chBelt { from { left: -4% } to { left: 101% } }
.hp-rise { animation: hpRise 1.1s cubic-bezier(.2,.7,.2,1) both }
.hp-d1 { animation-delay: .12s } .hp-d2 { animation-delay: .24s } .hp-d3 { animation-delay: .36s }
.hp-arrow { display: inline-block; transition: transform .2s ease }
.hp-row:hover .hp-arrow, .ar-link:hover .hp-arrow, .hp-gold-link:hover .hp-arrow, .ch-link:hover .hp-arrow { transform: translateX(4px) }

.hp-hero-in { max-width: 1240px; margin: 0 auto; padding: 0 40px; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: start; }
.hp-hero-ask { padding: 56px 0 48px; align-self: center; }
.hp-eyebrow { margin: 0 0 12px; font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: 1.1px; text-transform: uppercase; color: var(--gold); }
.hp-h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 58px; line-height: 64px; letter-spacing: -.3px; }
.hp-lede { margin: 16px 0 28px; max-width: 500px; font-size: 18px; line-height: 28px; color: var(--mute); }
.ar-start { margin-top: 18px; display: flex; flex-direction: column; align-items: flex-start; }
.ar-start button { min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-size: 15px; line-height: 21px; text-align: left; color: #fff; cursor: pointer; text-decoration: underline; text-decoration-color: #C8993E; text-underline-offset: 4px; }

.ws { position: relative; height: 580px; overflow: hidden; background: #1B1B16; }
.ws-s { position: absolute; inset: 0; color: #fff !important; text-decoration: none; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.ws-s.is-on { opacity: 1; visibility: visible; transition: opacity .6s ease; }
.ws-s img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ws-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,17,13,0) 30%, rgba(17,17,13,.94) 76%); }
.ws-t { position: absolute; left: 28px; right: 28px; bottom: 74px; } .ws-t > span { display: block; }
.ws-l { font-size: 14px; line-height: 20px; font-weight: 600; color: #E5B95F; }
.ws-n { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 30px; line-height: 36px; }
.ws-b b { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 54px; line-height: 62px; } .ws-b i { font-style: normal; font-size: 17px; margin-left: 10px; }
.ws-d { font-size: 15px; line-height: 22px; color: #CFD2CB; }
.ws-c { position: absolute; left: 28px; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 6px; }
.ws-c button { flex: 1; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; color: #fff; display: flex; align-items: center; }
.ws-c button > span { display: block; width: 100%; height: 3px; background: #6B6A63; } .ws-c button > span.is-on { background: #C8993E; }
.ws-c .ws-p { flex: 0 0 44px; justify-content: center; }

.hp-news { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 36px 44px; }
.hp-top { display: block; color: var(--ink) !important; text-decoration: none; } .hp-top > span { display: block; }
.hp-top img { display: block; width: 100%; height: 340px; object-fit: cover; margin-bottom: 18px; }
.hp-top-h { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 31px; line-height: 38px; letter-spacing: -.3px; margin-top: 4px; }
.hp-top-s { font-size: 17px; line-height: 26px; color: var(--mute); margin-top: 10px; }
.hp-more { border-top: 1px solid var(--line); }
.hp-more a { display: flex; gap: 18px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line); color: var(--ink) !important; text-decoration: none; }
.hp-more img { width: 132px; height: 88px; object-fit: cover; flex: none; } .hp-more a > span { min-width: 0; } .hp-more .lp-k { display: block; }
.hp-more b { display: block; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 19px; line-height: 25px; margin-top: 2px; }
.hp-today { background: var(--paper); color: var(--ink); padding: 52px 0; }
.hp-today h2 { margin: 6px 0 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 34px; line-height: 41px; letter-spacing: -.3px; }
.hp-today-a { margin: 12px 0 0; max-width: 820px; font-size: 18px; line-height: 29px; color: var(--ink2); }
.hp .lp-b { color: var(--bg); } .hp .lp-head a { color: var(--gold); }
.hp-ref { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
.hp-ref a { display: block; text-decoration: none; border-top: 1px solid var(--ink); padding-top: 12px; } .hp-ref a > * { display: block; }
.hp-ref-n { font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 40px; line-height: 46px; } .hp-ref b { font-size: 18px; line-height: 25px; font-weight: 600; } .hp-ref a > span:last-child { font-size: 15px; line-height: 22px; color: var(--mute2); margin-top: 2px; }

.ar-form { margin: 0; display: flex; gap: 8px; padding: 8px; border-radius: 3px; background: var(--input); border: 1px solid var(--chip-line); box-shadow: var(--shadow); }
.ar-form:focus-within { border-color: var(--gold); }
.ar-input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; font: inherit; font-size: 18px; padding: 14px 16px; color: #11110D; }
.ar-input::placeholder { color: #66655F; }
.ar-btn { border: 0; border-radius: 3px; background: #C8993E; color: #11110D; font: inherit; font-weight: 500; font-size: 16px; padding: 0 28px; min-height: 54px; cursor: pointer; }
.ar-btn:disabled { opacity: .5; cursor: default; }
.ar-btn:not(:disabled):hover { background: #E5B95F; }
.ar-card { margin-top: 24px; border-radius: 3px; padding: 24px; background: var(--glass); border: 1px solid var(--glass-line); box-shadow: var(--shadow); animation: arPop 1.4s cubic-bezier(.2,.7,.2,1) both; }
.ar-kick { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; font-size: 12px; letter-spacing: .09em; text-transform: uppercase; color: var(--mute2); }
.ar-q { margin: 0 0 14px; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 26px; line-height: 32px; }
.ar-a { font-size: 18.5px; line-height: 1.7; color: var(--ink2); font-weight: 300; }
.ar-a strong { color: var(--ink); font-weight: 500; }
.ar-p { margin: 0 0 12px; } .ar-p:last-child { margin-bottom: 0; }
.ar-wait { color: var(--mute2); }
.ar-block + .ar-block { margin-top: 12px; }
.ar-ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.ar-ul li { position: relative; padding-left: 20px; }
.ar-ul li::before { content: ""; position: absolute; left: 4px; top: .72em; width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }
.ar-save { margin-top: 24px; padding: 20px; border-radius: 3px; border: 1px solid var(--glass-line); background: var(--card); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px 24px; align-items: center; animation: arPop 1s ease-out both; }
.ar-save-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 22px; color: var(--ink); }
.ar-save-s { margin: 6px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--mute); }
.ar-save-x { grid-column: 1 / -1; justify-self: start; font: inherit; font-size: 13px; color: var(--mute2); background: none; border: 0; padding: 6px 0; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
.ar-save-x:hover { color: var(--ink); }
.ar-next { margin-top: 22px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.ar-link { color: var(--gold) !important; font-size: 14px; font-weight: 500; text-decoration: none; margin-right: 6px; }
.ar-chip { font: inherit; font-size: 13px; color: var(--ink2); background: transparent; border: 1px solid var(--chip-line); border-radius: 3px; padding: 8px 14px; min-height: 38px; cursor: pointer; transition: border-color .2s, background .2s; text-align: left; }
.ar-chip:hover { border-color: var(--gold); }
.ar-roots { display: block; width: 100%; height: 60px; }
.ar-root { stroke-dasharray: 520; animation: arGrow 2.2s cubic-bezier(.3,.6,.2,1) .35s both; }
.ar-sources { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.ar-src { border-radius: 3px; padding: 18px 20px; background: var(--card); border: 1px solid var(--glass-line); text-decoration: none; display: block; }
.ar-spon { background: transparent; border-style: dashed; border-color: var(--chip-line); }
.ar-pop { animation: arPop 2.6s cubic-bezier(.2,.7,.2,1) both; }
.ar-src p { margin: 0; }
.ar-src-k { font-size: 11px; letter-spacing: .09em; color: var(--gold); margin-bottom: 8px !important; }
.ar-src-n { font-family: var(--hp-serif), Georgia, serif; font-size: 24px; }
.ar-src-m { font-size: 13px; color: var(--mute2); margin-top: 4px !important; }

.hp-wrap { max-width: 1160px; margin: 0 auto; }
.hp-chain { background: var(--ivory); color: var(--ivory-ink); padding: 64px 40px; transition: background .6s ease; }
.hp-split { display: flex; gap: 48px; align-items: flex-end; justify-content: space-between; margin-bottom: 48px; }
.hp-eyebrow-dk { color: var(--ivory-gold); }
.hp-h2 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 36px; line-height: 43px; letter-spacing: -.3px; }
.hp-chain .hp-h2 em { color: var(--ivory-ink); }
.hp-aside { margin: 0; max-width: 360px; font-size: 16px; line-height: 1.65; color: var(--ivory-mute); font-weight: 300; }
.ch-stages { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
.ch-stage { font: inherit; font-size: 17px; text-align: left; border-radius: 3px; padding: 14px 16px; min-height: 64px; cursor: pointer; background: transparent; color: var(--ivory-ink); border: 1px solid var(--line2); transition: all .25s ease; }
.ch-stage:hover { border-color: var(--ivory-gold); }
.ch-stage.is-on { background: var(--ivory-ink); color: var(--ivory); border-color: var(--ivory-ink); }
.ch-num { display: block; font-size: 11px; letter-spacing: .09em; opacity: .6; margin-bottom: 4px; }
.ch-belt { position: relative; height: 34px; margin-top: 18px; overflow: hidden; }
.ch-line { position: absolute; left: 0; right: 0; top: 22px; height: 1px; background: var(--dash); }
.ch-tuber { position: absolute; top: 0; animation: chBelt 16s linear infinite; filter: drop-shadow(0 4px 4px rgba(90,60,20,.18)); }
.ch-panel { margin-top: 22px; border-radius: 3px; background: var(--ivory-card); border: 1px solid var(--ivory-line); overflow: hidden; }
.ch-tabs { display: flex; flex-wrap: wrap; border-bottom: 1px solid var(--line); padding: 0 12px; }
.ch-tab { font: inherit; border: 0; background: transparent; padding: 20px 18px; min-height: 60px; cursor: pointer; font-size: 15px; color: var(--mute2); border-bottom: 2px solid transparent; margin-bottom: -1px; }
.ch-tab.is-on { color: var(--ivory-ink); font-weight: 500; border-bottom-color: var(--ivory-gold); }
.ch-body { padding: 36px; }
.ch-cols { display: flex; gap: 40px; }
.ch-q { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; background: none; border: 0; border-bottom: 1px solid var(--line); padding: 18px 0; text-align: left; cursor: pointer; font-family: var(--hp-serif), Georgia, serif; font-size: 26px; line-height: 1.2; color: var(--ivory-ink); }
.ch-arr { font-family: var(--hp-sans), sans-serif; font-size: 18px; color: var(--ivory-gold); }
.ch-feat { flex: 1; align-self: flex-start; border-radius: 3px; border: 1px dashed var(--dash); padding: 24px; text-decoration: none; display: flex; flex-direction: column; gap: 8px; color: var(--ivory-ink) !important; }
.ch-k { font-size: 11px; letter-spacing: .09em; color: var(--mute2); }
.ch-feat-t { font-family: var(--hp-serif), Georgia, serif; font-size: 26px; line-height: 1.15; }
.ch-small { font-size: 14px; line-height: 1.6; color: var(--ivory-mute); }
.ch-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.ch-sup { border-radius: 3px; border: 1px solid var(--line); padding: 22px; display: flex; flex-direction: column; gap: 6px; }
.ch-sup-t { font-family: var(--hp-serif), Georgia, serif; font-size: 26px; }
.ch-link { display: inline-block; margin-top: 20px; font-size: 14px; font-weight: 500; color: var(--ivory-gold) !important; text-decoration: none; }

.hp-asked { background: var(--ivory); color: var(--ivory-ink); padding: 0 40px 64px; transition: background .6s ease; }
.hp-asked-in { border-top: 1px solid var(--line2); padding-top: 56px; }
.hp-asked-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
.hp-h3 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 30px; line-height: 37px; }
.hp-gold-link { font-size: 14px; font-weight: 500; color: var(--ivory-gold) !important; text-decoration: none; }
.hp-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 48px; }
.hp-list .hp-row { display: flex; gap: 22px; align-items: baseline; padding: 20px 0; border-bottom: 1px solid var(--ivory-line); text-decoration: none; }
.hp-list-n { font-family: var(--hp-serif), Georgia, serif; font-size: 22px; color: var(--gold); }
.hp-list-q { flex: 1; font-family: var(--hp-serif), Georgia, serif; font-size: 25px; line-height: 1.2; }
.hp-list .hp-arrow { color: var(--ivory-gold); }

.hp-co { position: relative; overflow: hidden; background: #11110D; color: #FFFFFF; padding: 72px 40px; }
.hp-co .hp-eyebrow, .hp-co em { color: #C8993E; }
.hp-co-in { position: relative; display: flex; gap: 72px; align-items: center; }
.hp-co-lede { margin: 22px 0 28px; font-size: 17px; line-height: 1.7; color: #CFD2CB; font-weight: 300; max-width: 520px; }
.hp-offers { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; font-size: 15px; color: #E4E5DF; }
.hp-offers li { padding: 12px 0; border-top: 1px solid rgba(255,255,255,.1); }
.hp-glass { border-radius: 3px; padding: 32px; background: #1B1B16; border: 1px solid #33322D; }
.hp-co-form { flex: 1; }

.hp-foot { background: #11110D; color: #FFFFFF; border-top: 1px solid rgba(255,255,255,.08); padding: 56px 32px 40px; }
.hp-foot-top { display: flex; gap: 40px; align-items: center; }
.hp-foot-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 30px; }
.hp-foot-s { margin: 6px 0 0; font-size: 15px; color: #CFD2CB; font-weight: 300; }


@media (prefers-reduced-motion: reduce) { .hp-rise, .ar-card, .ar-root, .ar-pop, .ch-tuber { animation: none !important } .hp * { transition: none !important } }
@media (max-width: 1000px) { .hp-h1 { font-size: 44px; line-height: 50px; } .lp-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 760px) {
  .hp-hero { padding-bottom: 0; } .hp-hero-in { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0; }
  .hp-hero-ask { padding: 36px 20px 28px; } .hp-h1 { font-size: 36px; line-height: 41px; } .hp-lede { font-size: 17px; line-height: 26px; margin-bottom: 22px; }
  .ws { height: 440px; } .ws-t { left: 20px; right: 20px; bottom: 66px; } .ws-c { left: 20px; right: 8px; bottom: 12px; } .ws-n { font-size: 25px; line-height: 31px; } .ws-b b { font-size: 46px; line-height: 54px; }
  .lp-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hp-news { grid-template-columns: minmax(0, 1fr); gap: 20px; } .hp-top img { height: 230px; margin-bottom: 14px; } .hp-top-h { font-size: 25px; line-height: 31px; } .hp-more img { width: 104px; height: 78px; } .hp-more a { gap: 14px; } .hp-more b { font-size: 17px; line-height: 23px; }
  .hp-today { padding: 40px 0; } .hp-today h2, .hp-h2 { font-size: 27px; line-height: 33px; } .hp-ref { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 20px; }
}
@media (max-width: 900px) {
  .hp-split, .hp-co-in, .hp-foot-top, .ch-cols { flex-direction: column; align-items: stretch; }
  .hp-list { grid-template-columns: 1fr; }
  .ch-stages { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .ar-form { flex-direction: column; }
  .ar-input { font-size: 16px; padding: 12px; }
  .ar-btn { min-height: 50px; }
  .ar-card { padding: 18px; }
  .ar-a { font-size: 16.5px; }
  .ar-roots { height: 80px; }
  .ar-sources { grid-template-columns: 1fr 1fr; gap: 10px; }
  .ar-spon { grid-column: 1 / -1; }
  .ar-src { padding: 14px; } .ar-src-n { font-size: 20px; }
  .ar-save { grid-template-columns: 1fr; padding: 16px; }
  .hp-chain, .hp-co { padding: 64px 20px; }
  .hp-asked { padding: 0 20px 64px; }
  .ch-body { padding: 20px; }
  .ch-q, .ch-sup-t, .ch-feat-t { font-size: 21px; }
  .ch-grid { grid-template-columns: 1fr; }
  .ch-stage { font-size: 15px; padding: 10px 12px; min-height: 56px; }
  .hp-h3 { font-size: 34px; }
  .hp-list-q { font-size: 21px; }
  .hp-glass { padding: 20px; }
  .hp-foot { padding: 40px 20px; }
}
`;
