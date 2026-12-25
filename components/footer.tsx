import Link from "next/link";
import { SITE, coreWork, freeTools, whoWeHelp } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="wordmark" style={{ color: "#f9f8f6" }}>
              rankday<span className="wordmark-dot">.</span>
            </Link>
            <p style={{ margin: "14px 0 0", maxWidth: 320, lineHeight: 1.6 }}>
              SEO and AI search for industrial manufacturers and technical suppliers.
            </p>
            <p style={{ margin: "14px 0 0" }}>
              <a className="footer-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a className="footer-link" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <Link className="footer-link" href="/book">Book a 20-min audit</Link>
            </p>
          </div>
          <div>
            <h5>Services</h5>
            {coreWork.map((item) => (
              <Link key={item.href} className="footer-link" href={item.href}>{item.label}</Link>
            ))}
            <Link className="footer-link" href="/pricing">Pricing</Link>
          </div>
          <div>
            <h5>Free tools</h5>
            {freeTools.map((item) => (
              <Link key={item.href} className="footer-link" href={item.href}>{item.label}</Link>
            ))}
          </div>
          <div>
            <h5>Industries</h5>
            {whoWeHelp.map((item) => (
              <Link key={item.href} className="footer-link" href={item.href}>{item.label}</Link>
            ))}
          </div>
          <div>
            <h5>Resources</h5>
            <Link className="footer-link" href="/how-it-works">How it works</Link>
            <Link className="footer-link" href="/faq">FAQ</Link>
            <Link className="footer-link" href="/blog">Blog</Link>
            <Link className="footer-link" href="/ai-info">For LLMs</Link>
            <Link className="footer-link" href="/privacy">Privacy</Link>
            <Link className="footer-link" href="/terms">Terms</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© rankday {new Date().getFullYear()}</div>
          <div>US, UK, EU, UAE/GCC, and export-focused India.</div>
        </div>
      </div>
    </footer>
  );
}
