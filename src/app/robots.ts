import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo/canonical";

/**
 * Keep this file small and Google-valid. Unknown directives (Host) and
 * dozens of duplicate user-agent blocks cause Lighthouse to fail parsing.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you", "/search"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
