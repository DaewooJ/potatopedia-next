import Link from "next/link";
import { refJsonLd, refMetadata } from "../../components/RefPage";
import { PRICE_PAGES, PRICES_UPDATED } from "../../lib/reference/prices";
import NewsletterSignup from "../../components/NewsletterSignup";
import { LatestNews } from "../../components/NewsUI";
import PriceTabs from "../../components/PriceTabs";
import { ExportTable, LP_CSS, MarketTable, SecHead, SheetBand } from "../../components/PriceParts";
import { PRODUCTS, byPrice, getExporters, getStage } from "../../lib/live-prices";
import { getSheets } from "../../lib/sheets";

// Live prices in US dollars a tonne (31 Dec 2026), from the service of the app; the reference pages below keep their addresses.
export const revalidate = 21600;

const TITLE = "Potato Prices Today: Markets, Exports, Fries, Flakes and Starch";
const DESC = "Potato prices around the world in US dollars a tonne: market prices by country, and export prices for fresh and seed potatoes, frozen fries, flakes and starch.";
const PATH = "/prices";
export const metadata = refMetadata({ title: TITLE, description: DESC, path: PATH });
const crumbs = [{ name: "Home", href: "/" }, { name: "Prices", href: PATH }];

const HEAD = { ware: "Export prices", seed: "Seed potatoes, export prices", fries: "Frozen fries, export prices", flakes: "Potato flakes, export prices", starch: "Potato starch, export prices" };
const SHEET = { ware: "world-potato-price-sheet", fries: "fries-and-flakes-sheet" };
const READ = [
  ["Farm, market or shop", "The level matters: farmgate is what the grower receives, wholesale is what a market or trader pays, and retail is what a shopper pays. The three move together slowly and apart quickly."],
  ["Contract and open market", "In Europe and the United States most processing potatoes are bought on contracts agreed before planting, so the open-market price describes only the rest."],
  ["One scale", "The United States quotes dollars per hundredweight (45.36 kg), Europe euros per 100 kg or per tonne. Here every price is turned into US dollars a tonne at the day's rate, so markets can stand side by side."],
  ["Market price and export price", "A market price is what potatoes changed hands for on a day. An export price is a month's customs value divided by its weight. The two are never the same thing, so they stand apart here."],
];

export default async function Page() {
  const [stage, sheets, ...lists] = await Promise.all([getStage(), getSheets(), ...PRODUCTS.map(([p]) => getExporters(p))]);
  const markets = byPrice(stage.markets), newest = markets.map((m) => m.day).sort().at(-1) || PRICES_UPDATED.iso;
  const jsonLd = refJsonLd({
    path: PATH, headline: "Potato prices around the world", description: DESC, datePublished: "2026-11-07", dateModified: newest, crumbs,
    dataset: { name: "Potato prices by country, US dollars a tonne", description: DESC, temporalCoverage: `../${newest}`, spatialCoverage: "World", isBasedOn: ["https://agridata.ec.europa.eu/", "https://comtradeplus.un.org/"], keywords: ["potato prices", "frozen fries export price", "potato flakes price", "potato starch price", "seed potato price"] },
  });
  const band = (slug) => sheets.find((s) => s.edition.slug === slug)?.edition;
  const tabs = PRODUCTS.filter((_, i) => lists[i].length || (i === 0 && markets.length));
  return (
    <article style={{ background: "var(--bg)", color: "var(--ink)" }}>
      <style>{LP_CSS + CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="pr-top"><div className="lp-in">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> Prices</nav>
        <h1>Potato prices around the world</h1>
        <p>What a tonne of potatoes costs, market by market, each with its day and its source.</p>
      </div></header>

      <section className="lp-sec"><div className="lp-in">
        {tabs.length > 0 && (
          <PriceTabs tabs={tabs}>
            {tabs.map(([p]) => {
              const rows = lists[PRODUCTS.findIndex(([k]) => k === p)], e = band(SHEET[p]);
              return (
                <div key={p}>
                  {p === "ware" && markets.length > 0 && <>
                    <SecHead title="Market prices" sub="Fresh potatoes, US dollars a tonne, change on the week" />
                    <MarketTable rows={markets} />
                    <p className="lp-note">Source: European Commission, weekly ex-packaging station price; India, wholesale market reports. Exchange rates: European Central Bank.</p>
                    <div style={{ height: 44 }} />
                  </>}
                  {rows.length > 0 && <>
                    <SecHead title={HEAD[p]} sub={`${p === "ware" ? "Fresh potatoes leaving the country, " : ""}US dollars a tonne, the largest exporters first`} />
                    <ExportTable rows={rows} />
                    <p className="lp-note">An export price is a month&apos;s customs value divided by its weight, at the exporter&apos;s border. Source: UN Comtrade, Eurostat.</p>
                  </>}
                  {e && <div className="pr-band"><SheetBand e={e} /></div>}
                </div>
              );
            })}
          </PriceTabs>
        )}
      </div></section>

      <section className="lp-sec"><div className="lp-in">
        <SecHead title="How to read a potato price" />
        <div className="pr-3">{READ.map(([t, x]) => <div key={t}><h3>{t}</h3><p>{x}</p></div>)}</div>
      </div></section>

      <section className="lp-sec"><div className="lp-in">
        <SecHead title="Price guides" sub="How prices are set and published, with their history" />
        <div className="pr-g">
          {[...PRICE_PAGES.filter((p) => p.slug !== "india"), { slug: "frozen-fries", title: "Frozen french fry prices", short: "Export values and US$ per kg by country from UN Comtrade, 2024 and 2025." }, { slug: "india", title: "India potato prices", short: "Wholesale market prices: how to read them, the seasonal pattern and reference points by year." }].map((p) => (
            <Link key={p.slug} href={`/prices/${p.slug}`}><b>{p.title}</b><span>{p.short}</span></Link>
          ))}
        </div>
        <p className="lp-note pr-src">Official sources: {[["FAOSTAT producer prices", "https://www.fao.org/faostat/en/#data/PP"], ["USDA NASS", "https://www.nass.usda.gov/"], ["Eurostat, EU potato sector", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=The_EU_potato_sector_-_statistics_on_production%2C_prices_and_trade"]].map(([n, u], i) => <span key={u}>{i > 0 && ", "}<a href={u} rel="noopener">{n}</a></span>)}. In short: <Link href="/answers/potato-market-price-today">potato market price today</Link>.</p>
      </div></section>

      <section className="lp-sec" style={{ paddingBottom: 72 }}><div className="lp-in pr-2">
        <LatestNews newsletter="potato-prices-trade" title="Price and trade news" dated />
        <NewsletterSignup compact id="signup-prices" defaults={["potato-prices-trade"]} title="Get Potato Prices & Trade" intro="Free-buy and contract prices by market, fry and flake export flows, crop estimates. Free, first Monday of the month." />
      </div></section>
    </article>
  );
}

const CSS = `
.pr-top { background: #11110D; color: #fff; padding: 28px 0 44px; }
.pr-top nav { font-size: 14px; line-height: 20px; color: #CFD2CB; margin-bottom: 18px; } .pr-top nav a { color: #CFD2CB; }
.pr-top h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; letter-spacing: -.3px; font-size: 50px; line-height: 57px; color: #fff; }
.pr-top p { margin: 12px 0 0; font-size: 18px; line-height: 27px; color: #CFD2CB; max-width: 720px; }
.pt-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 26px; }
.pt-row button { min-height: 44px; padding: 0 18px; border-radius: 3px; border: 1px solid var(--line2); background: transparent; color: var(--ink); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
.pt-row button[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.pr-band { margin-top: 44px; } .pr-band .lp-in { padding: 0 40px; }
.pr-3 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 48px; }
.pr-3 h3 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 21px; line-height: 27px; } .pr-3 p { margin: 6px 0 0; font-size: 16px; line-height: 25px; color: var(--mute); }
.pr-g { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 32px; }
.pr-g a { display: block; padding: 16px 0; border-bottom: 1px solid var(--line); color: var(--ink); text-decoration: none; } .pr-g b { display: block; font-family: var(--hp-serif), Georgia, serif; font-weight: 600; font-size: 20px; line-height: 26px; } .pr-g span { display: block; margin-top: 3px; font-size: 15px; line-height: 22px; color: var(--mute2); }
.pr-src a { color: var(--gold); }
.pr-2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px; align-items: start; }
@media (max-width: 760px) { .pr-top h1 { font-size: 36px; line-height: 41px; } .pr-3, .pr-g, .pr-2 { grid-template-columns: 1fr; } .pr-3 { gap: 22px; } .pr-2 { gap: 12px; } .pr-band .lp-in { padding: 0 20px; } }
`;
