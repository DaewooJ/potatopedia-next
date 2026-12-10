// A quiet note for overseas companies: points to AgPro Consulting's India representative service.
const HREF = "https://www.agproconsulting.com/india-representative";

export default function IndiaRepNote() {
  return (
    <aside className="irn" aria-label="For companies outside India">
      <style>{CSS}</style>
      <p className="irn-k">Foreign company?</p>
      <p className="irn-t">
        Need someone on the ground in India? AgPro Consulting, led by Devendra K Jha, represents agri and food firms in India.{" "}
        <a href={HREF} rel="noopener">India representative services <b>→</b></a>
      </p>
    </aside>
  );
}

const CSS = `
.irn { max-width: 1200px; margin: 0 auto 56px; padding: 20px 26px; box-sizing: border-box; border: 1px solid var(--line); border-radius: 16px; background: var(--card); }
.irn-k { margin: 0 0 6px; font-size: 11.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--gold); }
.irn-t { margin: 0; font-size: 14.5px; line-height: 1.6; color: var(--mute); max-width: 720px; }
.irn-t a { color: var(--gold); text-decoration: none; white-space: nowrap; }
.irn-t a:hover { text-decoration: underline; }
.irn-t b { font-weight: 400; }
@media (max-width: 768px) { .irn { margin: 0 20px 40px; padding: 18px 20px; } }
`;
