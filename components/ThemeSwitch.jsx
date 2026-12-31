"use client";

import { useEffect, useState } from "react";

// Light or dark page (7 Nov 2026; since 31 Dec 2026 a quiet line in the footer instead of the floating red button).
// Sets data-theme on <html> and remembers the choice under the key the reading pages always used.
export default function ThemeSwitch() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("pp-read-theme", next);
    } catch {}
    setDark(!dark);
  };
  return <button type="button" className="pf-theme" onClick={flip}>{dark ? "Light pages" : "Dark pages"}</button>;
}
