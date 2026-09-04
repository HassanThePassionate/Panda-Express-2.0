import { useMemo } from "react";
import { menuItems, MenuItem, Category, Allergen } from "@/data/menuData";

export const useMenuData = () => {
  const data = useMemo(() => menuItems, []);

  const getItemsByCategory = (category: Category) => {
    if (category === "All") return data;
    if (category === "Cub Meals") {
      return data.filter(
        (item) =>
          item.category === "Cub Meals" ||
          item.id.includes("-cub-meal") ||
          item.name.includes("Cub Meal"),
      );
    }
    return data.filter((item) => item.category === category);
  };

  const searchItems = (query: string) => {
    if (!query) return data;
    const lowerQuery = query.toLowerCase();
    return data.filter((item) => item.name.toLowerCase().includes(lowerQuery));
  };

  const filterByAllergens = (
    items: MenuItem[],
    excludedAllergens: Allergen[]
  ) => {
    if (excludedAllergens.length === 0) return items;
    return items.filter(
      (item) =>
        !excludedAllergens.some((allergen) => item.allergens.includes(allergen))
    );
  };

  return {
    menuItems: data,
    getItemsByCategory,
    searchItems,
    filterByAllergens,
  };
};
