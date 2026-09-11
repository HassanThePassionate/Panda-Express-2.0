"use client";

import React, { useState } from "react";
import { FoodEquivalentItem, MacroGrams } from "./types";
import { Utensils, Drumstick, Sparkles, ChevronRight, Apple, Flame } from "lucide-react";
import Link from "next/link";

interface FoodEquivalentsProps {
  grams: MacroGrams;
  foodEquivalents: FoodEquivalentItem[];
}

export const FoodEquivalents: React.FC<FoodEquivalentsProps> = ({
  grams,
  foodEquivalents,
}) => {
  const [activeCategory, setActiveCategory] = useState<"all" | "whole" | "panda">("all");

  const filteredFoods = foodEquivalents.filter((item) => {
    if (activeCategory === "panda") return item.category === "panda";
    if (activeCategory === "whole") return item.category === "whole_food";
    return true;
  });

  // Example Combo calculation to hit the daily target
  // e.g. 2 chicken breasts (90g P) + 1 scoop whey (25g P) + 1 Panda Teriyaki (36g P)
  const breasts = Math.max(1, Math.floor(grams.protein / 50));
  const riceCups = Math.max(1, Math.floor(grams.carbs / 55));
  const avocados = Math.max(1, Math.floor(grams.fat / 25));

  return (
    <div className="mt-8 bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/60 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Utensils className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Real Food Macro Equivalents
            </h2>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Translating your daily {grams.protein}g Protein, {grams.carbs}g Carbs, and {grams.fat}g Fat targets into tangible whole foods & Panda Express favorites.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="inline-flex rounded-lg p-1 bg-muted border border-border/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeCategory === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Foods
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory("whole")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeCategory === "whole"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Whole Foods
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory("panda")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeCategory === "panda"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Panda Express
          </button>
        </div>
      </div>

      {/* Illustrative Daily Combo Callout */}
      <div className="p-4 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 via-muted/30 to-background mb-6">
        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-lg bg-primary/10 text-primary mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Illustrative Daily Food Blueprint
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              To hit your ~<strong>{grams.protein}g protein</strong>, ~<strong>{grams.carbs}g carbs</strong>, and ~<strong>{grams.fat}g fat</strong>, your day could look like:
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/20">
                {breasts} Chicken Breasts + 1 Scoop Whey
              </span>
              <span className="text-muted-foreground">+</span>
              <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold border border-amber-500/20">
                {riceCups} Cups White Rice + 1 Banana
              </span>
              <span className="text-muted-foreground">+</span>
              <span className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300 font-semibold border border-rose-500/20">
                {avocados} Whole Avocado + 1 tbsp Olive Oil
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Food Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {filteredFoods.map((item) => {
          const badgeClass =
            item.primaryMacro === "protein"
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
              : item.primaryMacro === "carbs"
              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";

          return (
            <div
              key={item.id}
              className="rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 p-4 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-background border border-border/60 text-muted-foreground">
                    {item.category === "panda" ? "Panda Express" : "Pantry Staple"}
                  </span>
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase border ${badgeClass}`}>
                    {item.primaryMacro}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-foreground line-clamp-1 mb-0.5">
                  {item.name}
                </h4>
                <p className="text-[11px] text-muted-foreground mb-3">
                  {item.servingDescription}
                </p>

                <div className="p-2 rounded-lg bg-background/80 border border-border/50 text-xs mb-2">
                  <span className="text-[10px] text-muted-foreground block font-medium">
                    Servings to hit full {item.primaryMacro} goal:
                  </span>
                  <span className="text-base font-black text-foreground calculator-font">
                    {item.servingsText}
                  </span>
                </div>
              </div>

              <div className="text-[10px] text-muted-foreground pt-2 border-t border-border/40 flex items-center justify-between">
                <span>P: {item.macroContribution.protein}g • C: {item.macroContribution.carbs}g • F: {item.macroContribution.fat}g</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>
          Portion benchmarks referenced against verified USDA nutrient disclosures and published Panda Express nutrition facts.
        </p>
        <Link
          href="/meal-builder"
          className="inline-flex items-center font-bold text-primary hover:underline shrink-0"
        >
          Build a full Panda Express meal <ChevronRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      </div>
    </div>
  );
};
