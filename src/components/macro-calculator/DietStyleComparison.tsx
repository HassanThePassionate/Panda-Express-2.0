"use client";

import React, { useState } from "react";
import { DietStyle, Goal, MacroPercentages } from "./types";
import { DIET_PRESETS, calculateMacrosForTarget } from "./calculations";
import { Layers, Check, ArrowRightLeft } from "lucide-react";

interface DietStyleComparisonProps {
  dailyCalories: number;
  weightKg: number;
  goal: Goal;
  currentDietStyle: DietStyle;
  customPercentages: MacroPercentages;
  onApplyStyle: (style: DietStyle) => void;
}

export const DietStyleComparison: React.FC<DietStyleComparisonProps> = ({
  dailyCalories,
  weightKg,
  goal,
  currentDietStyle,
  customPercentages,
  onApplyStyle,
}) => {
  const [styleA, setStyleA] = useState<Exclude<DietStyle, "custom">>("balanced");
  const [styleB, setStyleB] = useState<Exclude<DietStyle, "custom">>("keto");

  const comparisonPresets: Array<Exclude<DietStyle, "custom">> = [
    "balanced",
    "high_protein",
    "low_carb",
    "keto",
  ];

  const resultA = calculateMacrosForTarget(
    dailyCalories,
    weightKg,
    goal,
    styleA,
    customPercentages
  );

  const resultB = calculateMacrosForTarget(
    dailyCalories,
    weightKg,
    goal,
    styleB,
    customPercentages
  );

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-xs mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <ArrowRightLeft className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground calculator-font">
              Compare Diet Styles Side-by-Side
            </h3>
            <p className="text-xs text-muted-foreground">
              See how your {dailyCalories.toLocaleString()} kcal target shifts between nutritional protocols.
            </p>
          </div>
        </div>
      </div>

      {/* Selectors for both styles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Card A */}
        <div className="p-4 rounded-xl border border-border/80 bg-muted/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <label className="text-xs font-bold text-foreground">
                Protocol A:
              </label>
              <select
                value={styleA}
                onChange={(e) => setStyleA(e.target.value as Exclude<DietStyle, "custom">)}
                className="text-xs font-bold bg-background border border-border/80 rounded-lg px-2.5 py-1 text-foreground focus:ring-primary focus:outline-hidden"
              >
                {comparisonPresets.map((style) => (
                  <option key={style} value={style}>
                    {DIET_PRESETS[style].name}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-muted-foreground mb-4 min-h-[32px]">
              {DIET_PRESETS[styleA].description}
            </p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/20">
                <span>Protein ({resultA.percentages.protein}%)</span>
                <span className="font-bold">{resultA.grams.protein}g ({resultA.calories.protein} kcal)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold border border-amber-500/20">
                <span>Carbs ({resultA.percentages.carbs}%)</span>
                <span className="font-bold">{resultA.grams.carbs}g ({resultA.calories.carbs} kcal)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 font-semibold border border-rose-500/20">
                <span>Fat ({resultA.percentages.fat}%)</span>
                <span className="font-bold">{resultA.grams.fat}g ({resultA.calories.fat} kcal)</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onApplyStyle(styleA)}
            className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              currentDietStyle === styleA
                ? "bg-primary text-primary-foreground shadow-xs"
                : "border border-border/80 bg-background hover:bg-muted text-foreground"
            }`}
          >
            {currentDietStyle === styleA ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Active Preset
              </>
            ) : (
              `Apply ${DIET_PRESETS[styleA].name}`
            )}
          </button>
        </div>

        {/* Card B */}
        <div className="p-4 rounded-xl border border-border/80 bg-muted/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <label className="text-xs font-bold text-foreground">
                Protocol B:
              </label>
              <select
                value={styleB}
                onChange={(e) => setStyleB(e.target.value as Exclude<DietStyle, "custom">)}
                className="text-xs font-bold bg-background border border-border/80 rounded-lg px-2.5 py-1 text-foreground focus:ring-primary focus:outline-hidden"
              >
                {comparisonPresets.map((style) => (
                  <option key={style} value={style}>
                    {DIET_PRESETS[style].name}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-muted-foreground mb-4 min-h-[32px]">
              {DIET_PRESETS[styleB].description}
            </p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/20">
                <span>Protein ({resultB.percentages.protein}%)</span>
                <span className="font-bold">{resultB.grams.protein}g ({resultB.calories.protein} kcal)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold border border-amber-500/20">
                <span>Carbs ({resultB.percentages.carbs}%)</span>
                <span className="font-bold">{resultB.grams.carbs}g ({resultB.calories.carbs} kcal)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 font-semibold border border-rose-500/20">
                <span>Fat ({resultB.percentages.fat}%)</span>
                <span className="font-bold">{resultB.grams.fat}g ({resultB.calories.fat} kcal)</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onApplyStyle(styleB)}
            className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              currentDietStyle === styleB
                ? "bg-primary text-primary-foreground shadow-xs"
                : "border border-border/80 bg-background hover:bg-muted text-foreground"
            }`}
          >
            {currentDietStyle === styleB ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Active Preset
              </>
            ) : (
              `Apply ${DIET_PRESETS[styleB].name}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
