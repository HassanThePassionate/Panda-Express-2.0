import type { MetadataRoute } from "next";
import { menuItems } from "@/data/menuData";
import { BASE_URL } from "@/lib/seo/canonical";
import { getPosts } from "@/lib/queries/getPosts";
import type { Post } from "@/lib/types";

export async function generateFullSitemap(): Promise<MetadataRoute.Sitemap> {
  const stableDate = new Date("2026-09-20");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: stableDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/meal-builder`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/dinner-calendar-planner`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/macro-calculator`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/protein-calculator`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/protein-intake-calculator`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/panda-express-menu`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/panda-express-allergen-menu`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/panda-express-hours`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: stableDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: stableDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/data-sources`,
      lastModified: stableDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      lastModified: stableDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: stableDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/panda-express-cub-meal-calculator`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // ✅ Bug fixed — clean .map() without markdown corruption
  const itemPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${BASE_URL}/item/${item.id}`,
    lastModified: stableDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/guides/high-proteins-meals`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/low-calories-options`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/healthy-ordering-guide`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-keto-options`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-bowl-calories`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
      lastModified: stableDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPosts();
    blogPages = posts
      .filter((p): p is Post & { slug: { current: string } } => Boolean(p.slug?.current))
      .map((post) => ({
        url: `${BASE_URL}/blog/${post.slug.current}`,
        lastModified: post._updatedAt
          ? new Date(post._updatedAt)
          : post._createdAt
            ? new Date(post._createdAt)
            : stableDate,
        changeFrequency: "weekly" as const,
        priority: post.isFeatured ? 0.9 : 0.7,
      }));
  } catch {
    blogPages = [];
  }

  return [...staticPages, ...itemPages, ...guidePages, ...blogPages];
}
