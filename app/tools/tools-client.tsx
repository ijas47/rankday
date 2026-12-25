"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/icons";
import { easeOut, staggerContainer, staggerItem } from "@/lib/motion";

const tools = [
  {
    href: "/tools/ai-visibility-report",
    name: "Industrial AI Shortlist Check",
    desc: "20 buyer prompts across ChatGPT, Perplexity, and Claude, plus 5 priority fixes for a manufacturer or technical supplier.",
    tone: "pink",
    cta: "Run free check",
  },
  {
    href: "/tools/aeo-score",
    name: "Supplier AI Readiness Score",
    desc: "Instant schema, entity, and extractability score for AI engines.",
    tone: "lilac",
    cta: "Check your score",
  },
  {
    href: "/tools/website-seo-audit",
    name: "Technical and Spec-Page SEO Audit",
    desc: "Crawl up to 75 pages for indexation, schema, Core Web Vitals signals, and spec-page gaps.",
    tone: "mint",
    cta: "Run site audit",
  },
  {
    href: "/tools/store-seo-audit",
    name: "Catalog and SKU SEO Audit",
    desc: "Collections, faceted navigation, image alt specs, duplicate URLs, and product schema on multi-SKU catalogs.",
    tone: "peach",
    cta: "Audit catalog",
  },
  {
    href: "/tools/llms-txt",
    name: "llms.txt Generator",
    desc: "A crawler-ready llms.txt for products, specs, and certifications. Includes an industrial manufacturer example.",
    tone: "mint",
    cta: "Generate file",
  },
  {
    href: "/ai-visibility-tracker",
    name: "AI Visibility Tracker",
    desc: "Prompt tracking for active clients across ChatGPT, Perplexity, and Google.",
    tone: "peach",
    cta: "Open tracker",
  },
];

export function ToolsClient() {
  const reduce = useReducedMotion();

  return (
    <div className="page-enter">
      <section style={{ padding: "56px 0 44px", textAlign: "center" }}>
        <div className="container">
          <motion.h1
            className="h-display"
            style={{ maxWidth: 900, margin: "0 auto" }}
            initial={reduce ? false : { opacity: 0, y: 22, scale: 0.98, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.05 }}
          >
            Check the catalog before the call.
          </motion.h1>
          <motion.p
            className="lede"
            style={{ marginTop: 22, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut, delay: 0.16 }}
          >
            Five live diagnostics plus the client tracker. Run them on your domain and keep the reports.
          </motion.p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <motion.div
            className="r-2"
            variants={reduce ? undefined : staggerContainer}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, amount: 0.12 }}
          >
            {tools.map((t) => (
              <motion.div key={t.href} variants={reduce ? undefined : staggerItem}>
                <Link
                  href={t.href}
                  className={`card card-${t.tone} tools-card`}
                  style={{
                    padding: 36,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    textDecoration: "none",
                    height: "100%",
                    minHeight: 220,
                  }}
                >
                  <h2
                    style={{
                      fontSize: "clamp(21px, 2.2vw, 26px)",
                      fontWeight: 650,
                      color: "var(--ink)",
                      letterSpacing: "-0.02em",
                      margin: 0,
                      fontFamily: "var(--sans)",
                    }}
                  >
                    {t.name}
                  </h2>
                  <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55, margin: 0, flex: 1 }}>
                    {t.desc}
                  </p>
                  <span className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    {t.cta}
                    <span className="btn-icon">
                      <Icon.Arrow />
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="card"
            style={{
              marginTop: 28,
              padding: 32,
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              alignItems: "center",
              justifyContent: "space-between",
            }}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: easeOut }}
          >
            <div>
              <p className="kicker" style={{ margin: 0 }}>
                Ready for the full 90 days?
              </p>
              <p style={{ margin: "10px 0 0", fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
                Fixed 90-day sprint for catalogs, spec pages, and AI shortlists.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/pricing" className="btn btn-primary btn-sm">
                View pricing
                <span className="btn-icon">
                  <Icon.Arrow />
                </span>
              </Link>
              <a
                href="https://wa.me/971565981209"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light btn-sm"
              >
                WhatsApp
                <span className="btn-icon">
                  <Icon.Arrow />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
