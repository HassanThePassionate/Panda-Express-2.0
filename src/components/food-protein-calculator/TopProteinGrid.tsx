"use client";

import React, { useState } from "react";
import { FoodCategory, FoodItem } from "./types";
import { getTopProteinDensityFoods, getTopProteinPer100gFoods, FOOD_DATABASE } from "./foodDatabase";
import { Award, Flame, Dumbbell, ArrowUpRight, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopProteinGridProps {
  onSelectFood: (food: FoodItem) => void;
}

type SortMetric = "density" | "per100g";

export const TopProteinGrid: React.FC<TopProteinGridProps> = ({ onSelectFood }) => {
  const [metric, setMetric] = useState<SortMetric>("density");
  const [filterCat, setFilterCat] = useState<FoodCategory>("all");

  const baseFoods = metric === "density" ? getTopProteinDensityFoods(30) : getTopProteinPer100gFoods(30);

  const filteredFoods = baseFoods
    .filter((f) => {
      if (filterCat === "all") return true;
      if (filterCat === "panda_express") return f.isPandaExpress;
      return f.category === filterCat;
    })
    .slice(0, 20);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-soft space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-1">
            <Award className="w-3.5 h-3.5" />
            Highest Protein Foods Ranked
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            Top 20 Protein-Dense Foods & Entrees
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Click any food to instantly load it into the calculator above.
          </p>
        </div>

        {/* Sort Metric Toggle */}
        <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl border border-border/60 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMetric("density")}
            className={cn(
              "text-xs px-3 py-1.5 rounded-lg font-bold transition-all",
              metric === "density"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Protein Density (g/100 kcal)
          </button>
          <button
            type="button"
            onClick={() => setMetric("per100g")}
            className={cn(
              "text-xs px-3 py-1.5 rounded-lg font-bold transition-all",
              metric === "per100g"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Grams per 100g
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-muted-foreground flex items-center gap-1 font-semibold pl-1 shrink-0">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {[
          { id: "all", label: "All Top Foods" },
          { id: "meat_poultry", label: "Poultry & Meat" },
          { id: "seafood", label: "Seafood" },
          { id: "dairy_eggs", label: "Dairy & Eggs" },
          { id: "plant_protein", label: "Plant-Based" },
          { id: "panda_express", label: "Panda Express" },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilterCat(c.id as FoodCategory)}
            className={cn(
              "px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-all border",
              filterCat === c.id
                ? "bg-foreground text-background border-foreground font-bold shadow-xs"
                : "bg-muted/30 text-muted-foreground border-border/60 hover:bg-muted hover:text-foreground"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Top 20 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {filteredFoods.map((food, idx) => {
          const density =
            food.caloriesPer100g > 0
              ? (Math.round((food.proteinPer100g / food.caloriesPer100g) * 100 * 10) / 10).toFixed(1)
              : "0";

          return (
            <button
              key={food.id}
              type="button"
              onClick={() => {
                onSelectFood(food);
                // Smooth scroll up to calculator
                document.getElementById("calculator-tool")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-primary/5 hover:border-primary/50 transition-all text-left flex flex-col justify-between shadow-xs hover:shadow-md relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-black flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-muted text-muted-foreground group-hover:text-primary transition-colors">
                    {food.isPandaExpress ? "Panda Express" : food.categoryLabel}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {food.name}
                </h4>

                <div className="mt-2.5 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-primary tracking-tight">
                    {food.proteinPer100g}g
                  </span>
                  <span className="text-xs text-muted-foreground font-semibold">protein / 100g</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1 font-medium">
                  <Flame className="w-3 h-3 text-amber-500" />
                  {food.caloriesPer100g} kcal
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {density}g/100 kcal
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
