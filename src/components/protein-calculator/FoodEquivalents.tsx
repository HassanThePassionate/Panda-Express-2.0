"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalculationResult } from "./types";
import { Utensils, Egg, Drumstick, Fish, Sparkles, ArrowRight } from "lucide-react";

interface FoodEquivalentsProps {
  result: CalculationResult;
}

export const FoodEquivalents: React.FC<FoodEquivalentsProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<"all" | "panda" | "whole">("all");

  const targetGrams = result.dailyAvgGrams;

  // Filter foods by category
  const displayedEquivalents = result.foodEquivalents.filter((item) => {
    if (activeTab === "panda") return item.food.category === "panda";
    if (activeTab === "whole") return item.food.category === "whole_food";
    return true;
  });

  // Calculate an illustrative combo that approximately hits the daily target
  // e.g. 1 breast (45g) + 1 scoop whey (25g) + 2 eggs (12g) + 1 Panda entree (e.g. Orange Chicken 25g)
  const chickenBreastServings = Math.max(1, Math.floor(targetGrams / 45));
  const remainingAfterChicken = targetGrams - chickenBreastServings * 45;
  const eggServings = Math.max(2, Math.min(4, Math.round(remainingAfterChicken / 12) * 2));
  const wheyScoops = Math.max(1, Math.round((targetGrams - chickenBreastServings * 45 - eggServings * 6) / 25));
  const sampleComboTotal = chickenBreastServings * 45 + eggServings * 6 + wheyScoops * 25;

  return (
    <div className="mt-8 bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/60 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Utensils className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Real Food Equivalents
            </h2>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Translating your ~{targetGrams}g target into real food servings pulled directly from our verified nutrition database.
          </p>
        </div>

        {/* Tab Filter */}
        <div className="inline-flex rounded-lg p-1 bg-muted border border-border/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeTab === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Foods
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("whole")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeTab === "whole"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Whole Foods
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("panda")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              activeTab === "panda"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Panda Express
          </button>
        </div>
      </div>

      {/* Grid of Food Portions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {displayedEquivalents.map(({ food, servingsNeeded }) => (
          <div
            key={food.id}
            className="rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider bg-background border border-border/60 text-muted-foreground">
                  {food.category === "panda" ? "Panda Menu" : "Kitchen Staple"}
                </span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {food.proteinPerServing}g protein / serving
                </span>
              </div>
              <h4 className="font-bold text-sm text-foreground calculator-font mb-1">
                {food.name}
              </h4>
              <p className="text-xs text-muted-foreground">
                {food.servingDescription}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-border/40 flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">To hit {targetGrams}g:</span>
              <span className="text-base font-extrabold text-foreground calculator-font">
                ~{servingsNeeded} {servingsNeeded === 1 ? "serving" : "servings"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Realistic One-Day Combination Breakdown */}
      <div className="bg-gradient-to-r from-primary/5 via-muted/30 to-background rounded-xl p-5 border border-border/70">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h4 className="text-sm font-bold text-foreground calculator-font">
            Sample Daily Eating Combination (~{sampleComboTotal}g Protein)
          </h4>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Nobody eats just one food all day. Here is how you can easily reach your target using balanced real-food meals:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-background rounded-lg p-3 border border-border/60">
            <span className="font-semibold text-foreground block mb-1">
              🍳 Breakfast ({eggServings * 6}g)
            </span>
            <p className="text-muted-foreground">
              {eggServings} large whole eggs scrambled with veggies and whole-grain toast.
            </p>
          </div>
          <div className="bg-background rounded-lg p-3 border border-border/60">
            <span className="font-semibold text-foreground block mb-1">
              🍗 Lunch & Snack ({chickenBreastServings * 45}g)
            </span>
            <p className="text-muted-foreground">
              {chickenBreastServings} Herb Baked Chicken Breast serving with roasted sweet potato & greens.
            </p>
          </div>
          <div className="bg-background rounded-lg p-3 border border-border/60">
            <span className="font-semibold text-foreground block mb-1">
              🥢 Dinner & Shake ({wheyScoops * 25}g)
            </span>
            <p className="text-muted-foreground">
              {wheyScoops} scoop of protein powder shake or a high-protein Panda Express entree like String Bean Chicken Breast.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
