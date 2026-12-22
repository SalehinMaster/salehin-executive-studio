import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "AI Tools for LinkedIn Content",
  description: "How to evaluate AI tools for LinkedIn drafting, with human review first.",
  path: "/blog/best-ai-tools-linkedin",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
