import type { MetadataRoute } from "next";
import { generateFullSitemap } from "@/lib/seo/sitemap";

// Always generate fresh so newly published Sanity articles appear in the
// sitemap immediately. Hourly ISR revalidation alone left the live sitemap
// stale on the current hosting cache (19 and 20 Dec 2026 articles missing
// more than a day after publishing).
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return generateFullSitemap();
}
