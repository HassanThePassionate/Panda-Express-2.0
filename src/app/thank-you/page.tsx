import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { THANK_YOU_FAQS } from "@/lib/seo/page-faqs";
import ThankYou from "@/components/marketing-pages/ThankYou";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Thank You — Message Received | PandaExpressNutritionCalcu.com",
    description: "Thank you for contacting us! We'll get back to you soon.",
    canonicalPath: "/thank-you",
    noindex: true,
    nofollow: true
  });
}

export default function ThankYouPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Thank You", url: `${BASE_URL}/thank-you` },
  ]);
  const faqLd = getFaqPageSchema(THANK_YOU_FAQS);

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
      <ThankYou />
    </>
  );
}
