import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { OfferLayout } from "@/components/offer-layout";
import { industries, industryBySlug } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = industryBySlug(params.slug);
  if (!industry) return {};
  return pageMeta({ title: industry.metaTitle, description: industry.metaDescription, path: `/industries/${industry.slug}` });
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const industry = industryBySlug(params.slug);
  if (!industry) notFound();
  return <OfferLayout page={industry} />;
}
