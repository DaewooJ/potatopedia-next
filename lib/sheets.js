// Potatopedia sheets on the web (31 Dec 2026): the free face of each released sheet of the app.
// The service lists only released issues, and only their free pages have an open address: a paid page never reaches this site.
// Pictures come straight from our own server (rack.potatopedia.com), so they cost nothing at Vercel.

export const RACK = process.env.RACK_URL || "https://rack.potatopedia.com";
export const DAY = 86400;
export const SHELVES = ["Prices", "Trade", "Reference"];
export const PAGE = { width: 2800, height: 3928 };          // as the service draws a page; for the shape only
const MOST = 50;

// Filled in on the day BOTH store links work; until then no page speaks of the app.
export const APP = { google: null, apple: null };
export const appLive = () => Boolean(APP.google && APP.apple);

const COMTRADE = { label: "UN Comtrade", url: "https://comtradeplus.un.org/" };
const EUROSTAT = { label: "Eurostat", url: "https://ec.europa.eu/eurostat/web/international-trade-in-goods" };
const ECB = { label: "European Central Bank, euro reference rates", url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" };
const REPORTS = { label: "Wholesale market reports" };
const KINDS = {
  "world-potato-price-sheet": { every: "week", about: "Fresh potato prices in the main markets, on one scale: dollars, euros and pounds a tonne.", sources: [{ label: "European Commission, agri-food data portal", url: "https://agridata.ec.europa.eu/" }, REPORTS, COMTRADE, EUROSTAT, ECB] },
  "fries-and-flakes-sheet": { every: "month", about: "What frozen fries, flakes and starch cost at the border: exporters and importers, from customs records.", sources: [COMTRADE] },
  "india-potato-price-sheet": { every: "day", about: "Wholesale potato prices in India’s markets, in US dollars a tonne.", sources: [REPORTS, ECB] },
  country: { every: "year", about: "Twenty years of potato trade, product by product and partner by partner, from customs records.", sources: [COMTRADE, EUROSTAT] },
};
export const kind = (e) => (e.slug.startsWith("country-") ? KINDS.country : KINDS[e.slug]) || { every: "day", about: "", sources: [] };

export const pageSlug = (e) => e.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const sheetHref = (e) => `/sheets/${pageSlug(e)}`;

export function period(e) {
  const words = (o) => new Date(`${e.issue_date}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...o });
  const { every } = kind(e);
  if (every === "month" || every === "year") return words({ month: "long", year: "numeric" });
  const day = words({ day: "numeric", month: "long", year: "numeric" });
  return every === "week" ? `Week of ${day}` : day;
}

export function pagesLine(e) {
  if (e.pages <= e.free_pages) return `${e.pages} ${e.pages === 1 ? "page" : "pages"}, free to read here`;
  return `${e.pages} pages, the first ${e.free_pages === 1 ? "one" : e.free_pages} free to read here`;
}

export const cover = (e) => `${RACK}/v1/editions/${e.id}/cover`;
export const freePages = (e) => Array.from({ length: e.free_pages }, (_, i) => ({ n: i + 1, src: `${RACK}/v1/editions/${e.id}/free/${i + 1}` }));

const isIndia = (e) => /^(india|country-ind)-/.test(e.slug);
const newer = (a, b) => (a.issue_date === b.issue_date ? b.id - a.id : a.issue_date < b.issue_date ? 1 : -1);

// Every issue → one entry a sheet, shelf by shelf, newest first (one day: by name), India last on its shelf (his rule: India never first).
export function arrange(issues) {
  const sheets = new Map();
  for (const e of [...issues].sort(newer)) {
    if (!SHELVES.includes(e.shelf)) continue;
    const s = sheets.get(e.slug);
    if (s) s.earlier.push(e); else sheets.set(e.slug, { edition: e, earlier: [] });
  }
  return [...sheets.values()].sort(({ edition: a }, { edition: b }) =>
    SHELVES.indexOf(a.shelf) - SHELVES.indexOf(b.shelf) || isIndia(a) - isIndia(b) || (a.issue_date === b.issue_date ? a.title.localeCompare(b.title, "en") : newer(a, b)));
}

async function ask(path) {
  const r = await fetch(RACK + path, { next: { revalidate: DAY }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`sheets: ${path} answered ${r.status}`);
  return r.json();
}

export async function allIssues(get = ask) {
  const all = [];
  for (let path = `/v1/editions?limit=${MOST}`; ; path = `/v1/editions?limit=${MOST}&before=${all.at(-1).id}`) {
    const { editions } = await get(path);
    all.push(...editions);
    if (editions.length < MOST) return all;
  }
}

// A service that is down must not empty the pages: the error keeps the last good page in place.
// Only while the site is being built is it taken as "no sheets", so that it never stops a release of the site.
export async function getSheets() {
  try {
    return arrange(await allIssues());
  } catch (err) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
    console.error("sheets_unavailable_at_build", err?.message);
    return [];
  }
}
