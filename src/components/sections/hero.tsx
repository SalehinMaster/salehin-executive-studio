import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  FileCheck2,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { Section } from "@/components/ui/section";

const trustPoints = [
  { icon: BriefcaseBusiness, label: "For owners, founders & executives" },
  { icon: PenLine, label: "Approval-ready drafts in your voice" },
  { icon: ShieldCheck, label: "Nothing publishes without your approval" },
] as const;

const dossierRows = [
  {
    label: "Profile positioning",
    detail: "Headline and About, grounded in verified facts",
    status: "Prepared",
  },
  {
    label: "Executive content",
    detail: "Posts and carousels drafted from your brief",
    status: "Human reviewed",
  },
  {
    label: "Final decision",
    detail: "You review the exact wording before anything goes live",
    status: "Your approval",
  },
] as const;

export function Hero() {
  return (
    <Section
      id="hero"
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 md:pt-24 md:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
        aria-hidden
      />
      <div className="royal-aurora" aria-hidden />

      <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:gap-16">
        <FadeIn>
          <div className="flex items-center gap-4">
            <span className="royal-line h-px w-10 bg-primary" aria-hidden />
            <p className="text-eyebrow text-primary">
              Executive personal branding
            </p>
          </div>

          <h1 className="mt-6 max-w-3xl text-display-hero font-display font-medium tracking-tight text-balance text-foreground sm:mt-8">
            Your experience deserves{" "}
            <span className="text-primary">to be visible.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-body-fluid text-pretty text-muted">
            We help company owners, founders, CEOs and senior executives turn
            real experience into a credible LinkedIn and Facebook presence —
            without adding daily writing to an already full schedule.
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle sm:text-base">
            A discreet, done-for-you studio process: you share the brief, we
            prepare the work, and nothing is published until you approve it.
          </p>

          <div className="mt-9 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink
              href="/contact"
              className="w-full sm:w-auto sm:min-w-[220px]"
              analytics={{
                ctaLabel: "Request a Profile Audit",
                ctaLocation: "home-hero",
                destination: "/contact",
              }}
            >
              Request a Profile Audit
              <ArrowRight className="size-4 stroke-[1.5]" />
            </ButtonLink>
            <ButtonLink
              href="/pricing"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[200px]"
              analytics={{
                ctaLabel: "View Starter Pricing",
                ctaLocation: "home-hero",
                destination: "/pricing",
              }}
            >
              Starter from US$99
            </ButtonLink>
          </div>

          <ul className="mt-10 grid gap-4 border-t border-border pt-7 sm:grid-cols-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.15}>
          <aside
            aria-label="Approval-first workflow"
            className="royal-dossier relative overflow-hidden rounded-2xl border border-border-strong bg-surface/80 shadow-lg"
          >
            <div className="border-b border-border px-6 py-5 sm:px-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-eyebrow text-primary">The studio dossier</p>
                  <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground">
                    Prepared for your review
                  </h2>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                  <FileCheck2 className="size-5 stroke-[1.5]" aria-hidden />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                One clear pack of profile and content work — organised,
                factual and ready for a decision.
              </p>
            </div>

            <ol className="divide-y divide-border">
              {dossierRows.map((row, index) => (
                <li key={row.label} className="royal-row grid gap-3 px-6 py-5 sm:grid-cols-[2rem_1fr_auto] sm:items-start sm:px-8">
                  <span className="font-display text-xl text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-medium text-foreground">{row.label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {row.detail}
                    </span>
                  </span>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1 text-[11px] font-medium tracking-wide text-secondary uppercase">
                    <BadgeCheck className="size-3.5 text-primary" aria-hidden />
                    {row.status}
                  </span>
                </li>
              ))}
            </ol>

            <div className="border-t border-border bg-background/40 px-6 py-5 sm:px-8">
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-medium text-foreground">Approval first.</span>{" "}
                Your name, facts and opinions stay yours.
              </p>
            </div>
          </aside>
        </FadeIn>
      </div>
    </Section>
  );
}
