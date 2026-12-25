import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms",
  description: "Terms for using the rankday website, free tools, and 90-day sprint proposals.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <h1 className="h-display">Terms</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Free tools are provided as diagnostics of public pages. Scores and prompt plans are inputs to a decision, not a promise of rankings, AI citations, or RFQ volume.
          </p>
          <p className="body">Paid work starts only after a written scope: price, pages, keyword and prompt list, and payment schedule. You own the deliverables when invoices in that scope are paid.</p>
          <p className="body">Questions: {SITE.email}.</p>
        </div>
      </header>
    </article>
  );
}
