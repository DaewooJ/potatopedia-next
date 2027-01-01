import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import AppLink from "./AppLink";

// Footer in the app's look (31 Dec 2026): ink in both themes, flower logo, sources line, every link the site had, in five short lists.
export default function Footer() {
  return (
    <footer className="pf">
      <div className="pf-in">
        <div className="pf-top">
          <div>
            <Link href="/" className="pf-logo" aria-label="Potatopedia home"><img src="/brand/potatopedia-white.png" alt="Potatopedia" width={720} height={127} loading="lazy" /></Link>
            <p className="pf-about">The neutral reference on potatoes. Every figure sourced.</p>
            <p className="pf-about">Sources: FAOSTAT · USDA · CIP · UN Comtrade · CPRI · Europatat · peer-reviewed journals</p>
            <AppLink color="#E0B25A" />
          </div>
          <nav className="pf-col" aria-label="Read">
            <p className="pf-k">Read</p>
            <Link href="/news">News</Link>
            <Link href="/sheets">Sheets</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/magazines">Magazines</Link>
            <Link href="/newsletters">Newsletters</Link>
            <Link href="/events">Events</Link>
            <Link href="/reports">Market reports</Link>
          </nav>
          <nav className="pf-col" aria-label="Look up">
            <p className="pf-k">Look up</p>
            <Link href="/ask">Ask Potatopedia</Link>
            <Link href="/prices">Prices</Link>
            <Link href="/countries">Countries</Link>
            <Link href="/varieties">Varieties</Link>
            <Link href="/diseases">Diseases</Link>
            <Link href="/knowledge">Knowledge</Link>
            <Link href="/answers">Answers</Link>
            <Link href="/seed-field">Seed potatoes</Link>
          </nav>
          <nav className="pf-col" aria-label="Work with us">
            <p className="pf-k">Work with us</p>
            <Link href="/for-companies">For companies</Link>
            <Link href="/companies">Companies</Link>
            <Link href="/machines">Machines</Link>
            <Link href="/market">Market</Link>
            <Link href="/advertise">Advertise</Link>
            <Link href="/contribute">Write for us</Link>
            <Link href="/for-companies#correct">Submit or correct data</Link>
          </nav>
          <nav className="pf-col" aria-label="About">
            <p className="pf-k">About</p>
            <Link href="/about">About us</Link>
            <Link href="/editorial-standards">Editorial standards</Link>
            <Link href="/contact">Contact</Link>
            <a href="https://www.linkedin.com/company/potatopedia" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:hello@potatopedia.com">hello@potatopedia.com</a>
          </nav>
          <nav className="pf-col" aria-label="Legal">
            <p className="pf-k">Legal</p>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms &amp; conditions</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/refund-policy">Refund policy</Link>
            <Link href="/shipping-policy">Shipping policy</Link>
          </nav>
        </div>
        <div className="pf-bot">
          <span>&copy; 2024&ndash;2026 Potatopedia</span>
          <ThemeSwitch />
          <span>Placements are always labelled. Paid content never changes a fact.</span>
        </div>
      </div>
    </footer>
  );
}
