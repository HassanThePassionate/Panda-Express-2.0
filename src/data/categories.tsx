export const CATEGORIES = [
  "Sides",
  "Vegetables",
  "Specialty",
  "Chicken",
  "Chicken Breast",
  "Beef",
  "Seafood",
  "Appetizers",
  "Cub Meals",
  "More",
  "Soup",
  "Beverages",
] as const

export type Category = (typeof CATEGORIES)[number]

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  Sides: "Rice, noodles, and sides",
  Vegetables: "Vegetarian dishes",
  Specialty: "Limited edition specialties",
  Chicken: "Chicken-based entrees",
  "Chicken Breast": "Lean chicken breast dishes",
  Beef: "Premium beef selections",
  Seafood: "Shrimp and seafood options",
  Appetizers: "Starters and small bites",
  "Cub Meals": "Kids portions and meals",
  More: "Sauces, desserts, and extras",
  Soup: "Soups and broths",
  Beverages: "Drinks and beverages",
}

