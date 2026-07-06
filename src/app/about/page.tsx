import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo/schemas";
import About from "@/components/site-pages/About";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "About Panda Express Nutrition Calculator Our Mission & Data Sources",
    description:
      "Learn how the Panda Express Nutrition Calculator works, where our data comes from, and why we built the most accurate free calorie tracker for Panda Express fans.",
    keywords:
      "about panda express calculator, nutrition calculator mission, healthy eating tools",
    canonicalPath: "/about",
  });
}

export default function AboutPage() {
  const url = `${BASE_URL}/about`;
  const webPageLd = getWebPageSchema(
    "About Panda Express Nutrition Calculator",
    "Our mission, team, and commitment to accurate Panda Express nutrition data.",
    url,
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "About", url },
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
      <About />
    </>
  );
}
