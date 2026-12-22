import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Profile Checklist",
  description: "Request a practical LinkedIn profile checklist.",
  path: "/lead-magnets/profile-checklist",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
