// The app's letters (31 Dec 2026): Source Serif 4 semibold for headlines and figures, IBM Plex Sans for the rest.
// Both are our own files in /public/fonts, declared in lib/theme.js (--hp-serif, --hp-sans). Until 1 Jan 2027 the sans came through
// next/font/google, and a build failed when Google did not answer. Both are under the SIL Open Font License.
// The serif's @font-face carries size-adjust, so every headline keeps the room it had with the narrower letter used before.
export const sans = { className: "pp-sans", variable: "pp-letters" };
