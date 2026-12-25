import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { industries, services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.rank-day.com";
  const now = new Date();

  const staticPaths = [
    "",
    "/pricing",
    "/how-it-works",
    "/services",
    "/industries",
    "/faq",
    "/about",
    "/book",
    "/results",
    "/who-its-for",
    "/tools",
    "/tools/ai-visibility-report",
    "/tools/aeo-score",
    "/tools/website-seo-audit",
    "/tools/store-seo-audit",
    "/tools/llms-txt",
    "/ai-visibility-tracker",
    "/ai-info",
    "/what-is-aeo",
    "/get-cited-by-chatgpt",
    "/blog",
    "/privacy",
    "/terms",
    "/partners",
  ];

  return [
    ...staticPaths.map((path, index) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: index === 0 ? 1 : 0.8,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industries.map((industry) => ({
      url: `${base}/industries/${industry.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(`${post.updatedAt}T00:00:00`) : new Date(`${post.publishedAt}T00:00:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
