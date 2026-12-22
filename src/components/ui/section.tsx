import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  lazy?: boolean;
  wide?: boolean;
  children: React.ReactNode;
};

export function Section({ id, className, lazy = false, wide = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-section md:py-section-lg",
        lazy && "content-auto",
        className,
      )}
    >
      <div className={cn("mx-auto px-container-x md:px-container-x-md", wide ? "max-w-[88rem]" : "max-w-6xl")}>
        {children}
      </div>
    </section>
  );
}
