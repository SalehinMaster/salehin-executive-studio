import {
  ArrowRight,
  Bot,
  LayoutGrid,
  PenLine,
  Share2,
  Target,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { GlassCard } from "@/components/ui/glass-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import Link from "next/link";
import { TextLink } from "@/components/ui/text-link";
import { services } from "@/lib/home-content";
import { cn } from "@/lib/utils";

const serviceIcons: Record<(typeof services)[number]["title"], LucideIcon> = {
  "Executive Profile Starter": PenLine,
  "Profile Positioning": Target,
  "Executive Content Support": Bot,
  "Carousel & Visual Support": LayoutGrid,
  "Company Page Support": Share2,
};

export function Services() {
  return (
    <Section id="services" lazy wide className="relative border-t border-border">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden
      />

      <FadeIn className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading
          eyebrow="What we do"
          title="Everything you need to look as credible online as you are in the room."
          align="left"
          className="max-w-4xl"
        />
        <TextLink href="/services" className="mb-1 text-secondary">
          View all services
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
      </FadeIn>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.slice(0,4).map((item, index) => {
          const Icon = serviceIcons[item.title];
          const isFeatured = index === 0;

          return (
            <FadeIn
              key={item.title}
              delay={index * 0.06}
              
            >
              <Link href={`/contact?service=${encodeURIComponent("Executive LinkedIn")}&package=${encodeURIComponent(item.title)}#scheduling`} className="block h-full" aria-label={`Order ${item.title}`}><GlassCard
                as="article"
                hover
                glow={isFeatured ? "soft" : "none"}
                variant={isFeatured ? "strong" : "default"}
                className={cn(
                  "demo-service-card group relative h-full overflow-hidden rounded-2xl p-5",
                  
                )}
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
                  aria-hidden
                />

                <div className="relative flex items-start gap-4">
                  <span className="demo-icon-tile flex size-12 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="size-5 text-foreground" aria-hidden />
                  </span>
                  <div className="min-w-0 pb-5">
                    <h3 className="text-[1.05rem] font-semibold leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.outcomeHeadline}
                    </p>
                  </div>
                  <span className="absolute bottom-0 right-0 inline-flex items-center gap-1 text-sm font-bold text-secondary">Order <ArrowRight className="size-4 stroke-[1.5]" aria-hidden /></span>
                </div>

              </GlassCard></Link>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
        <TextLink href="/services">
          Explore the full service stack
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
        <TextLink href="/pricing" className="text-muted">
          Compare pricing
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
        <TextLink href="/blog" className="text-muted">
          Read insights
          <ArrowRight className="size-4 stroke-[1.5]" />
        </TextLink>
      </FadeIn>
    </Section>
  );
}
