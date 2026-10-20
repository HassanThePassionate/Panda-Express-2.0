import {
  CalculatorInputs,
  CalculationResult,
  Goal,
  FoodItemReference,
  FoodEquivalentResult,
} from "./types";

/**
 * Goal lookup table (g/kg bodyweight/day)
 * Sourced directly from ISSN Position Stand on Protein and Exercise and standard RDA guidelines.
 */
export const GOAL_RANGES: Record<
  Goal,
  { min: number; max: number; label: string; why: string }
> = {
  health: {
    min: 0.8,
    max: 1.0,
    label: "General Health / Sedentary",
    why: "Meets standard RDA baselines to prevent deficiency and support everyday cellular turnover in sedentary individuals.",
  },
  maintenance: {
    min: 1.2,
    max: 1.6,
    label: "Active / Maintenance",
    why: "Supports balanced recovery, immune function, and lean tissue preservation for moderately active lifestyles.",
  },
  muscle: {
    min: 1.6,
    max: 2.2,
    label: "Muscle Building (Hypertrophy)",
    why: "Maximizes muscle protein synthesis (MPS) and accelerates tissue repair when combined with progressive resistance training.",
  },
  fatloss: {
    min: 1.8,
    max: 2.4,
    label: "Fat Loss (Preserve Muscle)",
    why: "Higher protein intake during a calorie deficit helps preserve lean muscle mass, enhances satiety, and elevates thermogenesis.",
  },
  endurance: {
    min: 1.2,
    max: 2.4,
    label: "Endurance Athlete",
    why: "Offsets muscle glycogen breakdown, accelerates mitochondrial adaptation, and supports long-duration cardiovascular recovery.",
  },
};

export const SENIOR_RANGE = {
  min: 1.0,
  max: 1.2,
  label: "Age 65+ (Healthy Aging)",
  why: "Higher baseline protein intake counters age-related anabolic resistance and protects against sarcopenic muscle loss.",
};

/**
 * Standard food reference database pulled from Panda Express menu data and healthy whole-food staples.
 */
export const REFERENCE_FOODS: FoodItemReference[] = [
  {
    id: "home-chicken-breast",
    name: "Herb Baked Chicken Breast",
    servingDescription: "1 cooked breast (approx. 6 oz)",
    proteinPerServing: 45,
    category: "whole_food",
    source: "Weekly Dinner Planner Database",
  },
  {
    id: "grilled-salmon-fillet",
    name: "Lemon Herb Grilled Salmon",
    servingDescription: "1 fillet (approx. 6 oz)",
    proteinPerServing: 42,
    category: "whole_food",
    source: "Weekly Dinner Planner Database",
  },
  {
    id: "px-orange-chicken",
    name: "Panda Express Orange Chicken",
    servingDescription: "1 entree serving (5.7 oz)",
    proteinPerServing: 14,
    category: "panda",
    source: "Panda Express Official Disclosures",
    image: "/assets/img/orange-chicken.jpg",
  },
  {
    id: "px-honey-sesame-chicken",
    name: "Honey Sesame Chicken Breast",
    servingDescription: "1 entree serving (5.3 oz)",
    proteinPerServing: 16,
    category: "panda",
    source: "Panda Express Official Disclosures",
    image: "/assets/img/honey-sesame-chicken-breast.jpg",
  },
  {
    id: "px-string-bean-chicken",
    name: "String Bean Chicken Breast",
    servingDescription: "1 entree serving (5.6 oz)",
    proteinPerServing: 14,
    category: "panda",
    source: "Panda Express Official Disclosures",
    image: "/assets/img/string-bean-chicken-breast.jpg",
  },
  {
    id: "whole-eggs",
    name: "Large Whole Eggs",
    servingDescription: "1 large egg",
    proteinPerServing: 6,
    category: "whole_food",
    source: "USDA Standard Reference",
  },
  {
    id: "whey-protein",
    name: "Whey / Plant Protein Isolate",
    servingDescription: "1 scoop (approx. 30g)",
    proteinPerServing: 25,
    category: "whole_food",
    source: "Standard Supplement Reference",
  },
];

const LBS_TO_KG = 0.45359237;

/**
 * Calculates protein intake targets based on inputs.
 */
export function calculateProtein(inputs: CalculatorInputs): CalculationResult {
  const { weight, unit, age, goal, bodyFatPercentage } = inputs;

  // 1. Convert weight to kg
  const weightKg = unit === "lb" ? weight * LBS_TO_KG : weight;
  const weightLb = unit === "lb" ? weight : weight / LBS_TO_KG;

  // 2. Determine if senior override applies (Age >= 65)
  const isSeniorOverride = age >= 65;

  const minGramPerKg = isSeniorOverride
    ? SENIOR_RANGE.min
    : GOAL_RANGES[goal].min;
  const maxGramPerKg = isSeniorOverride
    ? SENIOR_RANGE.max
    : GOAL_RANGES[goal].max;
  const whyExplanation = isSeniorOverride
    ? SENIOR_RANGE.why
    : GOAL_RANGES[goal].why;

  // 3. Lean Body Mass adjustment
  const hasValidBodyFat =
    typeof bodyFatPercentage === "number" &&
    !isNaN(bodyFatPercentage) &&
    bodyFatPercentage > 3 &&
    bodyFatPercentage < 65;

  const isLeanMassAdjusted = Boolean(hasValidBodyFat);
  const leanBodyMassKg = hasValidBodyFat
    ? weightKg * (1 - (bodyFatPercentage as number) / 100)
    : undefined;

  const activeCalculationBase =
    inputs.calculationBase ?? (hasValidBodyFat ? "lean_mass" : "total_weight");

  // Primary effective weight for calculation based on selected base
  const effectiveWeightKg =
    activeCalculationBase === "lean_mass" && leanBodyMassKg
      ? leanBodyMassKg
      : weightKg;

  // 4. Calculate daily gram range
  const dailyMinGrams = Math.round(effectiveWeightKg * minGramPerKg);
  const dailyMaxGrams = Math.round(effectiveWeightKg * maxGramPerKg);
  const dailyAvgGrams = Math.round((dailyMinGrams + dailyMaxGrams) / 2);

  // Per-meal target (divided across average 3.5 meals: 3 to 4 meals)
  const perMealMinGrams = Math.round(dailyMinGrams / 3.5);
  const perMealMaxGrams = Math.round(dailyMaxGrams / 3.5);

  // Phase 2 feature: Side-by-side comparisons
  let totalWeightMinGrams: number | undefined;
  let totalWeightMaxGrams: number | undefined;
  let leanMassMinGrams: number | undefined;
  let leanMassMaxGrams: number | undefined;

  if (leanBodyMassKg) {
    leanMassMinGrams = Math.round(leanBodyMassKg * minGramPerKg);
    leanMassMaxGrams = Math.round(leanBodyMassKg * maxGramPerKg);
    totalWeightMinGrams = Math.round(weightKg * minGramPerKg);
    totalWeightMaxGrams = Math.round(weightKg * maxGramPerKg);
  }

  // 5. Generate food equivalents based on daily average
  const foodEquivalents: FoodEquivalentResult[] = REFERENCE_FOODS.map(
    (food) => {
      const servings = dailyAvgGrams / food.proteinPerServing;
      const rounded =
        servings >= 10 ? Math.round(servings) : Math.round(servings * 10) / 10;
      return {
        food,
        servingsNeeded: rounded,
        servingsText: `~${rounded} ${
          rounded === 1 ? "serving" : "servings"
        }`,
      };
    }
  );

  return {
    weightKg: Math.round(weightKg * 10) / 10,
    weightLb: Math.round(weightLb * 10) / 10,
    leanBodyMassKg: leanBodyMassKg
      ? Math.round(leanBodyMassKg * 10) / 10
      : undefined,
    isLeanMassAdjusted,
    activeCalculationBase,
    isSeniorOverride,
    minGramPerKg,
    maxGramPerKg,
    dailyMinGrams,
    dailyMaxGrams,
    dailyAvgGrams,
    perMealMinGrams,
    perMealMaxGrams,
    whyExplanation,
    totalWeightMinGrams,
    totalWeightMaxGrams,
    leanMassMinGrams,
    leanMassMaxGrams,
    foodEquivalents,
  };
}
