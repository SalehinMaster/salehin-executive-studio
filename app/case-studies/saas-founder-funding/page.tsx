import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Sample Concept: SaaS Founder Presence",
  description: "How a starter could present a SaaS founder’s verified experience without inventing results. Illustrative sample only — not client work or a result.",
  path: "/case-studies/saas-founder-funding",
});

export default function SampleConceptPage() {
  return (
    <PageShell title="Sample Concept: SaaS Founder Presence" description="How a starter could present a SaaS founder’s verified experience without inventing results.">
      <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-muted sm:text-base">
        <p className="rounded-2xl border border-primary/30 bg-primary/10 p-5 text-foreground">
          <strong>Sample / illustrative concept.</strong> This is not a client
          case study, not commissioned work and not evidence of results.
          Salehin Executive Studio does not claim verified client case studies yet.
        </p>
        <p>
          A real engagement would start with verified facts from the leader,
          a profile audit, clear positioning and approval-ready drafts.
          Nothing would be published without the client’s approval, and no
          follower, lead, funding or income outcome would be guaranteed.
        </p>
        <p>
          <Link href="/contact" className="text-primary underline-offset-4 hover:underline">
            Request a profile audit
          </Link>
          or
          <Link href="/pricing" className="text-primary underline-offset-4 hover:underline">
            see starter pricing
          </Link>
          .
        </p>
      </div>
    </PageShell>
  );
}
