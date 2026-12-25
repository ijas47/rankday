import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { faqPageSchema } from "@/lib/seo";
import { catalogScale, homeFaqs, plans, regionalPricing } from "@/lib/site";

const rows: Array<[string, string, string, string]> = [
  ["Focus", "Industrial manufacturers, OEMs, and technical suppliers", "Mixed local, SaaS, and consumer accounts", "Whoever has time between production jobs"],
  ["Pricing model", "Fixed 90-day sprint, then optional monthly", "Open monthly retainer", "Salary plus a stack of tools"],
  ["Catalog and PDF specs", "HTML spec tables and collection architecture", "Blog posts, specs left in PDFs", "PDFs stay in the downloads folder"],
  ["AI search (AEO/GEO)", "Buyer prompts tracked on ChatGPT, Perplexity, Claude, and Google", "Rarely measured", "Occasional manual checks"],
  ["Primary KPI", "RFQs and shortlist presence", "Traffic and ranking reports", "Activity, not quote requests"],
];

export function PricingView() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Transparent pricing</p>
          <h1 className="h-display" style={{ marginTop: 12, maxWidth: "16ch" }}>Fixed-price 90-day sprints. Optional ongoing growth.</h1>
          <p className="lede" style={{ marginTop: 16 }}>Scope, keywords, and prompts are written down before the second invoice.</p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="price-grid">
            {plans.map((plan) => (
              <article key={plan.id} className={plan.featured ? "price-card featured" : "price-card"}>
                {plan.featured ? <span className="badge">Most popular</span> : <span className="num">{plan.cadence}</span>}
                <h2 className="h3">{plan.name}</h2>
                <span className="price">{plan.price}</span>
                <p>{plan.cadence}. {plan.payment}</p>
                <p>{plan.fit}</p>
                <ul>{plan.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className={plan.featured ? "btn btn-primary" : "btn btn-ghost"} href={`/book?plan=${plan.id}`}>{plan.cta}</Link>
              </article>
            ))}
          </div>

          <article className="pain-card" style={{ marginTop: 16 }}>
            <span className="num">Scale</span>
            <h2 className="h3" style={{ marginTop: 8 }}>{catalogScale.name}</h2>
            <p className="price" style={{ marginTop: 8 }}>{catalogScale.price} <span style={{ fontSize: 16, color: "var(--muted)" }}>/ {catalogScale.cadence}</span></p>
            <p>{catalogScale.payment} {catalogScale.fit}</p>
            <ul style={{ margin: "12px 0 0", paddingLeft: 18, color: "var(--muted)" }}>
              {catalogScale.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="btn btn-ghost" style={{ marginTop: 16 }} href="/book?plan=scale">Book a catalog scale call</Link>
          </article>

          <h2 className="h1" style={{ marginTop: 56 }}>Regional starting prices</h2>
          <p className="body" style={{ marginTop: 10 }}>Confirmed in the written scope for the market you sell into. Figures below match the published USD list.</p>
          <div style={{ overflowX: "auto", marginTop: 16 }}>
            <table className="region-table">
              <thead>
                <tr>
                  <th>Market</th>
                  <th>Foundation</th>
                  <th>Pipeline</th>
                  <th>Catalog scale</th>
                  <th>Monthly</th>
                </tr>
              </thead>
              <tbody>
                {regionalPricing.map((row) => (
                  <tr key={row.market}>
                    <td>{row.market}</td>
                    <td>{row.foundation}</td>
                    <td>{row.pipeline}</td>
                    <td>{row.scale}</td>
                    <td>{row.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="h1" style={{ marginTop: 56 }}>Where the money goes</h2>
          <div style={{ overflowX: "auto", marginTop: 16 }}>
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
                {rows.map((row) => (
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

          <div style={{ marginTop: 48, maxWidth: 820 }}>
            <h2 className="h1">Pricing questions</h2>
            {homeFaqs.map((item) => (
              <details key={item.q} className="faq">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link href="/tools/ai-visibility-report">Run the free shortlist check before the call →</Link>
          </p>
        </div>
      </section>
      <JsonLd data={faqPageSchema(homeFaqs)} />
    </div>
  );
}
