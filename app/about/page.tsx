import { FadeIn } from "@/components/ui/fade-in";
import { PageWithHub } from "@/components/layout/page-with-hub";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "About Salehin Executive Studio — Social Media & LinkedIn",
  keywords: ["Salehin Executive Studio","social media growth service","executive personal branding consultant"],
  description:
    "Salehin Executive Studio: YouTube, Facebook, Instagram, ads, design, video and Executive LinkedIn branding, done for you.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageWithHub
      pathname="/about"
      ctaLocation="about"
      title="About"
      description="Salehin Executive Studio is a founder-led studio for creators, owners, founders, CEOs and busy leaders — social media growth and executive branding, without fake proof or guaranteed outcomes."
    >
      <section className="mx-auto grid max-w-5xl gap-4 pb-4 sm:grid-cols-3 sm:gap-5">
        {[
          {
            title: "Who it is for",
            body: "Creators and channel owners, company owners, founders, chairmen, CEOs, businessmen, general managers and senior executives who have work worth showing but no time to package, design and manage it every day.",
          },
          {
            title: "How we work",
            body: "You send your channel, Page or profile link, or a short voice note. We audit what is weak, prepare the fix — SEO, design, content or ads — and you approve before anything is published. Details: Services page. Samples: Portfolio. Prices: Pricing.",
          },
          {
            title: "What we will not do",
            body: "No fake testimonials, invented client results, password requests, mass messaging or guaranteed followers, leads or income. Sample work on this site is labelled as sample work.",
          },
        ].map((item, i) => (
          <FadeIn key={item.title} delay={i * 0.12} className="h-full">
          <article className="demo-service-card h-full rounded-2xl p-6">
            <h2 className="font-display text-xl font-medium text-foreground">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
          </article>
          </FadeIn>
        ))}
      </section>
    </PageWithHub>
  );
}
