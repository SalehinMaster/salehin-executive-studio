import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog/data/posts";
import { siteConfig } from "@/lib/site-config";

const publicPaths = [
  "/",
  "/about",
  "/services",
  "/pricing",
  "/portfolio",
  "/contact",
  "/pitch",
  "/blog",
  "/blog/10-linkedin-post-frameworks",
  "/blog/best-ai-tools-linkedin",
  "/blog/complete-personal-branding-roadmap",
  "/blog/how-ai-improves-linkedin-content",
  "/blog/how-founders-build-authority-2026",
  "/blog/how-to-write-linkedin-hooks",
  "/blog/linkedin-content-calendar-founders",
  "/blog/linkedin-ghostwriting-vs-diy",
  "/blog/linkedin-strategy-ceos",
  "/blog/why-personal-branding-matters",
  "/lead-magnets/100-linkedin-hooks-pdf",
  "/lead-magnets/linkedin-profile-checklist",
  "/lead-magnets/30-day-personal-branding-plan",
  "/tools/content-scheduler",
  "/tools/hook-generator",
  "/tools/profile-optimizer",
  "/tools/profile-score",
  "/blog/how-much-does-linkedin-ghostwriting-cost",
  "/blog/linkedin-headline-examples-for-ceos",
  "/support",
  "/privacy",
  "/terms",
  "/cookies",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths=[...publicPaths,...blogPosts.map(p=>`/blog/${p.slug}`)]; return [...new Set(paths)].map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
