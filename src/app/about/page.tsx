import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { ABOUT_FAQS } from "@/lib/seo/page-faqs";
import About from "@/components/site-pages/About";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "About the Panda Express Nutrition Calculator",
    description:
      "Learn how the Panda Express Nutrition Calculator started, who built it, and how we make menu nutrition easier to explore, compare, and calculate before you order.",
    keywords:
      "about panda express calculator, nutrition calculator mission, healthy eating tools",
    canonicalPath: "/about",
  });
}

export default function AboutPage() {
  const url = `${BASE_URL}/about`;
  const webPageLd = getWebPageSchema(
    "About the Panda Express Nutrition Calculator",
    "How the Panda Express Nutrition Calculator started, who built it, and how we make menu nutrition easier to explore and calculate.",
    url,
    PAGE_LAST_UPDATED.about,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "About", url },
  ]);
  const faqLd = getFaqPageSchema(ABOUT_FAQS);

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
      <About />
    </>
  );
}
