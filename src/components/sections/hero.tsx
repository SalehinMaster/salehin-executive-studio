"use client";

import {
  ArrowRight,
  Bot,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";
import { GlassCard } from "@/components/ui/glass-card";
import { Section } from "@/components/ui/section";

const trustStats = [
  { icon: Users, label: "For owners, founders & executives" },
  { icon: TrendingUp, label: "Done-for-you content system" },
  { icon: Zap, label: "Founder-led · Human-reviewed" },
] as const;

const floatingCards = [
  {
    title: "Step 01",
    metric: "Voice note",
    sub: "Share your idea briefly",
    delay: 0,
    className: "right-0 top-8 md:right-4 lg:right-8",
    floatDelay: "0s",
  },
  {
    title: "Step 02",
    metric: "We create",
    sub: "Posts, carousels & scripts",
    delay: 0.15,
    className: "left-0 top-32 md:left-4 lg:left-8",
    floatDelay: "1.5s",
  },
  {
    title: "Step 03",
    metric: "You approve",
    sub: "Nothing publishes without you",
    delay: 0.3,
    className: "right-4 bottom-4 md:right-12 md:bottom-8",
    floatDelay: "3s",
  },
] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="hero"
      className="relative overflow-hidden pt-12 pb-10 sm:pt-16 md:pt-20 md:pb-14"
    >
      <div className="hero-mesh" aria-hidden>
        <div
          className="hero-mesh-blob left-1/2 top-0 size-[min(90vw,42rem)] -translate-x-1/2 bg-primary/30"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="hero-mesh-blob right-[-10%] top-[20%] size-[min(70vw,28rem)] bg-secondary/20"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="hero-mesh-blob bottom-0 left-[-15%] size-[min(60vw,24rem)] bg-primary/15"
          style={{ animationDelay: "-12s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      </div>

      <div className="relative">
        <div className="relative mx-auto max-w-4xl text-center">
          <FadeIn>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 backdrop-blur-sm sm:px-4">
              <Sparkles className="size-3.5 shrink-0 text-secondary" aria-hidden />
              <span className="text-eyebrow truncate text-muted">
                Done-for-you personal branding for busy leaders
              </span>
            </div>

            <h1 className="mt-6 text-display-hero font-display font-medium tracking-tight text-balance text-foreground sm:mt-8">
              Your experience deserves{" "}
              <span className="text-gradient-brand">to be visible.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-body-fluid text-pretty text-muted sm:mt-6">
              We help company owners, founders, CEOs and senior executives turn
              their experience into a credible LinkedIn and Facebook presence—
              without writing or managing content every day.
            </p>

            <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-5">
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
                href="/services"
                variant="secondary"
                className="group w-full sm:w-auto sm:min-w-[200px]"
                analytics={{
                  ctaLabel: "Explore Services",
                  ctaLocation: "home-hero",
                  destination: "/services",
                }}
              >
                <Bot className="size-4 stroke-[1.5] transition-transform group-hover:scale-110" />
                Explore Services
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <ul className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-border/60 pt-6 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:pt-7">
              {trustStats.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 text-sm text-muted"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface/80">
                    <Icon className="size-3.5 text-secondary" aria-hidden />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.25} className="mx-auto mt-10 max-w-5xl md:mt-12">
          <aside
            aria-label="Approval-first workflow"
            className="royal-dossier relative overflow-hidden rounded-2xl border border-border-strong bg-surface/70 shadow-lg backdrop-blur"
          >
            <div className="flex flex-col items-center justify-between gap-3 border-b border-border px-6 py-5 text-center sm:flex-row sm:px-8 sm:text-left">
              <div>
                <p className="text-eyebrow text-secondary">The studio dossier</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Prepared for your review
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                One clear process, from your first idea to final approval.
              </p>
            </div>

            <ol className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {floatingCards.map((card) => (
                <li key={card.title} className="royal-row px-6 py-6 text-center sm:px-7">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-secondary">
                    {card.title}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-medium text-foreground md:text-3xl">
                    {card.metric}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">
                    {card.sub}
                  </p>
                </li>
              ))}
            </ol>

            <div className="border-t border-border bg-background/40 px-6 py-4 text-center text-sm text-muted sm:px-8">
              <span className="font-medium text-foreground">Approval first.</span>{" "}
              Nothing publishes without you.
            </div>
          </aside>
        </FadeIn>
      </div>
    </Section>
  );
}
