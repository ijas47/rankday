import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ScrollProgress } from "@/components/scroll-progress";
import { ReferralAttribution } from "@/components/referral-attribution";
import { MetaPixel } from "@/components/meta-pixel";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/site";

// Self-hosted. next/font/google crashes when Google returns extensionless /l/font URLs.
const display = localFont({
  src: [
    { path: "./fonts/space-grotesk-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/space-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-display",
  fallback: ["system-ui", "sans-serif"],
});

const sans = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-sans",
  fallback: ["system-ui", "sans-serif"],
});

const mono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-mono",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: false,
});

const title = "SEO and AI search for industrial manufacturers | rankday";
const description =
  "rankday turns catalogs, spec sheets, and manufacturer sites into RFQs from Google and AI shortlists. Fixed 90-day sprints from $4,900.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | rankday" },
  description,
  metadataBase: new URL(SITE.url),
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "48x48" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
    ],
    shortcut: ["/favicon.ico?v=3"],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: "rankday",
    title,
    description,
    url: SITE.url,
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, alt: "rankday. SEO and AI search for industrial manufacturers." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png?v=3"],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE.url}/#organization`,
  name: "rankday",
  alternateName: ["rank-day", "rank day", "rank-day.com"],
  url: SITE.url,
  email: SITE.email,
  description:
    "rankday is an SEO and AI search agency for industrial manufacturers, technical suppliers, and specialty distributors. Fixed 90-day sprints turn catalogs and spec sheets into qualified RFQs from Google and AI shortlists.",
  founder: {
    "@type": "Person",
    "@id": `${SITE.url}/#ijas-abdulla`,
    name: "Ijas Abdulla",
    sameAs: ["https://x.com/ijas47"],
  },
  sameAs: ["https://x.com/ijas47", SITE.url],
  areaServed: ["United States", "United Kingdom", "European Union", "United Arab Emirates", "GCC", "India"],
  serviceType: [
    "Technical and catalog SEO",
    "Answer engine optimization",
    "Generative engine optimization",
    "Industrial spec-page content",
    "Trade citation building",
  ],
  knowsAbout: [
    "Industrial SEO",
    "Catalog SEO",
    "AEO",
    "GEO",
    "Product schema",
    "AI supplier shortlists",
    "RFQ generation",
  ],
  priceRange: "$4,900-$12,900",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Industrial SEO and AI search sprints",
    itemListElement: [
      { "@type": "Offer", name: "Foundation Sprint", price: "4900", priceCurrency: "USD", url: `${SITE.url}/pricing` },
      { "@type": "Offer", name: "Catalog and Pipeline Sprint", price: "7900", priceCurrency: "USD", url: `${SITE.url}/pricing` },
      { "@type": "Offer", name: "Catalog Scale Sprint", price: "12900", priceCurrency: "USD", url: `${SITE.url}/pricing` },
      { "@type": "Offer", name: "Ongoing Growth Program", price: "3500", priceCurrency: "USD", url: `${SITE.url}/pricing` },
    ],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#ijas-abdulla`,
  name: "Ijas Abdulla",
  url: `${SITE.url}/about`,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: "rankday" },
  description: "Founder of rankday. 16 years of commercial B2B growth, go-to-market, and technical search work.",
  sameAs: ["https://x.com/ijas47"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: "rankday",
  url: SITE.url,
  description: "SEO and AI search for industrial manufacturers and technical suppliers.",
  publisher: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: "rankday" },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ["Industrial AI Shortlist Check", "/tools/ai-visibility-report", "20 buyer prompts across ChatGPT, Perplexity, and Claude, plus 5 priority fixes."],
    ["Supplier AI Readiness Score", "/tools/aeo-score", "Instant schema, entity, and citation readiness score."],
    ["Technical and Spec-Page SEO Audit", "/tools/website-seo-audit", "Crawl, indexation, Core Web Vitals, and schema audit."],
    ["Catalog and SKU SEO Audit", "/tools/store-seo-audit", "Catalog, collection, and SKU SEO audit."],
    ["llms.txt Generator", "/tools/llms-txt", "Generator for a crawler-ready llms.txt file."],
  ].map(([name, path, text]) => ({
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE.url}${path}`,
    description: text,
    provider: { "@id": `${SITE.url}/#organization` },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      </head>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-Z9ZNM6G5N4" strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Z9ZNM6G5N4');
        `}
      </Script>
      <MetaPixel />
      <Script id="ms-clarity-init" strategy="lazyOnload">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "wu87tvych7");
        `}
      </Script>
      <body>
        <ScrollProgress />
        <ReferralAttribution />
        <div className="shell">
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
