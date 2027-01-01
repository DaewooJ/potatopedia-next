// Live prices for the front page and /prices (31 Dec 2026), from the same service as the app (rack.potatopedia.com).
// US dollars a tonne only. A market price, an export price and their days are never mixed; India never stands first.
import { RACK } from "./sheets.js";

const HOURS6 = 21600;
export const PRODUCTS = [["ware", "Fresh potatoes"], ["seed", "Seed"], ["fries", "Frozen fries"], ["flakes", "Flakes"], ["starch", "Starch"]];
const NAMES = { "Metropolitan France": "France", USA: "United States", "United Kingdom of Great Britain and Northern Ireland": "United Kingdom" };
export const nameOf = (n) => NAMES[n] || n;
// Small copies of these stand on the site itself (scripts/photos.mjs); any other photograph comes from the service.
export const PHOTOS = ["chips-bowls", "chips-ridged", "field-green", "field-rows", "field-tractor", "fries-board", "fries-cone", "fries-red", "harvest-dark", "harvest-hands", "harvest-pile", "seed-baskets", "seed-colours", "seed-red-yellow", "whole-basket", "whole-bowl", "whole-cloth", "whole-sack", "whole-steam"];
const own = (name, w) => `/photos/${name}-${w}.webp`;
export const photo = (name) => (PHOTOS.includes(name) ? own(name, 1000) : `${RACK}/v1/news/photo/${name}`);
export const photoSet = (name) => (PHOTOS.includes(name) ? [264, 640, 1000].map((w) => `${own(name, w)} ${w}w`).join(", ") : undefined);
export const usd = (v) => Math.round(v).toLocaleString("en-US");
const words = (iso, o) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...o });
export const dayOf = (iso) => words(iso, { day: "numeric", month: "long" });
export const shortDay = (iso) => words(iso, { day: "numeric", month: "short" });
export const monthOf = (iso) => words(iso, { month: "long", year: "numeric" });
export const changeOf = (c) => (c == null ? "" : Math.abs(c) < 0.05 ? "unchanged" : `${c > 0 ? "up" : "down"} ${Math.abs(c).toFixed(1)}%`);

/** India goes to the end of any list it would open. */
export function indiaNotFirst(rows) {
  return rows[0]?.market === "IND" ? [...rows.slice(1), rows[0]] : rows;
}
/** The dearest market first. */
export const byPrice = (markets) => indiaNotFirst([...markets].sort((a, b) => b.value - a.value));

/** Export prices of one product: the largest shippers first, months of the last year, at least 1,000 tonnes in the month.
    A figure less than a third or more than three times the average of the list is a customs slip and stays out. */
export function exporters(rows, today, most = 10) {
  const from = `${Number(today.slice(0, 4)) - 1}${today.slice(4)}`;
  const own = rows.filter((r) => r.kind === "customs_unit_value" && r.basis === "export" && r.scaled && r.day > from && r.tonnes >= 1000)
    .map((r) => ({ market: r.market, name: nameOf(r.name), value: r.scaled.value, day: r.day, tonnes: r.tonnes }));
  const all = own.reduce((s, r) => s + r.tonnes, 0), mean = own.reduce((s, r) => s + r.value * r.tonnes, 0) / (all || 1);
  return indiaNotFirst(own.filter((r) => r.value > mean / 3 && r.value < mean * 3).sort((a, b) => b.tonnes - a.tonnes).slice(0, most));
}

/** One slide in words. Kinds we do not know are left out. */
export function slideOf(s, stories = []) {
  if (s.kind === "price") {
    const name = nameOf(s.name), exportPrice = s.basis === "export", what = { ware: "", seed: "Seed potatoes, ", fries: "Frozen fries, ", flakes: "Potato flakes, ", starch: "Potato starch, " }[s.product];
    if (what === undefined || (s.price_kind !== "market_quote" && !exportPrice)) return null;
    return { photo: photo(s.photo), set: photoSet(s.photo), label: exportPrice ? "Export price" : "Market price", title: what + name, big: `USD ${usd(s.value)}`, of: "a tonne", line: exportPrice ? monthOf(s.day) : [dayOf(s.day), changeOf(s.change) && `${changeOf(s.change)} on the week`].filter(Boolean).join(", "), href: s.product === "ware" ? "/prices" : `/prices#${s.product}`, india: s.market === "IND" };
  }
  if (s.kind === "event") {
    const e = s.event, one = e.start === e.end, days = e.when || (one ? dayOf(e.start) : `${e.start.slice(0, 7) === e.end.slice(0, 7) ? Number(e.start.slice(8)) : dayOf(e.start)} to ${dayOf(e.end)}`);
    return { photo: photo(s.photo), set: photoSet(s.photo), label: "Event", title: e.name, big: "", of: "", line: `${days}, ${e.city}`, href: "/events" };
  }
  if (s.kind === "figure") {
    const story = stories.find((x) => x.id === s.story);
    return { photo: photo(s.photo), set: photoSet(s.photo), label: "In the news", title: s.of, big: s.big, of: "", line: s.headline, href: story?.link ? new URL(story.link).pathname : "/news" };
  }
  return null;
}
export function slidesOf(stage, stories) {
  const all = (stage?.slides || []).map((s) => slideOf(s, stories)).filter(Boolean);
  const first = all.findIndex((s) => !s.india);
  return first > 0 ? [...all.slice(first), ...all.slice(0, first)] : all;
}

async function ask(path) {
  const r = await fetch(RACK + path, { next: { revalidate: HOURS6 }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`prices: ${path} answered ${r.status}`);
  return r.json();
}
// As in lib/sheets.js: an error keeps the last good page; only a build goes on without the figures.
async function kept(path, none) {
  try { return await ask(path); } catch (err) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
    console.error("prices_unavailable_at_build", err?.message);
    return none;
  }
}
export const getStage = () => kept("/v1/stage", { slides: [], markets: [] });
export const getStories = async () => (await kept("/v1/news", { stories: [] })).stories;
export const getExporters = async (product, today = new Date().toISOString().slice(0, 10)) => exporters((await kept(`/v1/prices/markets?product=${product}`, { markets: [] })).markets, today);
