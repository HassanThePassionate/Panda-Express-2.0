import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { LOW_CALORIE_FAQS } from "@/lib/seo/page-faqs";
import LowCaloriesOptions from "@/components/marketing-pages/LowCaloriesOptions";

const title =
  "Lowest Calorie Panda Express Options Complete 2026 Guide | PandaExpressNutritionCalcu.com";
const description =
  "Every low calorie option at Panda Express ranked. Build a complete meal under 400 calories with our guide  verified with official nutrition data.";
const path = "/guides/low-calories-options";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title,
    description,
    keywords:
      "low calorie panda express, panda express low calorie options, healthy low calorie meals, panda express diet, weight loss panda express",
    canonicalPath: path,
  });
}

export default function LowCaloriesOptionsPage() {
  const currentUrl = `${BASE_URL}${path}`;
  const webPageLd = getWebPageSchema(title, description, currentUrl);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Nutrition Guides", url: `${BASE_URL}/guides` },
    { name: "Low Calories Options", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(LOW_CALORIE_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <LowCaloriesOptions />
    </>
  );
}
