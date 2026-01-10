const BASE_URL = "https://pandaexpressnutritioncalcu.com";

/**
 * Robots.txt configuration
 * Next.js-style robots generator
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/panda-express-menu",
          "/panda-express-allergen-menu",
          "/about",
          "/contact",
          "/privacy",
          "/terms",
          "/item/",
        ],
        disallow: [
          "/api/",
          "/admin/",
          "/*?*",
          "/*#*",
          "/_next/",
          "/node_modules/",
        ],
        crawlDelay: 1,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

