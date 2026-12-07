import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { DISCLAIMER_FAQS } from "@/lib/seo/page-faqs";
import Disclaimer from "@/components/site-pages/Disclaimer";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Disclaimer | Panda Express Nutrition Calculator",
    description:
      "Educational use only. Not medical advice. Nutrition values may change. Verify information with Panda Express before ordering.",
    keywords:
      "disclaimer, nutrition disclaimer, not medical advice, educational purposes",
    canonicalPath: "/disclaimer",
  });
}

export default function DisclaimerPage() {
  const url = `${BASE_URL}/disclaimer`;
  const webPageLd = getWebPageSchema(
    "Disclaimer",
    "Important disclaimer for PandaExpressNutritionCalcu.com calculator and guides.",
    url,
    PAGE_LAST_UPDATED.disclaimer,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Disclaimer", url },
  ]);
  const faqLd = getFaqPageSchema(DISCLAIMER_FAQS);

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
      <Disclaimer />
    </>
  );
}
