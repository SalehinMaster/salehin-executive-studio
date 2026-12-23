import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { PageShell } from "@/components/layout/page-shell";
import { siteConfig } from "@/lib/site-config";

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: readonly (readonly [string, string])[];
}) {
  return (
    <PageShell title={title} description={intro}>
      <div className="max-w-3xl space-y-8">
        <p className="text-sm text-muted">Last updated: 22 December 2026</p>
        {sections.map(([heading, body], i) => (
          <FadeIn key={heading} delay={Math.min(i*0.06,0.3)}><section>
            <h2 className="font-display text-xl font-medium text-foreground">{heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{body}</p>
          </section></FadeIn>
        ))}
        <p className="text-sm leading-relaxed text-muted">
          Questions:{" "}
          <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
          . See also our <Link className="text-primary underline-offset-4 hover:underline" href="/privacy">Privacy Policy</Link>,{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/terms">Terms</Link> and{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/cookies">Cookie Policy</Link>.
        </p>
      </div>
    </PageShell>
  );
}
