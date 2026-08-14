import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getContactPageSchema,
  getBreadcrumbSchema,
  getFaqPageSchema,
} from "@/lib/seo/schemas";
import { CONTACT_FAQS } from "@/lib/seo/page-faqs";
import Contact from "@/components/site-pages/Contact";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Contact Us | Panda Express Nutrition Calculator",
    description:
      "Have a question about our Panda Express Nutrition Calculator? Get in touch with our team for feedback, data corrections, or collaboration inquiries.",
    keywords:
      "contact panda express calculator, nutrition calculator support, feedback form, data corrections, collaboration inquiries",
    canonicalPath: "/contact",
  });
}

export default function ContactPage() {
  const contactUrl = `${BASE_URL}/contact`;
  const contactLd = getContactPageSchema(
    "Contact PandaExpressNutritionCalcu.com",
    "Send questions, data corrections, bug reports, or partnership inquiries to the Panda Express Nutrition Calculator team.",
    contactUrl,
    { contactEmail: "contact@pandaexpressnutritioncalcu.com" },
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Contact", url: contactUrl },
  ]);
  const faqLd = getFaqPageSchema(CONTACT_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Contact />
    </>
  );
}
