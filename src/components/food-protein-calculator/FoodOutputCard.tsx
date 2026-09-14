"use client";

import React from "react";
import { FoodItem } from "./types";
import { Dumbbell, Flame, Wheat, Droplets, PlusCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FoodOutputCardProps {
  food: FoodItem;
  quantity: number;
  macros: {
    grams: number;
    protein: number;
    calories: number;
    carbs: number;
    fat: number;
  };
  onAddToMeal: () => void;
  isJustAdded?: boolean;
}

export const FoodOutputCard: React.FC<FoodOutputCardProps> = ({
  food,
  quantity,
  macros,
  onAddToMeal,
  isJustAdded = false,
}) => {
  // Calculate macro energy percentage: 4 kcal/g protein, 4 kcal/g carb, 9 kcal/g fat
  const proteinKcal = macros.protein * 4;
  const carbsKcal = macros.carbs * 4;
  const fatKcal = macros.fat * 9;
  const totalKcal = Math.max(1, proteinKcal + carbsKcal + fatKcal);

  const proteinPct = Math.round((proteinKcal / totalKcal) * 100);
  const carbsPct = Math.round((carbsKcal / totalKcal) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);

  // Protein density (g per 100 kcal)
  const density = macros.calories > 0
    ? (Math.round((macros.protein / macros.calories) * 100 * 10) / 10).toFixed(1)
    : "0";

  return (
    <div className="rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card/95 to-primary/5 p-5 sm:p-6 shadow-md relative overflow-hidden">
      {/* Decorative subtle backdrop accent */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Info */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
            Calculated Nutrition
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-foreground truncate mt-0.5">
            {food.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            Portion: {macros.grams}g ({quantity} {food.defaultUnit === "g" ? "grams" : "portion"})
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
            {density}g P / 100 kcal
          </span>
        </div>
      </div>

      {/* Primary Protein Hero Display */}
      <div className="p-4 sm:p-5 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-1.5 text-primary text-xs font-extrabold uppercase tracking-wide">
            <Dumbbell className="w-4 h-4" />
            Total Protein
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-4xl sm:text-5xl font-black text-primary tracking-tight">
              {macros.protein}
            </span>
            <span className="text-xl font-bold text-primary/80">grams</span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Supplies ~{proteinPct}% of this food&apos;s total energy
          </p>
        </div>

        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary text-primary-foreground flex flex-col items-center justify-center shrink-0 shadow-sm">
          <span className="text-xs font-medium uppercase opacity-80">Protein</span>
          <span className="text-lg sm:text-xl font-extrabold">{proteinPct}%</span>
        </div>
      </div>

      {/* Secondary Macros: Calories, Carbs, Fat */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5">
        {/* Calories */}
        <div className="p-3 rounded-xl bg-muted/40 border border-border/60 flex flex-col justify-between">
          <div className="flex items-center gap-1 text-muted-foreground text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            Calories
          </div>
          <div className="mt-1">
            <span className="text-xl font-bold text-foreground">{macros.calories}</span>
            <span className="text-xs text-muted-foreground ml-1">kcal</span>
          </div>
        </div>

        {/* Carbs */}
        <div className="p-3 rounded-xl bg-muted/40 border border-border/60 flex flex-col justify-between">
          <div className="flex items-center gap-1 text-muted-foreground text-xs font-semibold">
            <Wheat className="w-3.5 h-3.5 text-sky-500" />
            Carbs
          </div>
          <div className="mt-1">
            <span className="text-xl font-bold text-foreground">{macros.carbs}</span>
            <span className="text-xs text-muted-foreground ml-1">g ({carbsPct}%)</span>
          </div>
        </div>

        {/* Fat */}
        <div className="p-3 rounded-xl bg-muted/40 border border-border/60 flex flex-col justify-between">
          <div className="flex items-center gap-1 text-muted-foreground text-xs font-semibold">
            <Droplets className="w-3.5 h-3.5 text-rose-500" />
            Total Fat
          </div>
          <div className="mt-1">
            <span className="text-xl font-bold text-foreground">{macros.fat}</span>
            <span className="text-xs text-muted-foreground ml-1">g ({fatPct}%)</span>
          </div>
        </div>
      </div>

      {/* Macro Ratio Split Bar */}
      <div className="space-y-1.5 mb-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
          <span>Macro Calorie Distribution</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary" /> Protein
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-sky-500" /> Carbs
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Fat
            </span>
          </div>
        </div>

        <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden flex">
          <div
            style={{ width: `${proteinPct}%` }}
            className="h-full bg-primary transition-all duration-300"
            title={`Protein: ${proteinPct}%`}
          />
          <div
            style={{ width: `${carbsPct}%` }}
            className="h-full bg-sky-500 transition-all duration-300"
            title={`Carbs: ${carbsPct}%`}
          />
          <div
            style={{ width: `${fatPct}%` }}
            className="h-full bg-rose-500 transition-all duration-300"
            title={`Fat: ${fatPct}%`}
          />
        </div>
      </div>

      {/* CTA Button: Add To Meal List */}
      <Button
        type="button"
        onClick={onAddToMeal}
        className="w-full h-11 text-sm font-bold shadow-sm flex items-center justify-center gap-2 rounded-xl transition-transform active:scale-[0.99]"
      >
        {isJustAdded ? (
          <>
            <Check className="w-4 h-4 text-primary-foreground animate-bounce" />
            Added to Meal List!
          </>
        ) : (
          <>
            <PlusCircle className="w-4 h-4" />
            Add to Meal & Calculate Total Protein
          </>
        )}
      </Button>
    </div>
  );
};
