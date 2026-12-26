import { FadeIn } from "@/components/ui/fade-in";
import { InternalLinkHub } from "@/components/layout/internal-link-hub";
import { PageShell } from "@/components/layout/page-shell";
import { getContextualInternalLinks } from "@/lib/internal-links";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Request a LinkedIn Profile Audit",
  keywords: ["LinkedIn profile audit","executive profile review","founder LinkedIn audit"],
  description:
    "Request an executive profile audit from Salehin Executive Studio by email.",
  path: "/contact",
});

const inputClass =
  "focus-ring min-h-11 w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-foreground transition focus:border-primary/60";

export default function ContactPage() {
  return (
    <PageShell
      title="Request a Profile Audit"
      description="Tell us your role, company and profile link. We aim to reply within two business days with fit, scope and a clear starting price."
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
              LinkedIn or Facebook profile link
              <input className={inputClass} name="Profile link" type="url" placeholder="https://…" />
            </label>
            <label className="grid gap-2 text-sm text-muted sm:col-span-2">
              What would you like help with?
              <textarea className={inputClass} name="Message" rows={5} required placeholder="For example: my profile is inactive and I have no time to write posts." />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="focus-ring min-h-11 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-foreground shadow-glow-primary transition hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0">
                Open email to send request
              </button>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Starter pricing begins at US$99 internationally (Bangladesh: BDT 7,500),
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
