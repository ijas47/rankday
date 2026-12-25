import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, faqPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { BuyerPreview } from "@/components/buyer-preview";
import { DomainLauncher } from "@/components/domain-launcher";
import { FounderProof } from "@/components/founder-proof";
import { LeadBar } from "@/components/lead-bar";
import { freeTools, homeFaqs, plans } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Get shortlisted on Google and ChatGPT",
  description:
    "SEO and AI search for industrial manufacturers and technical suppliers. Fixed 90-day sprints that turn catalogs and spec sheets into qualified RFQs.",
  path: "/",
});

const pains = [
  ["01", "Competitors with weaker specs own page one and AI answers.", "When an engineer searches a part type or asks ChatGPT for three certified suppliers, the company with structured pages gets the RFQ."],
  ["02", "Your best product data is trapped inside PDFs.", "Crawlers and AI models struggle to parse scanned brochures and unindexed tables. Your technical advantage stays invisible online."],
  ["03", "Trade shows and outbound reps cost more every year.", "Relying on exhibitions and distributor referrals leaves the pipeline thin between cycles."],
  ["04", "Past agencies shipped traffic reports with zero extra RFQs.", "Generic SEO shops write shallow blog posts for readers who never buy industrial volume."],
];

const pillars = [
  ["01", "Industrial and technical B2B only.", "We work with manufacturers, OEMs, and technical suppliers. Tolerances, materials, certifications, and application pages are the job."],
  ["02", "Senior execution from day one.", "The operator who audits your site on the intro call runs the roadmap and the implementation."],
  ["03", "Bottom-of-funnel pages first.", "Part categories, application pages, alternative comparisons, and RFQ paths come before general articles."],
  ["04", "Clear 90-day finish line.", "Start with a fixed-price 90-day build so you own a fast, structured catalog. Continue monthly only if you want more pages and authority."],
];

const stages = [
  ["01", "Audit and commercial keyword map (Week 1)", "Lock target commercial keywords, part categories, and 20 to 40 real AI buyer prompts in writing."],
  ["02", "Technical and catalog architecture (Weeks 2 to 4)", "Fix crawl traps, rebuild slow templates, convert key PDF spec sheets into indexable HTML tables, and deploy Product, Organization, and FAQ schema."],
  ["03", "Commercial money pages (Weeks 3 to 8)", "Publish high-intent category pages, material and application guides, and vendor comparison pages with RFQ forms above the fold."],
  ["04", "AI citations and trade authority (Weeks 5 to 10)", "Place the brand on industrial directories, trade publications, and third-party sources that models pull into shortlists."],
  ["05", "RFQ attribution and day-90 review (Weeks 8 to 12)", "Track rankings, AI prompt share of voice, spec-sheet downloads, and quote requests in one scoreboard."],
];

const compare: Array<[string, string, string, string]> = [
  ["Focus", "Industrial manufacturers, OEMs, and technical suppliers", "Mixed local, SaaS, and consumer accounts", "Whoever has time between production jobs"],
  ["Pricing model", "Fixed 90-day sprint, then optional monthly", "Open monthly retainer", "Salary plus a stack of tools"],
  ["Catalog and PDF specs", "HTML spec tables and collection architecture", "Blog posts, specs left in PDFs", "PDFs stay in the downloads folder"],
  ["AI search (AEO/GEO)", "Buyer prompts tracked on ChatGPT, Perplexity, Claude, and Google", "Rarely measured", "Occasional manual checks"],
  ["Primary KPI", "RFQs and shortlist presence", "Traffic and ranking reports", "Activity, not quote requests"],
];

export default function HomePage() {
  return (
    <div className="page-enter">
      <section className="ind-hero">
        <div className="container ind-hero-grid">
          <div>
            <p className="eyebrow">SEO and AI search for industrial manufacturers</p>
            <h1 className="ind-h1">Get shortlisted on Google and ChatGPT when buyers search for suppliers.</h1>
            <p className="ind-lede">
              We turn buried product catalogs, PDF spec sheets, and generic manufacturer websites into steady inbound RFQs. Fixed 90-day foundation sprints or monthly growth programs.
            </p>
            <div className="ind-actions">
              <Link className="btn btn-primary" href="/book">Book a 20-min pipeline audit</Link>
              <Link className="btn btn-ghost" href="/tools/ai-visibility-report">Run free AI shortlist check</Link>
            </div>
            <p className="ind-micro">Fixed scope. Transparent pricing. Senior operator execution.</p>
          </div>
          <div>
            <BuyerPreview />
            <DomainLauncher />
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="container proof-grid">
          <FounderProof />
          <div className="stat-grid">
            <article className="stat-card">
              <strong>90 days</strong>
              <p>Fixed sprint to rebuild technical SEO, catalog structure, and AI readiness.</p>
            </article>
            <article className="stat-card">
              <strong>20+ prompts</strong>
              <p>Buyer queries tracked across ChatGPT, Perplexity, Claude, and Google.</p>
            </article>
            <article className="stat-card">
              <strong>16 years</strong>
              <p>Commercial B2B growth, GTM, and technical search experience.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">The industrial search gap</p>
          <h2 className="h1" style={{ maxWidth: "18ch", marginTop: 12 }}>Four reasons buyers pick your competitors before they ever see your quote.</h2>
          <div className="pain-grid" style={{ marginTop: 28 }}>
            {pains.map(([n, t, d]) => (
              <article key={n} className="pain-card">
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-tint">
        <div className="container">
          <p className="eyebrow">Built for technical B2B</p>
          <h2 className="h1" style={{ maxWidth: "20ch", marginTop: 12 }}>Built for procurement cycles, spec sheets, and qualified RFQs.</h2>
          <div className="pillar-grid" style={{ marginTop: 28 }}>
            {pillars.map(([n, t, d]) => (
              <article key={n} className="pillar-card">
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="container">
          <p className="eyebrow">Free diagnostic tools</p>
          <h2 className="h1" style={{ color: "var(--on-dark)", maxWidth: "22ch", marginTop: 12 }}>Check where your catalog is leaking RFQs before we ever get on a call.</h2>
          <p className="ind-lede" style={{ color: "var(--on-dark-muted)" }}>Run these live on your own domain. Keep the reports.</p>
          <div className="tool-grid" style={{ marginTop: 28 }}>
            {freeTools.map((tool) => (
              <article key={tool.href} className="tool-card">
                <span className="badge">{tool.badge}</span>
                <h3>{tool.label}</h3>
                <p>{tool.body}</p>
                <Link href={tool.href}>{tool.cta} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="container">
          <p className="eyebrow">Execution sequence</p>
          <h2 className="h1" style={{ maxWidth: "18ch", marginTop: 12 }}>From buried catalog to inbound RFQ engine in five stages.</h2>
          <div className="stage-list" style={{ marginTop: 20 }}>
            {stages.map(([n, t, d]) => (
              <article key={n} className="stage">
                <span className="num">{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="pricing">
        <div className="container">
          <p className="eyebrow">Transparent pricing</p>
          <h2 className="h1" style={{ marginTop: 12 }}>Fixed-price 90-day sprints. Optional ongoing growth.</h2>
          <div className="price-grid" style={{ marginTop: 28 }}>
            {plans.map((plan) => (
              <article key={plan.id} className={plan.featured ? "price-card featured" : "price-card"}>
                {plan.featured ? <span className="badge">Most popular</span> : <span className="num">{plan.cadence}</span>}
                <h3>{plan.name}</h3>
                <span className="price">{plan.price}</span>
                <p>{plan.payment}</p>
                <p>{plan.fit}</p>
                <ul>
                  {plan.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className={plan.featured ? "btn btn-primary" : "btn btn-ghost"} href={`/book?plan=${plan.id}`}>{plan.cta}</Link>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            <Link href="/pricing">Need multi-thousand SKU enterprise catalog work or regional pricing (USD, GBP, EUR, AED, INR)? View full pricing details →</Link>
          </p>
          <div style={{ marginTop: 28, overflowX: "auto" }}>
            <table className="compare">
              <thead>
                <tr>
                  <th></th>
                  <th>rankday</th>
                  <th>Generalist SEO agencies</th>
                  <th>DIY / in-house generalist</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row[0]}>
                    <td data-label="">{row[0]}</td>
                    <td data-label="rankday">{row[1]}</td>
                    <td data-label="Generalist SEO agencies">{row[2]}</td>
                    <td data-label="DIY / in-house generalist">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section band-tint">
        <div className="container">
          <div className="step-row">
            {[
              ["01", "20-minute audit call", "We walk your live site, catalog structure, and current AI visibility. Zero slide decks."],
              ["02", "Written 90-day roadmap", "You review the exact keyword list, target buyer prompts, and deliverables before signing."],
              ["03", "Week-one execution", "Implementation starts immediately with weekly Loom updates."],
            ].map(([n, t, d]) => (
              <article key={n} className="step-card">
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 36, maxWidth: 820 }}>
            <h2 className="h1">Questions before you book.</h2>
            {homeFaqs.map((item) => (
              <details key={item.q} className="faq">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="container">
          <h2 className="h1" style={{ color: "var(--on-dark)", maxWidth: "18ch" }}>See where buyers are finding your competitors instead of you.</h2>
          <p className="ind-lede" style={{ color: "var(--on-dark-muted)" }}>Book a 20-minute live teardown of your website, product catalog, and AI search visibility.</p>
          <div className="ind-actions">
            <Link className="btn btn-primary" href="/book">Book a 20-min audit</Link>
            <Link className="btn btn-ghost" href="/tools/ai-visibility-report" style={{ color: "#f9f8f6", borderColor: "#2a2d33" }}>Run free AI shortlist check</Link>
          </div>
        </div>
      </section>
      <LeadBar />
      <JsonLd data={faqPageSchema(homeFaqs)} />
    </div>
  );
}
