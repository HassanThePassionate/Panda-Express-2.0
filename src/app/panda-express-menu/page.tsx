import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PANDA_EXPRESS_MENU_PRICES_FAQS } from "@/lib/seo/hours-and-menu-faqs";
import MenuPrices from "@/components/marketing-pages/MenuPrices";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Menu Prices 2026: Bowl $9.30+, Plate $11.10+ With Calories",
    description:
      "Panda Express menu prices for 2026 with current calories. Bowls start at $9.30 and Plates at $11.10, with prices varying by location.",
    keywords:
      "panda express menu, panda express prices 2026, panda express calories, panda express menu prices, panda express bowl price, panda express plate price, panda express nutrition",
    canonicalPath: "/panda-express-menu",
    ogImage: `${BASE_URL}/panda-express-orange-chicken.webp`,
  });
}

const breadcrumbSchema = getBreadcrumbSchema([
  { name: "Home", url: `${BASE_URL}/` },
  { name: "Menu", url: `${BASE_URL}/panda-express-menu` },
]);

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Panda Express Menu Prices 2026: Bowl $9.30+, Plate $11.10+ With Calories",
  description:
    "Panda Express menu prices for 2026 with current calories. Bowls start at $9.30 and Plates at $11.10, with prices varying by location.",
  url: `${BASE_URL}/panda-express-menu`,
  dateModified: new Date(PAGE_LAST_UPDATED.menu).toISOString(),
  datePublished: "2026-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Panda Express Menu Prices & Nutrition",
  },
};

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Panda Express Menu",
  description:
    "Panda Express American Chinese menu with prices, calories, and combos including Bowls, Plates, Bigger Plates, Entrees, Sides, and Appetizers.",
  url: `${BASE_URL}/panda-express-menu`,
  hasMenuSection: [
    {
      "@type": "MenuSection",
      name: "Popular Meals",
      hasMenuItem: [
        {
          "@type": "MenuItem",
          name: "Panda Express Bowl",
          description: "1 Side + 1 Entree",
          offers: {
            "@type": "Offer",
            price: "9.30",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "115 to 1170 Cal",
          },
        },
        {
          "@type": "MenuItem",
          name: "Panda Express Plate",
          description: "1 Side + 2 Entrees",
          offers: {
            "@type": "Offer",
            price: "11.10",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "150 to 1730 Cal",
          },
        },
        {
          "@type": "MenuItem",
          name: "Panda Express Bigger Plate",
          description: "1 Side + 3 Entrees",
          offers: {
            "@type": "Offer",
            price: "12.90",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "185 to 2290 Cal",
          },
        },
        {
          "@type": "MenuItem",
          name: "Panda Express Family Meal",
          description: "2 Large Sides + 3 Large Entrees",
          offers: {
            "@type": "Offer",
            price: "43.00",
            priceCurrency: "USD",
          },
        },
      ],
    },
    {
      "@type": "MenuSection",
      name: "Popular Entrees",
      hasMenuItem: [
        {
          "@type": "MenuItem",
          name: "Orange Chicken",
          description: "Crispy chicken pieces coated in a sweet, tangy, and slightly spicy orange sauce.",
          offers: {
            "@type": "Offer",
            price: "5.40",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "560 calories",
            proteinContent: "19g",
          },
        },
        {
          "@type": "MenuItem",
          name: "Grilled Teriyaki Chicken",
          description: "Grilled chicken served with sweet teriyaki sauce.",
          offers: {
            "@type": "Offer",
            price: "5.40",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "280 calories",
            proteinContent: "38g",
          },
        },
        {
          "@type": "MenuItem",
          name: "Beijing Beef",
          description: "Crispy beef strips with bell peppers and onions in sweet-tangy sauce.",
          offers: {
            "@type": "Offer",
            price: "5.40",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "480 calories",
            proteinContent: "14g",
          },
        },
        {
          "@type": "MenuItem",
          name: "Honey Walnut Shrimp",
          description: "Large tempura-battered shrimp tossed in honey sauce and glazed walnuts.",
          offers: {
            "@type": "Offer",
            price: "6.90",
            priceCurrency: "USD",
          },
          nutrition: {
            "@type": "NutritionInformation",
            calories: "340 calories",
          },
        },
      ],
    },
  ],
};

export default function PandaExpressMenuPage() {
  const faqSchema = getFaqPageSchema(PANDA_EXPRESS_MENU_PRICES_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MenuPrices />
    </>
  );
}
