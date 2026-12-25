import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ToolsClient } from "./tools-client";

export const metadata: Metadata = pageMeta({
  title: "Free diagnostic tools for industrial catalogs",
  description:
    "Industrial AI Shortlist Check, Supplier AI Readiness Score, spec-page SEO audit, catalog SEO audit, and llms.txt generator.",
  path: "/tools",
});

export default function ToolsPage() {
  return <ToolsClient />;
}
