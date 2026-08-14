import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PRIVACY_FAQS } from "@/lib/seo/page-faqs";
import Privacy from "@/components/site-pages/Privacy";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Privacy Policy — PandaExpressNutritionCalcu.com",
    description: "Read our privacy policy to understand how PandaExpressNutritionCalcu.com collects, uses, and protects your information.",
    keywords: "privacy policy, data protection, user privacy",
    canonicalPath: "/privacy",
  });
}

export default function PrivacyPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Privacy Policy", url: `${BASE_URL}/privacy` },
  ]);
  const faqLd = getFaqPageSchema(PRIVACY_FAQS);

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
      <Privacy />
    </>
  );
}
