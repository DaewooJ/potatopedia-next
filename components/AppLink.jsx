// The app link (1 Jan 2027). Words only, no badge picture. Add the iPhone link here once Apple has approved the app.
export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.potatopedia.app";

export default function AppLink({ style, color = "var(--gold)" }) {
  return (
    <p style={{ margin: "14px 0 0", fontSize: 14.5, ...style }}>
      <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" style={{ color, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>Get the Potatopedia app on Google Play</a>
    </p>
  );
}
