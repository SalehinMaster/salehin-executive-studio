import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Why Personal Branding Matters",
  description: "Why visible personal branding matters for owners, founders and executives.",
  path: "/blog/why-personal-branding-matters",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
