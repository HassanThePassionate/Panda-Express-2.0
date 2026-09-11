"use client";

import React from "react";
import { MealMacroSplit } from "./types";
import { Utensils, Clock, Flame, Dumbbell, Wheat, Droplet } from "lucide-react";

interface MealSplitBreakdownProps {
  mealSplit: MealMacroSplit;
  onMealsChange: (count: 3 | 4) => void;
}

export const MealSplitBreakdown: React.FC<MealSplitBreakdownProps> = ({
  mealSplit,
  onMealsChange,
}) => {
  const { mealsCount, perMealCalories, perMealProtein, perMealCarbs, perMealFat } =
    mealSplit;

  const mealLabels =
    mealsCount === 3
      ? [
          { name: "Breakfast", icon: "🍳", time: "7:00 – 9:00 AM" },
          { name: "Lunch", icon: "🥗", time: "12:00 – 1:30 PM" },
          { name: "Dinner", icon: "🍗", time: "6:00 – 8:00 PM" },
        ]
      : [
          { name: "Meal 1 (Breakfast)", icon: "🍳", time: "7:30 AM" },
          { name: "Meal 2 (Lunch)", icon: "🥗", time: "12:00 PM" },
          { name: "Meal 3 (Post-Workout / Snack)", icon: "🥣", time: "4:00 PM" },
          { name: "Meal 4 (Dinner)", icon: "🍗", time: "7:30 PM" },
        ];

  return (
    <div className="rounded-2xl bg-card border border-border/70 p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Utensils className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-sm font-bold text-foreground calculator-font">
              Per-Meal Macro Distribution
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Even distribution optimizes muscle protein synthesis and sustains energy.
          </p>
        </div>

        {/* 3 vs 4 Meals Toggle */}
        <div className="inline-flex rounded-lg p-1 bg-muted border border-border/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onMealsChange(3)}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              mealsCount === 3
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            3 Meals / Day
          </button>
          <button
            type="button"
            onClick={() => onMealsChange(4)}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              mealsCount === 4
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            4 Meals / Day
          </button>
        </div>
      </div>

      {/* Per-Meal Summary Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <div className="p-2.5 rounded-xl bg-muted/40 border border-border/50 text-center flex flex-col justify-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center justify-center gap-1">
            <Flame className="w-3 h-3 text-primary" />
            Calories
          </span>
          <p className="text-base sm:text-lg font-black text-foreground calculator-font mt-0.5">
            {perMealCalories} <span className="text-[11px] font-medium text-muted-foreground">kcal</span>
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center flex flex-col justify-center">
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase flex items-center justify-center gap-1">
            <Dumbbell className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            Protein
          </span>
          <p className="text-base sm:text-lg font-black text-emerald-700 dark:text-emerald-300 calculator-font mt-0.5">
            {perMealProtein}g
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center flex flex-col justify-center">
          <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase flex items-center justify-center gap-1">
            <Wheat className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            Carbs
          </span>
          <p className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-300 calculator-font mt-0.5">
            {perMealCarbs}g
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center flex flex-col justify-center">
          <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase flex items-center justify-center gap-1">
            <Droplet className="w-3 h-3 text-rose-600 dark:text-rose-400" />
            Fat
          </span>
          <p className="text-base sm:text-lg font-black text-rose-700 dark:text-rose-300 calculator-font mt-0.5">
            {perMealFat}g
          </p>
        </div>
      </div>

      {/* Suggested Meal Schedule - Clean List Rows for Perfect Readability */}
      <div className="space-y-2">
        {mealLabels.map((meal) => (
          <div
            key={meal.name}
            className="p-3 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-base shrink-0">{meal.icon}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-foreground truncate">
                    {meal.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-0.5 bg-background/80 px-1.5 py-0.5 rounded border border-border/50">
                    <Clock className="w-2.5 h-2.5" />
                    {meal.time}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-primary block mt-0.5">
                  {perMealCalories} kcal
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0 flex-wrap">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[11px] font-bold">
                P: {perMealProtein}g
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 text-[11px] font-bold">
                C: {perMealCarbs}g
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 text-[11px] font-bold">
                F: {perMealFat}g
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
