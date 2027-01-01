import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { PP_CSS } from "../lib/theme.js";
// 1 Jan 2027: a build failed because Google's font server did not answer. Letters are our own files from now on.
test("no page or part asks Google for letters while building", () => {
  const hits = execSync("git grep -lE \"from ['\\\"]next/font/google\" -- app lib components || true").toString().trim();
  assert.equal(hits, "");
});
test("every letter file the style names is in the repo, and both families are there", () => {
  const files = [...PP_CSS.matchAll(/url\((\/fonts\/[^)]+)\)/g)].map((m) => m[1]);
  assert.ok(files.filter((f) => f.includes("ibm-plex-sans")).length >= 6);
  for (const f of files) assert.ok(existsSync("public" + f), f);
  assert.match(PP_CSS, /--hp-sans:\s*"IBM Plex Sans"/);
});
test("the letter files fetched early are real files", () => {
  const early = [...readFileSync("app/layout.jsx", "utf8").matchAll(/href="(\/fonts\/[^"]+)"/g)].map((m) => m[1]);
  assert.equal(early.length, 2);
  for (const f of early) assert.ok(existsSync("public" + f), f);
});
