// The app's look on every page (31 Dec 2026): white paper, ink bands, brass for labels, Source Serif 4 semibold + IBM Plex Sans,
// square corners, hairlines. Colours follow app/src/lib/theme.ts of the Potatopedia app: change both together.
// Tokens live on :root so inline styles anywhere can use var(--ink) etc. The reader can choose dark pages (html[data-theme="dark"]).
// Red and green are only for a price that falls or rises, and red for an error.

export const THEME_INIT = `try{var q=new URLSearchParams(location.search).get("theme");var t=q||localStorage.getItem("pp-read-theme");if(t==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}`;

export const PP_CSS = `
@font-face { font-family: "PP Serif"; src: url(/fonts/source-serif-4-600-latin.woff2) format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; size-adjust: 84%; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: "PP Serif"; src: url(/fonts/source-serif-4-600-latin-ext.woff2) format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; size-adjust: 84%; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: "PP Serif"; src: url(/fonts/source-serif-4-600-cyrillic.woff2) format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; size-adjust: 84%; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: "PP Serif"; src: url(/fonts/source-serif-4-600-greek.woff2) format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; size-adjust: 84%; unicode-range: U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF; }
@font-face { font-family: "PP Serif"; src: url(/fonts/source-serif-4-600-vietnamese.woff2) format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; size-adjust: 84%; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; } 
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-latin.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-latin-ext.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-cyrillic.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-cyrillic-ext.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F; }
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-greek.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF; }
@font-face { font-family: "IBM Plex Sans"; src: url(/fonts/ibm-plex-sans-vietnamese.woff2) format("woff2"); font-weight: 400 600; font-style: normal; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "IBM Plex Sans Fallback"; src: local("Arial"); ascent-override: 101.32%; descent-override: 27.18%; line-gap-override: 0%; size-adjust: 101.17%; }
:root { --hp-serif:"PP Serif"; --hp-sans:"IBM Plex Sans","IBM Plex Sans Fallback"; --bg:#FFFFFF; --paper:#F7F5F0; --card:#FFFFFF; --ink:#11110D; --ink2:#2B2A25; --mute:#5A5953; --mute2:#66655F; --mute3:#6F6E67;
  --line:#DCDAD3; --line2:#CFCCC3; --dash:#BBB8AE; --gold:#85601A; --gold-h:#11110D; --gold-soft:#F7F5F0; --gold-line:#D9C49A;
  --root:#C8993E; --panel:#11110D; --panel-ink:#FFFFFF; --panel-mute:#CFD2CB; --panel-gold:#C8993E; --panel-line:#33322D;
  --accent-bg:#11110D; --on-accent:#FFFFFF; --shadow:0 12px 32px rgba(17,17,13,.10); --red:#B23A2A; --up:#1F7A4D; --down:#B23A2A; }
:root[data-theme="dark"] { --bg:#11110D; --paper:#1B1B16; --card:#1B1B16; --ink:#FFFFFF; --ink2:#E4E5DF; --mute:#CFD2CB; --mute2:#B4B6AE; --mute3:#A9ABA3;
  --line:#33322D; --line2:#45443E; --dash:#5C5B54; --gold:#C8993E; --gold-h:#E5B95F; --gold-soft:#1B1B16; --gold-line:#6B5424;
  --root:#C8993E; --panel:#1B1B16; --accent-bg:#85601A; --shadow:none; --red:#E58B7C; --up:#6FC79A; --down:#E58B7C; color-scheme: dark; }
html { scroll-padding-top: 96px; }
body { background: var(--bg); color: var(--ink); }
.pp { font-family: var(--hp-sans), system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--ink); min-height: 100vh; overflow-x: clip; transition: background .5s ease, color .5s ease; }
.pp ::selection { background: rgba(133,96,26,.28); }
.pp h1, .pp h2 { font-family: var(--hp-serif), Georgia, serif !important; font-weight: 600 !important; letter-spacing: -.005em !important; }
.pp em.g, .pp .g-em { font-style: normal; color: inherit; }
.pp a.gl, .pp .gl { color: var(--gold); text-decoration: none; font-weight: 500; }
.pp a.gl:hover { color: var(--gold-h); }
.pp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.pp .arr { display: inline-block; transition: transform .2s ease; }
.pp a:hover .arr { transform: translateX(4px); }
@keyframes ppRise { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
@keyframes ppRoot { from { stroke-dashoffset: 400 } to { stroke-dashoffset: 0 } }
@keyframes ppDraw { from { stroke-dashoffset: 1400 } to { stroke-dashoffset: 0 } }
@keyframes ppFade { from { opacity: 0 } to { opacity: 1 } }
.rise { animation: ppRise .9s ease-out both; }

h1 em, h2 em, h3 em { font-style: normal !important; }
/* ── Header: ink in both themes ── */
.pn { position: sticky; top: 0; z-index: 100; background: #11110D; color: #fff; border-bottom: 1px solid #33322D; }
.pn-in { max-width: 1240px; margin: 0 auto; padding: 0 32px; min-height: 72px; box-sizing: border-box; display: flex; align-items: center; gap: 24px; }
.pn-logo { display: flex; align-items: center; flex: none; min-height: 44px; }
.pn-logo img { display: block; height: 31px; width: auto; }
.pn-links { flex: 1; display: flex; justify-content: center; gap: 20px; font-size: 15px; white-space: nowrap; }
.pn-links a { display: inline-flex; align-items: center; min-height: 44px; color: #fff; text-decoration: none; font-weight: 500; border-bottom: 2px solid transparent; }
.pn-links a:hover { border-bottom-color: #6B6A63; }
.pn-links a.is-on { border-bottom-color: #C8993E; }
.pn-right { margin-left: auto; display: flex; gap: 8px; align-items: center; }
.pn-ask { display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 0 20px; border: 1px solid #C8993E; border-radius: 3px; color: #fff; font-size: 15px; font-weight: 600; text-decoration: none; }
.pn-ask:hover { background: #C8993E; color: #11110D; }
.pn-burger { flex: none; width: 44px; height: 44px; margin-right: -10px; border: 0; background: transparent; color: #fff; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.pn a:focus-visible, .pn button:focus-visible, .pf a:focus-visible, .pf button:focus-visible { outline: 2px solid #C8993E; outline-offset: 3px; }
.pn-panel { position: absolute; left: 0; right: 0; background: #11110D; border-top: 1px solid #33322D; border-bottom: 1px solid #33322D; max-height: calc(100vh - 73px); overflow-y: auto; }
.pn-panel-in { max-width: 1240px; margin: 0 auto; padding: 26px 32px 34px; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 32px; }
.pn-k { margin: 0 0 6px; font-size: 12px; letter-spacing: .09em; text-transform: uppercase; font-weight: 600; color: #C8993E; }
.pn-panel a { display: flex; align-items: center; min-height: 44px; color: #fff; text-decoration: none; font-size: 16px; font-weight: 500; }
.pn-panel a:hover, .pn-panel a.is-on { color: #E5B95F; }
@media (max-width: 1139px) { .pn-links { display: none; } }
@media (max-width: 760px) { .pn-in { padding: 0 20px; min-height: 64px; } .pn-logo img { height: 28px; } .pn-panel { max-height: calc(100vh - 65px); } .pn-panel-in { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 22px 20px 32px; } }
.ed-prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 120; pointer-events: none; background: transparent; }
.ed-prog span { display: block; height: 2px; background: var(--gold); transform-origin: left; }

/* ── Footer: ink in both themes ── */
.pf { background: #11110D; color: #CFD2CB; border-top: 1px solid #33322D; padding: 52px 32px 36px; font-size: 15px; }
.pf-in { max-width: 1240px; margin: 0 auto; }
.pf-top { display: grid; grid-template-columns: 1.5fr repeat(5, minmax(0, 1fr)); gap: 32px 24px; }
.pf-logo img { display: block; height: 28px; width: auto; }
.pf-about { margin: 14px 0 0; max-width: 250px; line-height: 1.5; font-size: 14.5px; }
.pf-k { margin: 0 0 6px; font-size: 12px; letter-spacing: .09em; text-transform: uppercase; font-weight: 600; color: #C8993E; }
.pf-col { display: grid; align-content: start; min-width: 0; }
.pf-col a { display: flex; align-items: center; min-height: 36px; color: #fff; text-decoration: none; overflow-wrap: anywhere; }
.pf-col a[href^="mailto"] { font-size: 13.5px; letter-spacing: -.01em; }
.pf-col a:hover { text-decoration: underline; text-decoration-color: #C8993E; text-underline-offset: 5px; }
.pf-bot { margin-top: 36px; padding-top: 18px; border-top: 1px solid #33322D; display: flex; flex-wrap: wrap; gap: 6px 28px; align-items: center; font-size: 13.5px; }
.pf-bot span:last-child { margin-left: auto; }
.pf-theme { min-height: 44px; border: 0; padding: 0; background: transparent; color: #fff; font: inherit; text-decoration: underline; text-decoration-color: #C8993E; text-underline-offset: 5px; cursor: pointer; }

/* ── Shared pieces ── */
.k { margin: 0 0 12px; font-size: 12px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); font-weight: 600; }
.k-mute { color: var(--mute3); }
.eyebrow { margin: 0 0 16px; font-weight: 600; font-size: 12.5px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); }
.eyebrow a { color: var(--gold); text-decoration: none; }
.crumb { margin: 0 0 14px; font-size: 13px; color: var(--mute2); }
.crumb a { color: var(--gold); text-decoration: none; }
.crumb span[aria-hidden] { margin: 0 8px; color: var(--mute3); }
.panel { border-radius: 3px; background: var(--panel); color: var(--panel-ink); padding: 26px; border: 1px solid var(--panel-line); }
.panel .k { color: var(--panel-gold); }
.panel-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 28px; line-height: 1.1; }
.panel-s { margin: 10px 0 16px; font-size: 14px; line-height: 1.6; color: var(--panel-mute); }
.slot { display: block; border-radius: 3px; border: 1px dashed var(--dash); padding: 22px; text-decoration: none; color: var(--ink) !important; transition: border-color .2s; }
.slot:hover { border-color: var(--gold); }
.slot-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 24px; line-height: 1.15; }
.slot-s { margin: 6px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--mute); }
.card { display: block; background: var(--card); border: 1px solid var(--line); border-radius: 3px; padding: 20px; text-decoration: none; color: var(--ink) !important; transition: border-color .2s, transform .2s; }
a.card:hover { border-color: var(--gold-line); transform: translateY(-2px); }
.card-k { font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); }
.card-t { display: block; margin-top: 8px; font-family: var(--hp-serif), Georgia, serif; font-size: 22px; line-height: 1.15; }
.card-s { display: block; margin-top: 8px; font-size: 13.5px; line-height: 1.55; color: var(--mute); }
.band { background: var(--paper); padding: 56px 32px; transition: background .5s ease; }
.band-in { max-width: 1040px; margin: 0 auto; }
.band-h { margin: 0 0 18px; font-family: var(--hp-serif), Georgia, serif; font-size: 34px; font-weight: 400; }
.grid-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
body.pp-sans { font-family: var(--hp-sans), system-ui, sans-serif; }
.figs { margin: 36px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--line2); border-bottom: 1px solid var(--line2); }
.figs li { padding: 22px 16px 22px 0; }
.fig-n { display: block; font-family: var(--hp-serif), Georgia, serif; font-size: 42px; line-height: 1.05; color: var(--ink); }
.fig-l { display: block; margin-top: 4px; font-size: 11.5px; letter-spacing: .09em; text-transform: uppercase; color: var(--mute2); line-height: 1.5; }
/* the main button; its old name stays because pages use it */
.btn-red { border: 0; border-radius: 3px; background: var(--accent-bg); color: #fff; font: inherit; font-weight: 500; font-size: 15px; padding: 0 22px; min-height: 48px; cursor: pointer; }
.btn-red:hover { background: #3A3932; }
.btn-line { display: inline-block; border: 1px solid var(--line2); border-radius: 3px; padding: 10px 18px; font-size: 14px; color: var(--ink) !important; text-decoration: none; transition: border-color .2s; }
.btn-line:hover { border-color: var(--gold); }

/* Ask a follow-up */
.ask { margin-top: 40px; border-radius: 3px; background: var(--panel); color: var(--panel-ink); padding: 24px 26px; display: flex; gap: 16px 20px; align-items: center; flex-wrap: wrap; border: 1px solid var(--panel-line); }
.ask-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 24px; }
.ask-s { margin: 4px 0 0; font-size: 14px; color: var(--panel-mute); line-height: 1.5; }
.ask-f { flex: 1.2; min-width: 240px; display: flex; gap: 8px; }
.ask-f input { flex: 1; min-width: 0; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); border-radius: 3px; padding: 13px 14px; font: inherit; font-size: 15px; color: #FFFFFF; outline: 0; }
.ask-f input::placeholder { color: #A9ABA3; }
.ask-f input:focus { border-color: #C8993E; }

/* Sources with roots */
.src { margin-top: 48px; }
.src-roots { display: block; width: 100%; height: 60px; overflow: visible; }
.src-root { fill: none; stroke: var(--root); stroke-width: 1.5; stroke-dasharray: 400; animation: ppRoot 2s ease-out .4s both; }
.src-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.src-card { background: var(--card); border: 1px solid var(--line); border-radius: 3px; padding: 14px; }
.src-n { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 20px; line-height: 1.15; }
.src-m { margin: 4px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--mute2); }
.src-list { margin: 18px 0 0; padding: 0 0 0 18px; font-size: 13px; line-height: 1.6; color: var(--mute2); }
.src-list li { padding: 3px 0; }
.src details summary { cursor: pointer; font-size: 13px; color: var(--gold); margin-top: 14px; }

/* ── Editorial template (blog post, knowledge, answers) ── */
.ed { max-width: 1200px; margin: 0 auto; padding: 64px 32px 40px; }
.ed-head { max-width: 780px; margin: 0 auto; text-align: center; }
.ed-h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: clamp(40px, 5.4vw, 64px); line-height: 1.03; letter-spacing: -.015em !important; color: var(--ink); }
.ed-h1 em { font-style: normal; color: inherit; }
.ed-dek { margin: 22px auto 0; max-width: 640px; font-size: 19px; line-height: 1.6; color: var(--mute); font-weight: 300; }
.ed-by { margin: 26px 0 0; font-size: 13.5px; color: var(--mute2); }
.ed-by .dot { margin: 0 8px; }
.ed-fig { margin: 48px auto 0; max-width: 1040px; }
.ed-fig img { display: block; width: 100%; height: auto; max-height: 640px; object-fit: cover; border-radius: 3px; border: 1px solid var(--line); }
.ed-fig figcaption { margin-top: 10px; font-size: 12.5px; color: var(--mute3); text-align: center; }
.ed-cols { margin: 56px auto 0; max-width: 1040px; display: flex; gap: 64px; align-items: flex-start; }
.ed-cols.solo { max-width: 680px; }
.ed-toc { width: 220px; flex: none; position: sticky; top: 100px; }
.ed-toc-k { margin: 0 0 14px; font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: var(--mute3); }
.ed-toc nav a, .ed-tocm nav a { display: block; padding: 8px 0 8px 14px; border-left: 2px solid var(--line); color: var(--mute2); text-decoration: none; font-size: 14px; line-height: 1.4; transition: color .2s, border-color .2s; }
.ed-toc nav a:hover, .ed-tocm nav a:hover { color: var(--ink); }
.ed-toc nav a.is-on, .ed-tocm nav a.is-on { border-left-color: var(--gold); color: var(--ink); }
.ed-tocm { display: none; margin: 0 0 32px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 14px 0; }
.ed-tocm summary { cursor: pointer; list-style: none; font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: var(--mute2); display: flex; justify-content: space-between; }
.ed-tocm summary::-webkit-details-marker { display: none; }
.ed-tocm nav { margin-top: 12px; }
.ed-share { margin-top: 24px; display: flex; gap: 8px; flex-wrap: wrap; }
.ed-chip { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--line2); border-radius: 3px; padding: 7px 12px; font: inherit; font-size: 12.5px; color: var(--ink) !important; background: transparent; cursor: pointer; text-decoration: none; transition: border-color .2s; }
.ed-chip:hover { border-color: var(--gold); }
.ed-main { flex: 1; min-width: 0; max-width: 680px; }
.ed-take { border-top: 2px solid var(--gold); border-bottom: 1px solid var(--line); padding: 22px 0; margin: 0 0 36px; }
.ed-take ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
.ed-take li { font-size: 16px; line-height: 1.6; color: var(--ink2); padding-left: 18px; position: relative; }
.ed-take li::before { content: ""; position: absolute; left: 0; top: .72em; width: 6px; height: 1px; background: var(--gold); }
.ed-p { margin: 0 0 22px; font-size: 19px; line-height: 1.75; color: var(--ink2); }
.ed-drop::first-letter { float: left; font-family: var(--hp-serif), Georgia, serif; font-size: 76px; line-height: .8; padding: 6px 10px 0 0; color: var(--gold); }
.ed-h2 { margin: 44px 0 14px; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: 36px; line-height: 1.1; color: var(--ink); }
.ed-links { margin: 32px 0; border-top: 1px solid var(--gold-line); border-bottom: 1px solid var(--gold-line); padding: 18px 0; }
.ed-links a { display: block; padding: 6px 0; color: var(--gold); text-decoration: none; font-size: 15.5px; line-height: 1.5; }
.ed-links a:hover { color: var(--gold-h); }
.ed-author { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--line); display: flex; gap: 14px; align-items: flex-start; }
.ed-mono { flex: none; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--gold-line); color: var(--gold); display: flex; align-items: center; justify-content: center; font-family: var(--hp-serif), Georgia, serif; font-size: 22px; }
.ed-author-n { margin: 0 0 2px; font-size: 14px; font-weight: 500; color: var(--ink); }
.ed-author-s { margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--mute); }

/* ── Dossier template (variety, country) ── */
.dz-top { max-width: 1200px; margin: 0 auto; padding: 48px 32px 0; }
.dz-hero { display: flex; gap: 48px; align-items: flex-end; }
.dz-h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: clamp(56px, 8.4vw, 104px); line-height: .95; letter-spacing: -.02em !important; color: var(--ink); overflow-wrap: anywhere; }
.dz-h1 em { font-style: normal; color: inherit; }
.dz-lede { margin: 20px 0 0; max-width: 680px; font-size: 19px; line-height: 1.6; color: var(--mute); font-weight: 300; }
.dz-body { max-width: 1200px; margin: 0 auto; padding: 48px 32px; }
.dz-cols { display: flex; gap: 56px; align-items: flex-start; }
.dz-main { flex: 1.5; min-width: 0; }
.dz-aside { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px; position: sticky; top: 96px; }
.dz-h2 { margin: 0 0 16px; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: 36px; line-height: 1.1; color: var(--ink); }
.dz-h2-row { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.dz-h2-note { font-size: 13px; color: var(--mute2); }
.dz-sec { margin-top: 44px; }
.dz-table { width: 100%; border-collapse: collapse; font-size: 15.5px; }
.dz-table th[scope="row"] { text-align: left; font-weight: 400; color: var(--mute2); padding: 14px 16px 14px 0; border-top: 1px solid var(--line); width: 38%; vertical-align: top; }
.dz-table td { padding: 14px 0; border-top: 1px solid var(--line); color: var(--ink); vertical-align: top; }
.dz-table tr:last-child th, .dz-table tr:last-child td { border-bottom: 1px solid var(--line); }
.dz-table thead th { font-size: 11.5px; letter-spacing: .09em; text-transform: uppercase; color: var(--mute2); font-weight: 500; text-align: left; padding: 10px 0; }
.dz-na { color: var(--mute2) !important; }
.dz-rivals { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.dz-rival-n { font-family: var(--hp-serif), Georgia, serif; font-size: 24px; line-height: 1.1; }
.dz-rival-m { display: block; margin-top: 4px; font-size: 13px; color: var(--mute2); }
.dz-prose p { margin: 0 0 16px; font-size: 17px; line-height: 1.75; color: var(--ink2); }
.dz-prose a { color: var(--gold) !important; }
.dz-faq details { border-top: 1px solid var(--line); padding: 16px 0; }
.dz-faq details:last-child { border-bottom: 1px solid var(--line); }
.dz-faq summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px; font-family: var(--hp-serif), Georgia, serif; font-size: 22px; line-height: 1.25; color: var(--ink); }
.dz-faq summary::-webkit-details-marker { display: none; }
.dz-faq summary span:last-child { font-family: var(--hp-sans), sans-serif; color: var(--gold); font-size: 18px; }
.dz-faq p { margin: 10px 0 0; font-size: 15.5px; line-height: 1.7; color: var(--mute); }
.dz-srcband { background: var(--paper); padding: 40px 32px; transition: background .5s ease; }
.dz-srcband-in { max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 10px 28px; font-size: 13.5px; line-height: 1.6; color: var(--mute); }
.dz-srcband-in .k { width: 100%; margin: 0; }
.dz-chart { display: block; width: 100%; height: auto; margin-top: 18px; overflow: visible; }
.dz-grid line { stroke: var(--line); stroke-width: 1; }
.dz-axis { font-family: var(--hp-sans), sans-serif; font-size: 11px; fill: var(--mute3); }
.dz-yr { font-family: var(--hp-sans), sans-serif; font-size: 11.5px; fill: var(--mute); }
.dz-line { fill: none; stroke: var(--gold); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 1400; animation: ppDraw 2.2s ease-out .3s both; }
.dz-area { fill: var(--gold); fill-opacity: .12; animation: ppFade 1.2s ease-out 1.6s both; }
.dz-dot { fill: var(--bg); stroke: var(--gold); stroke-width: 2; }
.dz-dot.peak { fill: var(--gold); }
.dz-peak { font-family: var(--hp-sans), sans-serif; font-size: 12px; fill: var(--ink); }
.dz-list { margin: 0; padding: 0; list-style: none; }
.dz-list a { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); font-size: 14.5px; text-decoration: none; color: var(--ink) !important; }
.dz-list a:hover { color: var(--gold) !important; }
.dz-legacy { border-top: 1px solid var(--line); }
/* The dossier header now carries the name, rank and figures: hide the old per-country banners' duplicate
   flag/name/tagline and breadcrumb, keep the PDF button and the old descriptive title. */
.dz-legacy .pp-india-banner-row > div:first-child { display: none; }
.dz-legacy .pp-india-banner-row { justify-content: flex-end !important; padding-bottom: 14px !important; }
.dz-legacy .pp-india-banner { border-bottom: 0 !important; }
.dz-legacy .pp-cp-hero > div > div:first-child { display: none; }

/* ── Magazine (blog index) ── */
.mg-mast { max-width: 1200px; margin: 0 auto; padding: 56px 32px 24px; border-bottom: 1px solid var(--ink); }
.mg-mast-row { display: flex; gap: 40px; align-items: flex-end; justify-content: space-between; }
.mg-h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: clamp(56px, 8vw, 96px); line-height: .92; letter-spacing: -.02em !important; color: var(--ink); }
.mg-h1 em { font-style: normal; color: inherit; }
.mg-dek { margin: 0; max-width: 360px; font-size: 16px; line-height: 1.6; color: var(--mute); font-weight: 300; }
.mg-cats { margin-top: 28px; display: flex; gap: 8px 22px; flex-wrap: wrap; font-size: 13.5px; }
.mg-cats a { color: var(--mute); text-decoration: none; }
.mg-cats a:hover, .mg-cats a.is-on { color: var(--ink); }
.mg-cats a.is-on { font-weight: 500; }
.mg-sec { max-width: 1200px; margin: 0 auto; padding: 40px 32px; }
.mg-lead-row { display: flex; gap: 48px; }
.mg-lead { flex: 1.4; text-decoration: none; color: var(--ink) !important; border-top: 2px solid var(--gold); padding-top: 22px; }
.mg-lead-img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 3px; margin: 0 0 20px; background: var(--line); }
.mg-story-img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 3px; margin: 0 0 14px; background: var(--line); }
.mg-lead-k { margin: 0 0 10px; font-size: 11.5px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); }
.mg-lead-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: clamp(34px, 4vw, 52px); line-height: 1.04; }
.mg-lead-s { margin: 16px 0 0; font-size: 17px; line-height: 1.6; color: var(--mute); font-weight: 300; }
.mg-lead-take { margin: 22px 0 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.mg-lead-take li { padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 14.5px; line-height: 1.55; color: var(--ink2); }
.mg-latest { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.mg-row { text-decoration: none; color: var(--ink) !important; padding: 18px 0; border-bottom: 1px solid var(--line); display: block; }
.mg-row:last-child { border-bottom: 0; }
.mg-row-k { font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); }
.mg-row-t { display: block; margin-top: 6px; font-family: var(--hp-serif), Georgia, serif; font-size: 24px; line-height: 1.15; }
.mg-row:hover .mg-row-t, .mg-lead:hover .mg-lead-t, .mg-story:hover .mg-story-t { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
.mg-news { background: var(--panel); color: var(--panel-ink); }
.mg-news-in { max-width: 1200px; margin: 0 auto; padding: 36px 32px; display: flex; gap: 24px 40px; align-items: center; }
.mg-news-t { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-size: 30px; }
.mg-news-s { margin: 4px 0 0; font-size: 14px; color: var(--panel-mute); }
.mg-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px 28px; }
.mg-story { text-decoration: none; color: var(--ink) !important; border-top: 1px solid var(--line2); padding-top: 16px; display: block; }
.mg-story-k { margin: 0 0 6px; font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: var(--gold); }
.mg-story-t { font-family: var(--hp-serif), Georgia, serif; font-size: 25px; line-height: 1.15; }
.mg-story-s { margin: 8px 0 0; font-size: 14px; line-height: 1.55; color: var(--mute); }
.mg-story-m { margin: 10px 0 0; font-size: 12px; color: var(--mute3); }
.mg-slot { border: 1px dashed var(--dash); border-radius: 3px; padding: 18px; text-decoration: none; color: var(--ink) !important; display: block; }
.mg-sec-h { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 0 0 18px; }
.mg-sec-h h2 { margin: 0; font-size: 34px; color: var(--ink); }

/* ── Index pages (varieties, countries, knowledge, answers) ── */
.ix-hero { max-width: 1200px; margin: 0 auto; padding: 56px 32px 44px; }
.ix-row { display: flex; gap: 40px; align-items: flex-end; justify-content: space-between; }
.ix-h1 { margin: 0; font-family: var(--hp-serif), Georgia, serif; font-weight: 400; font-size: clamp(48px, 7vw, 88px); line-height: .95; letter-spacing: -.02em !important; color: var(--ink); }
.ix-h1 em { font-style: normal; color: inherit; }
.ix-dek { margin: 0; max-width: 420px; font-size: 16.5px; line-height: 1.65; color: var(--mute); font-weight: 300; }
.ix-dek a { color: var(--gold); text-decoration: none; }
.ix-sec { max-width: 1200px; margin: 0 auto; padding: 40px 32px; }
.ix-sec-h { margin: 0 0 18px; font-size: 34px; color: var(--ink); }

/* ── Legacy content restyle (hand-built knowledge and country pages) ── */
.pp-legacy h1 { font-size: clamp(36px, 5vw, 52px) !important; line-height: 1.05 !important; }
.pp-legacy h2 { line-height: 1.15 !important; }
.pp-legacy h3 { color: var(--ink); }
.pp-legacy table { border-color: var(--line); }
.pp-legacy td, .pp-legacy th { border-color: var(--line) !important; }
.pp-legacy summary { color: var(--ink); }

@media (prefers-reduced-motion: reduce) { .rise, .src-root, .dz-line, .dz-area { animation: none !important; } .pp * { transition: none !important; } }
@media (max-width: 900px) {
  .pf-top { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .pf-top > div:first-child { grid-column: 1 / -1; }
  .ed-cols, .dz-cols, .dz-hero, .mg-lead-row, .mg-mast-row, .mg-news-in, .ix-row { flex-direction: column; align-items: stretch; }
  .ed-toc { display: none; }
  .ed-tocm { display: block; }
  .dz-aside { position: static; }
  .figs { grid-template-columns: 1fr 1fr; }
  .mg-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .pf { padding: 40px 20px 32px; }
  .pf-top { grid-template-columns: 1fr 1fr; gap: 28px 20px; }
  .pf-bot span:last-child { margin-left: 0; }
  .ed { padding: 40px 20px 32px; }
  .ed-h1 { font-size: 40px; }
  .ed-dek { font-size: 17px; }
  .ed-cols { margin-top: 36px; }
  .ed-p { font-size: 17.5px; line-height: 1.72; }
  .ed-drop::first-letter { font-size: 64px; }
  .ed-h2 { font-size: 30px; }
  .src-grid { grid-template-columns: 1fr; }
  .band { padding: 44px 20px; }
  .band-h { font-size: 30px; }
  .ask { padding: 20px; }
  .ask-f { min-width: 0; flex-basis: 100%; }
  .dz-top { padding: 32px 20px 0; }
  .dz-body { padding: 36px 20px; }
  .dz-h2 { font-size: 30px; }
  .dz-srcband { padding: 32px 20px; }
  .fig-n { font-size: 32px; }
  .figs li { padding: 18px 10px 18px 0; }
  .mg-mast { padding: 36px 20px 20px; }
  .mg-sec { padding: 32px 20px; }
  .mg-news-in { padding: 32px 20px; }
  .mg-grid { grid-template-columns: 1fr; }
  .mg-row-t { font-size: 22px; }
  .ix-hero { padding: 36px 20px 28px; }
  .ix-sec { padding: 32px 20px; }
}
`;
