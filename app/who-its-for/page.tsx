import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { industries } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Who rankday works with",
  description: "Industrial manufacturers, tooling makers, OEM component suppliers, equipment brands, technical distributors, and calibration labs.",
  path: "/who-its-for",
});

export default function WhoItsForPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <p className="eyebrow">Fit</p>
          <h1 className="h-display" style={{ marginTop: 12 }}>Manufacturers and technical suppliers with a catalog to sell.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            A good fit has spec data, a real buyer (engineer, procurement, or distributor), and a region you already ship to. Consumer brands, local home services, and pure software products are outside this practice.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container page-narrow">
          <ul>
            {industries.map((industry) => (
              <li key={industry.slug}><Link href={`/industries/${industry.slug}`}>{industry.title}</Link></li>
            ))}
          </ul>
          <p><Link href="/book">Book a 20-minute audit →</Link></p>
        </div>
      </section>
    </div>
  );
}
