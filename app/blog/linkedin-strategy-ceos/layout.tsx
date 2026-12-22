import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Strategy for CEOs",
  description: "A practical LinkedIn strategy for CEOs and senior executives.",
  path: "/blog/linkedin-strategy-ceos",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
