import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { EDITORIAL_FAQS } from "@/lib/seo/page-faqs";
import EditorialPolicy from "@/components/site-pages/EditorialPolicy";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Editorial Policy | Panda Express Nutrition Calculator",
    description:
      "Learn how PandaExpressNutritionCalcu.com researches, verifies, and updates nutrition content. Our editorial standards for accuracy and transparency.",
    keywords:
      "editorial policy, nutrition content standards, data verification, content accuracy",
    canonicalPath: "/editorial-policy",
  });
}

export default function EditorialPolicyPage() {
  const url = `${BASE_URL}/editorial-policy`;
  const webPageLd = getWebPageSchema(
    "Editorial Policy",
    "How we research, verify, and publish Panda Express nutrition content.",
    url,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Editorial Policy", url },
  ]);
  const faqLd = getFaqPageSchema(EDITORIAL_FAQS);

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
      <EditorialPolicy />
    </>
  );
}
