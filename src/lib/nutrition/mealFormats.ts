export type MealFormatId =
  | "bowl"
  | "plate"
  | "bigger-plate"
  | "family-tray"
  | "custom-tray";

export interface MealFormat {
  id: MealFormatId;
  label: string;
  description: string;
  maxSides: number;
  maxEntrees: number;
}

export const MEAL_FORMATS: MealFormat[] = [
  {
    id: "bowl",
    label: "Bowl",
    description: "1 side + 1 entrée",
    maxSides: 1,
    maxEntrees: 1,
  },
  {
    id: "plate",
    label: "Plate",
    description: "1 side + 2 entrées",
    maxSides: 1,
    maxEntrees: 2,
  },
  {
    id: "bigger-plate",
    label: "Bigger Plate",
    description: "1 side + 3 entrées",
    maxSides: 1,
    maxEntrees: 3,
  },
  {
    id: "family-tray",
    label: "Family Tray",
    description: "Up to 3 sides + 4 entrées",
    maxSides: 3,
    maxEntrees: 4,
  },
  {
    id: "custom-tray",
    label: "Custom Tray",
    description: "Add any sides & entrées",
    maxSides: 99,
    maxEntrees: 99,
  },
];

export function getMealFormat(id: MealFormatId): MealFormat {
  return MEAL_FORMATS.find((f) => f.id === id) ?? MEAL_FORMATS[0];
}

/** Trim a quantity map so total count does not exceed `maxItems`. */
export function trimItemMap(
  map: Map<string, number>,
  maxItems: number,
): Map<string, number> {
  const trimmed = new Map(map);
  let total = Array.from(trimmed.values()).reduce((a, b) => a + b, 0);
  if (total <= maxItems) return trimmed;

  const entries = Array.from(trimmed.entries());
  while (total > maxItems && entries.length > 0) {
    const [id, qty] = entries.pop()!;
    if (qty <= 1) {
      trimmed.delete(id);
      total -= qty;
    } else {
      trimmed.set(id, qty - 1);
      total -= 1;
      entries.push([id, qty - 1]);
    }
  }
  return trimmed;
}
