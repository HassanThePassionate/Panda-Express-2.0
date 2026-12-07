import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogPostGrid } from "@/components/blog/BlogPostGrid";
import { BlogListingToolbar } from "@/components/blog/BlogListingToolbar";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { SEARCH_FAQS } from "@/lib/seo/page-faqs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { getPosts } from "@/lib/queries/getPosts";
import {
  filterBlogPosts,
  normalizeBlogCategoryParam,
} from "@/lib/blog/blogListingUtils";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Search Articles | Panda Express Nutrition Blog",
    description:
      "Search Panda Express nutrition guides and blog articles. Find calorie tips, healthy ordering advice, and menu insights.",
    keywords: "search nutrition articles, panda express blog search",
    canonicalPath: "/search",
    noindex: true,
    nofollow: true,
  });
}

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const posts = await getPosts();
  const q =
    typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : "";
  const category = normalizeBlogCategoryParam(resolvedSearchParams.category);
  const filtered = filterBlogPosts(posts, q, category);

  const currentUrl = `${BASE_URL}/search${q ? `?q=${encodeURIComponent(q)}` : ""}`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Search", url: `${BASE_URL}/search` },
  ]);
  const webPageLd = getWebPageSchema(
    "Search Articles",
    "Search Panda Express nutrition guides and blog articles.",
    currentUrl,
    PAGE_LAST_UPDATED.search,
  );
  const faqLd = getFaqPageSchema(SEARCH_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-muted/30 pt-4 pb-10 md:pb-14">
            <div className="container py-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Search" },
                ]}
              />
            </div>
            <div className="container px-4 md:px-6 max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground calculator-font mb-3">
                Search articles
              </h1>
              <p className="text-muted-foreground calculator-font text-base md:text-lg">
                Find nutrition guides, calorie tips, and Panda Express menu insights.
              </p>
            </div>
          </section>

          <section className="container px-4 md:px-6 pb-16 md:pb-24">
            <Suspense
              fallback={
                <div className="mb-10 h-24 rounded-lg bg-muted/40 animate-pulse" />
              }
            >
              <BlogListingToolbar basePath="/search" />
            </Suspense>
            {q && (
              <p className="text-sm text-muted-foreground calculator-font mb-6">
                {filtered.length} result{filtered.length === 1 ? "" : "s"} for &quot;{q}&quot;
              </p>
            )}
            <BlogPostGrid posts={filtered} hideHeader />
            {!q && filtered.length === 0 && (
              <p className="text-center text-muted-foreground calculator-font mt-8">
                Enter a search term above or browse the{" "}
                <Link href="/blog" className="text-primary font-semibold hover:underline">
                  full blog
                </Link>
                .
              </p>
            )}
          </section>
          <PageFaqSection items={SEARCH_FAQS} />
        </main>
        <Footer />
      </div>
    </>
  );
}
