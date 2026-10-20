import { items } from "./menu-data";
import { CATEGORIES, Category as CategoryType } from "./categories";

// Map new category format to old format
const categoryMap: Record<string, CategoryType | "All"> = {
  sides: "Sides",
  vegetables: "Vegetables",
  specialty: "Specialty",
  chicken: "Chicken",
  "chicken-breast": "Chicken Breast",
  beef: "Beef",
  seafood: "Seafood",
  appetizers: "Appetizers",
  "cub-meals": "Cub Meals",
  more: "More",
  soup: "Soup",
  beverages: "Beverages",
};

// Map new allergen format to old format
const allergenMap: Record<string, Allergen> = {
  sesame: "Sesame",
  peanuts: "Peanuts",
  wheat: "Wheat",
  soy: "Soy",
  milk: "Milk",
  egg: "Egg",
  "tree nuts": "Tree Nuts",
  "tree-nuts": "Tree Nuts",
  fish: "Fish",
  shellfish: "Shellfish",
};

export type Category = CategoryType | "All";

export type Allergen = "Wheat" | "Soy" | "Milk" | "Egg" | "Peanuts" | "Tree Nuts" | "Sesame" | "Fish" | "Shellfish";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  servingOz: number;
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  sodium: number;
  sugars: number;
  allergens: Allergen[];
  image?: string;
  caloriesFromFat?: number;
  saturatedFat?: number;
  transFat?: number;
  cholesterol?: number;
  dietaryFiber?: number;
}

// Transform new data format to old format
export const menuItems: MenuItem[] = items.map((item) => {
  const category = categoryMap[item.category] || "More";
  const allergens = item.allergens
    .map((allergen) => {
      // Handle different allergen formats - normalize to lowercase
      const normalized = allergen.toLowerCase().trim();
      // Try direct match first, then try with spaces/hyphens
      return allergenMap[normalized] || 
             allergenMap[normalized.replace(/\s+/g, "-")] ||
             allergenMap[normalized.replace(/-/g, " ")] ||
             allergen;
    })
    .filter((a): a is Allergen => {
      // Type guard to ensure valid allergen
      const validAllergens: Allergen[] = [
        "Wheat",
        "Soy",
        "Milk",
        "Egg",
        "Peanuts",
        "Tree Nuts",
        "Sesame",
        "Fish",
        "Shellfish",
      ];
      return validAllergens.includes(a as Allergen);
    });

  return {
    id: item.id,
    name: item.name,
    category: category as Category,
    servingOz: item.size_oz,
    calories: item.calories,
    protein: item.protein_g,
    carbohydrates: item.carbs_g,
    totalFat: item.fat_g,
    sodium: item.sodium_mg ?? 0,
    sugars: item.sugars_g,
    allergens,
    image: item.image,
    caloriesFromFat: item.calories_from_fat,
    saturatedFat: item.saturated_fat_g,
    transFat: item.trans_fat_g,
    cholesterol: item.cholesterol_mg,
    dietaryFiber: item.dietary_fiber_g,
  };
});

export const categories: Category[] = ["All", ...CATEGORIES];

export const allergens: Allergen[] = [
  "Wheat",
  "Soy",
  "Milk",
  "Egg",
  "Peanuts",
  "Tree Nuts",
  "Sesame",
  "Fish",
  "Shellfish",
];

/** Entrée categories used for protein ranking (excludes sides-only SKUs). */
const PROTEIN_RANKING_ENTREE_CATEGORIES = new Set<Category>([
  "Chicken",
  "Chicken Breast",
  "Beef",
  "Seafood",
  "Specialty",
  "Vegetables",
]);

/**
 * All standard entrées from menu data, highest protein first.
 * Cub Meal line items are excluded so the list matches typical plate/bowl portions.
 */
export const entreesRankedByProteinDesc: MenuItem[] = [...menuItems]
  .filter(
    (m) =>
      PROTEIN_RANKING_ENTREE_CATEGORIES.has(m.category) &&
      !m.name.includes("Cub Meal")
  )
  .sort((a, b) => b.protein - a.protein);

/** Every menu line item under 300 kcal per published serving, lowest calories first. */
export const itemsUnder300CaloriesAsc: MenuItem[] = [...menuItems]
  .filter((m) => m.calories < 300)
  .sort((a, b) => a.calories - b.calories || a.name.localeCompare(b.name));

/** Standard entrées under 300 kcal (no Cub Meal SKUs), lowest first—handy for callouts. */
export const lowestCalorieEntreesUnder300Asc: MenuItem[] = [...menuItems]
  .filter(
    (m) =>
      PROTEIN_RANKING_ENTREE_CATEGORIES.has(m.category) &&
      !m.name.includes("Cub Meal") &&
      m.calories < 300
  )
  .sort((a, b) => a.calories - b.calories || a.name.localeCompare(b.name));

/** Resolve a menu row by stable `id` (used by `/item/[id]`). */
export function getItemById(id: string): MenuItem | undefined {
  return menuItems.find((m) => m.id === id);
}

export const getCategoryColor = (category: Category): string => {
  const colors: Record<Category, string> = {
    "All": "bg-primary text-primary-foreground",
    "Sides": "bg-amber-500/15 text-amber-700 hover:bg-amber-500/25",
    "Vegetables": "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25",
    "Specialty": "bg-pink-500/15 text-pink-700 hover:bg-pink-500/25",
    "Chicken": "bg-primary/15 text-primary hover:bg-primary/25",
    "Chicken Breast": "bg-rose-500/15 text-rose-700 hover:bg-rose-500/25",
    "Beef": "bg-orange-500/15 text-orange-700 hover:bg-orange-500/25",
    "Seafood": "bg-sky-500/15 text-sky-700 hover:bg-sky-500/25",
    "Appetizers": "bg-purple-500/15 text-purple-700 hover:bg-purple-500/25",
    "Cub Meals": "bg-indigo-500/15 text-indigo-700 hover:bg-indigo-500/25",
    "More": "bg-slate-500/15 text-slate-700 hover:bg-slate-500/25",
    "Soup": "bg-teal-500/15 text-teal-700 hover:bg-teal-500/25",
    "Beverages": "bg-cyan-500/15 text-cyan-700 hover:bg-cyan-500/25",
  };
  return colors[category] || colors["All"];
};
