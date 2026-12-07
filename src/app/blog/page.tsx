import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleWidgets } from "@/components/layout/ArticleWidgets";
import { BlogPostGrid } from "@/components/blog/BlogPostGrid";
import { BlogListingToolbar } from "@/components/blog/BlogListingToolbar";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { BLOG_FAQS } from "@/lib/seo/page-faqs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getPosts } from "@/lib/queries/getPosts";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";
import {
  filterBlogPosts,
  normalizeBlogCategoryParam,
} from "@/lib/blog/blogListingUtils";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Nutrition Blog: Calorie Guides & Healthy Tips",
    description:
      "Read expert guides on Panda Express calories, healthiest menu options, allergen tips, and macro tracking. Updated for 2026.",
    keywords: "panda express blog, nutrition articles, healthy eating tips",
    canonicalPath: "/blog",
  });
}

type BlogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PAGE_SIZE = 12;

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedSearchParams = await searchParams;
  const posts = await getPosts();
  const q =
    typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : "";
  const category = normalizeBlogCategoryParam(resolvedSearchParams.category);
  const filtered = filterBlogPosts(posts, q, category);

  const requestedPage = parseInt(
    typeof resolvedSearchParams.page === "string"
      ? resolvedSearchParams.page
      : "1",
    10,
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(
    Math.max(1, Number.isNaN(requestedPage) ? 1 : requestedPage),
    totalPages,
  );
  const pagedPosts = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  function pageHref(targetPage: number): string {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category !== "all") params.set("category", category);
    if (targetPage > 1) params.set("page", String(targetPage));
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
  }

  const currentUrl = `${BASE_URL}/blog`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: currentUrl },
  ]);
  const webPageLd = getWebPageSchema(
    "Panda Express Nutrition Blog: Calorie Guides & Healthy Tips",
    "Read articles about Panda Express nutrition, healthy eating tips, and menu insights.",
    currentUrl,
    PAGE_LAST_UPDATED.blog,
  );
  const faqLd = getFaqPageSchema(BLOG_FAQS);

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
                  { label: "Blog" },
                ]}
              />
            </div>
          </section>

          <section className="container px-4 md:px-6 pb-16 md:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-10 min-w-0 w-full">
              <div>
                <Suspense
                  fallback={
                    <div className="mb-10 h-24 rounded-lg bg-muted/40 animate-pulse" />
                  }
                >
                  <BlogListingToolbar />
                </Suspense>
                <BlogPostGrid posts={pagedPosts} />
                {totalPages > 1 && (
                  <nav
                    aria-label="Blog pages"
                    className="mt-10 flex items-center justify-center gap-2 calculator-font"
                  >
                    {page > 1 && (
                      <Link
                        href={pageHref(page - 1)}
                        className="px-4 py-2 rounded-xl border border-border/60 bg-card text-sm font-semibold text-foreground hover:border-primary/40"
                      >
                        Previous
                      </Link>
                    )}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (n) => (
                        <Link
                          key={n}
                          href={pageHref(n)}
                          aria-current={n === page ? "page" : undefined}
                          className={
                            n === page
                              ? "px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold"
                              : "px-3.5 py-2 rounded-xl border border-border/60 bg-card text-sm font-semibold text-foreground hover:border-primary/40"
                          }
                        >
                          {n}
                        </Link>
                      ),
                    )}
                    {page < totalPages && (
                      <Link
                        href={pageHref(page + 1)}
                        className="px-4 py-2 rounded-xl border border-border/60 bg-card text-sm font-semibold text-foreground hover:border-primary/40"
                      >
                        Next
                      </Link>
                    )}
                  </nav>
                )}
              </div>
              <aside className="hidden lg:block">
                <div className="sticky top-24 rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
                  <ArticleWidgets variant="sidebar" />
                </div>
              </aside>
            </div>
          </section>
          <PageFaqSection items={BLOG_FAQS} />
          <div className="container px-4 md:px-6 pb-12">
            <PopularLinks links={LINK_SETS.blogIndex} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
