import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "100 LinkedIn Hooks PDF",
  description: "Request the 100 LinkedIn hooks PDF from Salehin Executive Studio.",
  path: "/lead-magnets/100-hooks-pdf",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
