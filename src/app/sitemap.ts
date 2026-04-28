import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/queries/getPosts";
import { BASE_URL } from "@/lib/seo/canonical";

const staticPaths: MetadataRoute.Sitemap = [
  {
    url: `${BASE_URL}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: `${BASE_URL}/about`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/contact`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/privacy`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    url: `${BASE_URL}/blog`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPosts();
    blogEntries = posts
      .filter((post) => post.slug?.current)
      .map((post) => {
        const p = post as { _updatedAt?: string; _createdAt?: string };
        const lastMod = p._updatedAt
          ? new Date(p._updatedAt)
          : p._createdAt
            ? new Date(p._createdAt)
            : new Date();
        return {
          url: `${BASE_URL}/blog/${post.slug.current}`,
          lastModified: lastMod,
          changeFrequency: "weekly" as const,
          priority: post.isFeatured ? 0.9 : 0.7,
        };
      });
  } catch (e) {
    console.error("sitemap: failed to fetch blog posts", e);
  }

  return [...staticPaths, ...blogEntries];
}
