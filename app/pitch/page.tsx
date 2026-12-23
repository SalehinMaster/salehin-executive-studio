import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Pitch",
  description:
    "Done-for-you personal branding for busy owners, founders, CEOs, businessmen and senior executives.",
  path: "/pitch",
});

const points = [
  ["Who it is for", "Company owners, founders, chairmen, CEOs, businessmen, general managers, executive managers and senior managers who have experience but no time."],
  ["What we do", "Profile audit and positioning, headline and About rewrite, approval-ready post drafts, simple content planning and optional visual support."],
  ["How it works", "You share a short brief or voice note. We prepare drafts with human review. Nothing is published without your approval."],
  ["Where we start", "Executive Profile Starter in 7–10 days, from US$99 internationally (Bangladesh: BDT 7,500) depending on scope."],
] as const;

export default function PitchPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-container-x py-section md:px-container-x-md md:py-section-lg">
      <FadeIn><p className="text-eyebrow text-primary">Salehin Executive Studio</p>
      <h1 className="mt-5 max-w-3xl font-display text-display-section font-medium tracking-tight text-foreground">
        Your experience deserves to be visible.
      </h1>
      <p className="mt-5 max-w-2xl text-body-fluid text-muted">
        Done-for-you personal branding for busy leaders — human, approval-first,
        and honest about proof. We are new, so we do not claim invented clients,
        metrics or guaranteed outcomes.
      </p></FadeIn>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/contact" className="rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-foreground shadow-glow-primary">
          Request a Profile Audit
        </Link>
        <Link href="/pricing" className="rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground">
          See Starter Pricing
        </Link>
      </div>
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {points.map(([title, body], i) => (
          <FadeIn key={title} delay={i*0.1} className="h-full"><article className="demo-service-card h-full rounded-2xl p-6">
            <h2 className="font-display text-xl font-medium text-foreground">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
          </article></FadeIn>
        ))}
      </section>
      <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">
        No follower, lead or income guarantee. Sample concepts on this site are
        illustrative and are not presented as client work.
      </p>
    </main>
  );
}
