import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { HEALTHY_ORDERING_FAQS } from "@/lib/seo/page-faqs";
import HealthyOrderingGuide from "@/components/marketing-pages/HealthyOrderingGuide";

const title =
  "How to Order Healthy at Panda Express Complete 2026 Guide | PandaExpressNutritionCalcu.com";
const description =
  "Your complete guide to ordering healthy at Panda Express. Best low calorie combos, smart swaps, and expert tips with exact calorie counts.";
const path = "/guides/healthy-ordering-guide";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title,
    description,
    keywords:
      "healthy panda express ordering, panda express nutrition guide, healthy meal choices, panda express tips, weight loss, heart health, muscle building",
    canonicalPath: path,
  });
}

export default function HealthyOrderingGuidePage() {
  const currentUrl = `${BASE_URL}${path}`;
  const webPageLd = getWebPageSchema(title, description, currentUrl, PAGE_LAST_UPDATED.healthyGuide);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Nutrition Guides", url: `${BASE_URL}/guides` },
    { name: "Healthy Ordering Guide", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(HEALTHY_ORDERING_FAQS);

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
      <HealthyOrderingGuide />
    </>
  );
}
