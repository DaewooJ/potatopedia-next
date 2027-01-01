/** @type {import('next').NextConfig} */
const nextConfig = {
  // next/image (first used on the /blog front page, 7 Nov 2026): fewer widths = shorter srcset strings in the HTML.
  images: { deviceSizes: [640, 828, 1080, 1440, 1920], imageSizes: [96, 192, 320, 480], minimumCacheTTL: 2678400 }, // 31-day image cache (Vercel bill cut, 19 Nov 2026)
  // Issue previews (WhatsApp approval links, dry runs included) are never indexed or cached by proxies.
  async headers() {
    return [{ source: "/issues/preview/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  // Potato Processing Weekly magazine flipbooks (2 Dec 2026): built and published by digimagz
  // issues/potato-processing-weekly/tools/flip.py + flip_publish.py to the static Vercel project ppw-flipbook, served here so
  // readers, links and search credit stay on potatopedia.com. Languages live in sub-folders (/es, /pt, /fr, /zh, /hi, /ru, /ar).
  async rewrites() {
    const F = "https://ppw-flipbook.vercel.app";
    return [
      { source: "/read/potato-processing-weekly", destination: `${F}/index.html` },
      { source: "/read/potato-processing-weekly/:slug(issue-[0-9-]+)", destination: `${F}/:slug/index.html` },
      { source: "/read/potato-processing-weekly/:slug(issue-[0-9-]+)/:lang(hi|es|pt|fr|ru|zh|ar)", destination: `${F}/:slug/:lang/index.html` },
      { source: "/read/potato-processing-weekly/:path*", destination: `${F}/:path*` },
    ];
  },
  async redirects() {
    return [
      // One canonical host (7 Nov 2026): potatopedia.com served a full duplicate of the site and Google indexed both.
      // Every bare-domain URL now 308-redirects to the same path on www.
      { source: "/:path*", has: [{ type: "host", value: "potatopedia.com" }], destination: "https://www.potatopedia.com/:path*", permanent: true },
      // GSC coverage fixes (7 Nov 2026): old/broken URLs → best live page (permanent)
      { source: "/answers/potatoes-and-diabetes", destination: "/blog/potatoes-and-diabetes", permanent: true },
      { source: "/varieties/norkotah", destination: "/varieties/russet-norkotah", permanent: true },
      { source: "/varieties/kufri-lalit", destination: "/knowledge/kufri-potato-varieties-india", permanent: true },
      { source: "/varieties/kufri-chipbharat-1", destination: "/knowledge/kufri-potato-varieties-india", permanent: true },
      { source: "/country/european-union", destination: "/countries", permanent: true },
      { source: "/knowledge/potato-nutrition", destination: "/knowledge/potato-nutrition-facts", permanent: true },
      { source: "/knowledge/potato-starch-industry", destination: "/knowledge/potato-processing-industry", permanent: true },
      { source: "/knowledge/potato-dry-matter", destination: "/knowledge/how-potatoes-are-processed", permanent: true },
      { source: "/knowledge/digital-trading-platforms-potato", destination: "/knowledge/global-potato-trade", permanent: true },
      { source: "/&", destination: "/", permanent: true },
      { source: "/$", destination: "/", permanent: true },
      // /support (donation page) became /advertise on 7 Nov 2026
      { source: "/support", destination: "/advertise", permanent: true },
      { source: "/answers/largest-potato-exporters", destination: "/answers/top-potato-exporting-countries", permanent: true },
      { source: "/answers/fertilizer-for-potato-size", destination: "/answers/best-fertilizer-for-potatoes", permanent: true },
      { source: "/answers/best-potatoes-in-the-world", destination: "/answers/best-quality-potatoes-by-country", permanent: true },
      { source: "/knowledge/potato-disease-identification", destination: "/knowledge/potato-diseases-pests", permanent: true },
      // Newsletter hubs (13 Nov 2026, docs/newsletters/CONTRACT.md "Hubs"): no second page for a word that already ranks.
      { source: "/processing", destination: "/knowledge/how-potatoes-are-processed", permanent: true },
      { source: "/answers/certified-seed-potatoes", destination: "/seed-field/certified-seed-potatoes", permanent: true },
      // Issues live under /issues/<title>/<date>; the bare folders point at the newsletter pages.
      { source: "/issues", destination: "/newsletters", permanent: false },
      { source: "/issues/:newsletter(potato-processing-weekly|seed-potato-field|potato-prices-trade)", destination: "/newsletters/:newsletter", permanent: false },
    ];
  },
};

export default nextConfig;
