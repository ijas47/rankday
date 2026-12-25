import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "How the 90-day industrial sprint works",
  description: "Five stages from audit and keyword map to catalog architecture, commercial pages, trade citations, and a day-90 RFQ scoreboard.",
  path: "/how-it-works",
});

const stages = [
  ["01", "Week 1", "Audit and commercial keyword map", "We review the live site, catalog, and current AI visibility on the intro call, then lock keywords, part categories, and 20 to 40 buyer prompts in a written roadmap."],
  ["02", "Weeks 2 to 4", "Technical and catalog architecture", "Crawl traps, slow templates, priority PDF spec sheets converted to HTML tables, and Product, Organization, and FAQ schema."],
  ["03", "Weeks 3 to 8", "Commercial money pages", "Category, application, and comparison pages with an RFQ form above the fold. Quantity, standard, and ship-to region are on the form."],
  ["04", "Weeks 5 to 10", "AI citations and trade authority", "Directory profiles, trade mentions, and consistent entity data on the sources models already use for supplier shortlists."],
  ["05", "Weeks 8 to 12", "RFQ attribution and day-90 review", "Rankings, prompt share of voice, spec downloads, and quote requests in one scoreboard. You decide whether monthly work continues."],
];

export default function HowItWorksPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h1 className="h-display" style={{ marginTop: 12, maxWidth: "16ch" }}>From buried catalog to inbound RFQ engine in five stages.</h1>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="stage-list">
            {stages.map(([n, week, title, body]) => (
              <article key={n} className="stage">
                <span className="num">{n}</span>
                <div>
                  <p className="eyebrow">{week}</p>
                  <h2 className="h3" style={{ marginTop: 8 }}>{title}</h2>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="ind-actions">
            <Link className="btn btn-primary" href="/book">Book a 20-min audit</Link>
            <Link className="btn btn-ghost" href="/pricing">See pricing</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
