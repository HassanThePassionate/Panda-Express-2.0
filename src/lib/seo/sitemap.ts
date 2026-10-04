import type { MetadataRoute } from "next";
import { menuItems } from "@/data/menuData";
import { BASE_URL } from "@/lib/seo/canonical";
import { getPosts } from "@/lib/queries/getPosts";
import type { Post } from "@/lib/types";

export async function generateFullSitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/meal-builder`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/dinner-calendar-planner`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/macro-calculator`,
      lastModified: new Date("2026-09-11"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/protein-calculator`,
      lastModified: new Date("2026-09-14"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/protein-intake-calculator`,
      lastModified: new Date("2026-09-14"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/panda-express-menu`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/panda-express-allergen-menu`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/panda-express-hours`,
      lastModified: new Date("2026-09-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date("2026-04-29"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/data-sources`,
      lastModified: new Date("2026-07-06"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      lastModified: new Date("2026-07-06"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date("2026-04-29"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date("2026-04-29"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: new Date("2026-04-29"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/panda-express-cub-meal-calculator`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const itemPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${BASE_URL}/item/${item.id}`,
    lastModified: new Date("2026-09-21"),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/guides/lowest-calorie-panda-express-items`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/panda-express-high-protein-meals`,
      lastModified: new Date("2026-09-14"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/panda-express-bowl-calories`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/healthy-ordering-guide`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-keto-options`,
      lastModified: new Date("2026-09-21"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
      lastModified: new Date("2026-09-21"),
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
            : new Date("2026-08-14"),
        changeFrequency: "weekly" as const,
        priority: post.isFeatured ? 0.9 : 0.7,
      }));
  } catch {
    blogPages = [];
  }

  const REMOVED = ["/guides/low-calories-options", "/guides/high-proteins-meals"];
  const allPages = [...staticPages, ...itemPages, ...guidePages, ...blogPages];
  return allPages.filter((e) => !REMOVED.some((p) => e.url.endsWith(p)));
}
