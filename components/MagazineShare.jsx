"use client";

import { useEffect, useState } from "react";

// Share bar for magazine titles and editions (4 Dec 2026). Only opens the reader's own app (WhatsApp, LinkedIn, mail,
// clipboard, the phone's share sheet): nothing is sent from our numbers. No third-party share scripts.
// GA4 events (gtag is in app/layout.jsx): magazine_share {channel, title, issue}; magazine_flipbook_open via ReaderLink.
const UTM = (url, src) => `${url}${url.includes("?") ? "&" : "?"}utm_source=${src}&utm_medium=share&utm_campaign=magazine`;
const ev = (name, p) => { try { window.gtag?.("event", name, p); } catch {} };

const btn = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7, minWidth: 44, minHeight: 44, padding: "0 14px", borderRadius: 999, border: "1.5px solid var(--line2)", background: "var(--card)", color: "var(--ink)", fontSize: 14, fontWeight: 600, fontFamily: "inherit", textDecoration: "none", cursor: "pointer", boxSizing: "border-box" };

const I = {
  wa: <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm4.6 12.6c-.2.6-1.1 1.1-1.6 1.1-.4 0-.9.2-3-.7-2.5-1-4.1-3.6-4.2-3.8-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.6-.1 1.2Z" fill="currentColor" />,
  li: <path d="M5 3.5A1.8 1.8 0 1 1 5 7a1.8 1.8 0 0 1 0-3.5ZM3.4 8.6h3.2V20H3.4V8.6Zm5.3 0h3.1v1.6c.4-.8 1.5-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1V20h-3.2v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20H8.7V8.6Z" fill="currentColor" />,
  mail: <path d="M3.5 6h17v12h-17V6Zm0 0 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
  share: <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
};
const Icon = ({ k }) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>{I[k]}</svg>;

// url = the public page (absolute, never a private /api/report token link). title = magazine title, issue = "Issue 02" or "".
export default function MagazineShare({ url, title, issue = "", label = "Share", compact = false }) {
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  useEffect(() => { setNative(typeof navigator !== "undefined" && typeof navigator.share === "function"); }, []);

  const name = issue ? `${title}, ${issue}` : title;
  const track = (channel) => ev("magazine_share", { channel, title, issue: issue || "title" });
  const wa = `https://wa.me/?text=${encodeURIComponent(`${name}: free potato industry magazine. Read online or get the PDF: ${UTM(url, "whatsapp")}`)}`;
  const li = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(UTM(url, "linkedin"))}`;
  const mail = `mailto:?subject=${encodeURIComponent(`${issue ? `${title} ${issue}` : title} (free PDF)`)}&body=${encodeURIComponent(`A free potato industry magazine you may find useful. Read it online or get the PDF: ${UTM(url, "email")}`)}`;

  async function copy() {
    track("copy");
    try { await navigator.clipboard.writeText(UTM(url, "copy")); } catch {
      const t = document.createElement("textarea"); t.value = UTM(url, "copy"); document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {} t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  }
  async function share() {
    track("native");
    try { await navigator.share({ title: name, text: `${name}: free potato industry magazine.`, url: UTM(url, "native") }); } catch {}
  }

  return (
    <div role="group" aria-label={`Share ${name}`} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
      {label && <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--mute2)", marginRight: 2 }}>{label}</span>}
      {native && <button type="button" onClick={share} style={btn} aria-label={`Share ${name}`}><Icon k="share" />{compact ? null : "Share"}</button>}
      <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp")} style={btn} aria-label={`Share ${name} on WhatsApp`}><Icon k="wa" />{compact ? null : "WhatsApp"}</a>
      <a href={li} target="_blank" rel="noopener noreferrer" onClick={() => track("linkedin")} style={btn} aria-label={`Share ${name} on LinkedIn`}><Icon k="li" />{compact ? null : "LinkedIn"}</a>
      <a href={mail} onClick={() => track("email")} style={btn} aria-label={`Share ${name} by email`}><Icon k="mail" />{compact ? null : "Email"}</a>
      <button type="button" onClick={copy} style={btn} aria-label={`Copy link to ${name}`}><Icon k="link" />{compact ? null : (copied ? "Link copied" : "Copy link")}</button>
      <span role="status" aria-live="polite" style={{ fontSize: 13, color: "var(--mute)" }}>{compact && copied ? "Link copied" : ""}</span>
    </div>
  );
}

// "Read full screen" link to the /read flipbook reader, counted as magazine_flipbook_open.
export function ReaderLink({ href, title, issue = "", style, children }) {
  return <a href={href} style={style} onClick={() => ev("magazine_flipbook_open", { title, issue: issue || "title" })}>{children}</a>;
}
