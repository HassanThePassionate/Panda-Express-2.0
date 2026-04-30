import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo/schemas";
import Guides from "@/components/marketing-pages/Guides";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Nutrition Guides | Panda Express Healthy Eating Tips",
    description:
      "Explore comprehensive nutrition guides for healthy ordering, low calorie options, and high-protein meals at Panda Express.",
    keywords:
      "panda express nutrition guides, healthy ordering guide, low calorie options, high protein meals, panda express tips",
    canonicalPath: "/guides",
  });
}

export default function GuidesPage() {
  const currentUrl = `${BASE_URL}/guides`;
  const webPageLd = getWebPageSchema(
    "Nutrition Guides | Panda Express Healthy Eating Tips",
    "Explore comprehensive nutrition guides for healthy ordering, low calorie options, and high-protein meals at Panda Express.",
    currentUrl,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Nutrition Guides", url: currentUrl },
  ]);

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
      <Guides />
    </>
  );
}
