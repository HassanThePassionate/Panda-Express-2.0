import { Category, MenuItem } from "@/data/menuData";

const ENTREE_CATEGORIES = new Set<Category>([
  "Chicken",
  "Chicken Breast",
  "Beef",
  "Seafood",
  "Specialty",
  "Vegetables",
]);

export function isEntree(item: MenuItem): boolean {
  return (
    ENTREE_CATEGORIES.has(item.category) && !item.name.includes("Cub Meal")
  );
}

export function isSide(item: MenuItem): boolean {
  return item.category === "Sides";
}

export function filterEntrees(items: MenuItem[]): MenuItem[] {
  return items.filter(isEntree);
}

export function filterSides(items: MenuItem[]): MenuItem[] {
  return items.filter(isSide);
}
