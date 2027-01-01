// Small copies of the app's library photographs for the front page:  node scripts/photos.mjs <folder of jpg files>
// A new photograph: run this again and add its name to PHOTOS in lib/live-prices.js. Until then it comes from the service.
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";
const from = process.argv[2], to = new URL("../public/photos/", import.meta.url).pathname;
mkdirSync(to, { recursive: true });
await Promise.all(readdirSync(from).filter((f) => f.endsWith(".jpg")).flatMap((f) => [[264, 70], [640, 66], [1000, 62]].map(([w, quality]) =>
  sharp(`${from}/${f}`).resize({ width: w }).webp({ quality }).toFile(`${to}${f.slice(0, -4)}-${w}.webp`))));
