import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { DATA_SOURCES_FAQS } from "@/lib/seo/page-faqs";
import DataSources from "@/components/site-pages/DataSources";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Data Sources | Panda Express Nutrition Calculator",
    description:
      "Where PandaExpressNutritionCalcu.com gets nutrition data. Official Panda Express disclosures, update frequency, and verification process.",
    keywords:
      "nutrition data sources, panda express official nutrition, data accuracy, allergen data",
    canonicalPath: "/data-sources",
  });
}

export default function DataSourcesPage() {
  const url = `${BASE_URL}/data-sources`;
  const webPageLd = getWebPageSchema(
    "Data Sources",
    "Official sources for Panda Express nutrition and allergen data on our calculator.",
    url,
    PAGE_LAST_UPDATED.dataSources,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Data Sources", url },
  ]);
  const faqLd = getFaqPageSchema(DATA_SOURCES_FAQS);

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
      <DataSources />
    </>
  );
}
