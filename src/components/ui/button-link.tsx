"use client";

import Link from "next/link";
import { trackCtaClick } from "@/lib/analytics/track";
import type { CtaClickParams } from "@/lib/analytics/types";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
  analytics?: Pick<CtaClickParams, "ctaLabel" | "ctaLocation" | "destination">;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  tabIndex,
  analytics,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.();
        if (analytics) {
          trackCtaClick({
            ctaLabel: analytics.ctaLabel,
            ctaLocation: analytics.ctaLocation,
            destination: analytics.destination ?? href,
            ctaType: "navigation",
          });
        }
      }}
      tabIndex={tabIndex}
      className={cn(
        "focus-ring touch-target inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 text-label transition-all",
        variant === "primary" &&
          "bg-primary text-[#171207] shadow-sm hover:bg-primary-hover",
        variant === "secondary" &&
          "glass-card border-border-strong text-foreground hover:border-primary/40 hover:shadow-glow-soft",
        variant === "ghost" &&
          "border border-border-strong bg-transparent text-foreground hover:border-primary/50 hover:bg-primary/10",
        className,
      )}
    >
      {children}
    </Link>
  );
}
