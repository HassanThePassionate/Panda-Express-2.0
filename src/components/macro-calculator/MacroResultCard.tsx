"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DietStyle,
  Goal,
  MacroCalculationResult,
  MacroCalculatorInputs,
} from "./types";
import { MacroChart } from "./MacroChart";
import { MealSplitBreakdown } from "./MealSplitBreakdown";
import { DietStyleComparison } from "./DietStyleComparison";
import {
  Sparkles,
  Share2,
  Check,
  CalendarDays,
  AlertTriangle,
  Flame,
  Dumbbell,
  Wheat,
  Droplet,
  Layers,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";

interface MacroResultCardProps {
  result: MacroCalculationResult;
  inputs: MacroCalculatorInputs;
  onMealsChange: (count: 3 | 4) => void;
  onApplyDietStyle: (style: DietStyle) => void;
}

export const MacroResultCard: React.FC<MacroResultCardProps> = ({
  result,
  inputs,
  onMealsChange,
  onApplyDietStyle,
}) => {
  const [copied, setCopied] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const handleCopyShareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("age", inputs.age.toString());
      url.searchParams.set("gender", inputs.gender);
      url.searchParams.set("weight", inputs.weight.toString());
      url.searchParams.set("unit", inputs.weightUnit);
      if (inputs.heightUnit === "imperial") {
        url.searchParams.set("feet", inputs.heightFeet.toString());
        url.searchParams.set("inches", inputs.heightInches.toString());
      } else {
        url.searchParams.set("cm", inputs.heightCm.toString());
      }
      url.searchParams.set("activity", inputs.activityLevel);
      url.searchParams.set("goal", inputs.goal);
      if (inputs.goal === "lose") {
        url.searchParams.set("lossRate", inputs.lossRate);
      } else if (inputs.goal === "gain") {
        url.searchParams.set("gainRate", inputs.gainRate);
      }
      url.searchParams.set("diet", inputs.dietStyle);
      url.searchParams.set("meals", inputs.mealsCount.toString());

      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      toast.success("Share link copied to clipboard!", {
        description: "Your exact macro calculations are encoded in the share URL.",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy link to clipboard.");
    }
  };

  return (
    <div
      className="bg-card rounded-2xl border border-primary/20 p-6 md:p-8 shadow-soft relative overflow-hidden transition-all duration-300 space-y-6"
      aria-live="polite"
    >
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

      {/* Result Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Your Daily Macro Targets
            </h2>
            <p className="text-xs text-muted-foreground">
              TDEE: {result.tdee.toLocaleString()} kcal • Goal:{" "}
              <span className="capitalize font-semibold text-foreground">
                {result.calorieAdjustment > 0
                  ? `+${result.calorieAdjustment} kcal (${inputs.goal})`
                  : result.calorieAdjustment < 0
                  ? `${result.calorieAdjustment} kcal (${inputs.goal})`
                  : "Maintenance"}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 capitalize">
            {result.dietStyle.replace("_", " ")} Split
          </span>
          {result.isUsingSavedProteinTarget && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              Synced from Protein Tool
            </span>
          )}
        </div>
      </div>

      {/* Safety Floor Warning Alert (if applicable) */}
      {result.isFloorEnforced && result.floorWarningMessage && (
        <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            <strong className="block font-bold mb-1">
              Physiological Safety Floor Applied:
            </strong>
            {result.floorWarningMessage}
          </div>
        </div>
      )}

      {/* Main Calorie Target Display */}
      <div className="text-center py-6 px-4 rounded-2xl bg-gradient-to-br from-primary/5 via-muted/30 to-background border border-border/60">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1">
          Total Daily Calorie Target
        </span>
        <div className="flex items-baseline justify-center gap-1.5">
          <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground calculator-font tracking-tight">
            {result.dailyCalorieTarget.toLocaleString()}
          </span>
          <span className="text-sm sm:text-base font-bold text-muted-foreground">
            kcal / day
          </span>
        </div>

        <div className="mt-3 inline-flex items-center gap-3 text-xs text-muted-foreground bg-background/80 px-3 py-1.5 rounded-full border border-border/60">
          <span>
            BMR: <strong>{result.bmr.toLocaleString()}</strong> kcal
          </span>
          <span>•</span>
          <span>
            TDEE: <strong>{result.tdee.toLocaleString()}</strong> kcal
          </span>
          <span>•</span>
          <span>
            Protein: <strong>{result.proteinPerKg}g/kg</strong>
          </span>
        </div>
      </div>

      {/* 3 Macro Cards (Grams, Calories, Percentage) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {/* Protein Card */}
        <div className="p-3 sm:p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1 min-w-0">
                <Dumbbell className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Protein</span>
              </span>
              <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
                {result.percentages.protein}%
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-foreground calculator-font mt-1">
              {result.grams.protein}g
            </p>
          </div>
          <span className="text-[11px] text-muted-foreground mt-2 pt-2 border-t border-emerald-500/20 truncate block">
            {result.calories.protein} kcal ({result.proteinPerKg}g/kg)
          </span>
        </div>

        {/* Carbs Card */}
        <div className="p-3 sm:p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1 min-w-0">
                <Wheat className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Carbs</span>
              </span>
              <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                {result.percentages.carbs}%
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-foreground calculator-font mt-1">
              {result.grams.carbs}g
            </p>
          </div>
          <span className="text-[11px] text-muted-foreground mt-2 pt-2 border-t border-amber-500/20 truncate block">
            {result.calories.carbs} kcal (Energy fuel)
          </span>
        </div>

        {/* Fat Card */}
        <div className="p-3 sm:p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1 min-w-0">
                <Droplet className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Fat</span>
              </span>
              <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                {result.percentages.fat}%
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-foreground calculator-font mt-1">
              {result.grams.fat}g
            </p>
          </div>
          <span className="text-[11px] text-muted-foreground mt-2 pt-2 border-t border-rose-500/20 truncate block">
            {result.calories.fat} kcal (Hormones)
          </span>
        </div>
      </div>

      {/* Visual Macro Chart (Donut split) */}
      <MacroChart
        totalCalories={result.dailyCalorieTarget}
        percentages={result.percentages}
        grams={result.grams}
        calories={result.calories}
      />

      {/* Per-Meal Breakdown Section */}
      <MealSplitBreakdown
        mealSplit={result.mealSplit}
        onMealsChange={onMealsChange}
      />

      {/* Action Buttons: Add to Dinner Planner & Share Link */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <Link
          href={`/dinner-calendar-planner?preset=${
            inputs.dietStyle === "high_protein"
              ? "High%20Protein"
              : inputs.dietStyle === "low_carb" || inputs.dietStyle === "keto"
              ? "Keto%20%2F%20Low%20Carb"
              : "All"
          }&target=${result.grams.protein}`}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all shadow-xs"
        >
          <CalendarDays className="w-4 h-4" />
          Add to Dinner Planner
        </Link>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground font-bold text-sm transition-all"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              Share Link Copied!
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              Share My Macro Split
            </>
          )}
        </button>
      </div>

      {/* Side-by-side Diet Comparison Toggle (Phase 2) */}
      <div className="pt-2 border-t border-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-foreground">
              Compare Different Diet Protocols
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="text-xs text-primary font-bold hover:underline"
          >
            {showComparison ? "Hide Comparison ↑" : "Compare Protocols (Balanced vs Keto) ↓"}
          </button>
        </div>

        {showComparison && (
          <DietStyleComparison
            dailyCalories={result.dailyCalorieTarget}
            weightKg={result.weightKg}
            goal={inputs.goal}
            currentDietStyle={inputs.dietStyle}
            customPercentages={inputs.customPercentages}
            onApplyStyle={onApplyDietStyle}
          />
        )}
      </div>

      {/* Medical / Sports Nutrition Disclaimer */}
      <p className="text-[11px] text-muted-foreground leading-relaxed flex items-start gap-1.5 border-t border-border/60 pt-4">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-muted-foreground" />
        <span>
          <strong>Disclaimer:</strong> This is a general estimate based on standard sports nutrition formulas, not personalized medical advice. Caloric and macronutrient needs may vary based on health history, metabolic adaptation, and physical activity. Consult a registered dietitian before undertaking aggressive caloric deficits.
        </span>
      </p>
    </div>
  );
};
