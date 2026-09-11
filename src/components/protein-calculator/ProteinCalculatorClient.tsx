"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  CalculatorInputs,
  Goal,
  ActivityLevel,
  Gender,
  WeightUnit,
} from "./types";
import { calculateProtein } from "./calculations";
import { ProteinCalculatorForm } from "./ProteinCalculatorForm";
import { ProteinResultCard } from "./ProteinResultCard";
import { FoodEquivalents } from "./FoodEquivalents";
import { DailyProteinTracker } from "./DailyProteinTracker";

const DEFAULT_INPUTS: CalculatorInputs = {
  weight: 165,
  unit: "lb",
  age: 30,
  gender: "unspecified",
  activityLevel: "moderate",
  goal: "muscle",
  bodyFatPercentage: undefined,
};

export const ProteinCalculatorClient: React.FC = () => {
  const searchParams = useSearchParams();

  // Initialize from search params if present, otherwise default
  const [inputs, setInputs] = useState<CalculatorInputs>(() => {
    if (!searchParams) return DEFAULT_INPUTS;

    const w = parseFloat(searchParams.get("weight") || "");
    const u = searchParams.get("unit");
    const a = parseInt(searchParams.get("age") || "");
    const g = searchParams.get("goal") as Goal | null;
    const act = searchParams.get("activity") as ActivityLevel | null;
    const gen = searchParams.get("gender") as Gender | null;
    const bf = parseFloat(searchParams.get("bodyfat") || "");

    const validGoals: Goal[] = ["health", "maintenance", "muscle", "fatloss", "endurance"];
    const validActivities: ActivityLevel[] = ["sedentary", "light", "moderate", "very_active"];
    const validGenders: Gender[] = ["male", "female", "unspecified"];

    return {
      weight: !isNaN(w) && w > 20 && w < 700 ? w : DEFAULT_INPUTS.weight,
      unit: u === "kg" || u === "lb" ? (u as WeightUnit) : DEFAULT_INPUTS.unit,
      age: !isNaN(a) && a >= 10 && a <= 120 ? a : DEFAULT_INPUTS.age,
      gender: gen && validGenders.includes(gen) ? gen : DEFAULT_INPUTS.gender,
      activityLevel: act && validActivities.includes(act) ? act : DEFAULT_INPUTS.activityLevel,
      goal: g && validGoals.includes(g) ? g : DEFAULT_INPUTS.goal,
      bodyFatPercentage: !isNaN(bf) && bf >= 3 && bf <= 65 ? bf : undefined,
    };
  });

  // Calculate live results
  const result = useMemo(() => calculateProtein(inputs), [inputs]);

  // Sync state to URL search params without triggering full page navigation
  const syncUrlParams = useCallback((currentInputs: CalculatorInputs) => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    url.searchParams.set("weight", currentInputs.weight.toString());
    url.searchParams.set("unit", currentInputs.unit);
    url.searchParams.set("age", currentInputs.age.toString());
    url.searchParams.set("goal", currentInputs.goal);
    url.searchParams.set("activity", currentInputs.activityLevel);

    if (currentInputs.gender && currentInputs.gender !== "unspecified") {
      url.searchParams.set("gender", currentInputs.gender);
    } else {
      url.searchParams.delete("gender");
    }

    if (currentInputs.bodyFatPercentage) {
      url.searchParams.set("bodyfat", currentInputs.bodyFatPercentage.toString());
    } else {
      url.searchParams.delete("bodyfat");
    }

    window.history.replaceState(null, "", url.toString());
  }, []);

  useEffect(() => {
    syncUrlParams(inputs);
    try {
      localStorage.setItem(
        "panda_saved_protein_result",
        JSON.stringify({
          dailyAvgGrams: result.dailyAvgGrams,
          dailyMinGrams: result.dailyMinGrams,
          dailyMaxGrams: result.dailyMaxGrams,
          goal: inputs.goal,
          weight: inputs.weight,
          unit: inputs.unit,
          timestamp: Date.now(),
        })
      );
    } catch (e) {
      console.error("Error saving protein target to localStorage", e);
    }
  }, [inputs, result, syncUrlParams]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column (7 cols on lg) */}
        <div className="lg:col-span-6 xl:col-span-6">
          <ProteinCalculatorForm inputs={inputs} onChange={setInputs} />
        </div>

        {/* Results Card Column (6 cols on lg) */}
        <div className="lg:col-span-6 xl:col-span-6 sticky top-20">
          <ProteinResultCard
            result={result}
            inputs={inputs}
            onToggleBase={(base) =>
              setInputs((prev) => ({ ...prev, calculationBase: base }))
            }
          />
        </div>
      </div>

      {/* Real Food Equivalents Section */}
      <FoodEquivalents result={result} />

      {/* Phase 2: Live Daily Protein Log Tracker */}
      <DailyProteinTracker targetGrams={result.dailyAvgGrams} />
    </div>
  );
};
