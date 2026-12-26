import { BlogListing } from "@/components/blog/blog-listing";
import { InternalLinkHub } from "@/components/layout/internal-link-hub";
import { PremiumPageCta } from "@/components/layout/premium-page-cta";
import { PageShell } from "@/components/layout/page-shell";
import { getAllPostSummaries } from "@/lib/blog/queries";
import { getContextualInternalLinks } from "@/lib/internal-links";
import { buildBlogListingJsonLd } from "@/lib/seo/blog-json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "LinkedIn Personal Branding Insights for Executives",
  keywords: ["LinkedIn personal branding tips","CEO LinkedIn strategy","founder personal branding blog"],
  description:
    "Practical notes on executive profiles, personal branding and approval-ready content for busy leaders.",
  path: "/blog",
});

function BlogListingJsonLd({ postCount }: { postCount: number }) {
  const jsonLd = buildBlogListingJsonLd(postCount);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function BlogPage() {
  const posts = getAllPostSummaries();

  return (
    <>
      <BlogListingJsonLd postCount={posts.length} />
      <PageShell
        title="Insights"
        description="Practical articles for busy leaders. Examples are educational and are not Studio client results."
      >
        <div className="space-y-12 md:space-y-16">
          <BlogListing posts={posts} />
          <InternalLinkHub links={getContextualInternalLinks("/blog")} />
          <PremiumPageCta location="blog-hub" />
        </div>
      </PageShell>
    </>
  );
}
