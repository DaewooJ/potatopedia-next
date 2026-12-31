"use client";

import { useEffect, useState } from "react";

// The products of /prices. Every table is in the page from the server; the buttons only choose which one is seen. /prices#fries opens fries.
export default function PriceTabs({ tabs, children }) {
  const [at, setAt] = useState(tabs[0][0]);
  useEffect(() => {
    const read = () => { const k = window.location.hash.slice(1); if (tabs.some(([t]) => t === k)) setAt(k); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [tabs]);
  const pick = (k) => { setAt(k); window.history.replaceState(null, "", k === tabs[0][0] ? window.location.pathname : `#${k}`); };
  return (
    <div>
      <div className="pt-row" role="group" aria-label="Product">
        {tabs.map(([k, name]) => <button key={k} type="button" aria-pressed={k === at} onClick={() => pick(k)}>{name}</button>)}
      </div>
      {tabs.map(([k], i) => <div key={k} hidden={k !== at}>{children[i]}</div>)}
    </div>
  );
}
