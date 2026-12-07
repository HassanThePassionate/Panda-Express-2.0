import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogPostArticle } from "@/components/blog/BlogPostArticle";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { getPosts } from "@/lib/queries/getPosts";
import { getPostBySlug } from "@/lib/queries/getPostBySlug";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getBlogPostingSchema,
  getBreadcrumbSchema,
  getFaqPageSchema,
} from "@/lib/seo/schemas";
import { SITE_AUTHOR } from "@/lib/author-config";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";
import type { Post } from "@/lib/types";
import {
  estimateWordCountFromBody,
  getPostExcerpt,
  getPostPublishedIso,
} from "@/lib/blog/blogPostHelpers";

function pickImageUrl(
  ...candidates: (unknown | undefined)[]
): string | undefined {
  for (const c of candidates) {
    if (typeof c === "string" && (c.startsWith("http") || c.startsWith("/"))) {
      return c;
    }
  }
  return undefined;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts
    .filter((p): p is Post & { slug: { current: string } } => Boolean(p.slug?.current))
    .map((post) => ({ slug: post.slug.current }));
}

function postExcerpt(post: Post): string {
  const raw =
    (post.metaDescription || post.shortDescription || "").trim() ||
    `Learn about ${post.title} at Panda Express. Find nutrition information, calories, and more for your favorite menu items.`;
  return raw.length > 160 ? `${raw.slice(0, 157)}...` : raw;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return {
      title: "Post not found | PandaExpressNutritionCalcu",
      description: "This blog post could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const excerpt = postExcerpt(post);
  const ogImage = pickImageUrl(
    post.ogImage,
    post.mainImage?.asset?.url,
    `${BASE_URL}/panda-express-menu.webp`,
  );

  return buildPageMetadata({
    title: post.metaTitle || post.title,
    description: excerpt,
    keywords: post.categories?.map((c) => c.title),
    canonicalPath: `/blog/${slug}`,
    ...(typeof post.canonicalUrl === "string" && post.canonicalUrl.length > 0
      ? { canonicalUrl: post.canonicalUrl }
      : {}),
    ogType: "article",
    ogImage,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const allPosts = await getPosts();
  const postCategoryIds = new Set(
    post.categories?.map((c) => c._id).filter(Boolean) ?? [],
  );
  const relatedPosts = allPosts
    .filter((p) => p._id !== post._id)
    .sort((a, b) => {
      const aMatch = a.categories?.some((c) => postCategoryIds.has(c._id)) ? 1 : 0;
      const bMatch = b.categories?.some((c) => postCategoryIds.has(c._id)) ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const canonical = `${BASE_URL}/blog/${slug}`;
  const title = post.metaTitle || post.title || "Blog Post";
  const description = getPostExcerpt(post);
  const ogImage =
    pickImageUrl(
      post.ogImage,
      post.mainImage?.asset?.url,
      `${BASE_URL}/panda-express-menu.webp`,
    ) ?? `${BASE_URL}/panda-express-menu.webp`;

  const imageUrls = [ogImage].filter(Boolean);
  const keywords = post.categories?.map((c) => c.title) ?? [];
  const wordCount = estimateWordCountFromBody(post);
  const published = getPostPublishedIso(post);

  const blogPostingLd = getBlogPostingSchema({
    headline: title,
    description,
    url: canonical,
    datePublished: published,
    dateModified: post._updatedAt,
    authorName: SITE_AUTHOR.name,
    imageUrls,
    keywords,
    wordCount,
  });

  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: `${BASE_URL}/blog` },
    { name: post.title, url: canonical },
  ]);

  const faqLd =
    post.faqs && post.faqs.length > 0
      ? getFaqPageSchema(post.faqs)
      : null;

  const isDietGuide =
    slug === "panda-express-gluten-free-guide-2026-what-you-can-and-cannot-eat" ||
    slug === "panda-express-vegan-and-vegetarian-options-2026-the-complete-guide" ||
    slug.includes("gluten") ||
    slug.includes("vegan");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-muted/30 py-8 md:py-10">
            <BlogPostArticle post={post} relatedPosts={relatedPosts} />
            {isDietGuide && (
              <div className="container max-w-4xl mx-auto px-4 mt-8">
                <PopularLinks links={LINK_SETS.dietGuides} />
              </div>
            )}
          </section>
          <BlogPostClient shareUrl={canonical} shareTitle={post.title} />
        </main>
        <Footer />
      </div>
    </>
  );
}
