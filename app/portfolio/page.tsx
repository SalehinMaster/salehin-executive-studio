import { PageWithHub } from "@/components/layout/page-with-hub";
import { Portfolio } from "@/components/sections/portfolio";
import { NewsletterCapture } from "@/components/newsletter/newsletter-capture";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Executive Personal Branding Sample Work",
  keywords: ["LinkedIn profile makeover sample","executive branding examples","LinkedIn content samples"],
  description:
    "Visual sample work: profile before/after, executive post, calendar dashboard and work map.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <PageWithHub
      pathname="/portfolio"
      ctaLocation="portfolio"
      title="Sample Work"
      description="See exactly what you receive. These are clearly labelled illustrative samples — not client work, testimonials or results."
      showNewsletterOnCta={false}
    >
      <Portfolio />
      <NewsletterCapture
        source="portfolio"
        inputId="portfolio-newsletter-email"
        variant="compact"
        layout="stacked"
        className="mx-auto max-w-lg"
        title="Get practical profile ideas"
        description="Occasional notes for busy leaders. No fake results or hype."
      />
    </PageWithHub>
  );
}
