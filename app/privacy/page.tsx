import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How rankday handles contact details submitted through the site and free tools.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="page-enter">
      <header className="page-hero">
        <div className="container page-narrow">
          <h1 className="h-display">Privacy</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Forms on this site collect your work email, name, and the domain you ask us to check. We use that to send the report you requested and to reply if you book an audit. We do not sell the list.
          </p>
          <p className="body">Analytics (Google Analytics, Vercel Analytics, Microsoft Clarity, and Meta Pixel where enabled) record page visits. Free audit tools fetch public pages of the URL you submit.</p>
          <p className="body">Questions: {SITE.email}.</p>
        </div>
      </header>
    </article>
  );
}
