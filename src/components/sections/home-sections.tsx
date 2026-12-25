import dynamic from "next/dynamic";
import { FunnelTracker } from "@/components/crm/funnel-tracker";
import { Hero } from "@/components/sections/hero";

const HomeOrbitSummary = dynamic(
  () => import("@/components/sections/all-services").then((mod) => mod.HomeOrbitSummary),
  { loading: () => <div aria-hidden className="min-h-[32rem]" /> },
);
const CTA = dynamic(
  () => import("@/components/sections/cta").then((mod) => mod.CTA),
  { loading: () => <div aria-hidden className="min-h-[20rem]" /> },
);

/* Home = main topics only: hero, glass orbit, category summary, closing CTA.
   Services -> /services, samples -> /portfolio, articles -> /blog,
   prices -> /pricing, about -> /about, contact form -> /contact. */
export function HomeSections() {
  return (
    <>
      <FunnelTracker step="homepage" />
      <Hero />
      <HomeOrbitSummary />
      <CTA />
    </>
  );
}
