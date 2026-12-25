import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";

type Props = { params: { slug: string } };

/** Old clinic, trades, and SaaS case-study URLs stay addressable, then leave this page. */
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata(): Metadata {
  return {
    title: "Audit examples",
    robots: { index: false, follow: true },
  };
}

export default function RetiredCaseStudyPage(_props: Props) {
  redirect("/results");
}
