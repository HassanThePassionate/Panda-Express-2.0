import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MenuItem from "@/components/marketing-pages/MenuItem";
import { getItemById, menuItems } from "@/data/menuData";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildItemMetadata } from "@/lib/seo/itemMetadata";
import {
  getMenuItemSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
  getNutritionFactsSchema,
  getFaqPageSchema,
} from "@/lib/seo/schemas";
import { generateMenuItemArticle } from "@/lib/menu-item/generateMenuItemArticle";

/** Required for static export / SSG: every menu `id` from `menu-data`. */
export async function generateStaticParams() {
  return menuItems.map((item) => ({ id: item.id.toString() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) notFound();
  return buildItemMetadata({
    slug: item.id,
    name: item.name,
    calories: item.calories,
    protein: item.protein,
    carbs: item.carbohydrates,
    fat: item.totalFat,
  });
}

export default async function MenuItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItemById(id);
  const currentUrl = `${BASE_URL}/item/${id}`;
  const pageTitle = item
    ? `Panda Express ${item.name} Nutrition Facts`
    : "Menu Item Not Found | Panda Express Nutrition Calculator";
  const pageDescription = item
    ? `${item.name} at Panda Express: ${item.calories} calories, ${item.protein}g protein, ${item.carbohydrates}g carbs, ${item.totalFat}g fat per ${item.servingOz} oz serving. Allergen and nutrition details.`
    : "The menu item you are looking for does not exist.";

  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl);
  const scripts: { key: string; json: object }[] = [{ key: "webpage", json: webPageLd }];

  if (item) {
    const servingSize = `${item.servingOz} oz`;
    const menuItemLd = getMenuItemSchema(
      {
        name: item.name,
        description: pageDescription,
        calories: item.calories,
        protein: item.protein,
        carbohydrates: item.carbohydrates,
        totalFat: item.totalFat,
        servingSize,
        allergens: item.allergens,
        image:
          typeof item.image === "string" && item.image.startsWith("/")
            ? `${BASE_URL}${item.image}`
            : item.image,
      },
      currentUrl,
    );
    const breadcrumbLd = getBreadcrumbSchema([
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Menu", url: `${BASE_URL}/panda-express-menu` },
      { name: item.name, url: currentUrl },
    ]);
    const nutritionFactsLd = getNutritionFactsSchema({
      name: item.name,
      calories: item.calories,
      protein: item.protein,
      carbohydrates: item.carbohydrates,
      totalFat: item.totalFat,
      sugars: item.sugars,
      servingSize,
      pageUrl: currentUrl,
    });
    const faqLd = getFaqPageSchema(generateMenuItemArticle(item).faqs);

    scripts.push({ key: "menuitem", json: menuItemLd });
    scripts.push({ key: "breadcrumb", json: breadcrumbLd });
    scripts.push({ key: "nutritionfacts", json: nutritionFactsLd });
    scripts.push({ key: "faq", json: faqLd });
      // ✅ ADD THIS — tells AI engines this item belongs to the full menu
  const isPartOfSchema = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    isPartOf: {
      "@type": "Menu",
      name: "Panda Express Full Menu",
      url: `${BASE_URL}/panda-express-menu`,
      hasMenuSection: {
        "@type": "MenuSection",
        name: item.category ?? "Panda Express Menu Items",
      },
    },
  };

  scripts.push({ key: "ispartof", json: isPartOfSchema });
  }

  return (
    <>
      {scripts.map(({ key, json }) => (
        <script
          key={key}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      ))}
      <MenuItem id={id} />
    </>
  );
}
