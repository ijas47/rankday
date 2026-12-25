import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FAQClient } from "./faq-client";
import { faqs } from "./faq-data";

export const metadata: Metadata = pageMeta({
  title: "FAQ for industrial SEO and AI search",
  description:
    "Timelines, existing sites, large catalogs, AI citation measurement, multi-region work, and what happens after the 90-day sprint.",
  path: "/faq",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQClient />
    </>
  );
}
