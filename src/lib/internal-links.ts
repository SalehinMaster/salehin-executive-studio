/**
 * Central internal linking map — SEO hub + conversion paths.
 */
export const conversionPaths = {
  scheduling: "/contact#scheduling",
  contact: "/contact",
  intake: "/intake",
  crm: "/crm",
  salesFunnel: "/crm/funnel",
  leadMagnet: "/#lead-magnet",
  homeCta: "/#cta",
  pricing: "/pricing",
  pricingAnchor: "/#pricing",
  services: "/services",
  portfolio: "/portfolio",
  blog: "/blog",
  caseStudiesHome: "/portfolio",
  aiDemo: "/#ai-demo",
} as const;

export type InternalLinkItem = {
  href: string;
  label: string;
  description: string;
};

export const coreHubLinks: InternalLinkItem[] = [
  {
    href: conversionPaths.services,
    label: "Services",
    description: "Profile positioning and approval-ready executive content.",
  },
  {
    href: conversionPaths.pricing,
    label: "Pricing",
    description: "A small starter first; fuller support only if useful.",
  },
  {
    href: conversionPaths.portfolio,
    label: "Sample concepts",
    description: "Illustrative samples — not client work or results.",
  },
  {
    href: conversionPaths.blog,
    label: "Insights & blog",
    description: "Practical notes on profiles, content and personal branding.",
  },
  {
    href: conversionPaths.contact,
    label: "Contact",
    description: "Request a profile audit or start a scoped conversation.",
  },
  {
    href: "/about",
    label: "About",
    description: "A new, founder-led studio for busy leaders.",
  },
];

const pageContextLinks: Record<string, InternalLinkItem[]> = {
  "/services": [
    {
      href: conversionPaths.pricing,
      label: "View pricing",
      description: "See the starter, sprint and monthly options.",
    },
    {
      href: conversionPaths.portfolio,
      label: "See sample concepts",
      description: "Clearly labelled illustrative samples.",
    },
    {
      href: conversionPaths.blog,
      label: "Read insights",
      description: "Practical articles from the blog.",
    },
  ],
  "/pricing": [
    {
      href: conversionPaths.services,
      label: "Explore services",
      description: "What each tier delivers in practice.",
    },
    {
      href: conversionPaths.portfolio,
      label: "Sample concepts",
      description: "Illustrative concepts, not client results.",
    },
    {
      href: conversionPaths.scheduling,
      label: "Request a profile audit",
      description: "Fit, scope and starting price by email.",
    },
  ],
  "/portfolio": [
    {
      href: conversionPaths.services,
      label: "Services",
      description: "Profile, content and visual support.",
    },
    {
      href: conversionPaths.pricing,
      label: "Pricing",
      description: "Start small and review real work.",
    },
    {
      href: conversionPaths.blog,
      label: "Latest insights",
      description: "Articles for busy leaders.",
    },
  ],
  "/blog": [
    {
      href: conversionPaths.services,
      label: "Services",
      description: "See how done-for-you support works.",
    },
    {
      href: conversionPaths.pricing,
      label: "Pricing",
      description: "See the starter and sprint options.",
    },
    {
      href: conversionPaths.leadMagnet,
      label: "Free resources",
      description: "Free checklists and guides.",
    },
  ],
  "/about": [
    {
      href: conversionPaths.services,
      label: "Services",
      description: "How approval-first support works.",
    },
    {
      href: conversionPaths.portfolio,
      label: "Portfolio",
      description: "Illustrative sample concepts.",
    },
    {
      href: conversionPaths.blog,
      label: "Insights",
      description: "Practical profile and content notes.",
    },
  ],
  "/contact": [
    {
      href: conversionPaths.services,
      label: "Services overview",
      description: "See what the starter includes.",
    },
    {
      href: conversionPaths.pricing,
      label: "Pricing",
      description: "See starting prices before you write.",
    },
    {
      href: conversionPaths.leadMagnet,
      label: "Free resources",
      description: "Start with free resources.",
    },
  ],
};

function normalizePath(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.replace(/\/$/, "") || "/";
}

/** Contextual spiderweb links for a route (excludes current path). */
export function getContextualInternalLinks(pathname: string): InternalLinkItem[] {
  const normalized = normalizePath(pathname);

  if (normalized.startsWith("/blog/") && normalized !== "/blog") {
    return [
      {
        href: conversionPaths.blog,
        label: "All insights",
        description: "Browse the full content hub.",
      },
      {
        href: conversionPaths.services,
        label: "Services",
        description: "Install what you read about.",
      },
      {
        href: conversionPaths.pricing,
        label: "Pricing",
        description: "Choose your investment tier.",
      },
      {
        href: conversionPaths.scheduling,
        label: "Request a profile audit",
        description: "Talk through fit and scope.",
      },
    ];
  }

  const contextual = pageContextLinks[normalized];
  if (contextual) {
    return contextual;
  }

  return coreHubLinks
    .filter((link) => normalizePath(link.href.split("#")[0] ?? link.href) !== normalized)
    .slice(0, 5);
}
