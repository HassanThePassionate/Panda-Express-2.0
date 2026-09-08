"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Calendar,
  Zap,
  TrendingUp,
  Apple,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LogEntry {
  id: string;
  name: string;
  proteinGrams: number;
  timestamp: string;
}

interface DailyProteinTrackerProps {
  targetGrams: number;
}

const QUICK_ADD_OPTIONS = [
  { name: "Herb Baked Chicken Breast", protein: 45, icon: "🍗" },
  { name: "Panda Orange Chicken", protein: 25, icon: "🥢" },
  { name: "Whey Protein Shake", protein: 25, icon: "🥤" },
  { name: "2 Whole Large Eggs", protein: 12, icon: "🍳" },
  { name: "String Bean Chicken Breast", protein: 12, icon: "🍲" },
  { name: "Lemon Herb Grilled Salmon", protein: 42, icon: "🐟" },
  { name: "Greek Yogurt Bowl", protein: 18, icon: "🥣" },
];

export const DailyProteinTracker: React.FC<DailyProteinTrackerProps> = ({
  targetGrams,
}) => {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [customName, setCustomName] = useState("");
  const [customProtein, setCustomProtein] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const saved = localStorage.getItem(`panda_protein_tracker_${todayKey}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setEntries(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load daily protein log", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save to localStorage whenever entries change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      localStorage.setItem(
        `panda_protein_tracker_${todayKey}`,
        JSON.stringify(entries)
      );
    } catch (e) {
      console.error("Failed to save daily protein log", e);
    }
  }, [entries, isHydrated]);

  const totalConsumed = entries.reduce(
    (sum, entry) => sum + (entry.proteinGrams || 0),
    0
  );
  const remaining = Math.max(0, targetGrams - totalConsumed);
  const percentComplete = Math.min(
    100,
    targetGrams > 0 ? Math.round((totalConsumed / targetGrams) * 100) : 0
  );

  const handleAddQuick = (name: string, protein: number) => {
    const newEntry: LogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      name,
      proteinGrams: protein,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setEntries((prev) => [newEntry, ...prev]);
    toast.success(`Logged +${protein}g protein!`, {
      description: `Added "${name}" to today's intake.`,
    });
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(customProtein);
    if (!customName.trim() || isNaN(p) || p <= 0) {
      toast.error("Please enter a valid meal name and protein amount.");
      return;
    }
    const newEntry: LogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      name: customName.trim(),
      proteinGrams: Math.round(p),
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setCustomName("");
    setCustomProtein("");
    toast.success(`Logged +${Math.round(p)}g protein!`);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleReset = () => {
    if (confirm("Reset today's logged meals?")) {
      setEntries([]);
      toast.info("Today's protein log reset.");
    }
  };

  return (
    <div
      id="daily-protein-tracker"
      className="mt-8 bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft scroll-mt-20"
      aria-label="Daily protein log tracker"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-border/60 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold text-foreground calculator-font">
              Daily Protein Log & Tracker
            </h2>
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              Live Tracker
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Track today&apos;s meals against your calculated <strong>{targetGrams}g</strong> daily goal. Data is saved privately in your browser.
          </p>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 self-start sm:self-auto transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Today
          </button>
        )}
      </div>

      {/* Progress Summary Card */}
      <div className="bg-gradient-to-br from-muted/40 via-card to-muted/20 border border-border/60 rounded-2xl p-5 mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <div>
            <span className="text-xs uppercase font-semibold tracking-wider text-muted-foreground block">
              Today&apos;s Progress
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-foreground calculator-font">
                {totalConsumed}g
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                / {targetGrams}g target
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-semibold text-muted-foreground block">
              {remaining > 0 ? `${remaining}g remaining` : "Goal Achieved!"}
            </span>
            <span
              className={`text-sm font-bold ${
                percentComplete >= 100
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-primary"
              }`}
            >
              {percentComplete}% Met
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-3.5 overflow-hidden p-0.5 border border-border/50">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              percentComplete >= 100
                ? "bg-emerald-500"
                : "bg-gradient-to-r from-primary via-primary/90 to-emerald-500"
            }`}
            style={{ width: `${percentComplete}%` }}
          />
        </div>

        {percentComplete >= 100 && (
          <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 p-2.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Congratulations! You have reached your target protein intake for today!
            </span>
          </div>
        )}
      </div>

      {/* Quick Add Presets */}
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-foreground block mb-2.5">
          Quick-Add High Protein Foods
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {QUICK_ADD_OPTIONS.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => handleAddQuick(item.name, item.protein)}
              className="flex items-center justify-between p-2.5 rounded-xl border border-border/70 bg-background hover:bg-muted/40 hover:border-primary/50 text-left transition-all group"
            >
              <div className="truncate pr-2">
                <span className="text-xs font-semibold text-foreground truncate block">
                  {item.icon} {item.name}
                </span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  +{item.protein}g protein
                </span>
              </div>
              <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Custom Meal Form */}
      <form
        onSubmit={handleAddCustom}
        className="bg-muted/20 border border-border/60 rounded-xl p-4 mb-6"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-foreground block mb-2">
          Log Custom Meal
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-7">
            <Input
              type="text"
              placeholder="Meal or item name (e.g. Turkey Wrap)"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="h-10 text-xs rounded-lg"
            />
          </div>
          <div className="sm:col-span-3">
            <div className="relative">
              <Input
                type="number"
                min={1}
                max={200}
                placeholder="Protein (g)"
                value={customProtein}
                onChange={(e) => setCustomProtein(e.target.value)}
                className="h-10 text-xs rounded-lg pr-7"
              />
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-bold">
                g
              </span>
            </div>
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              size="sm"
              className="w-full h-10 text-xs font-semibold rounded-lg"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </form>

      {/* Logged Meals List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-foreground">
            Logged Today ({entries.length} {entries.length === 1 ? "item" : "items"})
          </span>
          <span className="text-xs text-muted-foreground">
            Total: {totalConsumed}g
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-8 px-4 rounded-xl border border-dashed border-border/70 text-muted-foreground text-xs">
            <Apple className="w-6 h-6 mx-auto mb-2 opacity-50" />
            No meals logged yet today. Click any quick-add food above or log a custom meal to track your daily progress.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50 text-xs hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
                    ✓
                  </div>
                  <div>
                    <span className="font-semibold text-foreground block">
                      {entry.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {entry.timestamp}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-sm text-foreground calculator-font">
                    {entry.proteinGrams}g
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={`Delete ${entry.name}`}
                    className="text-muted-foreground hover:text-destructive p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
