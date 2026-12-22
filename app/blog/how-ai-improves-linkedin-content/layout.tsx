import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "How AI Can Improve LinkedIn Content",
  description: "Using AI to draft LinkedIn content faster while keeping your own voice.",
  path: "/blog/how-ai-improves-linkedin-content",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
