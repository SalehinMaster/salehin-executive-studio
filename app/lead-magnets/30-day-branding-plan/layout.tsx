import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "30-Day Personal Branding Plan",
  description: "Request a 30-day personal branding plan for busy leaders.",
  path: "/lead-magnets/30-day-branding-plan",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
