import type { MetadataRoute } from "next";
import { generateFullSitemap } from "@/lib/seo/sitemap";

// Regenerate hourly so newly published Sanity articles appear in the
// sitemap without waiting for a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return generateFullSitemap();
}
