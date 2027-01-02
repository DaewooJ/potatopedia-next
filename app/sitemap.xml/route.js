import REPORTS_MANIFEST from "../../lib/reports-manifest.json";
import { NEWSLETTERS, MAGAZINE_TITLES, newsHref, issueHref } from "../../lib/newsletters";
import { allPublishedNews, allPublishedIssues } from "../../lib/news-db";
import { magazineIssues, magHref } from "../../lib/magazine";
import { AUTHORS } from "../../lib/authors-registry";
import { getSheets, sheetHref } from "../../lib/sheets";

const BASE = "https://www.potatopedia.com";
// Hourly ISR (13 Nov 2026): published /news items and issues appear without a redeploy (also revalidated on publish).
export const revalidate = 86400;

const INDIA_STATE_SLUGS = [
  "uttar-pradesh",
  "west-bengal",
  "bihar",
  "gujarat",
  "madhya-pradesh",
];

const COUNTRIES = [
  "china", "india", "ukraine", "russia", "united-states", "germany", "bangladesh",
  "france", "netherlands", "poland", "egypt", "pakistan", "turkey", "peru", "belgium",
  "united-kingdom", "canada", "japan", "brazil", "iran", "algeria", "colombia",
  "australia", "nepal", "kenya", "south-africa", "indonesia", "mexico", "denmark", "south-korea",
  "uzbekistan", "argentina", "belarus", "spain", "morocco", "ethiopia", "uganda", "madagascar",
];

const BLOG_SLUGS = [
  "belgium-worlds-fry-capital",
  "pakistan-potato-explosion",
  "egypt-365-day-potatoes",
  "us-potato-production-by-state",
  "potatoes-and-diabetes",
  "india-potato-production-by-state",
  "complete-potato-varieties-guide",
  "potato-processing-industry-guide",
  "how-potatoes-came-to-china",
  "european-potato-trade-guide",
  "potato-cold-storage-guide",
  "growing-potatoes-in-containers",
  "global-potato-market-2024",
  "seed-potato-systems-guide",
  "world-potato-production-trends",
  "kenya-potato-boom-wpc-2026",
  "shangi-seed-certification-kenya",
  "nyandarua-kenya-potato-basket",
  "bangladesh-8th-producer-nobody-knows",
  "andean-potato-origin-story",
  "argentina-frozen-fry-powerhouse",
  "climate-change-rewriting-potato-map",
  "indonesia-potato-import-dependency",
  "russia-ukraine-european-potato-trade",
  "dutch-seed-potato-empire",
  "egypt-desert-potato-pivot-irrigation",
  "mexico-potato-paradox",
];

const KNOWLEDGE_SLUGS = [
  "top-potato-producing-countries",
  "potato-nutrition-facts",
  "potato-varieties-guide",
  "global-potato-trade",
  "how-potatoes-are-processed",
  "potato-diseases-pests",
  "seed-potato-systems",
  "climate-change-potatoes",
  "potato-storage-cold-chain",
  "potato-processing-industry",
  "potato-consumption-per-capita",
  "complete-potato-growing-guide",
  "mcdonalds-potato-varieties",
  "russet-burbank-history",
  "potatoes-and-blood-sugar",
  "common-potato-growing-mistakes",
  "growing-potatoes-in-containers",
  "kufri-potato-varieties-india",
  "why-potatoes-were-illegal-in-france",
  "potato-yield-calculator",
  "diabetics-and-french-fries",
  "unhealthiest-potato-chips",
  "potatoes-and-heart-health",
  "potato-storage-shelf-life",
  "when-to-harvest-potatoes",
  "is-potato-a-bad-carb",
  "potatoes-and-kidney-health",
  "largest-potato-farms-us",
  "potato-expo-2026",
  "potato-history-origin",
];

const ANSWER_SLUGS = [
  "which-country-produces-most-potatoes",
  "potato-nutrition-facts",
  "how-many-potato-varieties-exist",
  "top-potato-exporting-countries",
  "potato-vs-rice-nutrition",
  "how-are-french-fries-made",
  "india-potato-production",
  "what-is-late-blight",
  "potato-cold-storage-temperature",
  "belgium-french-fry-industry",
  "seed-potato-certification",
  "china-potato-industry",
  "potato-water-footprint",
  "netherlands-seed-potato-exports",
  "potato-history-origin",
  "global-potato-trade-value",
  "potato-starch-uses",
  "best-potato-varieties-for-frying",
  "irish-potato-famine",
  "potato-climate-change",
  "which-country-eats-most-potatoes",
  "us-potato-production-by-state",
  "can-diabetics-eat-potatoes",
  "types-of-potatoes",
  "why-china-produces-most-potatoes",
  "global-potato-market-size",
  "best-fertilizer-for-potatoes",
  "largest-potato-importers",
  "potato-processing-market-size",
  "are-potatoes-good-for-heart",
  "does-us-import-export-potatoes",
  "how-long-potatoes-cold-storage",
  "which-country-eats-most-potato-chips",
  "largest-potato-producer-india",
  "seed-potato-yield-calculator",
  "when-to-plant-potatoes",
  "us-no-1-potato-grade",
  "how-to-identify-potato-type",
  "famous-potato-city-india",
  "potatoes-and-serotonin",
  "seed-potatoes-per-grow-bag",
  "how-to-build-potato-cold-storage",
  "what-country-is-known-for-potatoes-europe",
  "ireland-potato-production",
  "world-potato-production-statistics",
  "potato-production-map",
  "potato-varieties-complete-list",
  "us-potato-exports",
  "potato-trade-data-by-country",
  "europe-potato-trade",
  "potato-processing-companies",
  "potato-processing-plant-cost",
  "processed-potato-products",
  "how-to-grow-potatoes-in-containers",
  "how-to-grow-potatoes-for-beginners",
  "true-potato-seeds",
  "how-to-save-seed-potatoes",
  "potato-storage-containers",
  "potato-market-price-today",
  "potatoes-in-china-history",
  "potato-industry-statistics-worldwide",
  "best-quality-potatoes-by-country",
  "potato-diversity-origins-peru",
  "how-long-potatoes-grow",
  "planting-potatoes-in-october",
  "where-us-gets-potatoes",
  "how-to-store-potatoes-at-home",
  "raw-potato-for-heartburn",
  "diabetics-and-fish-and-chips",
  "foods-cardiologists-avoid",
  "sugar-free-potato-varieties",
  "storing-potatoes-in-cold-garage",
  "storing-potatoes-at-40-degrees",
  "potatoes-at-room-temperature",
  "leaving-potatoes-in-ground-too-long",
  "potatoes-per-planting-hole",
  "potatoes-per-5-gallon-bucket",
  "trick-to-growing-big-potatoes",
  "covering-potatoes-at-night",
  "what-china-does-with-potatoes",
  "largest-us-potato-buyers",
  "world-potato-congress-2026-location",
];

export async function GET() {
  const today = new Date().toISOString().split("T")[0];

  const staticPages = [
    { loc: "/", priority: "1.0", changefreq: "daily" },
    { loc: "/about", priority: "0.7", changefreq: "monthly" },
    { loc: "/blog", priority: "0.8", changefreq: "weekly" },
    { loc: "/knowledge", priority: "0.9", changefreq: "weekly" },
    { loc: "/countries", priority: "0.9", changefreq: "weekly" },
    { loc: "/varieties", priority: "0.9", changefreq: "weekly" },
    { loc: "/varieties/compare", priority: "0.7", changefreq: "monthly" },
    { loc: "/answers", priority: "0.8", changefreq: "weekly" },
    { loc: "/ask", priority: "0.7", changefreq: "monthly" },
    { loc: "/privacy", priority: "0.3", changefreq: "yearly" },
    { loc: "/app/privacy", priority: "0.2", changefreq: "yearly" },
    { loc: "/app/terms", priority: "0.2", changefreq: "yearly" },
    { loc: "/app/delete-account", priority: "0.2", changefreq: "yearly" },
    { loc: "/terms", priority: "0.3", changefreq: "yearly" },
    { loc: "/refund-policy", priority: "0.3", changefreq: "yearly" },
    { loc: "/shipping-policy", priority: "0.3", changefreq: "yearly" },
    { loc: "/disclaimer", priority: "0.3", changefreq: "yearly" },
    { loc: "/contact", priority: "0.4", changefreq: "yearly" },
    { loc: "/advertise", priority: "0.5", changefreq: "monthly" },
    { loc: "/for-companies", priority: "0.6", changefreq: "monthly" },
    { loc: "/market", priority: "0.8", changefreq: "weekly" },
    { loc: "/machines", priority: "0.8", changefreq: "weekly" },
    // Reference pages added 7 Nov 2026
    ...["/prices", "/prices/india", "/prices/europe", "/prices/usa", "/prices/futures"].map((loc) => ({ loc, priority: "0.8", changefreq: "monthly" })),
    ...["/diseases", "/diseases/late-blight", "/diseases/blackleg-soft-rot", "/diseases/bacterial-wilt-brown-rot", "/diseases/potato-cyst-nematode", "/diseases/common-scab", "/diseases/pvy-viruses"].map((loc) => ({ loc, priority: "0.8", changefreq: "monthly" })),
    { loc: "/events", priority: "0.7", changefreq: "weekly" },
    { loc: "/reports", priority: "0.85", changefreq: "weekly" },
    // Newsletters + news desk + hubs (13 Nov 2026)
    { loc: "/newsletters", priority: "0.8", changefreq: "weekly" },
    ...NEWSLETTERS.map((n) => ({ loc: `/newsletters/${n.slug}`, priority: "0.75", changefreq: "weekly" })),
    { loc: "/magazines", priority: "0.75", changefreq: "weekly" },
    ...MAGAZINE_TITLES.map((n) => ({ loc: `/magazines/${n.slug}`, priority: "0.7", changefreq: "weekly" })),
    { loc: "/news", priority: "0.85", changefreq: "daily" },
    { loc: "/processing/potato-chip-production", priority: "0.8", changefreq: "monthly" },
    { loc: "/seed-field", priority: "0.85", changefreq: "weekly" },
    { loc: "/seed-field/certified-seed-potatoes", priority: "0.85", changefreq: "weekly" },
    { loc: "/prices/frozen-fries", priority: "0.8", changefreq: "monthly" },
    { loc: "/contribute", priority: "0.5", changefreq: "monthly" },
    { loc: "/authors", priority: "0.4", changefreq: "monthly" },
    ...AUTHORS.map((a) => ({ loc: `/authors/${a.slug}`, priority: "0.4", changefreq: "weekly" })),
    { loc: "/editorial-standards", priority: "0.5", changefreq: "yearly" },
  ];

  // Lazy import varieties data to avoid loading on every sitemap render hop
  const { VARIETIES } = await import("../../lib/varieties-data");
  // Only varieties with datasheet traits or a hand-written profile (thin ones are noindex until filled).
  const TRAITS = (await import("../../lib/variety-traits.json")).default;
  const { HAND_CRAFTED } = await import("../../lib/varieties-enrichment");
  const KEEP = new Set((await import("../../lib/variety-keep-indexed.json")).default.slugs);
  const VARIETY_SLUGS = VARIETIES.map((v) => v.slug).filter((s) => TRAITS[s] || HAND_CRAFTED[s] || KEEP.has(s));
  const { PROBLEMS } = await import("../../lib/market");
  // Blog posts and answers come from the data itself (7 Nov 2026): the hard-coded list had only 28 of 67 posts.
  const { BLOG_POSTS } = await import("../../lib/data");
  const baked = (await import("../../lib/answers-baked.json")).default;
  const bakedList = Array.isArray(baked) ? baked : Object.values(baked).filter((a) => a && typeof a === "object" && a.slug);
  const day = (d) => { const t = Date.parse(d || ""); return Number.isNaN(t) ? null : new Date(t).toISOString().slice(0, 10); };
  const answerLastmod = Object.fromEntries(bakedList.map((a) => [a.slug, day(a.baked_at)]));
  // Answers that 308 to a hub (next.config.mjs) stay out of the sitemap.
  const REDIRECTED_ANSWERS = new Set(["certified-seed-potatoes"]);
  const answerSlugs = [...new Set([...ANSWER_SLUGS, ...bakedList.map((a) => a.slug)])].filter((s) => !REDIRECTED_ANSWERS.has(s));

  const dynamicPages = [
    ...Object.keys(REPORTS_MANIFEST).map((s) => ({ loc: `/reports/${s}`, priority: "0.85", changefreq: "monthly", lastmod: "2026-11-07" })),
    ...COUNTRIES.map((s) => ({ loc: `/country/${s}`, priority: "0.8", changefreq: "weekly" })),
    ...INDIA_STATE_SLUGS.map((s) => ({ loc: `/country/india/${s}`, priority: "0.85", changefreq: "weekly" })),
    ...BLOG_POSTS.map((b) => ({ loc: `/blog/${b.slug}`, priority: "0.7", changefreq: "monthly", lastmod: day(b.updated || b.date) })),
    ...KNOWLEDGE_SLUGS.map((s) => ({ loc: `/knowledge/${s}`, priority: "0.8", changefreq: "monthly" })),
    ...answerSlugs.map((s) => ({ loc: `/answers/${s}`, priority: "0.7", changefreq: "weekly", lastmod: answerLastmod[s] })),
    ...VARIETY_SLUGS.map((s) => ({ loc: `/varieties/${s}`, priority: "0.6", changefreq: "monthly" })),
    ...PROBLEMS.map((p) => ({ loc: `/market/${p.slug}`, priority: "0.75", changefreq: "weekly" })),
    ...PROBLEMS.map((p) => ({ loc: `/machines/${p.machineSlug}`, priority: "0.75", changefreq: "weekly" })),
    { loc: "/machines/downs-cropvision-plus", priority: "0.7", changefreq: "monthly", lastmod: "2026-11-17" },
  ];

  // Company directory: only once DIRECTORY_PUBLIC is true in lib/directory.js (noindex review phase until then).
  // Landing pages (types, machine types with ≥ 2 makers, countries with ≥ 2 companies) are generated from the data.
  const { DIRECTORY_PUBLIC, listCompanies, landingPages, countrySlug, KIND_PATH } = await import("../../lib/directory");
  const dirRows = DIRECTORY_PUBLIC ? await listCompanies().catch(() => []) : [];
  const dirLanding = landingPages(dirRows);
  const companyPages = DIRECTORY_PUBLIC
    ? [
        { loc: "/companies", priority: "0.8", changefreq: "weekly" },
        ...[...new Set(dirRows.map((c) => c.kind))].map((k) => ({ loc: `/companies/${KIND_PATH[k]}`, priority: "0.7", changefreq: "weekly" })),
        ...dirLanding.segments.map((s) => ({ loc: `/companies/machinery/${s}`, priority: "0.6", changefreq: "weekly" })),
        ...dirLanding.countries.map((c) => ({ loc: `/companies/country/${countrySlug(c)}`, priority: "0.6", changefreq: "weekly" })),
        ...dirRows.map((c) => ({ loc: `/companies/${c.slug}`, priority: "0.6", changefreq: "monthly" })),
      ]
    : [];

  // Published news items and issues (Neon; empty until Issue 01). Each /news page and each issue is its own canonical.
  const [newsRows, issueRows, magRows] = await Promise.all([allPublishedNews(), allPublishedIssues(), magazineIssues()]);
  const newsPages = [
    ...newsRows.filter((r) => r.pub_year && r.pub_month).map((r) => ({ loc: newsHref(r), priority: "0.7", changefreq: "monthly", lastmod: day(r.updated_at || r.published_at) })),
    ...issueRows.map((i) => ({ loc: issueHref(i), priority: "0.6", changefreq: "yearly", lastmod: day(i.published_at) })),
    ...magRows.map((i) => ({ loc: magHref(i), priority: "0.6", changefreq: "yearly", lastmod: day(i.magazine?.made_at || i.published_at) })),
  ];

  // Sheets of the Potatopedia app (31 Dec 2026): only released ones, so none before the launch.
  const sheets = await getSheets().catch(() => []);
  const sheetPages = sheets.length
    ? [{ loc: "/sheets", priority: "0.8", changefreq: "weekly" }, ...sheets.map(({ edition: e }) => ({ loc: sheetHref(e), priority: "0.75", changefreq: "weekly", lastmod: e.issue_date }))]
    : [];

  const allPages = [...staticPages, ...dynamicPages, ...companyPages, ...newsPages, ...sheetPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (p) => `  <url>
    <loc>${BASE}${p.loc}</loc>
    <lastmod>${p.lastmod || today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
