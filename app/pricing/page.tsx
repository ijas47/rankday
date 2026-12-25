import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PricingView } from "./pricing-view";

export const metadata: Metadata = pageMeta({
  title: "Pricing for industrial SEO and AI search",
  description: "Foundation $4,900, Catalog and Pipeline $7,900, Catalog Scale $12,900, monthly growth from $3,500. USD, GBP, EUR, AED, and INR.",
  path: "/pricing",
});

export default function PricingPage() {
  return <PricingView />;
}
