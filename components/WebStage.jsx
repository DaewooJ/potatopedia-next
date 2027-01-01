"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// The moving picture beside the Ask box: the same slides as the app's Rack. It turns by itself, stops under the
// pointer, with the keyboard inside it, on the pause button and for readers who asked for less movement; a finger turns it too.
export default function WebStage({ slides }) {
  const [at, setAt] = useState(0), [held, setHeld] = useState(false), [paused, setPaused] = useState(false);
  const from = useRef(null), swiped = useRef(false), n = slides.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (held || paused || n < 2) return;
    const id = setTimeout(() => setAt((i) => (i + 1) % n), 6000);
    return () => clearTimeout(id);
  }, [at, held, paused, n]);
  if (!n) return null;
  const go = (d) => setAt((i) => (i + d + n) % n);
  return (
    <section className="ws" aria-roledescription="carousel" aria-label="Prices, events and news" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      onTouchStart={(e) => { from.current = [e.touches[0].clientX, e.touches[0].clientY]; swiped.current = false; }}
      onTouchEnd={(e) => {
        if (!from.current) return;
        const x = e.changedTouches[0].clientX - from.current[0], y = e.changedTouches[0].clientY - from.current[1];
        from.current = null;
        if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) { swiped.current = true; go(x < 0 ? 1 : -1); }
      }}
      onClickCapture={(e) => { if (swiped.current) { e.preventDefault(); swiped.current = false; } }}>
      {slides.map((s, i) => {
        const on = i === at, near = on || i === (at + 1) % n;
        return (
          <Link key={s.title + i} href={s.href} prefetch={false} className={`ws-s${on ? " is-on" : ""}`} aria-hidden={!on} tabIndex={on ? 0 : -1} draggable={false}>
            {near && <img src={s.photo} srcSet={s.set} sizes="(max-width: 760px) 660px, 870px" alt="" width={900} height={700} loading={i ? "lazy" : "eager"} fetchPriority={i ? undefined : "high"} draggable={false} />}
            <span className="ws-shade" />
            <span className="ws-t">
              <span className="ws-l">{s.label}</span>
              <span className="ws-n">{s.title}</span>
              {s.big && <span className="ws-b"><b>{s.big}</b>{s.of && <i>{s.of}</i>}</span>}
              <span className="ws-d">{s.line}</span>
            </span>
          </Link>
        );
      })}
      {n > 1 && (
        <div className="ws-c">
          {slides.map((s, i) => <button key={i} type="button" aria-label={`Show ${s.title}`} aria-current={i === at} onClick={() => setAt(i)}><span className={i === at ? "is-on" : ""} /></button>)}
          <button type="button" className="ws-p" aria-label={paused ? "Let the pictures move" : "Stop the pictures"} onClick={() => setPaused(!paused)}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">{paused ? <path d="M3 1l9 6-9 6z" /> : <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" />}</svg>
          </button>
        </div>
      )}
    </section>
  );
}
