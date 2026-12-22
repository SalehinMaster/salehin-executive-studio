import { PageWithHub } from "@/components/layout/page-with-hub";
import { Portfolio } from "@/components/sections/portfolio";
import { NewsletterCapture } from "@/components/newsletter/newsletter-capture";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Clearly labelled sample concepts for executive profiles and content.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <PageWithHub
      pathname="/portfolio"
      ctaLocation="portfolio"
      title="Sample Concepts"
      description="We are new and do not claim verified client case studies yet. The concepts below are illustrative samples, not commissioned client work or results."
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
