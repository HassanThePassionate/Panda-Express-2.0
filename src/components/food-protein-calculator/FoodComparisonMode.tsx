"use client";

import React, { useState } from "react";
import { FoodItem } from "./types";
import { FOOD_DATABASE, getFoodById, calculateMacrosForFood } from "./foodDatabase";
import { Scale, ArrowRightLeft, Dumbbell, Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface PresetComparison {
  title: string;
  foodIds: string[];
}

const PRESET_COMPARISONS: PresetComparison[] = [
  {
    title: "Chicken Breast vs Tofu vs Lentils",
    foodIds: ["cooked-chicken-breast", "tofu-extra-firm", "lentils-boiled"],
  },
  {
    title: "Chicken Breast vs Salmon vs Lean Beef",
    foodIds: ["cooked-chicken-breast", "grilled-salmon", "lean-ground-beef-93-7"],
  },
  {
    title: "Panda Teriyaki vs Orange Chicken vs String Bean",
    foodIds: ["px-grilled-teriyaki-chicken", "px-orange-chicken", "px-string-bean-chicken-breast"],
  },
  {
    title: "Eggs vs Egg Whites vs Greek Yogurt",
    foodIds: ["whole-egg-large", "liquid-egg-whites", "greek-yogurt-0-percent"],
  },
];

export const FoodComparisonMode: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "cooked-chicken-breast",
    "tofu-extra-firm",
    "lentils-boiled",
  ]);
  const [comparisonGrams, setComparisonGrams] = useState<number>(100);

  const selectedFoods = selectedIds
    .map((id) => getFoodById(id))
    .filter(Boolean) as FoodItem[];

  const handleSelectFood = (index: number, newId: string) => {
    const updated = [...selectedIds];
    updated[index] = newId;
    setSelectedIds(updated);
  };

  const loadPreset = (preset: PresetComparison) => {
    setSelectedIds(preset.foodIds);
  };

  // Find max protein for comparative bar scaling
  const calculatedItems = selectedFoods.map((f) => {
    const m = calculateMacrosForFood(f, comparisonGrams, "g");
    const density = m.calories > 0 ? (m.protein / m.calories) * 100 : 0;
    return { food: f, macros: m, density };
  });

  const maxProtein = Math.max(...calculatedItems.map((c) => c.macros.protein), 1);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-soft space-y-6">
      {/* Title & Controls Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-1">
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Side-by-Side Comparison Mode
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            Compare Foods at the Same Weight
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Compare protein density, calories, and macros normalized to exactly {comparisonGrams}g.
          </p>
        </div>

        {/* Normalized Weight Toggle */}
        <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60 self-start md:self-auto">
          <span className="text-xs font-bold text-muted-foreground px-2 flex items-center gap-1">
            <Scale className="w-3.5 h-3.5" /> Base:
          </span>
          {[100, 150, 200].map((grams) => (
            <button
              key={grams}
              type="button"
              onClick={() => setComparisonGrams(grams)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-lg font-bold transition-all",
                comparisonGrams === grams
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {grams}g
            </button>
          ))}
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Popular Comparisons (1-Click)
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_COMPARISONS.map((preset) => (
            <button
              key={preset.title}
              type="button"
              onClick={() => loadPreset(preset)}
              className="text-xs px-3 py-1.5 rounded-lg border border-border/70 bg-muted/30 hover:bg-muted font-medium text-foreground transition-all"
            >
              {preset.title}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Grid (2 or 3 columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {calculatedItems.map((item, index) => {
          const isWinner = item.macros.protein === maxProtein && calculatedItems.length > 1;
          const barWidth = Math.round((item.macros.protein / maxProtein) * 100);

          return (
            <div
              key={item.food.id + index}
              className={cn(
                "rounded-2xl border p-5 sm:p-6 transition-all relative flex flex-col justify-between",
                isWinner
                  ? "border-primary/60 bg-gradient-to-b from-primary/5 via-card to-card shadow-md ring-1 ring-primary/30"
                  : "border-border/70 bg-card/60 shadow-xs"
              )}
            >
              {isWinner ? (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-wider shadow-sm">
                  ★ Highest Protein
                </div>
              ) : null}

              <div>
                {/* Food Selector Dropdown */}
                <div className="mb-4">
                  <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide mb-1 block">
                    Food #{index + 1}
                  </label>
                  <select
                    value={item.food.id}
                    onChange={(e) => handleSelectFood(index, e.target.value)}
                    className="w-full text-xs font-bold text-foreground bg-muted/40 border border-border/80 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                  >
                    {FOOD_DATABASE.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} ({f.proteinPer100g}g P / 100g)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Main Protein Stat */}
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center mb-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary flex items-center justify-center gap-1">
                    <Dumbbell className="w-3.5 h-3.5" />
                    Protein per {comparisonGrams}g
                  </div>
                  <div className="text-4xl font-black text-primary tracking-tight mt-1">
                    {item.macros.protein}
                    <span className="text-lg font-bold ml-1">g</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">
                    {item.density.toFixed(1)}g protein / 100 kcal
                  </div>

                  {/* Relative Visual Bar */}
                  <div className="w-full h-2 bg-primary/20 rounded-full mt-3 overflow-hidden">
                    <div
                      style={{ width: `${barWidth}%` }}
                      className="h-full bg-primary rounded-full transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Macro Breakdown List */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground flex items-center gap-1 font-medium">
                      <Flame className="w-3.5 h-3.5 text-amber-500" />
                      Calories
                    </span>
                    <span className="font-bold text-foreground">{item.macros.calories} kcal</span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground font-medium">Carbohydrates</span>
                    <span className="font-bold text-foreground">{item.macros.carbs}g</span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground font-medium">Total Fat</span>
                    <span className="font-bold text-foreground">{item.macros.fat}g</span>
                  </div>
                </div>
              </div>

              {/* Footer Note */}
              <div className="pt-4 mt-4 border-t border-border/50 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">{item.food.source}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
