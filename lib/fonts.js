import { IBM_Plex_Sans } from "next/font/google";

// The app's letters (31 Dec 2026): Source Serif 4 semibold for headlines and figures, IBM Plex Sans for the rest.
// --hp-sans comes from here. The serif is served from /public/fonts and declared in lib/theme.js as "PP Serif": its @font-face
// carries size-adjust, so every headline on the site keeps the room it had with the narrower letter used before.
export const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--hp-sans" });
