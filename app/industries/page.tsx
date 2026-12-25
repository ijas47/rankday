import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { industries } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Industries: manufacturers, OEMs, and technical distributors",
  description: "SEO and AI search for industrial manufacturers, precision tooling, OEM components, equipment brands, technical distributors, and calibration labs.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Industries</p>
          <h1 className="h-display" style={{ marginTop: 12, maxWidth: "18ch" }}>Built for plants, catalogs, and procurement teams.</h1>
          <p className="lede" style={{ marginTop: 16 }}>US, UK, EU, UAE/GCC, and export-focused manufacturers in India.</p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container pain-grid">
          {industries.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} className="pain-card">
              <h2 className="h3">{industry.title}</h2>
              <p>{industry.lede}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
