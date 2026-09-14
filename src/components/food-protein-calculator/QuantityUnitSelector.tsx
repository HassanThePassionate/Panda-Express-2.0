"use client";

import React from "react";
import { FoodItem, UnitType } from "./types";
import { Minus, Plus, Scale, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityUnitSelectorProps {
  food: FoodItem;
  quantity: number;
  unit: UnitType;
  onQuantityChange: (qty: number) => void;
  onUnitChange: (unit: UnitType) => void;
  onSelectPreset: (qty: number, unit: UnitType) => void;
}

export const QuantityUnitSelector: React.FC<QuantityUnitSelectorProps> = ({
  food,
  quantity,
  unit,
  onQuantityChange,
  onUnitChange,
  onSelectPreset,
}) => {
  const handleStep = (delta: number) => {
    // For smaller units like cups or pieces, step by 0.5 or 1; for grams step by 25
    let step = 1;
    if (unit === "g") step = 25;
    else if (unit === "cup" || unit === "serving") step = 0.5;
    else if (unit === "oz") step = 1;

    const nextVal = Math.max(step, Math.round((quantity + delta * step) * 10) / 10);
    onQuantityChange(nextVal);
  };

  return (
    <div className="space-y-4">
      {/* Quantity & Unit Row */}
      <div className="space-y-1.5">
        <label
          htmlFor="food-quantity-input"
          className="text-sm font-bold text-foreground flex items-center justify-between"
        >
          <span className="flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-primary" />
            Portion & Serving Size
          </span>
          <span className="text-xs text-muted-foreground font-normal">
            Select unit & quantity
          </span>
        </label>

        <div className="grid grid-cols-12 gap-2.5">
          {/* Quantity Stepper Input (7 cols) */}
          <div className="col-span-7 sm:col-span-6 flex items-center rounded-xl border border-input bg-background overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors border-r border-border/60 shrink-0"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id="food-quantity-input"
              type="number"
              min="0.1"
              step="any"
              value={quantity || ""}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onQuantityChange(isNaN(val) ? 0 : val);
              }}
              className="w-full h-11 text-center font-bold text-foreground text-base focus:outline-none bg-transparent"
              aria-label="Serving quantity"
            />
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors border-l border-border/60 shrink-0"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Unit Dropdown Selector (5 cols) */}
          <div className="col-span-5 sm:col-span-6 relative">
            <select
              value={unit}
              onChange={(e) => onUnitChange(e.target.value as UnitType)}
              className="w-full h-11 px-3 rounded-xl border border-input bg-background font-semibold text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-xs cursor-pointer appearance-none transition-all truncate"
              aria-label="Select serving unit"
            >
              {food.supportedUnits.map((u) => (
                <option key={u.unit} value={u.unit}>
                  {u.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Common Serving Size Quick Presets */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Quick Serving Presets
          </span>
          <span>Click to set instantly</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {food.quickPresets.map((preset) => {
            const isActive = quantity === preset.quantity && unit === preset.unit;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onSelectPreset(preset.quantity, preset.unit)}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-lg font-semibold transition-all border shadow-xs",
                  isActive
                    ? "bg-primary text-primary-foreground border-primary scale-[1.02]"
                    : "bg-muted/50 text-foreground border-border/70 hover:bg-muted hover:border-primary/40"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
