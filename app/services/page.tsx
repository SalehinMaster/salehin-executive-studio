import { PageWithHub } from "@/components/layout/page-with-hub";
import { Services } from "@/components/sections/services";
import { SocialServicesSection } from "@/components/sections/all-services";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "YouTube, Social Media & Executive LinkedIn Services",
  keywords: ["YouTube growth service","Facebook Instagram marketing","ads campaign setup","video editing service","LinkedIn personal branding services"],
  description:
    "YouTube Growth, Facebook & Instagram, Ads Campaigns, Design, Video Editing and Executive LinkedIn branding.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageWithHub
      pathname="/services"
      ctaLocation="services"
      title="Services"
      description="Every service in one place. Start where the problem is — each service stands alone."
    >
      <SocialServicesSection />
      <Services />
    </PageWithHub>
  );
}
