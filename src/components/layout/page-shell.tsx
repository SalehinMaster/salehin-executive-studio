import { FadeIn } from "@/components/ui/fade-in";
type PageShellProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-container-x py-section md:px-container-x-md md:py-section-lg">
      <FadeIn><p className="text-eyebrow text-primary">
        Done-for-you personal branding for busy leaders
      </p></FadeIn>
      <FadeIn delay={0.08}><h1 className="mt-5 text-display-section font-display font-medium tracking-tight text-foreground">
        {title}
      </h1></FadeIn>
      {description ? (
        <FadeIn delay={0.16}><p className="mt-5 max-w-2xl text-body-fluid text-muted">
          {description}
        </p></FadeIn>
      ) : null}
      {children ? <div className="mt-12 md:mt-16">{children}</div> : null}
    </main>
  );
}
