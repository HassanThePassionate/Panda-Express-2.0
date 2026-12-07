import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MenuItem from "@/components/marketing-pages/MenuItem";
import { getItemById, menuItems } from "@/data/menuData";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getMenuItemSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
  getNutritionFactsSchema,
  getFaqPageSchema,
} from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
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
  const fullTitle = `Panda Express ${item.name} Calories & Macros (${item.calories} Cal)`;
  const title =
    fullTitle.length <= 60
      ? fullTitle
      : `Panda Express ${item.name} Calories (${item.calories} Cal)`;
  return buildPageMetadata({
    title,
    description: `${item.name} at Panda Express: ${item.calories} calories, ${item.protein}g protein, ${item.carbohydrates}g carbs, ${item.totalFat}g fat per ${item.servingOz} oz serving. See allergens, sodium and how it fits your meal.`,
    keywords: [
      `${item.name} calories`,
      `panda express ${item.name}`,
      `${item.name} nutrition`,
      `panda express ${item.name} nutrition facts`,
    ],
    canonicalPath: `/item/${item.id}`,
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

  const webPageLd = getWebPageSchema(
    pageTitle,
    pageDescription,
    currentUrl,
    PAGE_LAST_UPDATED.menuItems,
  );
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
        // No item photo exists in the repo, so no image is emitted here.
        // A broken /assets/img URL or a fake default image would be worse.
        menuSection: item.category ?? "Panda Express Menu Items",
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
