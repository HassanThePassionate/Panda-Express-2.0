export type FoodCategory =
  | "all"
  | "meat_poultry"
  | "seafood"
  | "dairy_eggs"
  | "plant_protein"
  | "grains_staples"
  | "panda_express";

export type UnitType = "g" | "oz" | "cup" | "piece" | "serving" | "tbsp";

export interface ServingUnitDefinition {
  unit: UnitType;
  label: string;
  /** Gram equivalent of 1 unit */
  gramsPerUnit: number;
}

export interface ServingPreset {
  label: string;
  quantity: number;
  unit: UnitType;
}

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  categoryLabel: string;
  isPandaExpress: boolean;
  image?: string;
  source: string;
  
  /** Macros per 100 grams of edible portion */
  proteinPer100g: number;
  caloriesPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g?: number;

  /** Default serving in grams */
  defaultServingGrams: number;
  defaultUnit: UnitType;
  defaultQuantity: number;

  /** Units supported for this food item */
  supportedUnits: ServingUnitDefinition[];

  /** Quick preset buttons for instant 1-click selection */
  quickPresets: ServingPreset[];

  /** Short description or tip (e.g. "Skinless, cooked", "Cooked jasmine") */
  servingNote?: string;
}

export interface MealLogItem {
  uid: string; // unique instance id for the meal log
  food: FoodItem;
  quantity: number;
  unit: UnitType;
  grams: number;
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
}

export interface MealTotals {
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
  totalGrams: number;
}

export interface DailyProteinGoalSync {
  dailyAvgGrams: number;
  dailyMinGrams?: number;
  dailyMaxGrams?: number;
  source: "stored" | "manual" | "default";
}
