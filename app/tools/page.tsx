import { PageShell } from "@/components/layout/page-shell";
import { AssistantFunnel } from "@/components/sections/assistant-funnel";
import { AiDemo } from "@/components/sections/ai-demo";
import { LeadMagnet } from "@/components/sections/lead-magnet";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Free Tools",
  description: "AI Assistant, draft helper and free profile tools from Salehin Executive Studio.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <PageShell title="Free Tools" description="Try the assistant and draft helper here — kept off the homepage so the main topics stay clear.">
      <AssistantFunnel />
      <AiDemo />
      <FeaturesGrid />
      <LeadMagnet />
    </PageShell>
  );
}
