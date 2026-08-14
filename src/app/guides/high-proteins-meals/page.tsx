import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { HIGH_PROTEIN_FAQS } from "@/lib/seo/page-faqs";
import HighProteinsMeals from "@/components/marketing-pages/HighProteinsMeals";

const title =
  "Highest Protein Meals at Panda Express Ranked for 2026 | PandaExpressNutritionCalcu.com";
const description =
  "Find the highest protein dishes at Panda Express. Compare protein per calorie for every entrée perfect for muscle building and macro tracking.";
const path = "/guides/high-proteins-meals";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title,
    description,
    keywords:
      "high protein panda express, panda express high protein meals, protein rich options, panda express muscle building, high protein low carb panda express",
    canonicalPath: path,
  });
}

export default function HighProteinsMealsPage() {
  const currentUrl = `${BASE_URL}${path}`;
  const webPageLd = getWebPageSchema(title, description, currentUrl);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Nutrition Guides", url: `${BASE_URL}/guides` },
    { name: "High Proteins Meals", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(HIGH_PROTEIN_FAQS);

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
      <HighProteinsMeals />
    </>
  );
}
