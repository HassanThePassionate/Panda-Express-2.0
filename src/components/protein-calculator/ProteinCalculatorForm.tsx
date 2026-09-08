"use client";

import React from "react";
import {
  CalculatorInputs,
  Goal,
  ActivityLevel,
  Gender,
  WeightUnit,
} from "./types";
import { GOAL_RANGES } from "./calculations";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Info, Sparkles, Scale, HeartHandshake } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ProteinCalculatorFormProps {
  inputs: CalculatorInputs;
  onChange: (inputs: CalculatorInputs) => void;
  onReset?: () => void;
}

const ACTIVITY_DESCRIPTIONS: Record<ActivityLevel, { title: string; subtitle: string }> = {
  sedentary: {
    title: "Sedentary",
    subtitle: "Desk job, little to no formal exercise",
  },
  light: {
    title: "Lightly Active",
    subtitle: "Light exercise / walks 1–3 days per week",
  },
  moderate: {
    title: "Moderately Active",
    subtitle: "Moderate training / sports 3–5 days per week",
  },
  very_active: {
    title: "Very Active",
    subtitle: "Heavy training / strenuous labor 6–7 days per week",
  },
};

export const ProteinCalculatorForm: React.FC<ProteinCalculatorFormProps> = ({
  inputs,
  onChange,
}) => {
  const handleUnitToggle = (newUnit: WeightUnit) => {
    if (newUnit === inputs.unit) return;
    let convertedWeight = inputs.weight;
    if (newUnit === "kg") {
      convertedWeight = Math.round(inputs.weight * 0.45359237);
    } else {
      convertedWeight = Math.round(inputs.weight * 2.20462262);
    }
    onChange({
      ...inputs,
      unit: newUnit,
      weight: convertedWeight,
    });
  };

  const isSenior = inputs.age >= 65;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft transition-all duration-200"
      aria-label="Protein intake calculation parameters"
    >
      <div className="flex items-center justify-between pb-5 border-b border-border/60 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <h2 className="text-xl font-bold text-foreground calculator-font">
            Your Body & Goal Details
          </h2>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
          Step 1 of 2
        </span>
      </div>

      <div className="space-y-6">
        {/* Weight with Unit Toggle */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label htmlFor="weight-input" className="text-sm font-semibold text-foreground">
              Body Weight <span className="text-primary">*</span>
            </Label>
            <div className="inline-flex rounded-lg p-1 bg-muted border border-border/60">
              <button
                type="button"
                id="unit-lbs"
                onClick={() => handleUnitToggle("lb")}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  inputs.unit === "lb"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Pounds (lbs)
              </button>
              <button
                type="button"
                id="unit-kg"
                onClick={() => handleUnitToggle("kg")}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  inputs.unit === "kg"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Kilograms (kg)
              </button>
            </div>
          </div>
          <div className="relative">
            <Input
              id="weight-input"
              type="number"
              min={30}
              max={600}
              value={inputs.weight || ""}
              onChange={(e) =>
                onChange({
                  ...inputs,
                  weight: Math.max(0, parseFloat(e.target.value) || 0),
                })
              }
              className="h-12 text-base font-semibold px-4 pr-14 rounded-xl border-border/80 focus-visible:ring-primary"
              placeholder={inputs.unit === "lb" ? "e.g. 175" : "e.g. 79"}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground uppercase">
              {inputs.unit}
            </span>
          </div>
        </div>

        {/* Age & Gender Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label htmlFor="age-input" className="text-sm font-semibold text-foreground">
                Age (years) <span className="text-primary">*</span>
              </Label>
              {isSenior && (
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                  65+ Protocol
                </span>
              )}
            </div>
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
              className="h-12 text-base font-semibold px-4 rounded-xl border-border/80 focus-visible:ring-primary"
              placeholder="e.g. 32"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Label htmlFor="gender-select" className="text-sm font-semibold text-foreground">
                Biological Sex <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" aria-label="Gender info">
                      <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs text-xs">
                    Biological sex affects relative lean mass distribution slightly, but daily nitrogen requirements per kg of lean mass remain consistent across both men and women.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Select
              value={inputs.gender}
              onValueChange={(val: Gender) =>
                onChange({ ...inputs, gender: val })
              }
            >
              <SelectTrigger id="gender-select" className="h-12 rounded-xl border-border/80">
                <SelectValue placeholder="Select sex" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unspecified">Prefer not to say</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Goal Dropdown */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label htmlFor="goal-select" className="text-sm font-semibold text-foreground">
              Primary Fitness & Health Goal <span className="text-primary">*</span>
            </Label>
            <span className="text-xs text-muted-foreground">ISSN Benchmarks</span>
          </div>
          <Select
            value={inputs.goal}
            onValueChange={(val: Goal) => onChange({ ...inputs, goal: val })}
          >
            <SelectTrigger id="goal-select" className="h-13 rounded-xl border-border/80">
              <SelectValue placeholder="Choose your goal" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(GOAL_RANGES).map(([key, info]) => (
                <SelectItem key={key} value={key} className="py-2.5">
                  <div className="flex flex-col text-left">
                    <span className="font-semibold text-sm text-foreground">
                      {info.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Target: {info.min} – {info.max} g/kg bodyweight
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {isSenior && (
            <p className="mt-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-500/10 p-2.5 rounded-lg flex items-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>
                <strong>Age 65+ Anabolic Resistance note:</strong> Research indicates older adults require 1.0 – 1.2 g/kg daily to maintain muscle mass and bone density, overriding lower sedentary recommendations.
              </span>
            </p>
          )}
        </div>

        {/* Activity Level Dropdown */}
        <div>
          <Label htmlFor="activity-select" className="text-sm font-semibold text-foreground block mb-2">
            Daily Activity Level
          </Label>
          <Select
            value={inputs.activityLevel}
            onValueChange={(val: ActivityLevel) =>
              onChange({ ...inputs, activityLevel: val })
            }
          >
            <SelectTrigger id="activity-select" className="h-13 rounded-xl border-border/80">
              <SelectValue placeholder="Select activity level" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(ACTIVITY_DESCRIPTIONS).map(([key, desc]) => (
                <SelectItem key={key} value={key} className="py-2.5">
                  <div className="flex flex-col text-left">
                    <span className="font-semibold text-sm text-foreground">
                      {desc.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {desc.subtitle}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Optional Body Fat Percentage */}
        <div className="pt-2 border-t border-border/60">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="bodyfat-input" className="text-sm font-semibold text-foreground">
                Body Fat % <span className="text-muted-foreground text-xs font-normal">(Optional for Lean Mass Precision)</span>
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" aria-label="Body fat precision information">
                      <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs text-xs">
                    When provided, protein is calculated against Lean Body Mass (LBM) rather than gross scale weight. This prevents overshooting protein needs for higher body fat percentages and matches sports science best practices.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {inputs.bodyFatPercentage && inputs.bodyFatPercentage > 0 ? (
              <button
                type="button"
                onClick={() => onChange({ ...inputs, bodyFatPercentage: undefined })}
                className="text-xs text-primary hover:underline"
              >
                Clear
              </button>
            ) : null}
          </div>
          <div className="relative">
            <Input
              id="bodyfat-input"
              type="number"
              min={4}
              max={65}
              step="0.5"
              value={inputs.bodyFatPercentage ?? ""}
              onChange={(e) => {
                const val = e.target.value === "" ? undefined : parseFloat(e.target.value);
                onChange({
                  ...inputs,
                  bodyFatPercentage: val !== undefined && !isNaN(val) ? val : undefined,
                });
              }}
              className="h-12 text-base font-semibold px-4 pr-10 rounded-xl border-border/80 focus-visible:ring-primary"
              placeholder="e.g. 18 (leave empty for standard estimate)"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
              %
            </span>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Optional. Recommended for bodybuilders, athletes, or if your BMI is in the overweight/obese tier.
          </p>
        </div>
      </div>
    </form>
  );
};
