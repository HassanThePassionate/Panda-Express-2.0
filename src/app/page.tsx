import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getWebSiteSchema,
  getWebApplicationSchema,
} from "@/lib/seo/schemas";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "Panda Express Nutrition Calculator - Calculate Calories & Nutrition",
    description:
      "Calculate calories, protein, carbs, and fat for your Panda Express meal. Browse the complete menu with nutrition facts, allergen information, and make healthier choices.",
    keywords:
      "panda express nutrition, panda express calories, panda express menu, nutrition calculator, panda express nutrition facts, panda express allergen menu",
    canonicalPath: "/",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,
  });
}

export default function HomePage() {
  const websiteLd = getWebSiteSchema();
  const appLd = getWebApplicationSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <HomePageClient />
    </>
  );
}
