import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { SampleWorkCarousel } from "@/components/sections/sample-work-carousel";

export function Portfolio() {
  return (
    <Section id="portfolio" lazy className="overflow-hidden border-t border-border bg-surface/50">
      <FadeIn>
        <SectionHeading
          eyebrow="Sample work"
          title="See the work, not only the words"
          description="Watch each visual demo pass one by one — profile before/after, post, calendar, approval, audit, brand kit and work map. Clearly labelled samples — not client work, testimonials or results."
        />
      </FadeIn>

      <FadeIn>
        <SampleWorkCarousel />
      </FadeIn>

      <FadeIn className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <TextLink href="/services">See services <ArrowRight className="size-4" aria-hidden="true" /></TextLink>
        <TextLink href="/pricing" className="text-muted">See pricing <ArrowRight className="size-4" aria-hidden="true" /></TextLink>
        <TextLink href="/contact#scheduling" className="text-primary">Request a profile audit <ArrowRight className="size-4" aria-hidden="true" /></TextLink>
      </FadeIn>
    </Section>
  );
}
