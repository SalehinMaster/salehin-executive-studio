import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "10 LinkedIn Post Frameworks",
  description: "Practical LinkedIn post frameworks for founders and executives.",
  path: "/blog/10-linkedin-post-frameworks",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
