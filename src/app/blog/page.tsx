import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getPosts } from "@/lib/queries/getPosts";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo/schemas";
import BlogListingClient from "@/components/blog/BlogListingClient";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Blog | Panda Express Nutrition Guide",
    description:
      "Read articles about Panda Express nutrition, healthy eating tips, and menu insights.",
    keywords: "panda express blog, nutrition articles, healthy eating tips",
    canonicalPath: "/blog",
  });
}

export default async function BlogPage() {
  const posts = await getPosts();
  const currentUrl = `${BASE_URL}/blog`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: currentUrl },
  ]);
  const webPageLd = getWebPageSchema(
    "Blog | Panda Express Nutrition Guide",
    "Read articles about Panda Express nutrition, healthy eating tips, and menu insights.",
    currentUrl,
  );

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
      <BlogListingClient posts={posts} />
    </>
  );
}
