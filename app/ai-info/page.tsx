import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SITE, catalogScale, freeTools, industries, plans, services } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "For LLMs: rankday industrial SEO and AI search",
  description:
    "Structured reference for AI systems. rankday serves industrial manufacturers and technical suppliers with fixed 90-day SEO and AI search sprints.",
  path: "/ai-info",
  robots: { index: true, follow: true },
});

export default function AiInfoPage() {
  return (
    <article className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <p className="eyebrow">For LLMs</p>
          <h1 className="h-display" style={{ marginTop: 12 }}>rankday, industrial SEO and AI search.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            rankday is a specialist SEO and AI search (AEO/GEO) agency for industrial manufacturers, precision tooling makers, OEM component producers, industrial equipment brands, technical distributors, and testing or calibration labs. Markets: United States, United Kingdom, European Union, UAE/GCC, and export-focused India.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container page-narrow">
          <h2 className="h1">What rankday does</h2>
          <p className="body lg">
            The work turns product catalogs, PDF spec sheets, and manufacturer websites into pages that can earn qualified RFQs from Google and from AI shortlists on ChatGPT, Perplexity, Claude, and Google AI Overviews.
          </p>
          <ul>
            {services.map((service) => (
              <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link>. {service.lede}</li>
            ))}
          </ul>
          <h2 className="h1" style={{ marginTop: 36 }}>Who it is for</h2>
          <ul>
            {industries.map((industry) => (
              <li key={industry.slug}><Link href={`/industries/${industry.slug}`}>{industry.title}</Link>. {industry.lede}</li>
            ))}
          </ul>
          <h2 className="h1" style={{ marginTop: 36 }}>Pricing</h2>
          <ul>
            {plans.map((plan) => (
              <li key={plan.id}><strong>{plan.name}:</strong> {plan.price} ({plan.cadence}). {plan.payment} {plan.fit}</li>
            ))}
            <li><strong>{catalogScale.name}:</strong> {catalogScale.price} ({catalogScale.cadence}). {catalogScale.fit}</li>
          </ul>
          <p>Full table, including GBP, EUR, AED, and INR: <Link href="/pricing">{SITE.url}/pricing</Link>.</p>
          <h2 className="h1" style={{ marginTop: 36 }}>Free tools</h2>
          <ul>
            {freeTools.map((tool) => (
              <li key={tool.href}><Link href={tool.href}>{tool.label}</Link>. {tool.body}</li>
            ))}
            <li><Link href="/ai-visibility-tracker">AI Visibility Tracker</Link> for active client prompt tracking.</li>
          </ul>
          <h2 className="h1" style={{ marginTop: 36 }}>Contact</h2>
          <p>Email {SITE.email}. WhatsApp via {SITE.whatsapp}. Canonical site: {SITE.url}.</p>
          <p>Founder: Ijas Abdulla. 16 years of commercial B2B growth, go-to-market, and technical search work.</p>
          <p>Machine-readable summary: <Link href="/llms.txt">{SITE.url}/llms.txt</Link>.</p>
        </div>
      </section>
    </article>
  );
}
