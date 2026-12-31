"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DIRECTORY_PUBLIC } from "../lib/directory-flag";

// The app's header (31 Dec 2026): ink band, flower logo, quiet links; everything else is behind the menu button.
// "Get the app" takes the place of Ask here on the day both store links work, not before.
const LINKS = [
  { href: "/news", label: "News" },
  { href: "/prices", label: "Prices" },
  { href: "/sheets", label: "Sheets" },
  { href: "/countries", label: "Countries", match: ["/countries", "/country"] },
  { href: "/varieties", label: "Varieties" },
  { href: "/answers", label: "Answers" },
  ...(DIRECTORY_PUBLIC ? [{ href: "/companies", label: "Companies" }] : []),
  { href: "/machines", label: "Machines" },
  { href: "/magazines", label: "Magazines", match: ["/magazines", "/read"] },
];
const GROUPS = [
  ["Read", [LINKS[0], { href: "/sheets", label: "Sheets" }, { href: "/blog", label: "Blog" }, { href: "/magazines", label: "Magazines" }, { href: "/newsletters", label: "Newsletters" }, { href: "/events", label: "Events" }]],
  ["Look up", [{ href: "/prices", label: "Prices" }, { href: "/countries", label: "Countries", match: ["/countries", "/country"] }, { href: "/varieties", label: "Varieties" }, { href: "/diseases", label: "Diseases" }, { href: "/knowledge", label: "Knowledge" }, { href: "/answers", label: "Answers" }]],
  ["The industry", [...(DIRECTORY_PUBLIC ? [{ href: "/companies", label: "Companies" }] : []), { href: "/machines", label: "Machines" }, { href: "/market", label: "Market" }, { href: "/reports", label: "Market reports" }, { href: "/seed-field", label: "Seed potatoes" }]],
  ["Work with us", [{ href: "/for-companies", label: "For companies" }, { href: "/advertise", label: "Advertise" }, { href: "/contribute", label: "Write for us" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }]],
];
const X = <path d="M5 5l14 14M19 5L5 19" />;
const BARS = <path d="M3 8h18M3 16h18" />;
const icon = (d) => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{d}</svg>;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname() || "";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const on = (l) => (l.match || [l.href]).some((m) => pathname === m || pathname.startsWith(m + "/"));
  const item = (l) => <Link key={l.href} href={l.href} className={on(l) ? "is-on" : undefined} aria-current={on(l) ? "page" : undefined}>{l.label}</Link>;

  return (
    <header ref={ref} className="pn">
      <div className="pn-in">
        <Link href="/" className="pn-logo" aria-label="Potatopedia home">
          <img src="/brand/potatopedia-white.png" alt="Potatopedia" width={720} height={127} />
        </Link>
        <nav className="pn-links" aria-label="Main">{LINKS.map(item)}</nav>
        <div className="pn-right">
          <Link href="/ask" className="pn-ask">Ask</Link>
          <button type="button" className="pn-burger" aria-expanded={open} aria-controls="pn-panel" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            {icon(open ? X : BARS)}
          </button>
        </div>
      </div>
      {open && (
        <nav id="pn-panel" className="pn-panel" aria-label="Menu">
          <div className="pn-panel-in">
            {GROUPS.map(([t, links]) => (
              <div key={t}>
                <p className="pn-k">{t}</p>
                {links.map(item)}
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
