"use client";

import React, { useState } from "react";
import { MealLogItem, MealTotals } from "./types";
import {
  Trash2,
  Share2,
  Check,
  Plus,
  Minus,
  Utensils,
  Dumbbell,
  Flame,
  Wheat,
  Droplets,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface MealRunningListProps {
  items: MealLogItem[];
  totals: MealTotals;
  onUpdateQuantity: (uid: string, newQty: number) => void;
  onRemoveItem: (uid: string) => void;
  onClearAll: () => void;
  onShare: () => void;
  isCopied: boolean;
}

export const MealRunningList: React.FC<MealRunningListProps> = ({
  items,
  totals,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
  onShare,
  isCopied,
}) => {
  const [editingUid, setEditingUid] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/80 p-8 text-center bg-muted/20">
        <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
          <Utensils className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-foreground">Your Meal List is Empty</h4>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mt-1 mb-4">
          Search and calculate any food above, then click &ldquo;Add to Meal&rdquo; to build a complete meal and calculate your running total protein intake.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-soft space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Utensils className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-foreground text-base sm:text-lg">
              Running Meal Builder ({items.length} {items.length === 1 ? "food" : "foods"})
            </h3>
            <p className="text-xs text-muted-foreground">
              Review and adjust portions in your current meal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="text-xs text-muted-foreground hover:text-destructive h-8 px-2.5"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            Clear
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onShare}
            className="text-xs font-semibold h-8 px-3 gap-1.5 border-border/80"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Copied Link!
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-primary" />
                Share Meal
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {items.map((item) => {
          return (
            <div
              key={item.uid}
              className="p-3.5 rounded-xl bg-muted/30 hover:bg-muted/50 border border-border/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              {/* Left Info */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-foreground truncate">
                    {item.food.name}
                  </h4>
                  {item.food.isPandaExpress ? (
                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      Panda
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                  <span className="font-semibold text-foreground">
                    {item.quantity} {item.unit}
                  </span>
                  <span>({item.grams}g)</span>
                  <span>•</span>
                  <span>{item.calories} kcal</span>
                  <span>•</span>
                  <span>{item.carbs}g C</span>
                  <span>•</span>
                  <span>{item.fat}g F</span>
                </div>
              </div>

              {/* Right Controls: Stepper & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                {/* Stepper */}
                <div className="flex items-center rounded-lg border border-border/80 bg-background overflow-hidden shadow-xs">
                  <button
                    type="button"
                    onClick={() => {
                      const step = item.unit === "g" ? 25 : 0.5;
                      const next = Math.max(step, Math.round((item.quantity - step) * 10) / 10);
                      onUpdateQuantity(item.uid, next);
                    }}
                    className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-12 text-center text-xs font-bold text-foreground select-none">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const step = item.unit === "g" ? 25 : 0.5;
                      const next = Math.round((item.quantity + step) * 10) / 10;
                      onUpdateQuantity(item.uid, next);
                    }}
                    className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Protein Badge */}
                <div className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-extrabold shrink-0 min-w-[65px] text-center">
                  {item.protein}g P
                </div>

                {/* Delete Button */}
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.uid)}
                  className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Running Total Footer Summary */}
      <div className="pt-4 border-t border-border/80 bg-gradient-to-r from-primary/5 via-muted/30 to-primary/5 -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 p-5 sm:p-6 rounded-b-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Main Protein Highlight */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-xs">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-primary">
                Total Meal Protein
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
                  {Math.round(totals.protein * 10) / 10}g
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  ({totals.totalGrams}g total food weight)
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Macros Summary */}
          <div className="flex items-center gap-4 sm:gap-6 text-sm">
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500" />
              <div>
                <span className="font-bold text-foreground">{totals.calories}</span>
                <span className="text-xs text-muted-foreground ml-1">kcal</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Wheat className="w-4 h-4 text-sky-500" />
              <div>
                <span className="font-bold text-foreground">
                  {Math.round(totals.carbs * 10) / 10}g
                </span>
                <span className="text-xs text-muted-foreground ml-1">carbs</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-rose-500" />
              <div>
                <span className="font-bold text-foreground">
                  {Math.round(totals.fat * 10) / 10}g
                </span>
                <span className="text-xs text-muted-foreground ml-1">fat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
