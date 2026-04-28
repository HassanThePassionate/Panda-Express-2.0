import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { getPosts } from "@/lib/queries/getPosts";
import { getPostBySlug } from "@/lib/queries/getPostBySlug";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/seo/schemas";
import type { Post } from "@/lib/types";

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
  try {
    const posts = await getPosts();
    return posts
      .filter((p): p is Post & { slug: { current: string } } => Boolean(p.slug?.current))
      .map((p) => ({ slug: p.slug.current }));
  } catch {
    return [];
  }
}

function buildPostMetadata(post: Post | null, slug: string): Metadata {
  if (!post) {
    return buildPageMetadata({
      title: "Post not found",
      description: "This blog post could not be found.",
      canonicalPath: `/blog/${slug}`,
      noindex: true,
    });
  }

  const title = post.metaTitle || post.title || "Blog Post";
  let description = post.metaDescription || post.shortDescription || "";
  if (!description || description.trim().length === 0) {
    description = `Learn about ${title} at Panda Express. Find nutrition information, calories, and more for your favorite menu items.`;
  }
  if (description.length > 160) {
    description = description.substring(0, 157) + "...";
  }

  const keywords =
    post.categories?.map((c) => c.title).join(", ") || undefined;
  const ogImage =
    pickImageUrl(
      post.ogImage,
      post.mainImage?.asset?.url,
      `${BASE_URL}/panda-express-menu.webp`,
    ) ?? `${BASE_URL}/panda-express-menu.webp`;

  const base = buildPageMetadata({
    title,
    description,
    keywords,
    canonicalPath: `/blog/${slug}`,
    ogImage,
    ogType: "article",
  });

  if (post.canonicalUrl?.trim()) {
    return { ...base, alternates: { canonical: post.canonicalUrl.trim() } };
  }
  return base;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  return buildPostMetadata(post, params.slug);
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const allPosts = await getPosts();
  const canonical =
    post.canonicalUrl?.trim() || `${BASE_URL}/blog/${params.slug}`;
  const title = post.metaTitle || post.title || "Blog Post";
  let description = post.metaDescription || post.shortDescription || "";
  if (!description || description.trim().length === 0) {
    description = `Learn about ${title} at Panda Express. Find nutrition information, calories, and more for your favorite menu items.`;
  }
  if (description.length > 160) {
    description = description.substring(0, 157) + "...";
  }
  const ogImage =
    pickImageUrl(
      post.ogImage,
      post.mainImage?.asset?.url,
      `${BASE_URL}/panda-express-menu.webp`,
    ) ?? `${BASE_URL}/panda-express-menu.webp`;

  const articleLd =
    post._createdAt &&
    getArticleSchema(
      title,
      description,
      canonical,
      post.author || "Panda Express Nutrition Calculator",
      post._createdAt,
      undefined,
      ogImage,
    );

  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: `${BASE_URL}/blog` },
    { name: post.title, url: canonical },
  ]);

  return (
    <>
      {articleLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <BlogPostClient post={post} allPosts={allPosts} />
    </>
  );
}
