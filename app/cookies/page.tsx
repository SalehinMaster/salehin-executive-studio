import { LegalPage } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description: "How cookies and similar technologies may be used on this website.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="What cookies may do on this site and how you can control them."
      sections={[
        ["Essential cookies", "The site and account features may use essential cookies or local storage to keep you signed in, remember preferences, protect forms and operate requested features."],
        ["Analytics cookies", "If Google Analytics or Microsoft Clarity is configured, those services may set cookies or similar identifiers to understand page views, device types and how visitors use the site. This helps us improve pages and content."],
        ["Third-party services", "Embedded scheduling, video, social or other third-party features may set their own cookies under their own policies when you interact with them."],
        ["Your choices", "You can block or delete cookies in your browser settings. Blocking essential cookies may stop sign-in or some features from working. Browser controls and provider opt-out tools may also limit analytics cookies."],
        ["Changes", "We may update this policy when website tools or analytics change. The date at the top shows the latest version."],
      ]}
    />
  );
}
