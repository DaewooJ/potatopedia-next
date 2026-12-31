"use client";

import { useState } from "react";
import { REPLY_PROMISE } from "@/lib/leads";

// One reusable lead form. `type` is a key of LEAD_TYPES; `extra` adds type-specific fields:
// [{ name: "capacity_tph", label: "Capacity (t/h)", options?: [...] }]. Posts to /api/lead.
const INK = "var(--accent-bg)";

const field = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 14px",
  fontSize: 15,
  fontFamily: "inherit",
  border: "1px solid var(--line2)",
  borderRadius: 3,
  background: "var(--card)",
  color: "var(--ink)",
};
const label = { display: "block", fontSize: 13, fontWeight: 500, color: "var(--ink2)", marginBottom: 6 };

export default function LeadForm({
  type,
  title,
  intro,
  extra = [],
  submitLabel = "Send",
  askName = true,
  askCompany = true,
  askCountry = true,
  askMessage = true,
  messageLabel = "What do you need?",
  compact = false,
  dark = false,
  hidden = null,
}) {
  const F = dark ? { ...field, background: "rgba(0,0,0,.25)", border: "1px solid rgba(255,255,255,.16)", color: "#FFFFFF" } : field;
  const L = dark ? { ...label, color: "#CFD2CB", fontWeight: 500, letterSpacing: ".08em", textTransform: "uppercase", fontSize: 11.5 } : label;
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setState("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const params = new URLSearchParams(window.location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      if (params.get(k)) data[k] = params.get(k);
    }
    data.type = type;
    data.page_url = window.location.href;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || "Something went wrong.");
      setRef(out.ref);
      setState("done");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" style={{ padding: compact ? 16 : 24, border: dark ? "1px solid rgba(255,255,255,.14)" : "1px solid var(--line)", borderRadius: 3, background: dark ? "rgba(255,255,255,.04)" : "var(--paper)" }}>
        <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: dark ? "#FFFFFF" : "var(--ink)" }}>
          {type === "newsletter" ? "Check your inbox to confirm your signup." : "Thank you, we have your request."}
        </p>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: dark ? "#CFD2CB" : "var(--mute)" }}>
          {type === "newsletter" ? "One click in that mail and you're in." : `${REPLY_PROMISE} Your reference: ${ref}`}
        </p>
      </div>
    );
  }

  const grid = { display: "grid", gap: 14, gridTemplateColumns: compact ? "1fr" : "repeat(auto-fit, minmax(220px, 1fr))" };

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 14 }} noValidate>
      {title && <h3 style={{ margin: 0, fontSize: compact ? 22 : 26, color: dark ? "#FFFFFF" : "var(--ink)", fontFamily: "var(--hp-serif), Georgia, serif", fontWeight: 400, ...(dark ? { fontSize: 30 } : {}) }}>{title}</h3>}
      {intro && <p style={{ margin: 0, fontSize: 15, color: dark ? "#CFD2CB" : "var(--mute)", lineHeight: 1.5 }}>{intro}</p>}

      {hidden && Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v || ""} />)}

      {/* honeypot */}
      <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website <input name="website_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div style={grid}>
        {askName && (
          <div>
            <label style={L} htmlFor={`${type}-name`}>Name</label>
            <input id={`${type}-name`} name="name" required autoComplete="name" style={F} />
          </div>
        )}
        {askCompany && (
          <div>
            <label style={L} htmlFor={`${type}-company`}>Company</label>
            <input id={`${type}-company`} name="company" autoComplete="organization" style={F} />
          </div>
        )}
        <div>
          <label style={L} htmlFor={`${type}-email`}>{type === "newsletter" ? "Email" : "Work email"}</label>
          <input id={`${type}-email`} name="email" type="email" required autoComplete="email" style={F} />
        </div>
        {askCountry && (
          <div>
            <label style={L} htmlFor={`${type}-country`}>Country</label>
            <input id={`${type}-country`} name="country" autoComplete="country-name" style={F} />
          </div>
        )}
        {extra.map((f) => (
          <div key={f.name}>
            <label style={L} htmlFor={`${type}-${f.name}`}>{f.label}</label>
            {f.options ? (
              <select id={`${type}-${f.name}`} name={f.name} defaultValue={f.defaultValue || ""} style={F}>
                <option value="">Choose…</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={`${type}-${f.name}`} name={f.name} defaultValue={f.defaultValue} placeholder={f.placeholder} style={F} />
            )}
          </div>
        ))}
      </div>

      {askMessage && (
        <div>
          <label style={L} htmlFor={`${type}-message`}>{messageLabel}</label>
          <textarea id={`${type}-message`} name="message" rows={compact ? 3 : 4} style={{ ...F, resize: "vertical" }} />
        </div>
      )}

      {error && (
        <p role="alert" style={{ margin: 0, fontSize: 14, color: "var(--red)" }}>{error}</p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <button
          type="submit"
          disabled={state === "sending"}
          style={{
            padding: "13px 22px",
            fontSize: 15,
            fontWeight: 600,
            fontFamily: "inherit",
            background: dark ? "#FFFFFF" : INK,
            color: dark ? "#11110D" : "#fff",
            border: "none",
            borderRadius: 3,
            cursor: state === "sending" ? "wait" : "pointer",
            opacity: state === "sending" ? 0.7 : 1,
          }}
        >
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
        {type !== "newsletter" && <span style={{ fontSize: 13, color: dark ? "#A9ABA3" : "var(--mute2)" }}>{REPLY_PROMISE}</span>}
      </div>
    </form>
  );
}
