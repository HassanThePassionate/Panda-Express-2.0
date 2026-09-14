"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Target, ArrowUpRight, Edit3, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProteinTargetProgressBarProps {
  currentProteinGrams: number;
}

export const ProteinTargetProgressBar: React.FC<ProteinTargetProgressBarProps> = ({
  currentProteinGrams,
}) => {
  const [dailyTarget, setDailyTarget] = useState<number>(140);
  const [isEditing, setIsEditing] = useState(false);
  const [tempTarget, setTempTarget] = useState<string>("140");
  const [hasStoredTarget, setHasStoredTarget] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("panda_saved_protein_result");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.dailyAvgGrams && !isNaN(parsed.dailyAvgGrams)) {
          const val = Math.round(parsed.dailyAvgGrams);
          setDailyTarget(val);
          setTempTarget(String(val));
          setHasStoredTarget(true);
          return;
        }
      }

      // Check custom manual override key
      const manual = localStorage.getItem("panda_custom_daily_protein_target");
      if (manual && !isNaN(Number(manual))) {
        const val = Number(manual);
        setDailyTarget(val);
        setTempTarget(String(val));
        setHasStoredTarget(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSaveTarget = () => {
    const val = parseInt(tempTarget, 10);
    if (!isNaN(val) && val > 20 && val < 500) {
      setDailyTarget(val);
      setIsEditing(false);
      try {
        localStorage.setItem("panda_custom_daily_protein_target", String(val));
      } catch {
        // ignore
      }
    }
  };

  const percentage = Math.min(100, Math.round((currentProteinGrams / dailyTarget) * 100));
  const remaining = Math.max(0, Math.round((dailyTarget - currentProteinGrams) * 10) / 10);

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        {/* Left Target Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Daily Protein Target Sync
              </span>
              {hasStoredTarget ? (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                  Synced
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold text-foreground">
                Target: {dailyTarget}g / day
              </span>

              {isEditing ? (
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={tempTarget}
                    onChange={(e) => setTempTarget(e.target.value)}
                    className="w-16 h-7 px-1.5 text-xs font-bold text-foreground border rounded bg-background"
                    min="30"
                    max="450"
                  />
                  <button
                    type="button"
                    onClick={handleSaveTarget}
                    className="p-1 text-emerald-600 hover:bg-emerald-500/10 rounded"
                    aria-label="Save target"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-0.5"
                  aria-label="Edit daily target"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Link to Calculator */}
        <Link
          href="/protein-intake-calculator"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <Sparkles className="w-3 h-3" />
          Calculate exact needs based on bodyweight
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Progress Bar Display */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="font-semibold text-foreground">
            Aapne <strong className="text-primary font-bold">{Math.round(currentProteinGrams * 10) / 10}g</strong> / {dailyTarget}g target consume kiya ({percentage}%)
          </span>
          <span className="text-muted-foreground font-medium">
            {remaining > 0 ? `${remaining}g remaining` : "Daily Goal Reached! 🎉"}
          </span>
        </div>

        <div className="h-3 w-full bg-muted rounded-full overflow-hidden p-0.5">
          <div
            style={{ width: `${percentage}%` }}
            className={cn(
              "h-full rounded-full transition-all duration-500",
              percentage >= 100
                ? "bg-emerald-500 shadow-sm"
                : "bg-primary"
            )}
          />
        </div>
      </div>
    </div>
  );
};
