import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Complete Personal Branding Roadmap",
  description: "A step-by-step personal branding roadmap for busy leaders.",
  path: "/blog/complete-personal-branding-roadmap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
