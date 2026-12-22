import { LegalPage } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "How Salehin Executive Studio handles contact, lead and client information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Plain-language information about the data this website and our service may handle."
      sections={[
        ["Contact and lead information", "If you email us, request a profile audit, join a mailing list or submit an intake form, we may receive your name, email address, role, company, profile or website links, goals and message. We use this to reply, assess fit, prepare a quote and deliver agreed work."],
        ["Client briefs and confidentiality", "Briefs, voice notes and drafts shared for a project are treated as confidential and used only for that project. Please mark sensitive information clearly and do not send passwords. We will not publish content or use your name, photo or work in a portfolio without your permission."],
        ["AI-assisted drafting", "AI tools may assist with research or early drafting. Final client content is human-reviewed and should only be published after your approval. Avoid sending highly sensitive personal or company secrets unless we have agreed how they will be handled."],
        ["Accounts and service data", "If you create an account, the site may store account details, saved drafts, generations and usage records needed to operate the service and prevent abuse."],
        ["Analytics", "If analytics are configured, services such as Google Analytics or Microsoft Clarity may collect page-view, device and interaction data through cookies or similar technology. See the Cookie Policy for more detail."],
        ["Sharing", "We do not sell personal information. Data may be processed by service providers needed to run the website, email, forms, analytics, hosting or AI features. We may disclose information if required by law."],
        ["Retention and your choices", "We keep information only as long as reasonably needed for enquiries, projects, records and security. You may email us to ask what we hold, request correction, or request deletion where applicable."],
        ["Security", "We use reasonable safeguards, but no online service can guarantee perfect security. Never share account passwords with us; use role-based access where a platform supports it."],
      ]}
    />
  );
}
