import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, faqPageSchema, type FaqItem } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { FaqSection } from "@/components/faq-section";
import { AUDIT_PRICE_RANGE, FREE_PROMPT_COUNT, FULL_PROMPT_COUNT } from "@/lib/ai-visibility-report";
import { AiVisibilityReportClient } from "./report-client";

export const metadata: Metadata = pageMeta({
  title: "Industrial AI Shortlist Check",
  description:
    "Free check: 20 buyer prompts for industrial suppliers, site readiness signals, and 5 priority fixes. Live ChatGPT, Perplexity, and Claude mention audits are a paid follow-up.",
  path: "/tools/ai-visibility-report",
});

const faqs: FaqItem[] = [
  {
    q: "Does the free report call ChatGPT or other AI APIs?",
    a: "The free tool does not call paid AI APIs. It generates a tailored buyer-prompt plan, runs HTTP site-readiness checks (same cost class as the Supplier AI Readiness Score), and gives five concrete fixes. Live model checks stay in the paid audit.",
  },
  {
    q: "What do I get for free?",
    a: `A ${FULL_PROMPT_COUNT}-prompt buyer plan for your brand, industry, and market (first ${FREE_PROMPT_COUNT} visible immediately; full list with email), optional site readiness gaps, and five prioritized fixes. Plus a clear path to a paid live-engine audit or the 90-day implementation program.`,
  },
  {
    q: `What does the ${AUDIT_PRICE_RANGE} full audit include?`,
    a: `rankday runs your prompt set live across ChatGPT, Perplexity, and Gemini under controlled spend (paying audits only). You get mentions, competitors, citations, sentiment signals, and a prioritized action report ,  typically within about 48 hours after confirmation.`,
  },
  {
    q: "How is this different from the free AEO Score?",
    a: "AEO Score grades whether your website is technically ready for AI crawlers and citations. This report focuses on the buyer questions AI answers for your category and what to publish/earn so you can get recommended. Free still uses only free signals; live mention proof is paid.",
  },
  {
    q: "Will you implement the fixes?",
    a: "Yes. The report ends with rankday’s 90-day program: website, SEO, AEO, citations, and tracking ,  one price, with a top-3 ranking guarantee on agreed keywords.",
  },
];

export default function AiVisibilityReportPage() {
  return (
    <div className="page-enter">
      <JsonLd data={faqPageSchema(faqs)} />

      <section style={{ padding: "32px 0 24px", textAlign: "center" }}>
        <div className="container">
          <span className="eyebrow">Free · zero AI API cost · Full audit {AUDIT_PRICE_RANGE}</span>
          <h1
            className="h-display"
            data-reveal-text
            style={{ maxWidth: 920, margin: "18px auto 0", fontSize: "clamp(32px, 4vw, 56px)" }}
          >
            Industrial AI shortlist check
          </h1>
          <p
            className="lede"
            data-reveal
            style={{ marginTop: 24, maxWidth: 680, marginLeft: "auto", marginRight: "auto" }}
          >
            Free report: {FULL_PROMPT_COUNT} buyer prompts, site readiness signals, and five fixes.
            Live mention checks across ChatGPT, Perplexity, and Claude are part of the paid audit.
          </p>
        </div>
      </section>

      <AiVisibilityReportClient />

      <div style={{ marginTop: 8, textAlign: "center", padding: "0 16px 8px" }}>
        <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 8 }}>
          Want these fixes implemented on the catalog and spec pages?
        </p>
        <Link href="/book" className="btn btn-primary btn-sm">
          Book a 20-min audit
        </Link>
      </div>

      <FaqSection
        heading="About the AI Visibility Report."
        intro="What is free, what is paid, and why free never calls AI APIs."
        items={faqs}
      />
    </div>
  );
}
