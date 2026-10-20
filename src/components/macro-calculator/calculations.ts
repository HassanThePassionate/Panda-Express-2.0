import {
  ActivityLevel,
  DietStyle,
  FoodEquivalentItem,
  Gender,
  Goal,
  MacroCalculationResult,
  MacroCalculatorInputs,
  MacroPercentages,
} from "./types";

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
  extra_active: 1.9,
};

export const ACTIVITY_LABELS: Record<
  ActivityLevel,
  { label: string; description: string }
> = {
  sedentary: {
    label: "Sedentary",
    description: "Desk job, little to no structured exercise",
  },
  light: {
    label: "Lightly Active",
    description: "Light exercise or sports 1–3 days per week",
  },
  moderate: {
    label: "Moderately Active",
    description: "Moderate workouts or training 3–5 days per week",
  },
  very_active: {
    label: "Very Active",
    description: "Hard exercise or athletic training 6–7 days per week",
  },
  extra_active: {
    label: "Extra Active",
    description: "Very intense physical training or heavy manual labor job",
  },
};

// Protein multipliers (g/kg bodyweight) matching the Protein Intake Calculator
export const PROTEIN_GOAL_RANGES: Record<
  Goal,
  { min: number; max: number; midpoint: number; label: string }
> = {
  maintain: {
    min: 1.2,
    max: 1.6,
    midpoint: 1.4,
    label: "Active Maintenance (1.2–1.6 g/kg)",
  },
  lose: {
    min: 1.8,
    max: 2.4,
    midpoint: 2.1,
    label: "Fat Loss & Muscle Retention (1.8–2.4 g/kg)",
  },
  gain: {
    min: 1.6,
    max: 2.2,
    midpoint: 1.9,
    label: "Muscle Building Hypertrophy (1.6–2.2 g/kg)",
  },
};

export const DIET_PRESETS: Record<
  Exclude<DietStyle, "custom">,
  {
    name: string;
    description: string;
    percentages?: MacroPercentages; // undefined for balanced (uses g/kg formula)
  }
> = {
  balanced: {
    name: "Balanced",
    description: "Optimal performance: science-based protein g/kg, 30% healthy fats, balance in carbs.",
  },
  high_protein: {
    name: "High Protein",
    description: "Higher protein synthesis & satiety: 35% Protein, 35% Carbs, 30% Fat.",
    percentages: { protein: 35, carbs: 35, fat: 30 },
  },
  low_carb: {
    name: "Low Carb",
    description: "Reduces insulin spikes & water retention: 40% Protein, 20% Carbs, 40% Fat.",
    percentages: { protein: 40, carbs: 20, fat: 40 },
  },
  keto: {
    name: "Ketogenic",
    description: "Ultra-low carb to sustain nutritional ketosis: 25% Protein, 5% Carbs, 70% Fat.",
    percentages: { protein: 25, carbs: 5, fat: 70 },
  },
};

export const MIN_CALORIE_FLOORS: Record<Gender, number> = {
  female: 1200,
  male: 1500,
};

const LBS_TO_KG = 0.45359237;
const INCHES_TO_CM = 2.54;

/**
 * Converts inputs into metric units (kg, cm)
 */
export function getMetricDimensions(inputs: {
  weight: number;
  weightUnit: "lb" | "kg";
  heightUnit: "imperial" | "metric";
  heightFeet: number;
  heightInches: number;
  heightCm: number;
}): { weightKg: number; weightLb: number; heightCm: number; heightFormatted: string } {
  const weightKg =
    inputs.weightUnit === "lb" ? inputs.weight * LBS_TO_KG : inputs.weight;
  const weightLb =
    inputs.weightUnit === "lb" ? inputs.weight : inputs.weight / LBS_TO_KG;

  let heightCm = inputs.heightCm;
  let heightFormatted = `${Math.round(inputs.heightCm)} cm`;

  if (inputs.heightUnit === "imperial") {
    const totalInches = inputs.heightFeet * 12 + inputs.heightInches;
    heightCm = totalInches * INCHES_TO_CM;
    heightFormatted = `${inputs.heightFeet}'${inputs.heightInches}" (${Math.round(heightCm)} cm)`;
  }

  return {
    weightKg: Math.round(weightKg * 10) / 10,
    weightLb: Math.round(weightLb * 10) / 10,
    heightCm: Math.round(heightCm * 10) / 10,
    heightFormatted,
  };
}

/**
 * Calculates Mifflin-St Jeor BMR
 * Men: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5
 * Women: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: Gender
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === "male" ? Math.round(base + 5) : Math.round(base - 161);
}

/**
 * Calculates TDEE from BMR and activity multiplier
 */
export function calculateTDEE(bmr: number, activity: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activity]);
}

/**
 * Calculates macro split given calorie target and diet style
 */
export function calculateMacrosForTarget(
  dailyCalories: number,
  weightKg: number,
  goal: Goal,
  dietStyle: DietStyle,
  customPercentages: MacroPercentages,
  savedProteinTarget?: number
): {
  percentages: MacroPercentages;
  grams: { protein: number; carbs: number; fat: number };
  calories: { protein: number; carbs: number; fat: number };
  proteinPerKg: number;
} {
  let proteinGrams = 0;
  let carbsGrams = 0;
  let fatGrams = 0;

  let proteinPct = 0;
  let carbsPct = 0;
  let fatPct = 0;

  if (dietStyle === "balanced") {
    // Step 3 Balanced Logic:
    // 1. Protein first (use saved target if provided, otherwise midpoint of goal range)
    if (savedProteinTarget && savedProteinTarget > 0) {
      proteinGrams = savedProteinTarget;
    } else {
      const midpoint = PROTEIN_GOAL_RANGES[goal].midpoint;
      proteinGrams = Math.round(weightKg * midpoint);
    }
    const proteinCal = proteinGrams * 4;

    // 2. Fat second (30% default of daily calories)
    const fatCal = Math.round(dailyCalories * 0.3);
    fatGrams = Math.max(20, Math.round(fatCal / 9));

    // 3. Carbs last (remaining calories)
    const carbCal = Math.max(0, dailyCalories - proteinCal - (fatGrams * 9));
    carbsGrams = Math.round(carbCal / 4);

    // Compute realized percentages
    const totalCalCalculated = proteinGrams * 4 + carbsGrams * 4 + fatGrams * 9;
    proteinPct = Math.round(((proteinGrams * 4) / totalCalCalculated) * 100);
    fatPct = Math.round(((fatGrams * 9) / totalCalCalculated) * 100);
    carbsPct = Math.max(0, 100 - proteinPct - fatPct);
  } else {
    // Fixed percentages based on preset or custom
    let pPct = 35;
    let cPct = 35;
    let fPct = 30;

    if (dietStyle === "custom") {
      pPct = customPercentages.protein;
      cPct = customPercentages.carbs;
      fPct = customPercentages.fat;
    } else {
      const preset = DIET_PRESETS[dietStyle];
      if (preset.percentages) {
        pPct = preset.percentages.protein;
        cPct = preset.percentages.carbs;
        fPct = preset.percentages.fat;
      }
    }

    proteinPct = pPct;
    carbsPct = cPct;
    fatPct = fPct;

    const proteinCal = (dailyCalories * proteinPct) / 100;
    const carbsCal = (dailyCalories * carbsPct) / 100;
    const fatCal = (dailyCalories * fatPct) / 100;

    proteinGrams = Math.round(proteinCal / 4);
    carbsGrams = Math.round(carbsCal / 4);
    fatGrams = Math.round(fatCal / 9);
  }

  const realizedProteinCal = proteinGrams * 4;
  const realizedCarbsCal = carbsGrams * 4;
  const realizedFatCal = fatGrams * 9;
  const proteinPerKg = Math.round((proteinGrams / weightKg) * 10) / 10;

  return {
    percentages: {
      protein: proteinPct,
      carbs: carbsPct,
      fat: fatPct,
    },
    grams: {
      protein: proteinGrams,
      carbs: carbsGrams,
      fat: fatGrams,
    },
    calories: {
      protein: realizedProteinCal,
      carbs: realizedCarbsCal,
      fat: realizedFatCal,
    },
    proteinPerKg,
  };
}

/**
 * Full Macro Calculator pipeline
 */
export function calculateMacros(
  inputs: MacroCalculatorInputs,
  savedProteinTarget?: number
): MacroCalculationResult {
  const { weightKg, weightLb, heightCm, heightFormatted } =
    getMetricDimensions(inputs);

  // Step 1: BMR and TDEE
  const bmr = calculateBMR(weightKg, heightCm, inputs.age, inputs.gender);
  const tdee = calculateTDEE(bmr, inputs.activityLevel);

  // Step 2: Goal Adjustment
  let calorieAdjustment = 0;
  if (inputs.goal === "lose") {
    if (inputs.lossRate === "mild") calorieAdjustment = -250;
    else if (inputs.lossRate === "moderate") calorieAdjustment = -500;
    else if (inputs.lossRate === "aggressive") calorieAdjustment = -750;
  } else if (inputs.goal === "gain") {
    if (inputs.gainRate === "mild") calorieAdjustment = 250;
    else if (inputs.gainRate === "moderate") calorieAdjustment = 500;
  }

  const rawCalorieTarget = tdee + calorieAdjustment;
  const calorieFloor = MIN_CALORIE_FLOORS[inputs.gender];
  const isFloorEnforced = rawCalorieTarget < calorieFloor;
  const dailyCalorieTarget = Math.max(calorieFloor, rawCalorieTarget);

  let floorWarningMessage: string | undefined;
  if (isFloorEnforced) {
    floorWarningMessage = `Your calculated deficit (${rawCalorieTarget} kcal) falls below the recommended minimum physiological safety floor of ${calorieFloor} kcal/day for ${
      inputs.gender === "female" ? "women" : "men"
    }. We have adjusted your target up to ${calorieFloor} kcal to protect thyroid function, metabolic health, and lean mass.`;
  }

  // Step 3: Macro Split
  const effectiveSavedProtein =
    inputs.useSavedProteinTarget && inputs.dietStyle === "balanced"
      ? savedProteinTarget
      : undefined;

  const macroData = calculateMacrosForTarget(
    dailyCalorieTarget,
    weightKg,
    inputs.goal,
    inputs.dietStyle,
    inputs.customPercentages,
    effectiveSavedProtein
  );

  // Per-meal breakdown
  const mealsCount = inputs.mealsCount || 3;
  const mealSplit = {
    mealsCount,
    perMealCalories: Math.round(dailyCalorieTarget / mealsCount),
    perMealProtein: Math.round(macroData.grams.protein / mealsCount),
    perMealCarbs: Math.round(macroData.grams.carbs / mealsCount),
    perMealFat: Math.round(macroData.grams.fat / mealsCount),
  };

  // Phase 2: Real Food Equivalents
  const foodEquivalents = generateFoodEquivalents(
    macroData.grams.protein,
    macroData.grams.carbs,
    macroData.grams.fat
  );

  return {
    weightKg,
    weightLb,
    heightCm,
    heightFormatted,
    bmr,
    tdee,
    activityMultiplier: ACTIVITY_MULTIPLIERS[inputs.activityLevel],
    calorieAdjustment,
    rawCalorieTarget,
    dailyCalorieTarget,
    isFloorEnforced,
    calorieFloor,
    floorWarningMessage,
    dietStyle: inputs.dietStyle,
    percentages: macroData.percentages,
    grams: macroData.grams,
    calories: macroData.calories,
    proteinPerKg: macroData.proteinPerKg,
    isUsingSavedProteinTarget: Boolean(effectiveSavedProtein),
    savedProteinTargetGrams: savedProteinTarget,
    mealSplit,
    foodEquivalents,
  };
}

/**
 * Translates macro grams into tangible food amounts
 */
export function generateFoodEquivalents(
  proteinGrams: number,
  carbsGrams: number,
  fatGrams: number
): FoodEquivalentItem[] {
  // Reference portions:
  // - Chicken Breast: 1 breast ~6oz = 45g protein, 0g carbs, 4g fat
  // - White Rice: 1 cooked cup = 4g protein, 45g carbs, 0.5g fat
  // - Salmon Fillet: 6oz = 40g protein, 0g carbs, 18g fat
  // - Whole Eggs: 1 large egg = 6g protein, 0.5g carbs, 5g fat
  // - Whey Protein: 1 scoop = 25g protein, 2g carbs, 1.5g fat
  // - Sweet Potato: 1 medium (150g) = 2g protein, 26g carbs, 0.2g fat
  // - Avocado: 1 medium = 3g protein, 12g carbs, 21g healthy fat
  // - Panda Grilled Teriyaki Chicken: 1 entree (6oz) = 36g protein, 8g carbs, 13g fat
  // - Panda Orange Chicken: 1 entree (5.7oz) = 14g protein, 45g carbs, 18g fat, 380 kcal
  // - Panda Super Greens: 1 side (8.6oz) = 4g protein, 16g carbs, 0.5g fat, 80 kcal
  // - Panda Steamed White Rice: 1 side (8.1oz) = 7g protein, 87g carbs, 0g fat, 380 kcal

  const items: FoodEquivalentItem[] = [
    {
      id: "chicken-breast",
      name: "Cooked Chicken Breast",
      category: "whole_food",
      servingDescription: "1 cooked breast (approx. 6 oz)",
      macroContribution: { protein: 45, carbs: 0, fat: 4 },
      primaryMacro: "protein",
      servingsNeeded: Math.round((proteinGrams / 45) * 10) / 10,
      servingsText: `~${(proteinGrams / 45).toFixed(1)} breasts`,
      note: "Gold standard lean protein staple",
    },
    {
      id: "steamed-white-rice",
      name: "Steamed Jasmine / White Rice",
      category: "whole_food",
      servingDescription: "1 cooked measuring cup (approx. 160g)",
      macroContribution: { protein: 4, carbs: 45, fat: 0.5 },
      primaryMacro: "carbs",
      servingsNeeded: Math.round((carbsGrams / 45) * 10) / 10,
      servingsText: `~${(carbsGrams / 45).toFixed(1)} cooked cups`,
      note: "Clean, fast-digesting training carbohydrate",
    },
    {
      id: "fresh-avocado",
      name: "Whole Hass Avocado",
      category: "whole_food",
      servingDescription: "1 medium avocado",
      macroContribution: { protein: 3, carbs: 12, fat: 21 },
      primaryMacro: "fat",
      servingsNeeded: Math.round((fatGrams / 21) * 10) / 10,
      servingsText: `~${(fatGrams / 21).toFixed(1)} avocados`,
      note: "Heart-healthy monounsaturated fat",
    },
    {
      id: "px-teriyaki-chicken",
      name: "Panda Express Grilled Teriyaki Chicken",
      category: "panda",
      servingDescription: "1 entree portion (6.0 oz)",
      macroContribution: { protein: 36, carbs: 8, fat: 13 },
      primaryMacro: "protein",
      servingsNeeded: Math.round((proteinGrams / 36) * 10) / 10,
      servingsText: `~${(proteinGrams / 36).toFixed(1)} entrees`,
      note: "Highest protein single entree on Panda Express menu (300 kcal)",
    },
    {
      id: "px-super-greens",
      name: "Panda Express Super Greens",
      category: "panda",
      servingDescription: "1 side serving (8.6 oz)",
      macroContribution: { protein: 4, carbs: 16, fat: 0.5 },
      primaryMacro: "carbs",
      servingsNeeded: Math.round((carbsGrams / 16) * 10) / 10,
      servingsText: `~${(carbsGrams / 16).toFixed(1)} sides`,
      note: "Nutrient-dense, low calorie fiber boost (80 kcal)",
    },
    {
      id: "px-orange-chicken",
      name: "Panda Express Orange Chicken",
      category: "panda",
      servingDescription: "1 entree portion (5.7 oz)",
      macroContribution: { protein: 14, carbs: 45, fat: 18 },
      primaryMacro: "protein",
      servingsNeeded: Math.round((proteinGrams / 14) * 10) / 10,
      servingsText: `~${(proteinGrams / 14).toFixed(1)} entrees`,
      note: "Popular classic dish providing 14g protein & 45g carbs (380 kcal)",
    },
    {
      id: "large-eggs",
      name: "Farm-Fresh Whole Eggs",
      category: "whole_food",
      servingDescription: "1 large egg",
      macroContribution: { protein: 6, carbs: 0.5, fat: 5 },
      primaryMacro: "protein",
      servingsNeeded: Math.round(proteinGrams / 6),
      servingsText: `~${Math.round(proteinGrams / 6)} large eggs`,
      note: "Bioavailable protein and micronutrients",
    },
    {
      id: "whey-isolate",
      name: "Whey Protein Isolate",
      category: "whole_food",
      servingDescription: "1 standard scoop (30g)",
      macroContribution: { protein: 25, carbs: 2, fat: 1 },
      primaryMacro: "protein",
      servingsNeeded: Math.round((proteinGrams / 25) * 10) / 10,
      servingsText: `~${(proteinGrams / 25).toFixed(1)} scoops`,
      note: "Rapidly absorbed leucine-rich recovery",
    },
  ];

  return items;
}
