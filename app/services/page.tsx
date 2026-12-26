import { PageWithHub } from "@/components/layout/page-with-hub";
import { Services } from "@/components/sections/services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Personal Branding Services for Executives",
  keywords: ["LinkedIn personal branding services","executive profile positioning","LinkedIn ghostwriting service","founder content support"],
  description:
    "Executive profile positioning, content drafting, carousel support and company Page support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageWithHub
      pathname="/services"
      ctaLocation="services"
      title="Services"
      description="Start with an Executive Profile Starter, then choose a fuller sprint or monthly support only if the first delivery is useful."
    >
      <Services />
    </PageWithHub>
  );
}
