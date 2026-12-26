import { PageWithHub } from "@/components/layout/page-with-hub";
import { Portfolio } from "@/components/sections/portfolio";
import { SampleVideos } from "@/components/sections/sample-videos";
import { SocialSamplesSection } from "@/components/sections/all-services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio — Social Media & LinkedIn Sample Work",
  keywords: ["YouTube thumbnail samples","social media design samples","LinkedIn profile makeover sample"],
  description:
    "Before / after work samples: YouTube packaging, Facebook, ads, design, video and Executive LinkedIn.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <PageWithHub
      pathname="/portfolio"
      ctaLocation="portfolio"
      title="Portfolio"
      description="See exactly what you receive. Clearly labelled illustrative samples — not client work, testimonials or results."
      showNewsletterOnCta={false}
    >
      <SocialSamplesSection />
      <Portfolio />
      <SampleVideos />
    </PageWithHub>
  );
}
