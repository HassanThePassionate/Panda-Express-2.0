import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { MENU_FAQS } from "@/lib/seo/page-faqs";
import MenuPrices from "@/components/marketing-pages/MenuPrices";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Menu with Nutrition Facts & Calories",
    description:
      "Explore the full Panda Express menu with calories, nutrition facts, and detailed meal information to help you make smarter food choices.",
    keywords:
      "panda express menu, panda express nutrition, panda express calories, panda express menu items, nutrition facts",
    canonicalPath: "/panda-express-menu",
    ogImage: `${BASE_URL}/panda-express-menu.webp`,
  });
}

export default function PandaExpressMenuPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Menu", url: `${BASE_URL}/panda-express-menu` },
  ]);
  const faqLd = getFaqPageSchema(MENU_FAQS);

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
      <MenuPrices />
    </>
  );
}
