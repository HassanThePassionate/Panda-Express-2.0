"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalculationResult, CalculatorInputs } from "./types";
import {
  Sparkles,
  Share2,
  Check,
  CalendarDays,
  Utensils,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  BookmarkPlus,
  Layers,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";

interface ProteinResultCardProps {
  result: CalculationResult;
  inputs: CalculatorInputs;
  onToggleBase?: (base: "lean_mass" | "total_weight") => void;
}

export const ProteinResultCard: React.FC<ProteinResultCardProps> = ({
  result,
  inputs,
  onToggleBase,
}) => {
  const [copied, setCopied] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [savedToLog, setSavedToLog] = useState(false);

  const handleCopyShareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("weight", inputs.weight.toString());
      url.searchParams.set("unit", inputs.unit);
      url.searchParams.set("age", inputs.age.toString());
      url.searchParams.set("goal", inputs.goal);
      url.searchParams.set("activity", inputs.activityLevel);
      if (inputs.gender && inputs.gender !== "unspecified") {
        url.searchParams.set("gender", inputs.gender);
      }
      if (inputs.bodyFatPercentage) {
        url.searchParams.set("bodyfat", inputs.bodyFatPercentage.toString());
      }

      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      toast.success("Share link copied to clipboard!", {
        description: "Anyone opening this link will see your exact calculations.",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy link to clipboard.");
    }
  };

  const handleSaveToLogTeaser = () => {
    setSavedToLog(true);
    toast.info("Daily Protein Log (Phase 2)", {
      description:
        "Daily protein logging with meal tracking is rolling out soon. Your target has been noted for this session!",
    });
    setTimeout(() => setSavedToLog(false), 3000);
  };

  return (
    <div
      className="bg-card rounded-2xl border border-primary/20 p-6 md:p-8 shadow-soft relative overflow-hidden transition-all duration-300"
      aria-live="polite"
    >
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-44 h-44 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

      {/* Header with Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/60 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Your Daily Protein Target
            </h2>
            <p className="text-xs text-muted-foreground">
              Based on {result.minGramPerKg} – {result.maxGramPerKg} g/kg bodyweight
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {result.isLeanMassAdjusted && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              Lean-Mass-Adjusted
            </span>
          )}
          {result.isSeniorOverride && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              Age 65+ ISSN Standard
            </span>
          )}
        </div>
      </div>

      {/* Main Gram Range Display */}
      <div className="text-center py-6 px-4 rounded-2xl bg-gradient-to-br from-primary/5 via-muted/40 to-background border border-border/60 mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
          Recommended Daily Target
        </span>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground calculator-font tracking-tight">
            {result.dailyMinGrams}g – {result.dailyMaxGrams}g
          </span>
        </div>
        <span className="text-sm font-semibold text-primary mt-1 inline-block">
          Average: ~{result.dailyAvgGrams} grams per day
        </span>

        {/* Per Meal Breakdown */}
        <div className="mt-5 pt-4 border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto text-left">
          <div className="bg-background/80 rounded-xl p-3 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium mb-1">
              <Utensils className="w-3.5 h-3.5 text-primary" />
              Per Meal (3–4 Meals)
            </div>
            <p className="text-lg font-bold text-foreground calculator-font">
              {result.perMealMinGrams}g – {result.perMealMaxGrams}g
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Distribute evenly to optimize muscle protein synthesis.
            </p>
          </div>

          <div className="bg-background/80 rounded-xl p-3 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
              Optimal Nitrogen Zone
            </div>
            <p className="text-lg font-bold text-foreground calculator-font">
              {Math.round(result.dailyMinGrams * 4)} – {Math.round(result.dailyMaxGrams * 4)} kcal
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Daily calories derived from dietary protein (4 kcal/g).
            </p>
          </div>
        </div>
      </div>

      {/* Why This Range Explanation */}
      <div className="bg-muted/30 rounded-xl p-4 border border-border/60 mb-6">
        <div className="flex items-start gap-2.5">
          <div className="p-1 rounded-md bg-primary/10 text-primary mt-0.5">
            <HelpCircle className="w-4 h-4 shrink-0" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground mb-1">
              Scientific Rationale For This Range
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {result.whyExplanation}
            </p>
            {result.isLeanMassAdjusted && (
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-2 font-medium">
                * Based on estimated Lean Body Mass of {result.leanBodyMassKg} kg ({Math.round((result.leanBodyMassKg || 0) * 2.20462)} lbs). Calculating against lean tissue avoids overestimating targets for body composition goals.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Phase 2 Feature: Side-by-Side Lean Mass Comparison Toggle */}
      {result.isLeanMassAdjusted && (
        <div className="mb-6 p-4 rounded-xl border border-border/60 bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                Compare Lean Mass vs Total Bodyweight
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowComparison(!showComparison)}
              className="text-xs text-primary font-semibold hover:underline"
            >
              {showComparison ? "Hide Comparison" : "View Comparison"}
            </button>
          </div>

          {showComparison && (
            <div className="mt-4 pt-3 border-t border-border/60 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                {/* Lean Mass Option */}
                <div
                  onClick={() => onToggleBase?.("lean_mass")}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    result.activeCalculationBase === "lean_mass"
                      ? "bg-blue-500/15 border-blue-500 ring-2 ring-blue-500/20"
                      : "bg-muted/20 border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      Lean Mass (LBM)
                    </span>
                    {result.activeCalculationBase === "lean_mass" && (
                      <span className="text-[10px] font-extrabold bg-blue-500 text-white px-1.5 py-0.2 rounded">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-base font-bold text-foreground">
                    {result.leanMassMinGrams ?? result.dailyMinGrams}g – {result.leanMassMaxGrams ?? result.dailyMaxGrams}g
                  </p>
                  <p className="text-muted-foreground text-[11px] mt-1">
                    Targets active muscle tissue specifically.
                  </p>
                </div>

                {/* Total Weight Option */}
                <div
                  onClick={() => onToggleBase?.("total_weight")}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    result.activeCalculationBase === "total_weight"
                      ? "bg-primary/15 border-primary ring-2 ring-primary/20"
                      : "bg-muted/20 border-border/60 hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-foreground">
                      Total Bodyweight
                    </span>
                    {result.activeCalculationBase === "total_weight" && (
                      <span className="text-[10px] font-extrabold bg-primary text-primary-foreground px-1.5 py-0.2 rounded">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-base font-bold text-foreground">
                    {result.totalWeightMinGrams}g – {result.totalWeightMaxGrams}g
                  </p>
                  <p className="text-muted-foreground text-[11px] mt-1">
                    Standard scale weight calculation.
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-muted-foreground text-center">
                Click either card above to apply it to your daily targets and food equivalents.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons: Add to Dinner Planner, Share, Save */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <Link
          href={`/dinner-calendar-planner?preset=High%20Protein&target=${result.dailyAvgGrams}`}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all shadow-xs"
        >
          <CalendarDays className="w-4 h-4" />
          Add to Dinner Planner
        </Link>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border/80 bg-background hover:bg-muted text-foreground font-semibold text-sm transition-all"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              Link Copied!
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              Share My Result
            </>
          )}
        </button>
      </div>

      {/* Phase 2: Live Daily Protein Log Tracker Link */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
        <div className="flex items-center gap-2">
          <BookmarkPlus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-foreground font-medium">
            Track meals today against this {result.dailyAvgGrams}g target:
          </span>
        </div>
        <a
          href="#daily-protein-tracker"
          className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
        >
          Open Daily Log ↓
        </a>
      </div>

      {/* Disclaimer */}
      <p className="mt-5 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-1.5 border-t border-border/60 pt-4">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-muted-foreground" />
        <span>
          <strong>Disclaimer:</strong> This is a general estimate based on published sports nutrition research, not personalized medical advice. Individuals with pre-existing kidney disease or metabolic conditions should consult their nephrologist or registered dietitian before increasing dietary protein.
        </span>
      </p>
    </div>
  );
};
