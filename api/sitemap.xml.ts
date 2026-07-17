import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@sanity/client';
import { items } from '../src/data/menu-data';

const BASE_URL = "https://pandaexpressnutritioncalcu.com";

// Sanity client configuration
// Use SANITY_* for serverless functions, fallback to VITE_SANITY_* for local dev
const projectId = process.env.SANITY_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID || "";
const dataset = process.env.SANITY_DATASET || process.env.VITE_SANITY_DATASET || "production";
const apiVersion = process.env.SANITY_API_VERSION || process.env.VITE_SANITY_API_VERSION || "2025-10-30";
const token = process.env.SANITY_TOKEN || process.env.VITE_SANITY_TOKEN;

const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: token || undefined,
});

// Main pages configuration
const mainPages = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/meal-builder", priority: 0.95, changefreq: "weekly" },
  { path: "/panda-express-menu", priority: 0.9, changefreq: "weekly" },
  { path: "/panda-express-allergen-menu", priority: 0.8, changefreq: "monthly" },
  { path: "/guides", priority: 0.9, changefreq: "monthly" },
  { path: "/guides/healthy-ordering-guide", priority: 0.8, changefreq: "monthly" },
  { path: "/guides/low-calories-options", priority: 0.8, changefreq: "monthly" },
  { path: "/guides/high-proteins-meals", priority: 0.8, changefreq: "monthly" },
  { path: "/about", priority: 0.6, changefreq: "monthly" },
  { path: "/contact", priority: 0.5, changefreq: "monthly" },
  { path: "/privacy", priority: 0.3, changefreq: "yearly" },
  { path: "/terms", priority: 0.3, changefreq: "yearly" },
  { path: "/blog", priority: 0.8, changefreq: "weekly" },
];

// Static blog posts that should always be included in sitemap
const staticBlogPosts = [
  { slug: "panda-express-vs-chipotle", priority: 0.8, changefreq: "monthly" },
  { slug: "how-to-order-at-panda-express", priority: 0.8, changefreq: "monthly" },
];

// Function to fetch blog posts from Sanity
async function getBlogPosts() {
  try {
    const posts = await sanityClient.fetch(
      `*[_type == "post" && defined(slug.current)] | order(_createdAt desc){
        slug,
        _createdAt,
        _updatedAt,
        isFeatured
      }`
    );
    return posts;
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }
}

// Function to generate XML sitemap
function generateSitemapXML(urls: Array<{
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
}>): string {
  const urlEntries = urls
    .map(
      (url) => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastModified}</lastmod>
    <changefreq>${url.changeFrequency}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  try {
    const currentDate = new Date().toISOString();

    // Generate main pages URLs
    const mainUrls = mainPages.map((page) => ({
      url: `${BASE_URL}${page.path}`,
      lastModified: currentDate,
      changeFrequency: page.changefreq,
      priority: page.priority,
    }));

    // Generate menu item URLs
    const menuItemUrls = items.map((item) => ({
      url: `${BASE_URL}/item/${item.id}`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

    // Fetch blog posts from Sanity
    let blogPostUrls: Array<{
      url: string;
      lastModified: string;
      changeFrequency: string;
      priority: number;
    }> = [];
    
    try {
      const posts = await getBlogPosts();
      console.log(`[Sitemap] Fetched ${posts.length} blog posts from Sanity`);
      blogPostUrls = posts
        .filter((post) => post.slug?.current)
        .map((post) => {
          // Use _updatedAt if available, otherwise _createdAt, otherwise currentDate
          const lastMod = post._updatedAt
            ? new Date(post._updatedAt).toISOString()
            : post._createdAt
            ? new Date(post._createdAt).toISOString()
            : currentDate;
          return {
            url: `${BASE_URL}/blog/${post.slug.current}`,
            lastModified: lastMod,
            changeFrequency: "weekly",
            priority: post.isFeatured ? 0.9 : 0.7,
          };
        });
    } catch (error) {
      console.error("[Sitemap] Error fetching blog posts from Sanity:", error);
      // Continue without Sanity posts, but static posts will still be included
    }

    // Generate static blog post URLs (always included)
    // Both static posts updated today - explicitly set to currentDate
    const staticBlogPostUrls = staticBlogPosts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: currentDate, // Updated today
      changeFrequency: post.changefreq,
      priority: post.priority,
    }));
    
    console.log(`[Sitemap] Including ${staticBlogPostUrls.length} static blog posts`);

    // Combine all URLs
    const allUrls = [...mainUrls, ...menuItemUrls, ...blogPostUrls, ...staticBlogPostUrls];

    console.log(`[Sitemap] Total URLs before deduplication: ${allUrls.length}`);
    console.log(`[Sitemap] Breakdown: ${mainUrls.length} main, ${menuItemUrls.length} menu items, ${blogPostUrls.length} Sanity posts, ${staticBlogPostUrls.length} static posts`);

    // Remove duplicates based on URL (case-insensitive)
    const uniqueUrls = new Map<string, typeof allUrls[0]>();
    for (const urlEntry of allUrls) {
      const url = urlEntry.url.toLowerCase(); // Normalize to lowercase for comparison
      // Keep the entry with higher priority if duplicate exists
      if (
        !uniqueUrls.has(url) ||
        (uniqueUrls.get(url)?.priority || 0) < (urlEntry.priority || 0)
      ) {
        uniqueUrls.set(url, urlEntry);
      }
    }
    
    console.log(`[Sitemap] Total URLs after deduplication: ${uniqueUrls.size}`);

    // Convert to array and sort by priority
    const sortedUrls = Array.from(uniqueUrls.values()).sort(
      (a, b) => (b.priority || 0) - (a.priority || 0)
    );

    // Generate XML
    const xml = generateSitemapXML(sortedUrls);
    
    console.log(`[Sitemap] Generated sitemap with ${sortedUrls.length} URLs`);

    // Set headers
    res.setHeader("Content-Type", "application/xml");
    // Cache for 5 minutes, revalidate in background for 1 hour
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");

    // Send XML response
    res.status(200).send(xml);
  } catch (error) {
    console.error("Error generating sitemap:", error);
    res.status(500).json({ error: "Failed to generate sitemap" });
  }
}

