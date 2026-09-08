export type Goal =
  | "health"
  | "maintenance"
  | "muscle"
  | "fatloss"
  | "endurance";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "very_active";

export type Gender = "male" | "female" | "unspecified";

export type WeightUnit = "lb" | "kg";

export type CalculationBase = "lean_mass" | "total_weight";

export interface CalculatorInputs {
  weight: number;
  unit: WeightUnit;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
  bodyFatPercentage?: number;
  calculationBase?: CalculationBase;
}

export interface FoodItemReference {
  id: string;
  name: string;
  servingDescription: string;
  proteinPerServing: number;
  category: "panda" | "whole_food";
  source: string;
  image?: string;
}

export interface FoodEquivalentResult {
  food: FoodItemReference;
  servingsNeeded: number;
  servingsText: string;
}

export interface CalculationResult {
  weightKg: number;
  weightLb: number;
  leanBodyMassKg?: number;
  isLeanMassAdjusted: boolean;
  activeCalculationBase: CalculationBase;
  isSeniorOverride: boolean;
  minGramPerKg: number;
  maxGramPerKg: number;
  dailyMinGrams: number;
  dailyMaxGrams: number;
  dailyAvgGrams: number;
  perMealMinGrams: number;
  perMealMaxGrams: number;
  whyExplanation: string;
  // Side-by-side comparison for lean mass vs total weight (Phase 2 feature)
  totalWeightMinGrams?: number;
  totalWeightMaxGrams?: number;
  leanMassMinGrams?: number;
  leanMassMaxGrams?: number;
  foodEquivalents: FoodEquivalentResult[];
}
