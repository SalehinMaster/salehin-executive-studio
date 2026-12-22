import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "How to Write LinkedIn Hooks",
  description: "Hook formulas and examples for executive LinkedIn posts.",
  path: "/blog/how-to-write-linkedin-hooks",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
