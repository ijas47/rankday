import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Services for industrial manufacturers",
  description: "Technical catalog SEO, AI search, spec-page content, trade citations, and commercial site rebuilds for manufacturers and technical suppliers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1 className="h-display" style={{ marginTop: 12, maxWidth: "16ch" }}>The work that moves a catalog onto a shortlist.</h1>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container pain-grid">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="pain-card">
              <h2 className="h3">{service.title}</h2>
              <p>{service.lede}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
