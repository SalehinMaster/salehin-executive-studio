/**
 * Central site identity — SEO, JSON-LD, and newsletter branding.
 */
export const siteConfig = {
  name: "Salehin Executive Studio",
  shortName: "Salehin",
  legalName: "Salehin Executive Studio",
  tagline: "Done-for-you personal branding for busy leaders",
  description:
    "Done-for-you personal branding and content systems for company owners, founders, CEOs and senior executives who have experience to share but no time to manage content.",
  url: (() => {
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    // Ignore retired preview/hosting URLs if an old env value remains.
    if (
      !configured ||
      configured.includes("salehinss71") ||
      configured.includes("vercel.app")
    ) {
      return "https://salehin.executive-studio.workers.dev";
    }
    return configured;
  })(),
  locale: "en_US",
  language: "en",
  founder: "Salehin",
  contactEmail: "salehinss71@gmail.com",
  // Only social profiles confirmed by Salehin are listed.
  twitterHandle: "",
  sameAs: ["https://www.linkedin.com/in/shahriar-salehin7/"] as const,
  keywords: [
    "personal branding",
    "LinkedIn ghostwriting",
    "executive branding",
    "executive content support",
    "founder marketing",
    "authority building",
    "CEO personal brand",
    "LinkedIn strategy",
  ] as const,
  ogImagePath: "/opengraph-image",
} as const;

export type SiteConfig = typeof siteConfig;
