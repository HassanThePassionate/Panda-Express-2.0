const BASE_URL = "https://pandaexpressnutritioncalcu.com";

/**
 * Robots.txt configuration
 * Next.js-style robots generator
 */
export default function robots() {
  return {
    rules: [
<<<<<<< HEAD
      // ✅ Default — all crawlers allowed
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/", // never expose API routes
          "/_next/", // Next.js internals
          "/admin/", // if you ever add admin panel
        ],
      },

      // ✅ ChatGPT crawler — largest AI referral source
      {
        userAgent: "GPTBot",
        allow: "/",
      },

      // ✅ Claude (Anthropic)
      {
        userAgent: "anthropic-ai",
        allow: "/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },

      // ✅ Perplexity
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },

      // ✅ Google AI Overview + Gemini
      {
        userAgent: "GoogleOther",
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },

      // ✅ Microsoft Copilot + Bing AI
      {
        userAgent: "bingbot",
        allow: "/",
      },
      {
        userAgent: "msnbot",
        allow: "/",
      },

      // ✅ Meta AI
      {
        userAgent: "meta-externalagent",
        allow: "/",
      },

      // ✅ Apple AI (Siri / Apple Intelligence)
      {
        userAgent: "Applebot",
        allow: "/",
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
      },

      // ✅ Cohere AI
      {
        userAgent: "cohere-ai",
        allow: "/",
      },

      // ✅ Common AI training crawlers
      {
        userAgent: "CCBot",
        allow: "/",
      },
      {
        userAgent: "omgili",
        allow: "/",
      },
    ],

    // ✅ Both sitemaps declared — helps all crawlers discover content fast
    sitemap: [`${BASE_URL}/sitemap.xml`],
=======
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
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
  };
}

