import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Content Scheduler",
  description: "Plan LinkedIn post drafts and times in your browser.",
  path: "/tools/content-scheduler",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
