// A sheet's first page, small, for the front page and /prices (1 Jan 2027). Our own server draws it at 900 px and is far from many
// readers; here it is made 500 px wide at the first visit and stored with the site, a week at a time. A new sheet needs nothing.
import sharp from "sharp";
import { RACK } from "@/lib/sheets";

export const dynamic = "force-static";
export const revalidate = 604800;
export const generateStaticParams = () => [];            // none at build: a silent server never stops a build

export async function GET(_, { params }) {
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) return new Response("Not found", { status: 404 });
  const r = await fetch(`${RACK}/v1/editions/${id}/cover`, { signal: AbortSignal.timeout(8000) });
  // An error is not stored, so the next visit asks again; a sheet not released yet (404) counts as one, or its cover would stay away for a week.
  if (!r.ok) throw new Error(`cover ${id} answered ${r.status}`);
  const small = await sharp(Buffer.from(await r.arrayBuffer())).resize({ width: 500 }).webp({ quality: 76 }).toBuffer();
  return new Response(small, { headers: { "Content-Type": "image/webp", "X-Robots-Tag": "noindex" } });
}
