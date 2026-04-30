<<<<<<< HEAD
import type { MetadataRoute } from "next";
import { generateFullSitemap } from "@/lib/seo/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return generateFullSitemap();
=======
import { items } from "@/data/menu-data";
import { getPosts } from "@/lib/queries/getPosts";

const BASE_URL = "https://pandaexpressnutritioncalcu.com";

// Main pages configuration
const mainPages = [
  { path: "/", priority: 1.0, changefreq: "weekly" as const },
  { path: "/panda-express-menu", priority: 0.9, changefreq: "weekly" as const },
  { path: "/panda-express-allergen-menu", priority: 0.8, changefreq: "monthly" as const },
  { path: "/guides", priority: 0.9, changefreq: "monthly" as const },
  { path: "/guides/healthy-ordering-guide", priority: 0.8, changefreq: "monthly" as const },
  { path: "/guides/low-calories-options", priority: 0.8, changefreq: "monthly" as const },
  { path: "/guides/high-proteins-meals", priority: 0.8, changefreq: "monthly" as const },
  { path: "/about", priority: 0.6, changefreq: "monthly" as const },
  { path: "/contact", priority: 0.5, changefreq: "monthly" as const },
  { path: "/privacy", priority: 0.3, changefreq: "yearly" as const },
  { path: "/terms", priority: 0.3, changefreq: "yearly" as const },
  { path: "/blog", priority: 0.8, changefreq: "weekly" as const },
];

// Static blog posts that should always be included in sitemap
const staticBlogPosts = [
  { slug: "panda-express-vs-chipotle", priority: 0.8, changefreq: "monthly" as const },
  { slug: "how-to-order-at-panda-express", priority: 0.8, changefreq: "monthly" as const },
];

// Sitemap URL entry type
type SitemapUrl = {
  url: string;
  lastModified: Date | string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
};

/**
 * Generate sitemap URLs
 * Next.js-style sitemap generator
 */
export default async function sitemap(): Promise<SitemapUrl[]> {
  const currentDate = new Date().toISOString();

  // Generate main pages URLs
  const mainUrls: SitemapUrl[] = mainPages.map((page) => {
    // Homepage gets today's date explicitly
    const lastMod = page.path === "/" ? currentDate : currentDate;
    return {
      url: `${BASE_URL}${page.path}`,
      lastModified: lastMod,
      changeFrequency: page.changefreq,
      priority: page.priority,
    };
  });

  // Generate menu item URLs
  const menuItemUrls: SitemapUrl[] = items.map((item) => ({
    url: `${BASE_URL}/item/${item.id}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Fetch blog posts from Sanity and generate URLs
  let blogPostUrls: SitemapUrl[] = [];
  try {
    const posts = await getPosts();
    blogPostUrls = posts
      .filter((post) => post.slug?.current) // Only include posts with valid slugs
      .map((post) => {
        // Use _updatedAt if available, otherwise _createdAt, otherwise currentDate
        const lastMod = (post as any)._updatedAt 
          ? new Date((post as any)._updatedAt).toISOString()
          : post._createdAt 
          ? new Date(post._createdAt).toISOString() 
          : currentDate;
        return {
          url: `${BASE_URL}/blog/${post.slug.current}`,
          lastModified: lastMod,
          changeFrequency: "weekly" as const,
          priority: post.isFeatured ? 0.9 : 0.7,
        };
      });
  } catch (error) {
    console.error("Error fetching blog posts for sitemap:", error);
    // Continue without blog posts if fetch fails
  }

  // Generate static blog post URLs (always included)
  // Both static posts updated today - explicitly set to currentDate
  const staticBlogPostUrls: SitemapUrl[] = staticBlogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: currentDate, // Updated today
    changeFrequency: post.changefreq,
    priority: post.priority,
  }));

  // Combine all URLs
  const allUrls = [...mainUrls, ...menuItemUrls, ...blogPostUrls, ...staticBlogPostUrls];

  // Remove duplicates based on URL
  const uniqueUrls = new Map<string, SitemapUrl>();
  for (const urlEntry of allUrls) {
    const url = urlEntry.url;
    // Keep the entry with higher priority if duplicate exists
    if (!uniqueUrls.has(url) || (uniqueUrls.get(url)?.priority || 0) < (urlEntry.priority || 0)) {
      uniqueUrls.set(url, urlEntry);
    }
  }

  // Convert back to array and sort by priority (highest first)
  return Array.from(uniqueUrls.values()).sort((a, b) => (b.priority || 0) - (a.priority || 0));
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
}

