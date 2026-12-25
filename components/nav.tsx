"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AUDIT_HREF, coreWork, freeTools, whoWeHelp } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="wordmark" aria-label="rankday home">
          rankday<span className="wordmark-dot">.</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <div className="nav-drop">
            <button type="button" aria-haspopup="true">Services</button>
            <div className="nav-panel">
              <div>
                <h3>Core work</h3>
                {coreWork.map((item) => (
                  <Link key={item.href} href={item.href}>{item.label}</Link>
                ))}
              </div>
              <div>
                <h3>Who we help</h3>
                {whoWeHelp.map((item) => (
                  <Link key={item.href} href={item.href}>{item.label}</Link>
                ))}
              </div>
            </div>
          </div>
          <div className="nav-drop">
            <button type="button" aria-haspopup="true">Free tools</button>
            <div className="nav-panel tools">
              <div>
                <h3>Live diagnostics</h3>
                {freeTools.map((item) => (
                  <Link key={item.href} href={item.href}>{item.label}</Link>
                ))}
                <Link href="/ai-visibility-tracker">AI Visibility Tracker</Link>
              </div>
            </div>
          </div>
          <Link href="/how-it-works" className={pathname.startsWith("/how-it-works") ? "active" : ""}>How it works</Link>
          <Link href="/pricing" className={pathname.startsWith("/pricing") ? "active" : ""}>Pricing</Link>
          <Link href="/faq" className={pathname.startsWith("/faq") ? "active" : ""}>FAQ</Link>
        </nav>

        <div className="site-header-cta">
          <Link href="/tools/ai-visibility-report" className="btn btn-ghost btn-sm">Run free AI check</Link>
          <Link href={AUDIT_HREF} className="btn btn-primary btn-sm">Book a 20-min audit</Link>
          <button className="site-burger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className={open ? "burger-line open-1" : "burger-line"} />
            <span className={open ? "burger-line open-2" : "burger-line"} />
            <span className={open ? "burger-line open-3" : "burger-line"} />
          </button>
        </div>
      </div>
    </header>

      <div className={open ? "mobile-nav open" : "mobile-nav"}>
        <details>
          <summary>Services</summary>
          {coreWork.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          {whoWeHelp.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </details>
        <details>
          <summary>Free tools</summary>
          {freeTools.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/ai-visibility-tracker">AI Visibility Tracker</Link>
        </details>
        <Link href="/how-it-works">How it works</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/tools/ai-visibility-report" className="btn btn-ghost">Run free AI check</Link>
        <Link href={AUDIT_HREF} className="btn btn-primary">Book a 20-min audit</Link>
      </div>
    </>
  );
}
