import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Content Calendar for Founders",
  description: "A simple LinkedIn content calendar busy founders can actually keep.",
  path: "/blog/linkedin-content-calendar-founders",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
