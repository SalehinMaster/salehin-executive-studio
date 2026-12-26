import { FadeIn } from "@/components/ui/fade-in";
import { InternalLinkHub } from "@/components/layout/internal-link-hub";
import { PageShell } from "@/components/layout/page-shell";
import { getContextualInternalLinks } from "@/lib/internal-links";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Contact — Free Social Media & Profile Audit",
  keywords: ["free YouTube audit","social media audit","LinkedIn profile audit"],
  description:
    "Contact Salehin Executive Studio: send your channel, Page or profile link for a free audit.",
  path: "/contact",
});

const inputClass =
  "focus-ring min-h-11 w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-foreground transition focus:border-primary/60";

const serviceOptions = [
  "YouTube Growth",
  "Facebook & Instagram",
  "Ads Campaigns",
  "Design",
  "Video Editing",
  "Executive LinkedIn",
  "Not sure — free audit first",
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string }>;
}) {
  const params = await searchParams;
  const selectedService = serviceOptions.includes(params.service as (typeof serviceOptions)[number])
    ? (params.service as string)
    : "Not sure — free audit first";
  const selectedPackage = params.package?.slice(0, 120);
  return (
    <PageShell
      title="Contact"
      description="Send your channel, Page or profile link and what you need. We aim to reply within two business days with fit, scope and a clear starting price."
    >
      <div className="space-y-12 md:space-y-16">
        <FadeIn><section id="scheduling" className="demo-service-card rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Email us directly
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The form below opens your own email app — this website does not store
            what you type here. You can also write directly to{" "}
            <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            . Please do not send passwords or confidential documents in a first email.
          </p>

          {selectedPackage ? (
            <p className="mt-5 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground">
              You are ordering: <strong>{selectedService}</strong> — {selectedPackage}. Fill this form and send; we reply with fit, scope and payment steps. No payment is taken on this page.
            </p>
          ) : null}

          <form
            action={`mailto:${siteConfig.contactEmail}`}
            method="post"
            encType="text/plain"
            className="mt-8 grid gap-5 sm:grid-cols-2"
          >
            <label className="grid gap-2 text-sm text-muted">
              Your name
              <input className={inputClass} name="Name" required autoComplete="name" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Your email
              <input className={inputClass} name="Email" type="email" required autoComplete="email" />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Role / title
              <input className={inputClass} name="Role" placeholder="Owner, founder, CEO, GM…" required />
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Company
              <input className={inputClass} name="Company" autoComplete="organization" />
            </label>
            <label className="grid gap-2 text-sm text-muted sm:col-span-2">
              Channel / Page / Profile link
              <input className={inputClass} name="Channel/Page/Profile link" type="url" placeholder="https://…" />
            </label>
            <label className="grid gap-2 text-sm text-muted sm:col-span-2">
              Service you need
              <select className={inputClass} name="Service" defaultValue={selectedService}>
                <option>YouTube Growth</option>
                <option>Facebook &amp; Instagram</option>
                <option>Ads Campaigns</option>
                <option>Design</option>
                <option>Video Editing</option>
                <option>Executive LinkedIn</option>
                <option>Not sure — free audit first</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm text-muted sm:col-span-2">
              What would you like help with?
              <textarea className={inputClass} name="Message" rows={5} required defaultValue={selectedPackage ? `I want to order: ${selectedService} — ${selectedPackage}.\nMy channel/Page/profile link is above. Please confirm scope and next steps.` : undefined} placeholder="For example: my profile is inactive and I have no time to write posts." />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="focus-ring min-h-11 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-foreground shadow-glow-primary transition hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0">
                Send order request by email
              </button>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Free first step: marked audit + 3 titles reworked. Starter pricing begins at US$49 for a YouTube SEO pack and US$99 for Executive LinkedIn (Bangladesh: BDT 7,500),
                depending on scope. No follower, lead or income guarantee.
              </p>
            </div>
          </form>
        </section></FadeIn>
        <FadeIn delay={0.15}><InternalLinkHub links={getContextualInternalLinks("/contact")} /></FadeIn>
      </div>
    </PageShell>
  );
}
