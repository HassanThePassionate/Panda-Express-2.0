/**
 * Dynamic Sitemap Generator
 * Generates sitemap XML including all menu items
 * 
 * Usage: Call this function to generate sitemap programmatically
 * or use it in a build script to generate static sitemap.xml
 */

import { menuItems } from "@/data/menuData";

const BASE_URL = "https://pandaexpressnutritioncalcu.com";
const CURRENT_DATE = new Date().toISOString().split("T")[0];

interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

/**
 * Generate sitemap XML string
 */
export const generateSitemapXML = (): string => {
  const urls: SitemapUrl[] = [
    // Main pages
    {
      loc: `${BASE_URL}/`,
      lastmod: CURRENT_DATE,
      changefreq: "weekly",
      priority: 1.0,
    },
    {
      loc: `${BASE_URL}/panda-express-menu`,
      lastmod: CURRENT_DATE,
      changefreq: "weekly",
      priority: 0.9,
    },
    {
      loc: `${BASE_URL}/panda-express-allergen-menu`,
      lastmod: CURRENT_DATE,
      changefreq: "monthly",
      priority: 0.8,
    },
    {
      loc: `${BASE_URL}/about`,
      lastmod: CURRENT_DATE,
      changefreq: "monthly",
      priority: 0.6,
    },
    {
      loc: `${BASE_URL}/contact`,
      lastmod: CURRENT_DATE,
      changefreq: "monthly",
      priority: 0.5,
    },
    {
      loc: `${BASE_URL}/privacy`,
      lastmod: CURRENT_DATE,
      changefreq: "yearly",
      priority: 0.3,
    },
    {
      loc: `${BASE_URL}/terms`,
      lastmod: CURRENT_DATE,
      changefreq: "yearly",
      priority: 0.3,
    },
    // Menu items
    ...menuItems.map((item) => ({
      loc: `${BASE_URL}/item/${item.id}`,
      lastmod: CURRENT_DATE,
      changefreq: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const urlEntries = urls
    .map(
      (url) => `  <url>
    <loc>${escapeXML(url.loc)}</loc>${url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ""}${url.changefreq ? `\n    <changefreq>${url.changefreq}</changefreq>` : ""}${url.priority !== undefined ? `\n    <priority>${url.priority}</priority>` : ""}
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urlEntries}
</urlset>`;
};

/**
 * Escape XML special characters
 */
const escapeXML = (str: string): string => {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
};

/**
 * Generate and save sitemap to file (for build scripts)
 */
export const generateSitemapFile = async (outputPath: string = "public/sitemap.xml") => {
  const xml = generateSitemapXML();
  // In a Node.js environment, you would write to file:
  // await fs.writeFile(outputPath, xml, 'utf-8');
  return xml;
};

