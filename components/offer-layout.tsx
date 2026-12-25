import Link from "next/link";
import { type OfferPage } from "@/lib/site";

export function OfferLayout({ page }: { page: OfferPage }) {
  return (
    <article className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="h-display" style={{ marginTop: 12 }}>{page.title}</h1>
          <p className="lede" style={{ marginTop: 16 }}>{page.lede}</p>
          <div className="ind-actions">
            <Link className="btn btn-primary" href="/book">Book a 20-min audit</Link>
            <Link className="btn btn-ghost" href="/pricing">View pricing</Link>
          </div>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container page-narrow point-list">
          {page.points.map((point, index) => (
            <article key={point.title} className="pain-card">
              <span className="num">0{index + 1}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{point.title}</h2>
              <p>{point.body}</p>
            </article>
          ))}
          <p>
            <Link href="/tools/ai-visibility-report">Run the Industrial AI Shortlist Check on your domain →</Link>
          </p>
        </div>
      </section>
    </article>
  );
}
