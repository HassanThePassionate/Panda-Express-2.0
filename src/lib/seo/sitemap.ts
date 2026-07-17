import type { MetadataRoute } from "next";
import { menuItems } from "@/data/menuData";
import { BASE_URL } from "@/lib/seo/canonical";
import { getPosts } from "@/lib/queries/getPosts";
import { getCityParams, getLocationParams, getStateParams } from "@/lib/queries/locations";
import type { Post } from "@/lib/types";

export async function generateFullSitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/meal-builder`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/panda-express-menu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/panda-express-allergen-menu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/editorial-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/data-sources`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/thank-you`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${BASE_URL}/guides/healthy-ordering-guide`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/guides/low-calories-options`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/guides/high-proteins-meals`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  // ✅ Bug fixed — clean .map() without markdown corruption
  const itemPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${BASE_URL}/item/${item.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/guides/lowest-calorie-panda-express-items`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-high-protein-meals`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-keto-options`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-healthy-options`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/panda-express-bowl-calories`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
      lastModified: now,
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
            : now,
        changeFrequency: "weekly" as const,
        priority: post.isFeatured ? 0.9 : 0.7,
      }));
  } catch {
    blogPages = [];
  }

  let locationPages: MetadataRoute.Sitemap = [];
  try {
    const [states, cities, locations] = (await Promise.all([
      getStateParams(),
      getCityParams(),
      getLocationParams(),
    ])) as [
      Array<{ slug: string }>,
      Array<{ stateSlug: string; citySlug: string }>,
      Array<{ stateSlug: string; citySlug: string; locationId: string }>,
    ];

    locationPages = [
      {
        url: `${BASE_URL}/locations`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      },
      ...states.map((state) => ({
        url: `${BASE_URL}/locations/${state.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
      ...cities.map((city) => ({
        url: `${BASE_URL}/locations/${city.stateSlug}/${city.citySlug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
      ...locations.map((location) => ({
        url: `${BASE_URL}/locations/${location.stateSlug}/${location.citySlug}/${location.locationId}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.75,
      })),
    ];
  } catch {
    locationPages = [];
  }

  return [...staticPages, ...itemPages, ...guidePages, ...blogPages, ...locationPages];
}
