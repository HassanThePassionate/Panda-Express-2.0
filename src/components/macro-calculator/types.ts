export type Gender = "male" | "female";

export type WeightUnit = "lb" | "kg";
export type HeightUnit = "imperial" | "metric"; // imperial: ft/in, metric: cm

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "very_active"
  | "extra_active";

export type Goal = "maintain" | "lose" | "gain";

export type LossRate = "mild" | "moderate" | "aggressive"; // -250, -500, -750
export type GainRate = "mild" | "moderate"; // +250, +500

export type DietStyle =
  | "balanced"
  | "high_protein"
  | "low_carb"
  | "keto"
  | "custom";

export interface MacroPercentages {
  protein: number;
  carbs: number;
  fat: number;
}

export interface MacroGrams {
  protein: number;
  carbs: number;
  fat: number;
}

export interface MacroCalories {
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealMacroSplit {
  mealsCount: 3 | 4;
  perMealCalories: number;
  perMealProtein: number;
  perMealCarbs: number;
  perMealFat: number;
}

export interface MacroCalculatorInputs {
  age: number;
  gender: Gender;
  weight: number; // in current weightUnit
  weightUnit: WeightUnit;
  heightUnit: HeightUnit;
  heightFeet: number; // for imperial
  heightInches: number; // for imperial
  heightCm: number; // for metric
  activityLevel: ActivityLevel;
  goal: Goal;
  lossRate: LossRate;
  gainRate: GainRate;
  dietStyle: DietStyle;
  customPercentages: MacroPercentages;
  mealsCount: 3 | 4;
  useSavedProteinTarget?: boolean;
}

export interface FoodEquivalentItem {
  id: string;
  name: string;
  category: "panda" | "whole_food";
  servingDescription: string;
  macroContribution: {
    protein: number;
    carbs: number;
    fat: number;
  };
  primaryMacro: "protein" | "carbs" | "fat";
  servingsNeeded: number;
  servingsText: string;
  note?: string;
}

export interface MacroCalculationResult {
  // Metrics in standard SI
  weightKg: number;
  weightLb: number;
  heightCm: number;
  heightFormatted: string;

  // Energy Expenditure
  bmr: number;
  tdee: number;
  activityMultiplier: number;
  calorieAdjustment: number;
  rawCalorieTarget: number;
  dailyCalorieTarget: number;
  isFloorEnforced: boolean;
  calorieFloor: number;
  floorWarningMessage?: string;

  // Macros
  dietStyle: DietStyle;
  percentages: MacroPercentages;
  grams: MacroGrams;
  calories: MacroCalories;

  // Protein g/kg benchmark reference
  proteinPerKg: number;
  isUsingSavedProteinTarget: boolean;
  savedProteinTargetGrams?: number;

  // Meal breakdown
  mealSplit: MealMacroSplit;

  // Food equivalents
  foodEquivalents: FoodEquivalentItem[];
}
