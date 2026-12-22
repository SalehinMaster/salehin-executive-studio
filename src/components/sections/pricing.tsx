import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { GlassCard } from "@/components/ui/glass-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { PricingTierCTA } from "@/components/sections/pricing-tier-cta";
import { pricingTiers } from "@/lib/home-content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <Section id="pricing" lazy className="relative border-t border-border bg-surface/30">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/2 size-72 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]"
        aria-hidden
      />

      <FadeIn>
        <SectionHeading
          eyebrow="Pricing"
          title="Start small. Review real work first."
          description="Begin with a focused starter, review the work, then decide whether a fuller sprint or monthly support is right for you."
          align="center"
          className="mx-auto"
        />
      </FadeIn>

      <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-3 lg:gap-5 lg:items-stretch">
        {pricingTiers.map((tier, index) => (
          <FadeIn key={tier.id} delay={index * 0.1}>
            <GlassCard
              as="article"
              hover={!tier.highlighted}
              glow="none"
              variant={tier.highlighted ? "strong" : "default"}
              className={cn(
                "relative flex h-full flex-col overflow-hidden",
                tier.highlighted && "border-primary/45 bg-surface-elevated/90",
              )}
            >
              {tier.highlighted && "badge" in tier && tier.badge ? (
                <div className="absolute right-4 top-4 z-10">
                  <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    {tier.badge}
                  </span>
                </div>
              ) : null}

              {tier.highlighted ? (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 to-transparent"
                  aria-hidden
                />
              ) : null}

              <div className="relative p-6 sm:p-8">
                <h3 className="text-display-card font-display font-medium text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-muted">
                  {tier.description}
                </p>

                <div className="mt-7">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-display text-5xl font-medium tracking-tight text-foreground">
                      {tier.price}
                    </span>
                    {tier.period ? (
                      <span className="text-sm text-muted">{tier.period}</span>
                    ) : null}
                  </div>
                  {tier.localPrice ? (
                    <p className="mt-2 text-xs tracking-wide text-subtle">
                      {tier.localPrice}
                    </p>
                  ) : null}
                </div>
              </div>

              <ul className="flex-1 space-y-3 border-t border-border/80 px-6 py-6 sm:px-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <span
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                        tier.highlighted
                          ? "bg-primary/15 text-primary"
                          : "bg-surface text-primary",
                      )}
                    >
                      <Check className="size-3 stroke-[2.5]" aria-hidden />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="border-t border-border/80 p-6 sm:p-8">
                <PricingTierCTA
                  tierId={tier.id}
                  cta={tier.cta}
                  highlighted={tier.highlighted}
                />
              </div>
            </GlassCard>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.3} className="mt-10 flex flex-col items-center gap-6 md:mt-14">
        <p className="text-center text-sm text-muted">
          No follower, lead or income guarantee. Scope, revision and payment terms are agreed in writing before work starts.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <TextLink href="/pricing">
            Full pricing page
            <ArrowRight className="size-4 stroke-[1.5]" />
          </TextLink>
          <TextLink href="/services" className="text-muted">
            Service details
            <ArrowRight className="size-4 stroke-[1.5]" />
          </TextLink>
          <TextLink href="/contact#scheduling" className="text-primary">
            Request a profile audit
            <ArrowRight className="size-4 stroke-[1.5]" />
          </TextLink>
        </div>
      </FadeIn>
    </Section>
  );
}
