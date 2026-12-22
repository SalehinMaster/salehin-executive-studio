import { PageWithHub } from "@/components/layout/page-with-hub";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Done-for-you personal branding for company owners, founders, CEOs, businessmen and senior executives.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageWithHub
      pathname="/about"
      ctaLocation="about"
      title="About"
      description="Salehin Executive Studio is a new, founder-led service for busy leaders. We help with profile positioning and approval-ready content, without fake proof or guaranteed outcomes."
    />
  );
}
