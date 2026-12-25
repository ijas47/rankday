import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BookForm } from "./book-form";

export const metadata: Metadata = pageMeta({
  title: "Book a 20-minute pipeline audit",
  description: "A 20-minute look at your manufacturer website, catalog structure, and AI search visibility. No slide deck.",
  path: "/book",
});

export default function BookPage() {
  return (
    <div className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <p className="eyebrow">Audit call</p>
          <h1 className="h-display" style={{ marginTop: 12 }}>Book a 20-minute pipeline audit.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            We open your live site, catalog, and a handful of buyer prompts. You leave with a yes, a no, or a written sprint recommendation.
          </p>
          <BookForm />
        </div>
      </header>
    </div>
  );
}
