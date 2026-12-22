import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Ghostwriting vs DIY",
  description: "Comparing done-for-you LinkedIn content support with doing it yourself.",
  path: "/blog/linkedin-ghostwriting-vs-diy",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
