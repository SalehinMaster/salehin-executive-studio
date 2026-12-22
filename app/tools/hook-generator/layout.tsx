import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Hook Generator",
  description: "Generate starter hook ideas for executive LinkedIn posts.",
  path: "/tools/hook-generator",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
