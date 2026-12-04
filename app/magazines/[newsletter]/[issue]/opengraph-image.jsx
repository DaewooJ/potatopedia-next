import { ImageResponse } from "next/og";
import { SITE, bySlug, issueLabel, fmtDate, dayStr } from "@/lib/newsletters";
import { magazineIssue, magazineOf } from "@/lib/magazine";

// Share card for a magazine edition (4 Dec 2026): 1200×630 with the edition's own front cover (page 1), so WhatsApp and
// LinkedIn show the cover. The cover JPGs are 1132 px wide, under LinkedIn's 1200 px, hence this card.
export const alt = "Potatopedia magazine edition, front cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 86400;

export default async function Image({ params }) {
  const { newsletter, issue: slug } = await params;
  const issue = await magazineIssue(newsletter, slug);
  const n = bySlug(newsletter);
  const m = issue ? magazineOf(issue) : null;
  const cover = m?.pages?.[0];
  const accent = n?.accent || "#C62828";
  const coverH = 560;
  const coverW = cover ? Math.round((cover.w / cover.h) * coverH) : 396;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F6F1E8", color: "#16140F", fontFamily: "Georgia, serif", borderTop: `14px solid ${accent}` }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "52px 40px 48px 64px" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: accent, fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 700 }}>Potatopedia magazine</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: (n?.name || "").length > 20 ? 64 : 76, lineHeight: 1.04, letterSpacing: -1.5 }}>{n?.name || "Potatopedia"}</div>
            <div style={{ display: "flex", fontSize: 40, marginTop: 18, color: "#4A443A" }}>{issue ? `${issueLabel(issue.issue_no)} · ${fmtDate(dayStr(issue.issue_date))}` : ""}</div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#16140F", fontFamily: "Helvetica, Arial, sans-serif" }}>
            <span style={{ display: "flex", background: accent, color: "#fff", padding: "8px 18px", borderRadius: 999, fontWeight: 700 }}>Free · flipbook + PDF</span>
          </div>
        </div>
        {cover && (
          <div style={{ display: "flex", alignItems: "center", padding: "0 64px 0 0" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE + cover.src} width={coverW} height={coverH} alt="" style={{ borderRadius: 6, boxShadow: "0 30px 50px rgba(22,20,15,0.45)" }} />
          </div>
        )}
      </div>
    ),
    { ...size }
  );
}
