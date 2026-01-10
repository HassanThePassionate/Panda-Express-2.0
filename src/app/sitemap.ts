import { items } from "@/data/menu-data";

const BASE_URL = "https://pandaexpressnutritioncalcu.com";

// Main pages configuration
const mainPages = [
  { path: "/", priority: 1.0, changefreq: "weekly" as const },
  { path: "/panda-express-menu", priority: 0.9, changefreq: "weekly" as const },
  { path: "/panda-express-allergen-menu", priority: 0.8, changefreq: "monthly" as const },
  { path: "/about", priority: 0.6, changefreq: "monthly" as const },
  { path: "/contact", priority: 0.5, changefreq: "monthly" as const },
  { path: "/privacy", priority: 0.3, changefreq: "yearly" as const },
  { path: "/terms", priority: 0.3, changefreq: "yearly" as const },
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
export default function sitemap(): SitemapUrl[] {
  const currentDate = new Date().toISOString();

  // Generate main pages URLs
  const mainUrls: SitemapUrl[] = mainPages.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    lastModified: currentDate,
    changeFrequency: page.changefreq,
    priority: page.priority,
  }));

  // Generate menu item URLs
  const menuItemUrls: SitemapUrl[] = items.map((item) => ({
    url: `${BASE_URL}/item/${item.id}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...mainUrls, ...menuItemUrls];
}

