"use client";

import { Calendar, Sparkles } from "lucide-react";
import { FunnelTracker } from "@/components/crm/funnel-tracker";
import { CalendlyEmbed } from "@/components/scheduling/calendly-embed";
import { ButtonLink } from "@/components/ui/button-link";
import { GlassCard } from "@/components/ui/glass-card";
import { hasCalendlyConfig } from "@/lib/calendly-config";

export function SchedulingSection() {
  return (
    <section id="scheduling" className="relative">
      <FunnelTracker step="calendly_booking" />
      <GlassCard variant="strong" glow="soft" className="glow-border-primary overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 -right-16 size-48 rounded-full bg-primary/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-12 size-40 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden
        />

        <div className="relative border-b border-border/80 px-5 py-6 sm:px-8 sm:py-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wide text-primary">
            <Sparkles className="size-3.5" aria-hidden />
            Schedule
          </div>
          <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            {hasCalendlyConfig
              ? "Book your strategy call"
              : "Start with a profile audit"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {hasCalendlyConfig
              ? "Pick a time that works. We will review your goals, assess fit and outline the right level of support."
              : "Tell us your role, company and profile link. We will review your public presence and reply with the most suitable next step."}
          </p>
        </div>

        <div className="relative p-3 sm:p-4">
          {hasCalendlyConfig ? (
            <CalendlyEmbed
              minHeight={700}
              className="min-h-[560px] sm:min-h-[700px]"
            />
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-primary/20 bg-surface/30 px-6 py-14 text-center">
              <Calendar className="size-10 text-secondary" aria-hidden />
              <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                Online scheduling is not open yet
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Request a profile audit first. We will identify the biggest
                gaps in your online presence before recommending a service.
              </p>
              <ButtonLink href="/contact" className="mt-7 min-w-52">
                Request a Profile Audit
              </ButtonLink>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  );
}
