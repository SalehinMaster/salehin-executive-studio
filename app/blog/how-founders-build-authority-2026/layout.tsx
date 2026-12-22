import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "How Founders Build Authority in 2026",
  description: "Practical ways founders can build visible authority on LinkedIn.",
  path: "/blog/how-founders-build-authority-2026",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
