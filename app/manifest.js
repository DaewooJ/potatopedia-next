// Web app manifest (31 Dec 2026: the app's potato flower on ink).
export default function manifest() {
  return {
    name: "Potatopedia",
    short_name: "Potatopedia",
    description: "The potato reference: sourced answers on production, prices, trade, varieties and companies.",
    start_url: "/",
    display: "standalone",
    background_color: "#11110D",
    theme_color: "#11110D",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
