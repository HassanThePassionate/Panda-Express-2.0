import { MenuItem } from "@/data/menuData";

export interface NutritionTotals {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  sugars: number;
  servingOz: number;
}

export const EMPTY_NUTRITION_TOTALS: NutritionTotals = {
  calories: 0,
  protein: 0,
  carbohydrates: 0,
  totalFat: 0,
  sugars: 0,
  servingOz: 0,
};

export function sumNutritionFromMap(
  selectedItems: Map<string, number>,
  menuItems: MenuItem[],
): NutritionTotals {
  return Array.from(selectedItems.entries()).reduce(
    (acc, [id, quantity]) => {
      const item = menuItems.find((m) => m.id === id);
      if (!item) return acc;
      return {
        calories: acc.calories + item.calories * quantity,
        protein: acc.protein + item.protein * quantity,
        carbohydrates: acc.carbohydrates + item.carbohydrates * quantity,
        totalFat: acc.totalFat + item.totalFat * quantity,
        sugars: acc.sugars + item.sugars * quantity,
        servingOz: acc.servingOz + item.servingOz * quantity,
      };
    },
    { ...EMPTY_NUTRITION_TOTALS },
  );
}

export function mergeItemMaps(
  ...maps: Map<string, number>[]
): Map<string, number> {
  const merged = new Map<string, number>();
  for (const map of maps) {
    for (const [id, qty] of map.entries()) {
      merged.set(id, (merged.get(id) ?? 0) + qty);
    }
  }
  return merged;
}

export function totalItemCount(selectedItems: Map<string, number>): number {
  return Array.from(selectedItems.values()).reduce((a, b) => a + b, 0);
}

export function getDailyValuePercentages(totals: NutritionTotals) {
  return {
    calories: (totals.calories / 2000) * 100,
    protein: (totals.protein / 50) * 100,
    carbohydrates: (totals.carbohydrates / 300) * 100,
    totalFat: (totals.totalFat / 65) * 100,
  };
}
