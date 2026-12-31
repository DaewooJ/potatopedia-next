import { test } from "node:test";
import assert from "node:assert/strict";
import { byPrice, changeOf, exporters, slideOf, slidesOf } from "../lib/live-prices.js";
const row = (market, value, tonnes, day = "2026-09-01", more = {}) => ({ market, name: market, kind: "customs_unit_value", basis: "export", day, tonnes, scaled: { value }, ...more });
test("exporters: largest first, slips, small parcels, old months and other kinds stay out, India never first", () => {
  const got = exporters([row("IND", 900, 90000), row("NLD", 820, 8000), row("LUX", 190, 1400), row("FIN", 700, 900), row("DEU", 980, 2000, "2025-11-01"), row("ZAF", 740, 3000, "2026-05-01"), row("BEL", 800, 5000, "2026-09-01", { basis: "import" })], "2026-12-31");
  assert.deepEqual(got.map((r) => r.market), ["NLD", "ZAF", "IND"]);
});
test("no rows, no list", () => assert.deepEqual(exporters([], "2026-12-31"), []));
test("the dearest market first, India never", () => assert.deepEqual(byPrice([{ market: "IND", value: 900 }, { market: "ESP", value: 5 }, { market: "AUT", value: 7 }]).map((m) => m.market), ["AUT", "ESP", "IND"]));
test("a change in words", () => assert.deepEqual([changeOf(null), changeOf(0), changeOf(-0.6), changeOf(7.2)], ["", "unchanged", "down 0.6%", "up 7.2%"]));
test("slides: an export price says so with its month, India never opens, unknown kinds are left out", () => {
  const p = { kind: "price", product: "ware", market: "IND", name: "India", price_kind: "market_quote", basis: "", value: 110, day: "2026-12-30", change: -0.6, photo: "a" };
  const f = { ...p, product: "flakes", market: "BEL", name: "Belgium", price_kind: "customs_unit_value", basis: "export", value: 1628, day: "2026-09-01", change: null };
  const got = slidesOf({ slides: [p, { kind: "new" }, f] });
  assert.deepEqual(got.map((s) => [s.label, s.title, s.line]), [["Export price", "Potato flakes, Belgium", "September 2026"], ["Market price", "India", "30 December, down 0.6% on the week"]]);
  assert.equal(slideOf({ kind: "event", photo: "a", event: { name: "Show", start: "2027-01-05", end: "2027-01-07", when: null, city: "Denver" } }).line, "5 to 7 January, Denver");
});
