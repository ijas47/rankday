import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Proof: audit examples and the founder walkthrough",
  description: "rankday publishes real client metrics only after an engagement is complete and approved. Until then, this page holds labeled audit examples and the founder walkthrough slot.",
  path: "/results",
});

const examples = [
  {
    title: "Example audit: precision cut-off wheel line",
    body: "A public catalog with specifications only inside PDFs, no Product schema, and category URLs that canonicalise to the homepage. The fix pattern is an HTML spec table, a quote form, and one URL per wheel family.",
  },
  {
    title: "Example audit: multi-brand distributor",
    body: "Faceted filters create thousands of near-duplicate URLs. The fix pattern is indexation rules, collection architecture, and manufacturer part numbers on the SKU template.",
  },
  {
    title: "Example audit: equipment brand",
    body: "Model specs live in a 40-page brochure. AI answers cite a distributor that published the same specs in HTML. The fix pattern is one indexable page per range with the comparison fields buyers copy.",
  },
];

export default function ResultsPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <p className="eyebrow">Proof</p>
          <h1 className="h-display" style={{ marginTop: 12 }}>Audit examples, with client metrics added when they are real.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            These cards describe patterns from technical audits. Client names and quote counts are published only after an engagement is approved.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container page-narrow point-list">
          {examples.map((example, index) => (
            <article key={example.title} className="pain-card">
              <span className="num">0{index + 1}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{example.title}</h2>
              <p>{example.body}</p>
            </article>
          ))}
          {/* FOUNDER_PROOF: replace this card with named client metrics after the first approved industrial engagement. */}
          <article className="pain-card">
            <span className="num">04</span>
            <h2 className="h3" style={{ marginTop: 8 }}>Founder proof slot</h2>
            <p>The 3-minute walkthrough of how buyers shortlist suppliers will live on the homepage once the recording URL is added in lib/site.ts. Client names, logos, and numbers stay off this page until they are approved.</p>
          </article>
          <div className="ind-actions">
            <Link className="btn btn-primary" href="/book">Book a 20-min audit</Link>
            <Link className="btn btn-ghost" href="/tools/website-seo-audit">Run a spec-page audit</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
