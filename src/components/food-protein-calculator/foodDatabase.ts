import { items as pandaItems } from "@/data/menu-data";
import { FoodCategory, FoodItem, ServingPreset, ServingUnitDefinition, UnitType } from "./types";

/**
 * Standard gram conversion multipliers
 */
export const GRAMS_PER_OZ = 28.3495;

/**
 * Curated staples & whole foods from USDA FoodData Central
 */
const WHOLE_FOODS_RAW: Array<{
  id: string;
  name: string;
  category: FoodCategory;
  categoryLabel: string;
  proteinPer100g: number;
  caloriesPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g?: number;
  defaultServingGrams: number;
  defaultUnit: UnitType;
  defaultQuantity: number;
  supportedUnits: ServingUnitDefinition[];
  quickPresets: ServingPreset[];
  servingNote?: string;
  source?: string;
}> = [
  {
    id: "cooked-chicken-breast",
    name: "Chicken Breast (Cooked, Skinless)",
    category: "meat_poultry",
    categoryLabel: "Poultry & Meat",
    proteinPer100g: 31.0,
    caloriesPer100g: 165,
    carbsPer100g: 0.0,
    fatPer100g: 3.6,
    defaultServingGrams: 170, // ~6 oz breast
    defaultUnit: "oz",
    defaultQuantity: 6,
    servingNote: "Roasted or grilled boneless, skinless breast",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "piece", label: "Medium Breast (~6 oz)", gramsPerUnit: 170 },
      { unit: "cup", label: "Chopped Cup (~140g)", gramsPerUnit: 140 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "1 Medium Breast (6 oz)", quantity: 6, unit: "oz" },
      { label: "4 oz Portion", quantity: 4, unit: "oz" },
      { label: "200g (High Protein)", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "raw-chicken-breast",
    name: "Chicken Breast (Raw, Boneless)",
    category: "meat_poultry",
    categoryLabel: "Poultry & Meat",
    proteinPer100g: 22.5,
    caloriesPer100g: 120,
    carbsPer100g: 0.0,
    fatPer100g: 2.6,
    defaultServingGrams: 113, // 4 oz raw
    defaultUnit: "oz",
    defaultQuantity: 4,
    servingNote: "Raw weight before cooking (loses ~20-25% water when cooked)",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "piece", label: "Raw Breast (~200g)", gramsPerUnit: 200 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "4 oz (113g)", quantity: 4, unit: "oz" },
      { label: "8 oz (227g)", quantity: 8, unit: "oz" },
      { label: "1 Breast (200g)", quantity: 1, unit: "piece" },
    ],
  },
  {
    id: "grilled-salmon",
    name: "Atlantic Salmon (Cooked)",
    category: "seafood",
    categoryLabel: "Fish & Seafood",
    proteinPer100g: 25.4,
    caloriesPer100g: 206,
    carbsPer100g: 0.0,
    fatPer100g: 12.3,
    defaultServingGrams: 170, // 6 oz fillet
    defaultUnit: "oz",
    defaultQuantity: 6,
    servingNote: "Rich in omega-3 healthy fatty acids",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "piece", label: "Fillet (~6 oz)", gramsPerUnit: 170 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "1 Fillet (6 oz)", quantity: 6, unit: "oz" },
      { label: "4 oz (113g)", quantity: 4, unit: "oz" },
      { label: "200g", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "canned-tuna-water",
    name: "Canned Tuna (in Water, Drained)",
    category: "seafood",
    categoryLabel: "Fish & Seafood",
    proteinPer100g: 26.0,
    caloriesPer100g: 116,
    carbsPer100g: 0.0,
    fatPer100g: 0.8,
    defaultServingGrams: 140, // 1 standard can drained
    defaultUnit: "serving",
    defaultQuantity: 1,
    servingNote: "Ultra lean, nearly pure protein",
    supportedUnits: [
      { unit: "serving", label: "Standard Can (~140g)", gramsPerUnit: 140 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Cup (~150g)", gramsPerUnit: 150 },
    ],
    quickPresets: [
      { label: "1 Can (140g)", quantity: 1, unit: "serving" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "1/2 Can", quantity: 0.5, unit: "serving" },
      { label: "2 Cans (Post-workout)", quantity: 2, unit: "serving" },
    ],
  },
  {
    id: "whole-egg-large",
    name: "Whole Egg (Large, Cooked/Raw)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 12.6,
    caloriesPer100g: 143,
    carbsPer100g: 0.7,
    fatPer100g: 9.5,
    defaultServingGrams: 50, // 1 large egg = ~50g
    defaultUnit: "piece",
    defaultQuantity: 2,
    servingNote: "1 large egg = ~6.3g protein + essential micronutrients & choline",
    supportedUnits: [
      { unit: "piece", label: "Large Egg(s)", gramsPerUnit: 50 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Large Egg", quantity: 1, unit: "piece" },
      { label: "2 Eggs", quantity: 2, unit: "piece" },
      { label: "3 Eggs (Breakfast)", quantity: 3, unit: "piece" },
      { label: "100g (2 eggs)", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "liquid-egg-whites",
    name: "Egg Whites (Pure / Liquid)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 11.0,
    caloriesPer100g: 52,
    carbsPer100g: 0.7,
    fatPer100g: 0.2,
    defaultServingGrams: 100,
    defaultUnit: "g",
    defaultQuantity: 150,
    servingNote: "Zero fat, pure bioavailable albumin protein",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "cup", label: "Cup (~240g)", gramsPerUnit: 240 },
      { unit: "tbsp", label: "Tablespoons (~15g)", gramsPerUnit: 15 },
      { unit: "piece", label: "Egg White from 1 Egg (~33g)", gramsPerUnit: 33 },
    ],
    quickPresets: [
      { label: "100g (~11g P)", quantity: 100, unit: "g" },
      { label: "150g Omelette", quantity: 150, unit: "g" },
      { label: "1 Cup (240g)", quantity: 1, unit: "cup" },
      { label: "3 Egg Whites", quantity: 3, unit: "piece" },
    ],
  },
  {
    id: "lean-ground-beef-93-7",
    name: "Lean Ground Beef (93/7 Cooked)",
    category: "meat_poultry",
    categoryLabel: "Poultry & Meat",
    proteinPer100g: 26.1,
    caloriesPer100g: 172,
    carbsPer100g: 0.0,
    fatPer100g: 7.0,
    defaultServingGrams: 140, // 5 oz
    defaultUnit: "oz",
    defaultQuantity: 5,
    servingNote: "High in iron, zinc, and creatine",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Cooked Patty (~113g / 4 oz)", gramsPerUnit: 113 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "4 oz Patty", quantity: 4, unit: "oz" },
      { label: "6 oz Serving", quantity: 6, unit: "oz" },
      { label: "200g Bowl", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "ground-turkey-93-7",
    name: "Ground Turkey (93/7 Cooked)",
    category: "meat_poultry",
    categoryLabel: "Poultry & Meat",
    proteinPer100g: 27.0,
    caloriesPer100g: 170,
    carbsPer100g: 0.0,
    fatPer100g: 6.8,
    defaultServingGrams: 140,
    defaultUnit: "oz",
    defaultQuantity: 5,
    servingNote: "Lean ground poultry staple",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Cooked Cup (~140g)", gramsPerUnit: 140 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "4 oz (113g)", quantity: 4, unit: "oz" },
      { label: "6 oz (170g)", quantity: 6, unit: "oz" },
    ],
  },
  {
    id: "whey-protein-isolate",
    name: "Whey Protein Isolate (Powder)",
    category: "dairy_eggs",
    categoryLabel: "Supplements & Dairy",
    proteinPer100g: 83.3,
    caloriesPer100g: 370,
    carbsPer100g: 3.3,
    fatPer100g: 1.5,
    defaultServingGrams: 30, // 1 scoop = ~25g protein
    defaultUnit: "piece",
    defaultQuantity: 1,
    servingNote: "Fast-digesting complete protein with high leucine content",
    supportedUnits: [
      { unit: "piece", label: "Scoop (~30g)", gramsPerUnit: 30 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "tbsp", label: "Tablespoons (~10g)", gramsPerUnit: 10 },
    ],
    quickPresets: [
      { label: "1 Scoop (25g P)", quantity: 1, unit: "piece" },
      { label: "1.5 Scoops (37g P)", quantity: 1.5, unit: "piece" },
      { label: "2 Scoops (50g P)", quantity: 2, unit: "piece" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "greek-yogurt-0-percent",
    name: "Nonfat Greek Yogurt (Plain 0%)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 10.2,
    caloriesPer100g: 59,
    carbsPer100g: 3.6,
    fatPer100g: 0.4,
    defaultServingGrams: 170, // 3/4 cup single serving cup
    defaultUnit: "cup",
    defaultQuantity: 0.75,
    servingNote: "Strained yogurt packed with slow-digesting casein protein",
    supportedUnits: [
      { unit: "cup", label: "Cups (~225g)", gramsPerUnit: 225 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "serving", label: "Individual Tub (~170g)", gramsPerUnit: 170 },
    ],
    quickPresets: [
      { label: "1 Tub (170g)", quantity: 1, unit: "serving" },
      { label: "1 Cup (225g)", quantity: 1, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "200g (Post-workout)", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "cottage-cheese-2-percent",
    name: "Cottage Cheese (Low Fat 2%)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 11.8,
    caloriesPer100g: 81,
    carbsPer100g: 4.7,
    fatPer100g: 2.3,
    defaultServingGrams: 113, // 1/2 cup
    defaultUnit: "cup",
    defaultQuantity: 0.5,
    servingNote: "Rich in micellar casein for overnight muscle preservation",
    supportedUnits: [
      { unit: "cup", label: "Cups (~226g)", gramsPerUnit: 226 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1/2 Cup (113g)", quantity: 0.5, unit: "cup" },
      { label: "1 Cup (226g)", quantity: 1, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "150g", quantity: 150, unit: "g" },
    ],
  },
  {
    id: "tofu-extra-firm",
    name: "Tofu (Extra Firm, Raw)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 10.0,
    caloriesPer100g: 94,
    carbsPer100g: 2.3,
    fatPer100g: 5.3,
    defaultServingGrams: 100,
    defaultUnit: "g",
    defaultQuantity: 150,
    servingNote: "Complete plant protein containing all 9 essential amino acids",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "piece", label: "1/4 Block (~100g)", gramsPerUnit: 100 },
      { unit: "cup", label: "Cubed Cup (~125g)", gramsPerUnit: 125 },
    ],
    quickPresets: [
      { label: "100g", quantity: 100, unit: "g" },
      { label: "1/2 Block (200g)", quantity: 2, unit: "piece" },
      { label: "1 Cup Cubed (125g)", quantity: 1, unit: "cup" },
      { label: "4 oz (113g)", quantity: 4, unit: "oz" },
    ],
  },
  {
    id: "tempeh-cooked",
    name: "Tempeh (Cooked)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 19.9,
    caloriesPer100g: 196,
    carbsPer100g: 9.4,
    fatPer100g: 11.4,
    defaultServingGrams: 100,
    defaultUnit: "g",
    defaultQuantity: 100,
    servingNote: "Fermented whole soybean cake with prebiotic fiber",
    supportedUnits: [
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Cup (~166g)", gramsPerUnit: 166 },
    ],
    quickPresets: [
      { label: "100g (~20g P)", quantity: 100, unit: "g" },
      { label: "1/2 Package (120g)", quantity: 120, unit: "g" },
      { label: "1 Cup (166g)", quantity: 1, unit: "cup" },
    ],
  },
  {
    id: "edamame-shelled",
    name: "Edamame (Shelled, Steamed)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 11.9,
    caloriesPer100g: 121,
    carbsPer100g: 8.9,
    fatPer100g: 5.2,
    defaultServingGrams: 155, // 1 cup
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Young sweet soybeans, high in fiber and folate",
    supportedUnits: [
      { unit: "cup", label: "Cups (~155g)", gramsPerUnit: 155 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cup (155g)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (78g)", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "lentils-boiled",
    name: "Lentils (Cooked, Boiled)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 9.0,
    caloriesPer100g: 116,
    carbsPer100g: 20.1,
    fatPer100g: 0.4,
    defaultServingGrams: 198, // 1 cup cooked
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Dense fiber and complex carbohydrate source",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~198g)", gramsPerUnit: 198 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "tbsp", label: "Tablespoons (~15g)", gramsPerUnit: 15 },
    ],
    quickPresets: [
      { label: "1 Cup (198g)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (99g)", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "150g", quantity: 150, unit: "g" },
    ],
  },
  {
    id: "chickpeas-cooked",
    name: "Chickpeas / Garbanzo Beans (Cooked)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 8.9,
    caloriesPer100g: 164,
    carbsPer100g: 27.4,
    fatPer100g: 2.6,
    defaultServingGrams: 164, // 1 cup
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Mediterranean staple, rich in resistant starch",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~164g)", gramsPerUnit: 164 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cup (164g)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (82g)", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "black-beans-cooked",
    name: "Black Beans (Cooked, Boiled)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 8.9,
    caloriesPer100g: 132,
    carbsPer100g: 23.7,
    fatPer100g: 0.5,
    defaultServingGrams: 172, // 1 cup
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Rich in anthocyanin antioxidants & soluble fiber",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~172g)", gramsPerUnit: 172 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cup (172g)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (86g)", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "quinoa-cooked",
    name: "Quinoa (Cooked)",
    category: "grains_staples",
    categoryLabel: "Grains & Staples",
    proteinPer100g: 4.4,
    caloriesPer100g: 120,
    carbsPer100g: 21.3,
    fatPer100g: 1.9,
    defaultServingGrams: 185, // 1 cup cooked
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Gluten-free pseudo-grain with all 9 essential amino acids",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~185g)", gramsPerUnit: 185 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cooked Cup", quantity: 1, unit: "cup" },
      { label: "1/2 Cup", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "white-rice-cooked",
    name: "White Rice (Jasmine / Long Grain Cooked)",
    category: "grains_staples",
    categoryLabel: "Grains & Staples",
    proteinPer100g: 2.7,
    caloriesPer100g: 130,
    carbsPer100g: 28.2,
    fatPer100g: 0.3,
    defaultServingGrams: 158, // 1 cup cooked
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Easy-digesting staple training carbohydrate",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~158g)", gramsPerUnit: 158 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cooked Cup (158g)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (79g)", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "200g (Meal Portion)", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "brown-rice-cooked",
    name: "Brown Rice (Cooked)",
    category: "grains_staples",
    categoryLabel: "Grains & Staples",
    proteinPer100g: 2.6,
    caloriesPer100g: 112,
    carbsPer100g: 23.5,
    fatPer100g: 0.9,
    defaultServingGrams: 195, // 1 cup cooked
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Whole grain with bran intact and steady glycemic release",
    supportedUnits: [
      { unit: "cup", label: "Cooked Cups (~195g)", gramsPerUnit: 195 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cooked Cup", quantity: 1, unit: "cup" },
      { label: "1/2 Cup", quantity: 0.5, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "rolled-oats-dry",
    name: "Rolled Oats (Dry / Old Fashioned)",
    category: "grains_staples",
    categoryLabel: "Grains & Staples",
    proteinPer100g: 13.2,
    caloriesPer100g: 379,
    carbsPer100g: 67.7,
    fatPer100g: 6.5,
    defaultServingGrams: 40, // 1/2 cup dry
    defaultUnit: "cup",
    defaultQuantity: 0.5,
    servingNote: "High in cholesterol-lowering beta-glucan fiber",
    supportedUnits: [
      { unit: "cup", label: "Dry Cups (~80g)", gramsPerUnit: 80 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "tbsp", label: "Tablespoons (~5g)", gramsPerUnit: 5 },
    ],
    quickPresets: [
      { label: "1/2 Cup Dry (40g)", quantity: 0.5, unit: "cup" },
      { label: "1 Cup Dry (80g)", quantity: 1, unit: "cup" },
      { label: "100g (~13g P)", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "peanut-butter-natural",
    name: "Peanut Butter (Smooth / Natural)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Fats",
    proteinPer100g: 25.1,
    caloriesPer100g: 588,
    carbsPer100g: 20.0,
    fatPer100g: 50.4,
    defaultServingGrams: 32, // 2 tbsp
    defaultUnit: "tbsp",
    defaultQuantity: 2,
    servingNote: "Calorie-dense whole nut butter with plant protein & healthy monounsaturated fats",
    supportedUnits: [
      { unit: "tbsp", label: "Tablespoons (~16g)", gramsPerUnit: 16 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Cup (~258g)", gramsPerUnit: 258 },
    ],
    quickPresets: [
      { label: "2 Tbsp (32g)", quantity: 2, unit: "tbsp" },
      { label: "1 Tbsp (16g)", quantity: 1, unit: "tbsp" },
      { label: "50g", quantity: 50, unit: "g" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "raw-almonds",
    name: "Almonds (Whole, Raw)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Fats",
    proteinPer100g: 21.2,
    caloriesPer100g: 579,
    carbsPer100g: 21.6,
    fatPer100g: 49.9,
    defaultServingGrams: 28, // 1 oz (~23 nuts)
    defaultUnit: "oz",
    defaultQuantity: 1,
    servingNote: "Nutrient powerhouse rich in vitamin E, magnesium, and plant protein",
    supportedUnits: [
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "piece", label: "Individual Almond (~1.2g)", gramsPerUnit: 1.2 },
      { unit: "cup", label: "Whole Cup (~143g)", gramsPerUnit: 143 },
    ],
    quickPresets: [
      { label: "1 oz (~23 nuts)", quantity: 1, unit: "oz" },
      { label: "28g Serving", quantity: 28, unit: "g" },
      { label: "50g Snack", quantity: 50, unit: "g" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "broccoli-cooked",
    name: "Broccoli (Steamed / Cooked)",
    category: "grains_staples",
    categoryLabel: "Vegetables & Greens",
    proteinPer100g: 2.8,
    caloriesPer100g: 35,
    carbsPer100g: 7.2,
    fatPer100g: 0.4,
    defaultServingGrams: 156, // 1 cup chopped
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Cruciferous vegetable offering 3.2g protein per 100 kcal",
    supportedUnits: [
      { unit: "cup", label: "Chopped Cups (~156g)", gramsPerUnit: 156 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cup (156g)", quantity: 1, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "200g (Full Plate)", quantity: 200, unit: "g" },
    ],
  },
  {
    id: "whole-milk",
    name: "Whole Milk (3.25% Fat)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 3.3,
    caloriesPer100g: 61,
    carbsPer100g: 4.8,
    fatPer100g: 3.3,
    defaultServingGrams: 244, // 1 cup / 8 fl oz
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "High biological value complete whey and casein matrix",
    supportedUnits: [
      { unit: "cup", label: "Cups / 8 fl oz (~244g)", gramsPerUnit: 244 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "tbsp", label: "Tablespoons (~15g)", gramsPerUnit: 15 },
    ],
    quickPresets: [
      { label: "1 Cup (8 oz)", quantity: 1, unit: "cup" },
      { label: "1/2 Cup (4 oz)", quantity: 0.5, unit: "cup" },
      { label: "250ml Glass", quantity: 250, unit: "g" },
    ],
  },
  {
    id: "soy-milk-unsweetened",
    name: "Soy Milk (Unsweetened)",
    category: "plant_protein",
    categoryLabel: "Plant-Based & Legumes",
    proteinPer100g: 3.3,
    caloriesPer100g: 41,
    carbsPer100g: 1.7,
    fatPer100g: 2.0,
    defaultServingGrams: 240, // 1 cup
    defaultUnit: "cup",
    defaultQuantity: 1,
    servingNote: "Plant milk with protein content and amino acid profile closest to dairy milk",
    supportedUnits: [
      { unit: "cup", label: "Cups (~240g)", gramsPerUnit: 240 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
    ],
    quickPresets: [
      { label: "1 Cup (240g)", quantity: 1, unit: "cup" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: "250ml", quantity: 250, unit: "g" },
    ],
  },
  {
    id: "cheddar-cheese",
    name: "Cheddar Cheese (Natural)",
    category: "dairy_eggs",
    categoryLabel: "Dairy & Eggs",
    proteinPer100g: 24.9,
    caloriesPer100g: 403,
    carbsPer100g: 1.3,
    fatPer100g: 33.1,
    defaultServingGrams: 28, // 1 oz slice
    defaultUnit: "oz",
    defaultQuantity: 1,
    servingNote: "Aged dairy cheese with high calcium & fat-soluble vitamins",
    supportedUnits: [
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "piece", label: "Standard Slice (~28g)", gramsPerUnit: 28 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "cup", label: "Shredded Cup (~113g)", gramsPerUnit: 113 },
    ],
    quickPresets: [
      { label: "1 Slice (28g)", quantity: 1, unit: "piece" },
      { label: "2 Slices (56g)", quantity: 2, unit: "piece" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
  {
    id: "baked-sweet-potato",
    name: "Sweet Potato (Baked in Skin)",
    category: "grains_staples",
    categoryLabel: "Grains & Staples",
    proteinPer100g: 2.0,
    caloriesPer100g: 90,
    carbsPer100g: 20.7,
    fatPer100g: 0.1,
    defaultServingGrams: 150, // 1 medium sweet potato
    defaultUnit: "piece",
    defaultQuantity: 1,
    servingNote: "Complex carbohydrate loaded with beta-carotene (vitamin A) and potassium",
    supportedUnits: [
      { unit: "piece", label: "Medium Potato (~150g)", gramsPerUnit: 150 },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "cup", label: "Mashed Cup (~200g)", gramsPerUnit: 200 },
    ],
    quickPresets: [
      { label: "1 Medium (150g)", quantity: 1, unit: "piece" },
      { label: "1 Large (200g)", quantity: 200, unit: "g" },
      { label: "100g", quantity: 100, unit: "g" },
    ],
  },
];

/**
 * Build whole foods list with full FoodItem typing
 */
export const WHOLE_FOODS: FoodItem[] = WHOLE_FOODS_RAW.map((f) => ({
  ...f,
  isPandaExpress: false,
  source: f.source || "USDA FoodData Central (Standard Reference)",
}));

/**
 * Transform Panda Express menu items into standard FoodItem objects
 */
export const PANDA_FOODS: FoodItem[] = pandaItems
  // Filter out zero-nutrition sodas/teas to focus on entrees, sides, and substantive food
  .filter((item) => {
    return item.calories > 15 || item.protein_g > 1 || item.carbs_g > 5;
  })
  .map((item) => {
    const servingOz = item.size_oz || 5.5;
    const servingGrams = servingOz * GRAMS_PER_OZ;
    const factorTo100g = 100 / Math.max(1, servingGrams);

    const proteinPer100g = Math.round(item.protein_g * factorTo100g * 10) / 10;
    const caloriesPer100g = Math.round(item.calories * factorTo100g);
    const carbsPer100g = Math.round(item.carbs_g * factorTo100g * 10) / 10;
    const fatPer100g = Math.round(item.fat_g * factorTo100g * 10) / 10;

    let catLabel = "Panda Express";
    if (item.category === "sides") catLabel = "Panda Express Sides";
    else if (item.category === "appetizers") catLabel = "Panda Express Appetizers";
    else if (item.category === "beverages") catLabel = "Panda Express Beverages";
    else catLabel = "Panda Express Entrees";

    const supportedUnits: ServingUnitDefinition[] = [
      {
        unit: "serving",
        label: `Official Serving (${servingOz} oz / ${Math.round(servingGrams)}g)`,
        gramsPerUnit: servingGrams,
      },
      { unit: "oz", label: "Ounces (oz)", gramsPerUnit: GRAMS_PER_OZ },
      { unit: "g", label: "Grams (g)", gramsPerUnit: 1 },
    ];

    const quickPresets: ServingPreset[] = [
      { label: "1 Entree Serving", quantity: 1, unit: "serving" },
      { label: "1/2 Serving", quantity: 0.5, unit: "serving" },
      { label: "100g", quantity: 100, unit: "g" },
      { label: `${servingOz} oz`, quantity: servingOz, unit: "oz" },
    ];

    return {
      id: `px-${item.id}`,
      name: item.name,
      category: "panda_express" as FoodCategory,
      categoryLabel: catLabel,
      isPandaExpress: true,
      image: item.image,
      source: "Panda Express Official Nutrition Disclosures",
      proteinPer100g,
      caloriesPer100g,
      carbsPer100g,
      fatPer100g,
      defaultServingGrams: Math.round(servingGrams),
      defaultUnit: "serving",
      defaultQuantity: 1,
      supportedUnits,
      quickPresets,
      servingNote: `1 standard serving = ${servingOz} oz (${item.calories} kcal, ${item.protein_g}g protein)`,
    };
  });

/**
 * Combined database with both Whole Foods & Panda Express items
 */
export const FOOD_DATABASE: FoodItem[] = [...WHOLE_FOODS, ...PANDA_FOODS];

/**
 * Fast lookup map by ID
 */
export const FOOD_MAP = new Map<string, FoodItem>(
  FOOD_DATABASE.map((f) => [f.id, f])
);

/**
 * Retrieve food by ID
 */
export function getFoodById(id: string): FoodItem | undefined {
  return FOOD_MAP.get(id);
}

/**
 * Filter and search foods with fuzzy match & category filtering
 */
export function searchFoods(
  query: string,
  category: FoodCategory = "all",
  limit = 25
): FoodItem[] {
  const cleanQ = query.trim().toLowerCase();
  
  return FOOD_DATABASE.filter((food) => {
    // Category check
    if (category !== "all") {
      if (category === "panda_express" && !food.isPandaExpress) return false;
      if (category !== "panda_express" && food.category !== category) return false;
    }

    if (!cleanQ) return true;

    // Direct name match or category match
    const nameMatch = food.name.toLowerCase().includes(cleanQ);
    const catMatch = food.categoryLabel.toLowerCase().includes(cleanQ);
    const noteMatch = food.servingNote?.toLowerCase().includes(cleanQ);

    return nameMatch || catMatch || noteMatch;
  }).slice(0, limit);
}

/**
 * Calculate exact macros for a food item given a quantity and unit
 */
export function calculateMacrosForFood(
  food: FoodItem,
  quantity: number,
  unit: UnitType
): {
  grams: number;
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
} {
  const unitDef =
    food.supportedUnits.find((u) => u.unit === unit) ||
    food.supportedUnits[0] || { gramsPerUnit: 1 };

  const safeQuantity = isNaN(quantity) || quantity <= 0 ? 0 : quantity;
  const totalGrams = Math.round(safeQuantity * unitDef.gramsPerUnit * 10) / 10;
  const factor = totalGrams / 100;

  return {
    grams: Math.round(totalGrams),
    protein: Math.round(food.proteinPer100g * factor * 10) / 10,
    calories: Math.round(food.caloriesPer100g * factor),
    carbs: Math.round(food.carbsPer100g * factor * 10) / 10,
    fat: Math.round(food.fatPer100g * factor * 10) / 10,
  };
}

/**
 * Get top 20 foods by protein density (g protein per 100 kcal)
 */
export function getTopProteinDensityFoods(limit = 20): FoodItem[] {
  return [...FOOD_DATABASE]
    .filter((f) => f.caloriesPer100g > 0 && f.proteinPer100g > 3)
    .sort((a, b) => {
      const densityA = (a.proteinPer100g / a.caloriesPer100g) * 100;
      const densityB = (b.proteinPer100g / b.caloriesPer100g) * 100;
      return densityB - densityA;
    })
    .slice(0, limit);
}

/**
 * Get top 20 foods by absolute protein content per 100g
 */
export function getTopProteinPer100gFoods(limit = 20): FoodItem[] {
  return [...FOOD_DATABASE]
    .sort((a, b) => b.proteinPer100g - a.proteinPer100g)
    .slice(0, limit);
}
