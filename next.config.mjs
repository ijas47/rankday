/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        // Permanent (308) apex -> www so Google consolidates signals to one host.
        source: "/:path*",
        has: [{ type: "host", value: "rank-day.com" }],
        destination: "https://www.rank-day.com/:path*",
        permanent: true,
      },
      {
        // SEO Spider was merged into the Website SEO Audit tool.
        source: "/tools/seo-spider",
        destination: "/tools/website-seo-audit",
        statusCode: 301,
      },
      { source: "/ai-info-page", destination: "/ai-info", statusCode: 301 },
      { source: "/ecommerce", destination: "/pricing", statusCode: 301 },
      { source: "/results/:slug", destination: "/results", statusCode: 301 },
      { source: "/seo-agency/:slug", destination: "/", statusCode: 301 },
      ...[
        "/seo-agency-dubai",
        "/best-seo-agency-dubai",
        "/best-web-design-agency-dubai",
        "/best-aeo-agency-dubai",
        "/best-geo-agency-dubai",
        "/seo-agency-uk",
        "/seo-agency-us",
        "/locations",
      ].map((source) => ({ source, destination: "/", statusCode: 301 })),
      ...[
        "/seo-for-plumbers",
        "/seo-for-electricians",
        "/seo-for-maid-services",
        "/seo-for-clinics",
        "/seo-for-law-firms",
        "/seo-for-saas",
        "/seo-for-contractors",
        "/seo-for-interior-designers",
        "/seo-for-fit-out-companies",
        "/seo-for-facilities-management",
      ].map((source) => ({ source, destination: "/industries", statusCode: 301 })),
    ];
  },
};

export default nextConfig;
