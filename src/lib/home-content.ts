export const problemSolutionPairs = [
  {
    problem: { title: "No time to write", description: "You have experience worth sharing, but daily business leaves no time to plan and write content." },
    solution: { title: "Done-for-you drafting", description: "Share a short brief or voice note. We prepare approval-ready drafts in your voice." },
  },
  {
    problem: { title: "Weak or inactive profile", description: "Your LinkedIn or Facebook profile does not clearly show your role, experience and credibility." },
    solution: { title: "Profile positioning", description: "We audit the profile and rewrite the headline and About section around verified facts." },
  },
  {
    problem: { title: "Inconsistent presence", description: "Occasional posts make it hard for people to understand what you stand for." },
    solution: { title: "Simple content rhythm", description: "A practical content plan built around your experience, audience and available time." },
  },
  {
    problem: { title: "Fear of wrong words", description: "One inaccurate or generic post can damage trust in your name and company." },
    solution: { title: "Approval first", description: "Nothing is published without your review. Facts and opinions must come from you." },
  },
] as const;

export const services = [
  {
    title: "Executive Profile Starter",
    outcomeHeadline: "Start with a clear profile and approval-ready content",
    outcomes: [
      { metric: "7–10", label: "days" },
      { metric: "2", label: "post drafts" },
      { metric: "1", label: "revision round" },
    ],
  },
  {
    title: "Profile Positioning",
    outcomeHeadline: "Make your experience easy to understand",
    outcomes: [
      { metric: "3", label: "headline options" },
      { metric: "1", label: "About rewrite" },
      { metric: "5", label: "priority fixes" },
    ],
  },
  {
    title: "Executive Content Support",
    outcomeHeadline: "Consistent drafts without adding writing to your schedule",
    outcomes: [
      { metric: "Brief", label: "voice note or notes" },
      { metric: "Draft", label: "human reviewed" },
      { metric: "Approve", label: "before publishing" },
    ],
  },
  {
    title: "Carousel & Visual Support",
    outcomeHeadline: "Clean visuals that support your message",
    outcomes: [
      { metric: "1", label: "visual in full sprint" },
      { metric: "Clear", label: "executive design" },
      { metric: "Yours", label: "final approval" },
    ],
  },
  {
    title: "Company Page Support",
    outcomeHeadline: "Align leadership and company presence",
    outcomes: [
      { metric: "Audit", label: "page clarity" },
      { metric: "Plan", label: "content ideas" },
      { metric: "Role", label: "based access only" },
    ],
  },
] as const;

export const featureTools = [
  { id: "linkedin-generator", title: "Post Draft Helper", description: "A starting draft from your brief — always reviewed and approved by you.", span: "large" as const },
  { id: "hook-generator", title: "Hook Ideas", description: "Opening lines matched to your topic and audience.", span: "default" as const },
  { id: "bio-optimizer", title: "Bio Review", description: "Clearer profile wording based on your real role and experience.", span: "default" as const },
  { id: "carousel-generator", title: "Carousel Outline", description: "A simple slide-by-slide structure for one clear idea.", span: "wide" as const },
  { id: "content-rewriter", title: "Content Rewrite", description: "Tighten tone and clarity while keeping your meaning.", span: "default" as const },
  { id: "cta-generator", title: "Closing Line Ideas", description: "Natural endings without hype or false promises.", span: "default" as const },
] as const;

// Illustrative concepts only — not client work and not results.
export const portfolioItems = [
  { title: "Sample: Founder Profile", category: "Sample concept · Profile", description: "Illustrative headline, About section and first-post direction for a busy founder. Not commissioned client work." },
  { title: "Sample: Corporate Executive", category: "Sample concept · Content", description: "Illustrative leadership post and carousel outline based on a fictional brief. Not a client result." },
  { title: "Sample: Business Owner", category: "Sample concept · Starter", description: "Illustrative profile audit and seven-day content idea list. Not commissioned client work." },
] as const;

// No verified Studio metrics, clients, badges or testimonials are claimed yet.
export const socialProofMetrics = [] as const;
export const socialProofClients = [] as const;
export const authorityBadges = [] as const;
export const engagementImprovements = [] as const;
export const caseStudies = [] as const;
export const testimonials = [] as const;

export const pricingTiers = [
  {
    id: "starter",
    name: "Executive Profile Starter",
    description: "A small first step for busy owners, founders and executives. Final quote depends on scope.",
    price: "US$99",
    period: "starting",
    localPrice: "Bangladesh: BDT 7,500",
    features: [
      "7–10 day starter",
      "LinkedIn or Facebook profile audit",
      "Headline options + About rewrite",
      "Short positioning note",
      "2 executive post drafts",
      "7-day content idea list",
      "1 consolidated revision round",
    ],
    cta: "Request a Profile Audit",
    highlighted: true,
    badge: "Start here",
  },
  {
    id: "sprint",
    name: "Executive Brand Starter Sprint",
    description: "A fuller 14-day sprint when you want more content and a visual.",
    price: "US$199",
    period: "",
    localPrice: "Bangladesh: BDT 12,000",
    features: [
      "Profile audit + positioning rewrite",
      "One-page voice guide",
      "4 executive post drafts",
      "1 carousel or visual",
      "30-day content calendar",
      "Approval-ready delivery pack",
    ],
    cta: "Discuss the Sprint",
    highlighted: false,
  },
  {
    id: "monthly",
    name: "Monthly Content Support",
    description: "Discussed after a successful starter, based on volume and delivery load.",
    price: "Custom",
    period: "",
    localPrice: "",
    features: [
      "Content planning",
      "Approval-ready post drafts",
      "Profile support",
      "Optional visual support",
      "Monthly review",
      "No follower, lead or income guarantee",
    ],
    cta: "Start With the Starter",
    highlighted: false,
  },
] as const;

export const faqs = [
  { id: "pricing", category: "Pricing", question: "How much does it cost to start?", answer: "The Executive Profile Starter starts at US$99 internationally (Bangladesh: BDT 7,500). The final quote depends on the actual scope. A fuller 14-day sprint is US$199 (Bangladesh: BDT 12,000)." },
  { id: "included", category: "Pricing", question: "What is included in the starter?", answer: "A profile audit, headline options, About rewrite, short positioning note, two post drafts, a seven-day content idea list and one consolidated revision round over 7–10 days." },
  { id: "timeline", category: "Delivery", question: "How long does the starter take?", answer: "Usually 7–10 days after payment and your input are received. If feedback takes longer, the delivery date moves accordingly." },
  { id: "input", category: "Delivery", question: "What do you need from me?", answer: "A short questionnaire, a brief or voice note, your profile link, verified facts about your role and company, and your feedback on drafts. We never ask for your password." },
  { id: "approval", category: "Trust", question: "Will anything be published without my approval?", answer: "No. Drafts are prepared for your review, and nothing should be published until you approve the exact wording." },
  { id: "voice", category: "Trust", question: "Will the content sound like me?", answer: "We use your brief, real experience and preferred tone, then revise with your feedback. We do not invent stories, achievements or opinions in your name." },
  { id: "ai", category: "Trust", question: "Do you use AI?", answer: "AI may assist with research or early drafting, but final content is human-reviewed and must be approved by you. Confidential information should be marked clearly before sharing." },
  { id: "results", category: "Results", question: "Do you guarantee followers, leads or income?", answer: "No. We promise the agreed deliverables, clear communication and approval-first process — not follower growth, leads, sales or income." },
  { id: "proof", category: "Results", question: "Do you have client case studies?", answer: "Salehin Executive Studio is new and does not claim verified client case studies yet. Anything labelled Sample is an illustrative concept, not client work." },
  { id: "ownership", category: "Delivery", question: "Who owns the final content?", answer: "After payment, the final approved deliverables are yours to use. We will not use your name, photo or work in a portfolio without your permission." },
  { id: "linkedin-growth-start", category: "LinkedIn Growth", question: "How does LinkedIn growth start for a busy leader?", answer: "It starts with a clear profile: who you help, what you are known for, and proof a visitor can verify. Then we plan useful posts around your real experience. Growth is not guaranteed; consistency and relevance give the profile a better chance to be found and trusted." },
  { id: "linkedin-posting-frequency", category: "LinkedIn Growth", question: "How often should I post on LinkedIn?", answer: "A realistic starting rhythm is two to three quality posts a week. One clear idea per post is better than daily filler. We prepare drafts in batches so you only review and approve." },
  { id: "personal-branding-meaning", category: "Personal Branding", question: "What does personal branding actually include?", answer: "Your positioning, headline, About section, featured proof, content topics and tone of voice. The goal is simple: a visitor quickly understands your experience, who you help and why your judgement can be trusted." },
  { id: "personal-branding-time", category: "Personal Branding", question: "I have no time. How much work is left for me?", answer: "You share a short brief or voice note, confirm the facts, and approve drafts. We handle the audit, wording, structure and content plan. Nothing is published without your approval." },
  { id: "ai-systems-how", category: "AI Systems", question: "How do your AI systems help with content?", answer: "AI can assist with research, topic ideas and early drafts, but every final piece is checked against your real experience and approved by you. We do not invent achievements, clients or results." },
  { id: "ai-systems-data", category: "AI Systems", question: "Is my information safe when AI is used?", answer: "Share only what the work needs, and mark anything confidential clearly. We never ask for your password. Sensitive business details should stay out of drafts unless you explicitly approve their use." },
] as const;

export const leadMagnetResources = [
  { id: "linkedin-hooks-pdf", title: "100 LinkedIn Hooks PDF", subtitle: "Opening-line ideas for common post formats", format: "PDF", accent: "from-primary/35 via-primary/15 to-secondary/20", highlights: ["Hook formulas", "Topic variants", "Closing-line pairings"] },
  { id: "linkedin-profile-checklist", title: "LinkedIn Profile Checklist", subtitle: "Review the sections visitors read first", format: "Checklist", accent: "from-secondary/30 via-primary/15 to-surface", highlights: ["Headline review", "Proof blocks", "Keyword clarity"] },
  { id: "personal-branding-guide", title: "Personal Branding Guide", subtitle: "Positioning, narrative and content pillars in plain language", format: "Guide", accent: "from-primary/30 via-secondary/15 to-surface", highlights: ["Positioning map", "Voice framework", "Content plan"] },
] as const;

export const footerBrandStatement =
  "Done-for-you personal branding for busy leaders — profile positioning and approval-ready content, prepared with human review.";

export const footerNavColumns = [
  { title: "Studio", links: [
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Sample Concepts", href: "/portfolio" },
    { label: "Insights & Blog", href: "/blog" },
  ]},
  { title: "Company", links: [
    { label: "About", href: "/about" },
    { label: "Request a Profile Audit", href: "/contact" },
    { label: "Contact", href: "/contact" },
  ]},
  { title: "Resources", links: [
    { label: "Free Resources", href: "/#lead-magnet" },
    { label: "FAQ", href: "/#faq" },
    { label: "Pitch", href: "/pitch" },
  ]},
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ]},
] as const;

// Only social profiles confirmed by Salehin are shown.
export const footerSocialLinks: readonly { label: string; href: string; icon: "linkedin" | "x" | "instagram" }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shahriar-salehin7/", icon: "linkedin" },
];
