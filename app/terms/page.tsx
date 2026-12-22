import { LegalPage } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description: "Terms for Salehin Executive Studio profile and content services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The basic terms for enquiries, starter projects and ongoing content support."
      sections={[
        ["Service", "Salehin Executive Studio provides done-for-you personal branding support for busy leaders, such as profile audits, positioning, approval-ready content drafts, planning and visual support. The exact scope is agreed in writing before work starts."],
        ["Starting prices", "The Executive Profile Starter starts at US$99 internationally (Bangladesh: BDT 7,500). A fuller sprint is US$199 (Bangladesh: BDT 12,000). Final quotes depend on scope, volume, revision needs and urgency. Prices may change for future work as the studio grows."],
        ["Client responsibilities", "You must provide accurate facts, mark confidential information, review drafts and approve final wording. Never share your password. Publishing remains your decision unless role-based access and written approval are agreed."],
        ["Approval and accuracy", "We will not knowingly invent your story, achievements, opinions or statistics. AI may assist drafting, but human review and your approval are required before publishing."],
        ["Payment", "Payment terms are agreed before work starts and may require full or partial advance payment. Work may pause if payment or required client input is delayed."],
        ["Revisions", "The starter includes one consolidated revision round unless your written quote says otherwise. New topics, extra posts, extra profiles or major direction changes may be quoted separately."],
        ["Refunds and cancellation", "If you cancel before work starts, paid amounts are refundable except any non-recoverable payment charges. If work has started, completed work may be deducted. If we fail to deliver agreed work, the undelivered part may be refunded or credited."],
        ["No outcome guarantee", "We do not guarantee followers, engagement, leads, sales, funding, speaking invitations or income. We are responsible for the agreed deliverables and professional process."],
        ["Ownership and portfolio use", "After payment, final approved deliverables are yours to use. We will not use your name, photo, logo or project in marketing without your permission. Sample concepts on this site are illustrative, not client work."],
        ["Website use", "Do not misuse the website, attempt unauthorised access, scrape at abusive volume, or use tools to generate unlawful, deceptive or infringing content. We may limit or suspend access to protect the service."],
      ]}
    />
  );
}
