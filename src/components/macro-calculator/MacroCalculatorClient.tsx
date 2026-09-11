"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  ActivityLevel,
  DietStyle,
  GainRate,
  Gender,
  Goal,
  HeightUnit,
  LossRate,
  MacroCalculatorInputs,
  WeightUnit,
} from "./types";
import { calculateMacros } from "./calculations";
import { MacroCalculatorForm } from "./MacroCalculatorForm";
import { MacroResultCard } from "./MacroResultCard";
import { FoodEquivalents } from "./FoodEquivalents";

const DEFAULT_INPUTS: MacroCalculatorInputs = {
  age: 28,
  gender: "female",
  weight: 155,
  weightUnit: "lb",
  heightUnit: "imperial",
  heightFeet: 5,
  heightInches: 6,
  heightCm: 168,
  activityLevel: "moderate",
  goal: "lose",
  lossRate: "moderate",
  gainRate: "mild",
  dietStyle: "balanced",
  customPercentages: {
    protein: 30,
    carbs: 45,
    fat: 25,
  },
  mealsCount: 3,
  useSavedProteinTarget: false,
};

export const MacroCalculatorClient: React.FC = () => {
  const searchParams = useSearchParams();
  const [savedProteinTarget, setSavedProteinTarget] = useState<number | undefined>(undefined);

  // Check localStorage for saved protein target from /protein-intake-calculator
  useEffect(() => {
    try {
      const saved = localStorage.getItem("panda_saved_protein_result");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.dailyAvgGrams === "number" && parsed.dailyAvgGrams > 0) {
          setSavedProteinTarget(parsed.dailyAvgGrams);
        }
      }
    } catch (e) {
      console.error("Error reading saved protein target from localStorage", e);
    }
  }, []);

  // Initialize form state from searchParams or default
  const [inputs, setInputs] = useState<MacroCalculatorInputs>(() => {
    if (!searchParams) return DEFAULT_INPUTS;

    const a = parseInt(searchParams.get("age") || "");
    const g = searchParams.get("gender") as Gender | null;
    const w = parseFloat(searchParams.get("weight") || "");
    const u = searchParams.get("unit") as WeightUnit | null;
    const ft = parseInt(searchParams.get("feet") || "");
    const inc = parseInt(searchParams.get("inches") || "");
    const cm = parseInt(searchParams.get("cm") || "");
    const act = searchParams.get("activity") as ActivityLevel | null;
    const goalParam = searchParams.get("goal") as Goal | null;
    const lossParam = searchParams.get("lossRate") as LossRate | null;
    const gainParam = searchParams.get("gainRate") as GainRate | null;
    const dietParam = searchParams.get("diet") as DietStyle | null;
    const mealsParam = parseInt(searchParams.get("meals") || "");

    const validGenders: Gender[] = ["male", "female"];
    const validActivities: ActivityLevel[] = [
      "sedentary",
      "light",
      "moderate",
      "very_active",
      "extra_active",
    ];
    const validGoals: Goal[] = ["maintain", "lose", "gain"];
    const validLossRates: LossRate[] = ["mild", "moderate", "aggressive"];
    const validGainRates: GainRate[] = ["mild", "moderate"];
    const validDiets: DietStyle[] = [
      "balanced",
      "high_protein",
      "low_carb",
      "keto",
      "custom",
    ];

    const isMetric = u === "kg";

    return {
      age: !isNaN(a) && a >= 10 && a <= 110 ? a : DEFAULT_INPUTS.age,
      gender: g && validGenders.includes(g) ? g : DEFAULT_INPUTS.gender,
      weight: !isNaN(w) && w > 20 && w < 700 ? w : DEFAULT_INPUTS.weight,
      weightUnit: isMetric ? "kg" : "lb",
      heightUnit: isMetric ? "metric" : "imperial",
      heightFeet: !isNaN(ft) && ft >= 3 && ft <= 8 ? ft : DEFAULT_INPUTS.heightFeet,
      heightInches: !isNaN(inc) && inc >= 0 && inc <= 11 ? inc : DEFAULT_INPUTS.heightInches,
      heightCm: !isNaN(cm) && cm >= 80 && cm <= 250 ? cm : DEFAULT_INPUTS.heightCm,
      activityLevel:
        act && validActivities.includes(act)
          ? act
          : DEFAULT_INPUTS.activityLevel,
      goal: goalParam && validGoals.includes(goalParam) ? goalParam : DEFAULT_INPUTS.goal,
      lossRate:
        lossParam && validLossRates.includes(lossParam)
          ? lossParam
          : DEFAULT_INPUTS.lossRate,
      gainRate:
        gainParam && validGainRates.includes(gainParam)
          ? gainParam
          : DEFAULT_INPUTS.gainRate,
      dietStyle:
        dietParam && validDiets.includes(dietParam)
          ? dietParam
          : DEFAULT_INPUTS.dietStyle,
      customPercentages: DEFAULT_INPUTS.customPercentages,
      mealsCount: mealsParam === 4 ? 4 : 3,
      useSavedProteinTarget: false,
    };
  });

  // Calculate live results
  const result = useMemo(
    () => calculateMacros(inputs, savedProteinTarget),
    [inputs, savedProteinTarget]
  );

  // Sync state to URL search params without triggering full page reload
  const syncUrlParams = useCallback((currentInputs: MacroCalculatorInputs) => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    url.searchParams.set("age", currentInputs.age.toString());
    url.searchParams.set("gender", currentInputs.gender);
    url.searchParams.set("weight", currentInputs.weight.toString());
    url.searchParams.set("unit", currentInputs.weightUnit);
    if (currentInputs.heightUnit === "imperial") {
      url.searchParams.set("feet", currentInputs.heightFeet.toString());
      url.searchParams.set("inches", currentInputs.heightInches.toString());
      url.searchParams.delete("cm");
    } else {
      url.searchParams.set("cm", currentInputs.heightCm.toString());
      url.searchParams.delete("feet");
      url.searchParams.delete("inches");
    }
    url.searchParams.set("activity", currentInputs.activityLevel);
    url.searchParams.set("goal", currentInputs.goal);
    if (currentInputs.goal === "lose") {
      url.searchParams.set("lossRate", currentInputs.lossRate);
      url.searchParams.delete("gainRate");
    } else if (currentInputs.goal === "gain") {
      url.searchParams.set("gainRate", currentInputs.gainRate);
      url.searchParams.delete("lossRate");
    } else {
      url.searchParams.delete("lossRate");
      url.searchParams.delete("gainRate");
    }
    url.searchParams.set("diet", currentInputs.dietStyle);
    url.searchParams.set("meals", currentInputs.mealsCount.toString());

    window.history.replaceState(null, "", url.toString());

    // Also persist current macro target into localStorage for cross-tool synergy
    try {
      localStorage.setItem(
        "panda_saved_macro_result",
        JSON.stringify({
          calories: result.dailyCalorieTarget,
          protein: result.grams.protein,
          carbs: result.grams.carbs,
          fat: result.grams.fat,
          goal: currentInputs.goal,
          dietStyle: currentInputs.dietStyle,
          timestamp: Date.now(),
        })
      );
    } catch (e) {
      console.error("Error saving macro result to localStorage", e);
    }
  }, [result]);

  useEffect(() => {
    syncUrlParams(inputs);
  }, [inputs, syncUrlParams]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column (6 cols) */}
        <div className="lg:col-span-6 xl:col-span-6">
          <MacroCalculatorForm
            inputs={inputs}
            onChange={setInputs}
            savedProteinTarget={savedProteinTarget}
          />
        </div>

        {/* Results Card Column (6 cols) */}
        <div className="lg:col-span-6 xl:col-span-6 sticky top-20">
          <MacroResultCard
            result={result}
            inputs={inputs}
            onMealsChange={(count) =>
              setInputs((prev) => ({ ...prev, mealsCount: count }))
            }
            onApplyDietStyle={(style) =>
              setInputs((prev) => ({ ...prev, dietStyle: style }))
            }
          />
        </div>
      </div>

      {/* Real Food Equivalents Section (Phase 2) */}
      <FoodEquivalents
        grams={result.grams}
        foodEquivalents={result.foodEquivalents}
      />
    </div>
  );
};
