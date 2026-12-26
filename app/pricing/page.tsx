import { PageWithHub } from "@/components/layout/page-with-hub";
import { Pricing } from "@/components/sections/pricing";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Ghostwriting & Personal Branding Pricing",
  keywords: ["LinkedIn ghostwriting cost","executive personal branding pricing","personal branding package price"],
  description:
    "Executive Profile Starter from US$99 (Bangladesh: BDT 7,500), with a fuller sprint and monthly support after a successful start.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <PageWithHub
      pathname="/pricing"
      ctaLocation="pricing"
      title="Pricing"
      description="Client reach comes first. Start with a small, clearly scoped starter, review the real work, then decide whether a fuller sprint or monthly support makes sense."
    >
      <Pricing />
    </PageWithHub>
  );
}
