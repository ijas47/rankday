import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AboutClient } from "./about-client";

export const metadata: Metadata = pageMeta({
  title: "About rankday",
  description:
    "rankday is the SEO and AI search practice of Ijas Abdulla, built for industrial manufacturers and technical suppliers. Fixed 90-day sprints.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutClient />;
}
