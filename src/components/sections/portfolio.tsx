import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { portfolioItems } from "@/lib/home-content";

const sampleVisuals = [
  {
    label: "Sample profile layout",
    lines: ["Founder headline", "About: experience, proof, point of view", "First post: one useful lesson"],
  },
  {
    label: "Sample content layout",
    lines: ["Leadership post draft", "Carousel outline: problem → insight → action", "Approval before publishing"],
  },
  {
    label: "Sample starter layout",
    lines: ["Profile audit notes", "Headline options", "7-day content idea list"],
  },
] as const;

export function Portfolio() {
  return (
    <Section id="portfolio" lazy className="border-t border-border bg-surface/50">
      <FadeIn>
        <SectionHeading
          eyebrow="Portfolio"
          title="Sample concepts, clearly labelled"
          description="Salehin Executive Studio is new, so these are illustrative samples — not client work or results."
        />
      </FadeIn>
      <div className="mt-8 divide-y divide-border md:mt-10">
        {portfolioItems.map((item, index) => (
          <FadeIn key={item.title} delay={index * 0.08}>
            <article className="grid gap-5 py-8 md:grid-cols-[12rem_1fr_1.4fr] md:gap-10 md:py-10 lg:grid-cols-[12rem_1fr_1.4fr_17rem] lg:items-start">
              <p className="text-eyebrow text-secondary">
                {item.category}
              </p>
              <h3 className="text-display-card font-display font-medium text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              <div
                aria-label={sampleVisuals[index].label}
                className="overflow-hidden rounded-2xl border border-border bg-background/60 shadow-glow-primary md:col-start-3 lg:col-start-auto"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-secondary">
                    Sample
                  </span>
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-primary" />
                    <span className="size-2 rounded-full bg-secondary" />
                    <span className="size-2 rounded-full bg-border-strong" />
                  </span>
                </div>
                <div className="space-y-3 p-4">
                  <div className="h-2 w-16 rounded-full bg-gradient-to-r from-primary to-secondary" aria-hidden="true" />
                  {sampleVisuals[index].lines.map((line) => (
                    <p key={line} className="rounded-lg border border-border bg-surface/70 px-3 py-2 text-xs leading-relaxed text-muted">
                      {line}
                    </p>
                  ))}
                  <p className="text-[0.65rem] uppercase tracking-[0.14em] text-subtle">
                    Illustrative only · Not client work
                  </p>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
      <FadeIn className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <TextLink href="/portfolio">
          Full portfolio
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
        <TextLink href="/services" className="text-muted">
          Our services
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
        <TextLink href="/contact#scheduling" className="text-primary">
          Request a profile audit
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
      </FadeIn>
    </Section>
  );
}
