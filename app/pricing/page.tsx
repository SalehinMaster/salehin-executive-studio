import { PageWithHub } from "@/components/layout/page-with-hub";
import { FAQ } from "@/components/sections/faq";
import { SocialPricingSection } from "@/components/sections/all-services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Social Media, YouTube & LinkedIn Service Pricing",
  keywords: ["YouTube SEO pricing","social media service pricing","LinkedIn ghostwriting cost"],
  description:
    "Clear starting prices: YouTube SEO pack US$49, Executive Profile Starter US$99 (Bangladesh: BDT 7,500), monthly support and every other service.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <PageWithHub
      pathname="/pricing"
      ctaLocation="pricing"
      title="Pricing"
      description="Client reach comes first. Start with a small, clearly scoped step, review the real work, then decide on more."
    >
      <SocialPricingSection />
      <FAQ />
    </PageWithHub>
  );
}
