import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Profile Optimizer",
  description: "Check and improve your LinkedIn headline and profile positioning.",
  path: "/tools/profile-optimizer",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
