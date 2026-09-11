"use client";

import React from "react";
import {
  ActivityLevel,
  DietStyle,
  Gender,
  Goal,
  GainRate,
  LossRate,
  MacroCalculatorInputs,
  MacroPercentages,
  WeightUnit,
} from "./types";
import { ACTIVITY_LABELS, DIET_PRESETS } from "./calculations";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Scale,
  Sparkles,
  Info,
  Flame,
  Dumbbell,
  TrendingDown,
  TrendingUp,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MacroCalculatorFormProps {
  inputs: MacroCalculatorInputs;
  onChange: (inputs: MacroCalculatorInputs) => void;
  savedProteinTarget?: number;
}

export const MacroCalculatorForm: React.FC<MacroCalculatorFormProps> = ({
  inputs,
  onChange,
  savedProteinTarget,
}) => {
  // Toggle between imperial (lbs, ft/in) and metric (kg, cm)
  const handleUnitToggle = (unit: WeightUnit) => {
    if (unit === inputs.weightUnit) return;

    if (unit === "kg") {
      const convertedWeight = Math.round(inputs.weight * 0.45359237);
      const totalInches = inputs.heightFeet * 12 + inputs.heightInches;
      const convertedHeightCm = Math.round(totalInches * 2.54);
      onChange({
        ...inputs,
        weightUnit: "kg",
        heightUnit: "metric",
        weight: convertedWeight,
        heightCm: convertedHeightCm,
      });
    } else {
      const convertedWeight = Math.round(inputs.weight * 2.20462262);
      const totalInches = Math.round(inputs.heightCm / 2.54);
      const feet = Math.floor(totalInches / 12);
      const inches = totalInches % 12;
      onChange({
        ...inputs,
        weightUnit: "lb",
        heightUnit: "imperial",
        weight: convertedWeight,
        heightFeet: feet,
        heightInches: inches,
      });
    }
  };

  // Custom 3-way slider balancing to 100%
  const handleCustomSliderChange = (
    changed: "protein" | "carbs" | "fat",
    newValue: number
  ) => {
    const current = { ...inputs.customPercentages };
    const diff = newValue - current[changed];
    current[changed] = newValue;

    // Distribute remaining among the other two
    const others = (["protein", "carbs", "fat"] as const).filter(
      (k) => k !== changed
    );
    const sumOthers = current[others[0]] + current[others[1]];

    if (sumOthers > 0) {
      const ratio0 = current[others[0]] / sumOthers;
      const deduction0 = Math.round(diff * ratio0);
      const deduction1 = diff - deduction0;

      current[others[0]] = Math.max(5, current[others[0]] - deduction0);
      current[others[1]] = Math.max(5, current[others[1]] - deduction1);
    } else {
      current[others[0]] = Math.max(5, Math.floor((100 - newValue) / 2));
      current[others[1]] = Math.max(5, 100 - newValue - current[others[0]]);
    }

    // Exact adjustment to ensure sum equals exactly 100%
    const total = current.protein + current.carbs + current.fat;
    if (total !== 100) {
      current[others[0]] += 100 - total;
    }

    onChange({
      ...inputs,
      customPercentages: current,
    });
  };

  const customTotal =
    inputs.customPercentages.protein +
    inputs.customPercentages.carbs +
    inputs.customPercentages.fat;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft transition-all duration-200 space-y-6"
      aria-label="Macro calculator parameters form"
    >
      {/* Form Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Your Stats & Goals
            </h2>
            <p className="text-xs text-muted-foreground">
              Mifflin-St Jeor TDEE + customized macro split
            </p>
          </div>
        </div>

        {/* Global Unit Toggle */}
        <div className="inline-flex rounded-lg p-1 bg-muted border border-border/60">
          <button
            type="button"
            onClick={() => handleUnitToggle("lb")}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              inputs.weightUnit === "lb"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Imperial (lbs, ft)
          </button>
          <button
            type="button"
            onClick={() => handleUnitToggle("kg")}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              inputs.weightUnit === "kg"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Metric (kg, cm)
          </button>
        </div>
      </div>

      {/* Saved Protein Target Cross-Tool Sync Banner (Phase 2) */}
      {savedProteinTarget && savedProteinTarget > 0 && (
        <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-foreground">
              Saved protein target: <strong>{savedProteinTarget}g/day</strong> from Protein Intake Calculator.
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...inputs,
                useSavedProteinTarget: !inputs.useSavedProteinTarget,
                dietStyle: "balanced",
              })
            }
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all shrink-0 ${
              inputs.useSavedProteinTarget
                ? "bg-emerald-600 text-white shadow-xs"
                : "bg-background border border-border text-foreground hover:bg-muted"
            }`}
          >
            {inputs.useSavedProteinTarget ? "Using Saved Target" : "Use Saved Target"}
          </button>
        </div>
      )}

      {/* Gender & Age Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Gender Toggle */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-2 block">
            Biological Sex <span className="text-primary">*</span>
          </Label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...inputs, gender: "male" })}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                inputs.gender === "male"
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              Male (+5 kcal)
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...inputs, gender: "female" })}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                inputs.gender === "female"
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              Female (−161 kcal)
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Calibrates Mifflin-St Jeor metabolic baseline.
          </p>
        </div>

        {/* Age Input */}
        <div>
          <Label htmlFor="age-input" className="text-sm font-semibold text-foreground mb-2 block">
            Age (years) <span className="text-primary">*</span>
          </Label>
          <Input
            id="age-input"
            type="number"
            min={12}
            max={110}
            value={inputs.age || ""}
            onChange={(e) =>
              onChange({
                ...inputs,
                age: Math.max(1, parseInt(e.target.value) || 0),
              })
            }
            className="h-11 text-base font-semibold px-4 rounded-xl border-border/80"
            placeholder="e.g. 28"
          />
        </div>
      </div>

      {/* Height & Weight Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Weight Input */}
        <div>
          <Label htmlFor="weight-input" className="text-sm font-semibold text-foreground mb-2 block">
            Current Weight ({inputs.weightUnit}) <span className="text-primary">*</span>
          </Label>
          <div className="relative">
            <Input
              id="weight-input"
              type="number"
              min={30}
              max={650}
              value={inputs.weight || ""}
              onChange={(e) =>
                onChange({
                  ...inputs,
                  weight: Math.max(0, parseFloat(e.target.value) || 0),
                })
              }
              className="h-11 text-base font-semibold px-4 pr-12 rounded-xl border-border/80"
              placeholder={inputs.weightUnit === "lb" ? "e.g. 175" : "e.g. 79"}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground uppercase">
              {inputs.weightUnit}
            </span>
          </div>
        </div>

        {/* Height Input */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-2 block">
            Height ({inputs.heightUnit === "imperial" ? "feet & inches" : "cm"}) <span className="text-primary">*</span>
          </Label>
          {inputs.heightUnit === "imperial" ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Input
                  type="number"
                  min={3}
                  max={8}
                  value={inputs.heightFeet || ""}
                  onChange={(e) =>
                    onChange({
                      ...inputs,
                      heightFeet: Math.max(0, parseInt(e.target.value) || 0),
                    })
                  }
                  className="h-11 text-base font-semibold px-3 pr-8 rounded-xl border-border/80"
                  placeholder="5"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                  ft
                </span>
              </div>
              <div className="relative">
                <Input
                  type="number"
                  min={0}
                  max={11}
                  value={inputs.heightInches || 0}
                  onChange={(e) =>
                    onChange({
                      ...inputs,
                      heightInches: Math.max(0, parseInt(e.target.value) || 0),
                    })
                  }
                  className="h-11 text-base font-semibold px-3 pr-8 rounded-xl border-border/80"
                  placeholder="10"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                  in
                </span>
              </div>
            </div>
          ) : (
            <div className="relative">
              <Input
                type="number"
                min={90}
                max={250}
                value={inputs.heightCm || ""}
                onChange={(e) =>
                  onChange({
                    ...inputs,
                    heightCm: Math.max(0, parseInt(e.target.value) || 0),
                  })
                }
                className="h-11 text-base font-semibold px-4 pr-12 rounded-xl border-border/80"
                placeholder="178"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                cm
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Activity Level */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="activity-select" className="text-sm font-semibold text-foreground">
            Activity Level <span className="text-primary">*</span>
          </Label>
          <span className="text-xs text-muted-foreground">TDEE Multiplier</span>
        </div>
        <Select
          value={inputs.activityLevel}
          onValueChange={(val: ActivityLevel) =>
            onChange({ ...inputs, activityLevel: val })
          }
        >
          <SelectTrigger id="activity-select" className="h-12 rounded-xl border-border/80">
            <SelectValue placeholder="Select activity level" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(ACTIVITY_LABELS).map(([key, item]) => (
              <SelectItem key={key} value={key} className="py-2.5">
                <div className="flex flex-col text-left">
                  <span className="font-semibold text-sm text-foreground">
                    {item.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Primary Goal & Rate Selector */}
      <div className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-4">
        <div>
          <Label className="text-sm font-semibold text-foreground mb-2 block">
            Primary Goal <span className="text-primary">*</span>
          </Label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...inputs, goal: "maintain" })}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                inputs.goal === "maintain"
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <Flame className="w-4 h-4" />
              Maintain Weight
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...inputs, goal: "lose" })}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                inputs.goal === "lose"
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingDown className="w-4 h-4" />
              Lose Weight
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...inputs, goal: "gain" })}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                inputs.goal === "gain"
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Gain Weight
            </button>
          </div>
        </div>

        {/* Dynamic Rate Sub-selector */}
        {inputs.goal === "lose" && (
          <div className="pt-3 border-t border-border/60">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs font-bold text-foreground">
                Weight Loss Pace (Calorie Deficit)
              </Label>
              <span className="text-[11px] text-muted-foreground">
                {inputs.lossRate === "mild"
                  ? "0.5 lb/week"
                  : inputs.lossRate === "moderate"
                  ? "1.0 lb/week"
                  : "1.5 lb/week"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onChange({ ...inputs, lossRate: "mild" })}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                  inputs.lossRate === "mild"
                    ? "bg-primary/15 border-primary text-foreground font-bold ring-1 ring-primary"
                    : "bg-background border-border/70 text-muted-foreground"
                }`}
              >
                Mild (−250 kcal)
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...inputs, lossRate: "moderate" })}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                  inputs.lossRate === "moderate"
                    ? "bg-primary/15 border-primary text-foreground font-bold ring-1 ring-primary"
                    : "bg-background border-border/70 text-muted-foreground"
                }`}
              >
                Moderate (−500 kcal)
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...inputs, lossRate: "aggressive" })}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                  inputs.lossRate === "aggressive"
                    ? "bg-primary/15 border-primary text-foreground font-bold ring-1 ring-primary"
                    : "bg-background border-border/70 text-muted-foreground"
                }`}
              >
                Aggressive (−750 kcal)
              </button>
            </div>
          </div>
        )}

        {inputs.goal === "gain" && (
          <div className="pt-3 border-t border-border/60">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs font-bold text-foreground">
                Muscle Building Pace (Calorie Surplus)
              </Label>
              <span className="text-[11px] text-muted-foreground">
                {inputs.gainRate === "mild" ? "Lean Gain" : "Accelerated Hypertrophy"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange({ ...inputs, gainRate: "mild" })}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                  inputs.gainRate === "mild"
                    ? "bg-primary/15 border-primary text-foreground font-bold ring-1 ring-primary"
                    : "bg-background border-border/70 text-muted-foreground"
                }`}
              >
                Mild (+250 kcal)
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...inputs, gainRate: "moderate" })}
                className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                  inputs.gainRate === "moderate"
                    ? "bg-primary/15 border-primary text-foreground font-bold ring-1 ring-primary"
                    : "bg-background border-border/70 text-muted-foreground"
                }`}
              >
                Moderate (+500 kcal)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Diet Style Preset Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-sm font-semibold text-foreground">
            Diet Style Preset <span className="text-primary">*</span>
          </Label>
          <span className="text-xs text-muted-foreground">Macro Ratio</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-3">
          {(
            [
              { id: "balanced", label: "Balanced", sub: "Science g/kg" },
              { id: "high_protein", label: "High Protein", sub: "35 / 35 / 30" },
              { id: "low_carb", label: "Low Carb", sub: "40 / 20 / 40" },
              { id: "keto", label: "Keto", sub: "25 / 5 / 70" },
              { id: "custom", label: "Custom", sub: "Manual 100%" },
            ] as const
          ).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChange({ ...inputs, dietStyle: preset.id })}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                inputs.dietStyle === preset.id
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-background border-border/80 text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              <span className="block text-xs font-bold leading-tight">
                {preset.label}
              </span>
              <span className={`text-[10px] mt-0.5 block ${inputs.dietStyle === preset.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {preset.sub}
              </span>
            </button>
          ))}
        </div>

        {/* Custom 3-way Sliders if "custom" selected */}
        {inputs.dietStyle === "custom" && (
          <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-primary" />
                Custom Macro Ratio (Must Sum to 100%)
              </span>
              <span
                className={`text-xs font-black px-2 py-0.5 rounded ${
                  customTotal === 100
                    ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                    : "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                }`}
              >
                Total: {customTotal}%
              </span>
            </div>

            {/* Protein Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  Protein
                </span>
                <span className="font-bold text-foreground">
                  {inputs.customPercentages.protein}%
                </span>
              </div>
              <Slider
                value={[inputs.customPercentages.protein]}
                min={10}
                max={70}
                step={1}
                onValueChange={([val]) => handleCustomSliderChange("protein", val)}
              />
            </div>

            {/* Carbs Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  Carbohydrates
                </span>
                <span className="font-bold text-foreground">
                  {inputs.customPercentages.carbs}%
                </span>
              </div>
              <Slider
                value={[inputs.customPercentages.carbs]}
                min={5}
                max={75}
                step={1}
                onValueChange={([val]) => handleCustomSliderChange("carbs", val)}
              />
            </div>

            {/* Fat Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                  Healthy Fats
                </span>
                <span className="font-bold text-foreground">
                  {inputs.customPercentages.fat}%
                </span>
              </div>
              <Slider
                value={[inputs.customPercentages.fat]}
                min={10}
                max={80}
                step={1}
                onValueChange={([val]) => handleCustomSliderChange("fat", val)}
              />
            </div>
          </div>
        )}
      </div>
    </form>
  );
};
