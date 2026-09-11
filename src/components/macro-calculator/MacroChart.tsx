"use client";

import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import { MacroCalories, MacroGrams, MacroPercentages } from "./types";

interface MacroChartProps {
  totalCalories: number;
  percentages: MacroPercentages;
  grams: MacroGrams;
  calories: MacroCalories;
}

const MACRO_COLORS = {
  protein: "#10b981", // Emerald
  carbs: "#f59e0b", // Amber
  fat: "#ef4444", // Rose/Red (or purple/indigo)
};

export const MacroChart: React.FC<MacroChartProps> = ({
  totalCalories,
  percentages,
  grams,
  calories,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData = [
    {
      name: "Protein",
      key: "protein",
      value: grams.protein * 4,
      grams: grams.protein,
      percentage: percentages.protein,
      calories: calories.protein,
      color: MACRO_COLORS.protein,
      bgLight: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
    {
      name: "Carbohydrates",
      key: "carbs",
      value: grams.carbs * 4,
      grams: grams.carbs,
      percentage: percentages.carbs,
      calories: calories.carbs,
      color: MACRO_COLORS.carbs,
      bgLight: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    {
      name: "Fat",
      key: "fat",
      value: grams.fat * 9,
      grams: grams.fat,
      percentage: percentages.fat,
      calories: calories.fat,
      color: MACRO_COLORS.fat,
      bgLight: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    },
  ];

  return (
    <div className="rounded-2xl bg-card border border-border/70 p-5 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-foreground calculator-font">
          Macronutrient Energy Distribution
        </h3>
        <span className="text-[11px] font-semibold text-muted-foreground">
          4 kcal/g Protein & Carbs • 9 kcal/g Fat
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Donut Chart */}
        <div className="md:col-span-6 relative flex items-center justify-center min-h-[220px]">
          {isMounted ? (
            <div className="w-full h-[220px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={600}
                    stroke="var(--background)"
                    strokeWidth={2}
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-popover text-popover-foreground rounded-lg p-2.5 shadow-md border border-border text-xs space-y-1">
                            <p className="font-bold flex items-center gap-1.5">
                              <span
                                className="w-2.5 h-2.5 rounded-full inline-block"
                                style={{ backgroundColor: data.color }}
                              />
                              {data.name}
                            </p>
                            <p className="text-muted-foreground">
                              {data.grams}g ({data.percentage}%) • {data.calories} kcal
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Total Calories Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Target
                </span>
                <span className="text-xl sm:text-2xl font-black text-foreground tracking-tight calculator-font">
                  {totalCalories.toLocaleString()}
                </span>
                <span className="text-[10px] text-muted-foreground font-semibold">
                  kcal / day
                </span>
              </div>
            </div>
          ) : (
            <div className="w-44 h-44 rounded-full border-8 border-muted animate-pulse flex items-center justify-center">
              <span className="text-xs text-muted-foreground font-semibold">Loading chart...</span>
            </div>
          )}
        </div>

        {/* Legend / Breakdown stats */}
        <div className="md:col-span-6 space-y-2.5">
          {chartData.map((macro) => (
            <div
              key={macro.name}
              className={`p-3 rounded-xl border transition-all ${macro.bgLight}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: macro.color }}
                  />
                  <span className="font-bold text-xs text-foreground">
                    {macro.name}
                  </span>
                </div>
                <span className="text-xs font-extrabold px-1.5 py-0.5 rounded bg-background/80 border border-border/60">
                  {macro.percentage}%
                </span>
              </div>
              <div className="flex items-baseline justify-between text-xs pt-1">
                <span className="text-base font-black text-foreground calculator-font">
                  {macro.grams}g
                </span>
                <span className="text-muted-foreground text-[11px] font-medium">
                  {macro.calories} kcal
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
