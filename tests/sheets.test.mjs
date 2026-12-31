// node --test tests/   (no packages needed)
import test from "node:test";
import assert from "node:assert/strict";
import { arrange, pageSlug, period, freePages, pagesLine, allIssues, SHELVES } from "../lib/sheets.js";

const e = (id, slug, title, issue_date, more = {}) => ({ id, shelf: "Trade", slug, number: 1, issue_date, title, changed: ["A line."], free_pages: 2, pages: 3, ...more });
const nld = e(9, "country-nld-potato-trade-sheet", "Netherlands: Potato Trade Sheet", "2026-12-01");
const ind = e(4, "country-ind-potato-trade-sheet", "India: Potato Trade Sheet", "2026-12-01");
const india = e(1, "india-potato-price-sheet", "India Potato Price Sheet", "2026-12-26", { shelf: "Prices", free_pages: 1, pages: 2 });
const world = e(2, "world-potato-price-sheet", "World Potato Price Sheet", "2026-12-14", { shelf: "Prices" });

test("the address of a sheet is made of its title and does not change with the issue", () => {
  assert.equal(pageSlug(nld), "netherlands-potato-trade-sheet");
  assert.equal(pageSlug({ ...nld, id: 40, number: 2, issue_date: "2027-01-01" }), "netherlands-potato-trade-sheet");
  assert.equal(pageSlug(world), "world-potato-price-sheet");
});

test("the period reads as it does on the sheet itself", () => {
  assert.equal(period(india), "26 December 2026");
  assert.equal(period(world), "Week of 14 December 2026");
  assert.equal(period(e(3, "fries-and-flakes-sheet", "Fries and Flakes Sheet", "2026-09-01")), "September 2026");
  assert.equal(period(nld), "December 2026");
});

test("no released sheet gives no sheets", () => assert.deepEqual(arrange([]), []));

test("India never stands first, whatever its date", () => {
  assert.deepEqual(arrange([india, world, ind, nld]).map((s) => s.edition.id), [2, 1, 9, 4]);
});

test("sheets of one day stand by name", () => {
  const c = (id, code, name) => e(id, `country-${code}-potato-trade-sheet`, `${name}: Potato Trade Sheet`, "2026-12-01");
  assert.deepEqual(arrange([c(18, "pol", "Poland"), ind, c(10, "bel", "Belgium"), nld]).map((s) => s.edition.id), [10, 9, 18, 4]);
});

test("one page a sheet: the newest issue, the older ones named under it", () => {
  const second = { ...world, id: 30, number: 2, issue_date: "2026-12-21" };
  const [s] = arrange([world, second]);
  assert.equal(s.edition.id, 30);
  assert.deepEqual(s.earlier.map((x) => x.number), [1]);
});

test("two issues of the same day: the later one is the newest", () => {
  assert.equal(arrange([world, { ...world, id: 31, number: 2 }])[0].edition.id, 31);
});

test("shelves this page does not know stay out", () => {
  assert.deepEqual(arrange([{ ...world, shelf: "Read" }, { ...world, shelf: "Odd" }]), []);
  assert.deepEqual(SHELVES, ["Prices", "Trade", "Reference"]);
});

test("only the free pages have a picture address, never the paid ones", () => {
  assert.deepEqual(freePages(world).map((p) => p.src.replace(/^https?:\/\/[^/]+/, "")), ["/v1/editions/2/free/1", "/v1/editions/2/free/2"]);
  assert.ok(!JSON.stringify(freePages(world)).includes("/full"));
});

test("the line about the pages", () => {
  assert.equal(pagesLine(world), "3 pages, the first 2 free to read here");
  assert.equal(pagesLine(india), "2 pages, the first one free to read here");
  assert.equal(pagesLine({ ...india, pages: 1 }), "1 page, free to read here");
});

test("all issues are fetched, page after page", async () => {
  const many = Array.from({ length: 70 }, (_, i) => e(70 - i, `s-${i}`, `S ${i}`, "2026-12-01"));
  const asked = [];
  const got = await allIssues(async (path) => {
    asked.push(path);
    const before = Number(new URL("http://x" + path).searchParams.get("before") || 1e9);
    return { editions: many.filter((x) => x.id < before).slice(0, 50) };
  });
  assert.equal(got.length, 70);
  assert.deepEqual(asked, ["/v1/editions?limit=50", "/v1/editions?limit=50&before=21"]);
});
