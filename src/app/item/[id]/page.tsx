import type { Metadata } from "next";
import MenuItem from "@/components/marketing-pages/MenuItem";
import { getItemById, menuItems } from "@/data/menuData";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getMenuItemSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
  getNutritionFactsSchema,
  getMenuItemCalorieFAQSchema,
} from "@/lib/seo/schemas";

/** Required for static export / SSG: every menu `id` from `menu-data`. */
export async function generateStaticParams() {
  return menuItems.map((item) => ({ id: item.id.toString() }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const item = getItemById(params.id);
  if (!item) {
    return buildPageMetadata({
      title: "Menu item not found",
      description: "This menu item could not be found.",
      canonicalPath: `/item/${params.id}`,
      noindex: true,
    });
  }
  const title = `How Many Calories in Panda Express ${item.name}? (${item.calories} Cal)`;
  const description = `Panda Express ${item.name} has ${item.calories} calories per ${item.servingOz} oz serving, with ${item.protein}g protein, ${item.carbohydrates}g carbs, and ${item.totalFat}g fat. See the full nutrition breakdown, allergen info, and how it compares to other Panda Express menu items.`;
  const ogImage =
    typeof item.image === "string" && item.image.length > 0
      ? item.image.startsWith("/")
        ? `${BASE_URL}${item.image}`
        : item.image
      : `${BASE_URL}/panda-express-menu.webp`;

  return buildPageMetadata({
    title,
    description,
    keywords: [
      `how many calories in panda express ${item.name.toLowerCase()}`,
      `panda express ${item.name.toLowerCase()} nutrition facts`,
      `panda express ${item.name.toLowerCase()} protein`,
      `panda express ${item.name.toLowerCase()} carbs`,
      `is panda express ${item.name.toLowerCase()} healthy`,
      `panda express ${item.name.toLowerCase()} allergens`,
      `panda express ${item.name.toLowerCase()} serving size`,
      `panda express ${item.name.toLowerCase()} macros`,
    ].join(", "),
    canonicalPath: `/item/${item.id}`,
    ogImage,
    ogType: "article",
  });
}

export default function MenuItemPage({ params }: { params: { id: string } }) {
  const item = getItemById(params.id);
  const currentUrl = `${BASE_URL}/item/${params.id}`;
  const pageTitle = item
    ? `${item.name} — Panda Express Nutrition Facts`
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
    const faqLd = getMenuItemCalorieFAQSchema({
      name: item.name,
      calories: item.calories,
      protein: item.protein,
      carbohydrates: item.carbohydrates,
      totalFat: item.totalFat,
      servingSize,
    });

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
      <MenuItem id={params.id} />
    </>
  );
}
