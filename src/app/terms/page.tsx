import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { TERMS_FAQS } from "@/lib/seo/page-faqs";
import Terms from "@/components/marketing-pages/Terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Terms of Service — PandaExpressNutritionCalcu.com",
  description: "Terms and conditions for using the Panda Express Nutrition Calculator.",
    keywords: "terms and conditions, user agreement, terms of service",
    canonicalPath: "/terms",
  });
}

export default function TermsPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Terms of Service", url: `${BASE_URL}/terms` },
  ]);
  const faqLd = getFaqPageSchema(TERMS_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Terms />
    </>
  );
}
