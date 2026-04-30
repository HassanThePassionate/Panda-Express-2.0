import type { MetadataRoute } from "next";
import { generateFullSitemap } from "@/lib/seo/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return generateFullSitemap();
}
