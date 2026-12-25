/** Shared commercial facts for rankday. Keep pricing and claims in this file. */

export const SITE = {
  name: "rankday",
  url: "https://www.rank-day.com",
  email: "sales@rank-day.com",
  whatsapp: "https://wa.me/971565981209",
  bookingText:
    "I want a 20-minute pipeline audit of my industrial website, catalog, and AI search visibility.",
} as const;

export const BOOK_URL = `${SITE.whatsapp}?text=${encodeURIComponent(SITE.bookingText)}`;
export const AUDIT_HREF = "/book";

/**
 * FOUNDER_PROOF: paste the recorded Loom or YouTube URL here.
 * Empty string keeps the poster state on the homepage.
 */
export const FOUNDER_WALKTHROUGH_URL = "";

export const FOUNDER_WALKTHROUGH_TITLE =
  "Watch: How industrial buyers shortlist suppliers in 2026 (3 min)";

export type NavLink = { href: string; label: string; note?: string };

export const coreWork: NavLink[] = [
  { href: "/services/technical-catalog-seo", label: "Technical and catalog SEO" },
  { href: "/services/ai-search", label: "AI search (AEO/GEO)" },
  { href: "/services/spec-page-content", label: "Commercial and spec-page content" },
  { href: "/services/trade-authority", label: "Trade authority and citations" },
  { href: "/services/site-rebuild", label: "Site rebuild and CRO" },
];

export const whoWeHelp: NavLink[] = [
  { href: "/industries/industrial-manufacturers", label: "Industrial manufacturers" },
  { href: "/industries/precision-tooling", label: "Precision tooling and metalworking" },
  { href: "/industries/oem-components", label: "OEM component suppliers" },
  { href: "/industries/industrial-equipment", label: "Industrial equipment" },
  { href: "/industries/technical-distributors", label: "Technical distributors" },
  { href: "/industries/testing-calibration", label: "Testing and calibration labs" },
];

export const freeTools: Array<NavLink & { badge: string; body: string; cta: string }> = [
  {
    href: "/tools/ai-visibility-report",
    label: "Industrial AI Shortlist Check",
    badge: "Live",
    body: "Tests 20 buyer prompts across ChatGPT, Perplexity, and Claude and lists 5 priority fixes.",
    cta: "Run free check",
  },
  {
    href: "/tools/aeo-score",
    label: "Supplier AI Readiness Score",
    badge: "Instant",
    body: "Scores your schema, entity structure, and extractability for AI engines.",
    cta: "Check your score",
  },
  {
    href: "/tools/website-seo-audit",
    label: "Technical and Spec-Page SEO Audit",
    badge: "Technical",
    body: "Scans Core Web Vitals, crawlability, indexation, and schema gaps.",
    cta: "Run site audit",
  },
  {
    href: "/tools/store-seo-audit",
    label: "Catalog and SKU SEO Audit",
    badge: "Catalog",
    body: "Checks product collections, faceted navigation, image alt specs, and duplicate URLs.",
    cta: "Audit catalog",
  },
  {
    href: "/tools/llms-txt",
    label: "llms.txt Generator",
    badge: "Utility",
    body: "Generates a clean, crawler-ready llms.txt file describing your products, specs, and certifications.",
    cta: "Generate file",
  },
];

export type OfferPage = {
  slug: string;
  eyebrow: string;
  title: string;
  lede: string;
  metaTitle: string;
  metaDescription: string;
  points: Array<{ title: string; body: string }>;
};

export const services: OfferPage[] = [
  {
    slug: "technical-catalog-seo",
    eyebrow: "Core work",
    title: "Technical and catalog SEO",
    lede: "Make the catalog crawlable, fast, and unambiguous for Google and for the buyers who search part types, materials, and standards.",
    metaTitle: "Technical and catalog SEO for manufacturers",
    metaDescription:
      "Crawl fixes, catalog architecture, indexable spec tables, and schema for industrial manufacturers and technical suppliers. Fixed 90-day sprints.",
    points: [
      { title: "Crawl and indexation", body: "Remove parameter traps, thin duplicates, and orphan collections so the right SKU and category URLs get indexed." },
      { title: "Template speed", body: "Rebuild slow catalog templates against Core Web Vitals so procurement pages load on the first visit." },
      { title: "Spec tables in HTML", body: "Turn priority PDF spec sheets into HTML tables with units, tolerances, materials, and certifications." },
      { title: "Product and organization schema", body: "Deploy Product, Organization, and FAQ schema that matches the visible page." },
    ],
  },
  {
    slug: "ai-search",
    eyebrow: "Core work",
    title: "AI search (AEO/GEO)",
    lede: "Get named when an engineer or buyer asks ChatGPT, Perplexity, Claude, or Google AI Overviews for certified suppliers.",
    metaTitle: "AI search for industrial suppliers (AEO and GEO)",
    metaDescription:
      "Buyer-prompt tracking, citation-ready spec pages, and entity structure so manufacturers show up in AI supplier shortlists.",
    points: [
      { title: "Buyer prompt map", body: "Lock 20 to 40 real prompts: standards, materials, MOQs, applications, and distributor versus OEM intent." },
      { title: "Extractable answers", body: "Put a direct answer, a spec table, and a quote path on every commercial page." },
      { title: "Shortlist tracking", body: "Record whether your brand is named, linked, or absent on the agreed prompt set." },
      { title: "Entity clarity", body: "State what you manufacture, where you ship, and which certifications you hold in language models can quote." },
    ],
  },
  {
    slug: "spec-page-content",
    eyebrow: "Core work",
    title: "Commercial and spec-page content",
    lede: "Publish the pages procurement teams use to compare suppliers: categories, applications, materials, and vendor comparisons.",
    metaTitle: "Spec-page content for industrial RFQs",
    metaDescription:
      "Category, application, and comparison pages with RFQ forms for manufacturers, OEMs, and technical distributors.",
    points: [
      { title: "Category pages", body: "One page per part family with specs, standards, MOQ, and a quote form above the fold." },
      { title: "Application guides", body: "Pages for the jobs buyers search: cutting, joining, sealing, testing, conveying, and similar use cases." },
      { title: "Comparison pages", body: "Honest vendor and material comparisons that name the decision criteria a buyer already has." },
      { title: "Quote path", body: "Forms that ask for quantity, standard, drawing or spec, and ship-to region." },
    ],
  },
  {
    slug: "trade-authority",
    eyebrow: "Core work",
    title: "Trade authority and citations",
    lede: "Place the brand on industrial directories, standards-adjacent listings, and trade publications that buyers and models already trust.",
    metaTitle: "Trade citations for industrial manufacturers",
    metaDescription:
      "Directory listings, trade mentions, and third-party citations that support Google rankings and AI supplier shortlists.",
    points: [
      { title: "Directory map", body: "List the trade directories and association profiles that match your product families and regions." },
      { title: "Consistent entity data", body: "Same legal name, products, certifications, and URL everywhere a buyer or model can find you." },
      { title: "Trade mentions", body: "Pitch factual product explainers to publications that already rank for your category." },
      { title: "Citation log", body: "Track which sources appear when AI answers name suppliers in your category." },
    ],
  },
  {
    slug: "site-rebuild",
    eyebrow: "Core work",
    title: "Site rebuild and CRO",
    lede: "Replace a brochure site with a fast commercial site: clear capabilities, spec access, and an RFQ path on every money page.",
    metaTitle: "Manufacturer website rebuild and RFQ conversion",
    metaDescription:
      "5 to 8 page commercial rebuilds, or catalog template work, aimed at quote requests from engineers and procurement teams.",
    points: [
      { title: "Commercial information architecture", body: "Capabilities, industries served, certifications, catalog, and contact. No filler pages." },
      { title: "RFQ above the fold", body: "Quote, spec download, and application fit on the pages that already have buying intent." },
      { title: "Proof modules", body: "Certifications, capacity, lead time, and shipping regions stated in plain text." },
      { title: "Measurement", body: "Quote requests, spec downloads, and key landing pages in one scoreboard by day 90." },
    ],
  },
];

export const industries: OfferPage[] = [
  {
    slug: "industrial-manufacturers",
    eyebrow: "Who we help",
    title: "Industrial manufacturers",
    lede: "Plants that sell direct or through distributors and need category pages, spec sheets, and certifications to produce inbound RFQs.",
    metaTitle: "SEO and AI search for industrial manufacturers",
    metaDescription:
      "rankday builds catalog structure, spec pages, and AI shortlist readiness for industrial manufacturers selling into the US, UK, EU, GCC, and export markets.",
    points: [
      { title: "What buyers search", body: "Process, material, standard, capacity, and region. Example: ISO certified manufacturer plus the part family and bulk supply." },
      { title: "What we publish", body: "Category pages, HTML spec tables, application notes, and a quote form that captures MOQ and destination." },
      { title: "Where you get found", body: "Google category queries and AI prompts that ask for three qualified suppliers." },
    ],
  },
  {
    slug: "precision-tooling",
    eyebrow: "Who we help",
    title: "Precision tooling and metalworking",
    lede: "Cutting tools, abrasives, fixtures, and contract machining shops whose advantage lives in tolerances and grades.",
    metaTitle: "SEO for precision tooling and metalworking suppliers",
    metaDescription:
      "Turn tooling grades, tolerances, and coating data into indexable pages that engineers and buyers can shortlist.",
    points: [
      { title: "Grade and geometry pages", body: "Separate pages for families, grades, and coatings instead of one PDF for the whole line." },
      { title: "Standards on the page", body: "ISO, DIN, ANSI, and equivalent marks written next to the spec, not buried in a scan." },
      { title: "Distributor and OEM intent", body: "Different paths for plants buying direct and distributors asking about bulk and private label." },
    ],
  },
  {
    slug: "oem-components",
    eyebrow: "Who we help",
    title: "OEM component suppliers",
    lede: "Makers of parts that sit inside someone else's product: fasteners, seals, sensors, castings, and similar components.",
    metaTitle: "SEO for OEM component suppliers",
    metaDescription:
      "Application pages, material comparisons, and RFQ flows for OEM component producers selling to engineering and procurement teams.",
    points: [
      { title: "Application fit", body: "Pages organized by the machine or assembly the part goes into, plus the material and standard." },
      { title: "Drawing-ready quotes", body: "Forms that accept volume, annual quantity, and a note for drawings or STEP files." },
      { title: "Alternate sourcing queries", body: "Comparison pages for buyers looking for a second source or a regional supplier." },
    ],
  },
  {
    slug: "industrial-equipment",
    eyebrow: "Who we help",
    title: "Industrial equipment",
    lede: "Equipment brands whose buyers compare throughput, power, footprint, and service coverage before they request a quote.",
    metaTitle: "SEO and AI search for industrial equipment brands",
    metaDescription:
      "Model pages, spec comparisons, and service-region proof for industrial equipment brands that need qualified RFQs.",
    points: [
      { title: "Model and range pages", body: "One indexable page per range, with the specs buyers paste into comparison sheets." },
      { title: "Service and spare parts", body: "Separate paths for new equipment, spares, and service territories." },
      { title: "Shortlist criteria", body: "Lead time, install support, and certifications stated where AI answers look for them." },
    ],
  },
  {
    slug: "technical-distributors",
    eyebrow: "Who we help",
    title: "Technical distributors",
    lede: "Specialty distributors with multi-brand catalogs who lose RFQs to manufacturers with cleaner product URLs.",
    metaTitle: "Catalog SEO for technical distributors",
    metaDescription:
      "Collection architecture, faceted navigation hygiene, and SKU page quality for technical and specialty distributors.",
    points: [
      { title: "Collection architecture", body: "Brand, category, and application collections that do not create endless duplicate URLs." },
      { title: "SKU essentials", body: "Manufacturer part number, specs, availability signal, and a quote or cart path on the product URL." },
      { title: "Line-card authority", body: "Clear manufacturer relationships so buyers and models know you are an authorized source." },
    ],
  },
  {
    slug: "testing-calibration",
    eyebrow: "Who we help",
    title: "Testing and calibration labs",
    lede: "Labs and inspection firms that should be found for standards, industries served, and accreditation scope.",
    metaTitle: "SEO for testing and calibration labs",
    metaDescription:
      "Accreditation scope, method pages, and industry applications for testing and calibration labs that need inbound project enquiries.",
    points: [
      { title: "Scope pages", body: "Methods, standards, and industries written as pages, not a single accreditation PDF." },
      { title: "Turnaround and coverage", body: "On-site versus lab, regions covered, and typical lead times in plain text." },
      { title: "Buyer prompts", body: "Queries such as accredited calibration for a named instrument class and region." },
    ],
  },
];

export type Plan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  payment: string;
  fit: string;
  includes: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "foundation",
    name: "Foundation Sprint",
    price: "$4,900 fixed",
    cadence: "90 days",
    payment: "Paid 50% to start, 50% on day 45.",
    fit: "Specialist fabricators, labs, and focused manufacturers (under 100 SKUs).",
    includes: [
      "Technical SEO overhaul or a 5 to 8 page commercial site rebuild",
      "15 locked commercial keywords and buyer prompts",
      "HTML spec-table conversion for priority PDFs",
      "Full schema and llms.txt",
      "4 bottom-funnel commercial pages",
      "Weekly Loom updates",
    ],
    cta: "Book Foundation call",
  },
  {
    id: "pipeline",
    name: "Catalog and Pipeline Sprint",
    price: "$7,900 fixed",
    cadence: "90 days",
    payment: "Paid 50% to start, 50% on day 45.",
    fit: "Mid-size manufacturers and technical distributors with multi-SKU catalogs.",
    includes: [
      "Everything in Foundation",
      "Catalog and collection architecture (up to 500 SKUs, scalable for larger catalogs)",
      "30 locked commercial keywords and AI buyer prompts",
      "8 commercial, comparison, and application pages",
      "Trade directory and industry placements",
      "Bi-weekly AI shortlist tracking",
      "RFQ conversion work on the money pages",
    ],
    cta: "Book Pipeline call",
    featured: true,
  },
  {
    id: "growth",
    name: "Ongoing Growth Program",
    price: "From $3,500",
    cadence: "per month",
    payment: "Optional after day 90, or a direct start for established sites.",
    fit: "Manufacturers expanding across US, UK, EU, or GCC territories.",
    includes: [
      "Monthly bottom-funnel commercial pages",
      "Trade placements and authority work",
      "Competitor displacement on Google and AI prompts",
      "Technical monitoring",
      "Bi-weekly strategy calls",
    ],
    cta: "Scope monthly plan",
  },
];

export const catalogScale = {
  name: "Catalog Scale Sprint",
  price: "$12,900 fixed",
  cadence: "90 days",
  payment: "Paid 50% to start, 50% on day 45.",
  fit: "Manufacturers and distributors with roughly 500 to 2,000+ SKUs.",
  includes: [
    "Everything in Catalog and Pipeline",
    "Collection templates and faceted-navigation rules for large catalogs",
    "Bulk spec-field and image alt patterns across the priority SKU set",
    "40 locked commercial keywords and buyer prompts",
    "Indexation controls so filters do not create duplicate URLs",
  ],
};

export const regionalPricing: Array<{ market: string; foundation: string; pipeline: string; scale: string; monthly: string }> = [
  { market: "United States", foundation: "$4,900", pipeline: "$7,900", scale: "$12,900", monthly: "From $3,500" },
  { market: "United Kingdom", foundation: "£3,900", pipeline: "£6,200", scale: "£10,200", monthly: "From £2,800" },
  { market: "Eurozone", foundation: "€4,500", pipeline: "€7,300", scale: "€11,900", monthly: "From €3,200" },
  { market: "UAE / GCC", foundation: "AED 18,000", pipeline: "AED 29,000", scale: "AED 47,000", monthly: "From AED 12,900" },
  { market: "India (export-focused)", foundation: "₹3,99,000", pipeline: "₹6,49,000", scale: "₹10,49,000", monthly: "From ₹2,85,000" },
];

export const homeFaqs: Array<{ q: string; a: string }> = [
  {
    q: "When should the first RFQs show up?",
    a: "Technical fixes and the first commercial pages ship in weeks 2 to 8. Quote requests depend on your category, domain history, and how fast spec data is approved. We review rankings, AI prompt coverage, spec downloads, and quote requests together on day 90. We do not promise a quote count on day 30.",
  },
  {
    q: "Do you rebuild the site or work on the one we have?",
    a: "Both are in scope. If the current templates can be crawled, sped up, and given real spec pages, we work on them. If the site is a thin brochure or a locked PDF library, Foundation includes a 5 to 8 page commercial rebuild. You hear which path in the written roadmap before you sign.",
  },
  {
    q: "Can you handle large PDF libraries and SKU catalogs?",
    a: "Yes, with a priority order. Foundation converts the spec sheets that match your commercial keywords. Catalog and Pipeline covers architecture up to about 500 SKUs. Catalog Scale is the fixed sprint for roughly 500 to 2,000+ SKUs. Larger catalogs get a written sample size, not a promise to hand-write every SKU.",
  },
  {
    q: "How do you measure AI citations?",
    a: "We lock a prompt list in writing. On a set schedule we record whether your brand is named, whether your domain is linked, and which third-party sources the answer cites, across ChatGPT, Perplexity, Claude, and Google AI Overviews. The free Industrial AI Shortlist Check is the same shape of report you can run before the call.",
  },
  {
    q: "Do you work across the US, UK, EU, GCC, and India?",
    a: "Yes. The sprint is scoped to the regions you actually sell into. Pricing is published in USD, GBP, EUR, AED, and INR. Hreflang, shipping regions, and certification marks are part of the roadmap when you sell in more than one market.",
  },
  {
    q: "What happens after day 90?",
    a: "You keep the site, the pages, the schema, and the prompt list. Stop there, or continue on the monthly program for new commercial pages, trade placements, and prompt tracking. Monthly work is optional and scoped in writing.",
  },
];

export function serviceBySlug(slug: string) {
  return services.find((item) => item.slug === slug);
}

export function industryBySlug(slug: string) {
  return industries.find((item) => item.slug === slug);
}
