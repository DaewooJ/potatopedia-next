"use client";

import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Footer from "./Footer";
import SuggestCorrection from "./SuggestCorrection";

// /ask is the full-screen research desk (7 Nov 2026): shared Navigation on top, but no footer, because its composer is sticky at the bottom of the reading column (the desk has its own theme toggle).
const DESK_ROUTES = ["/ask"];

// Every page: the shared header and footer, the front page included (31 Dec 2026).
export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (DESK_ROUTES.includes(pathname)) {
    return (
      <div className="pp">
        <Navigation />
        <main>{children}</main>
      </div>
    );
  }

  return (
    <div className="pp">
      <Navigation />
      <main>{children}</main>
      {pathname !== "/" && <SuggestCorrection />}
      <Footer />
    </div>
  );
}
