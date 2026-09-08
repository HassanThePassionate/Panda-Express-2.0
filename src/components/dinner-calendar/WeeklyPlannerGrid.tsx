"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Calendar, Sparkles, Flame, Dumbbell, Users, Filter, Shuffle, RefreshCw } from "lucide-react";
import { DayPlan, StarterTemplate, STARTER_TEMPLATES, allDinnerDishes, DinnerDish } from "@/data/dinner-calendar-data";
import { DayCard } from "./DayCard";
import { GroceryListGenerator } from "./GroceryListGenerator";
import { ExportBar } from "./ExportBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const MON_DAYS: Omit<DayPlan, "dishName" | "note" | "calories" | "protein" | "carbs" | "fat">[] = [
  { id: "mon", dayName: "Monday", shortDay: "Mon" },
  { id: "tue", dayName: "Tuesday", shortDay: "Tue" },
  { id: "wed", dayName: "Wednesday", shortDay: "Wed" },
  { id: "thu", dayName: "Thursday", shortDay: "Thu" },
  { id: "fri", dayName: "Friday", shortDay: "Fri" },
  { id: "sat", dayName: "Saturday", shortDay: "Sat" },
  { id: "sun", dayName: "Sunday", shortDay: "Sun" },
];

const SUN_DAYS: Omit<DayPlan, "dishName" | "note" | "calories" | "protein" | "carbs" | "fat">[] = [
  { id: "sun", dayName: "Sunday", shortDay: "Sun" },
  { id: "mon", dayName: "Monday", shortDay: "Mon" },
  { id: "tue", dayName: "Tuesday", shortDay: "Tue" },
  { id: "wed", dayName: "Wednesday", shortDay: "Wed" },
  { id: "thu", dayName: "Thursday", shortDay: "Thu" },
  { id: "fri", dayName: "Friday", shortDay: "Fri" },
  { id: "sat", dayName: "Saturday", shortDay: "Sat" },
];

const createEmptyDays = (isSunStart: boolean): DayPlan[] => {
  const base = isSunStart ? SUN_DAYS : MON_DAYS;
  return base.map((b) => ({
    ...b,
    dishName: "",
    note: "",
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  }));
};

export const WeeklyPlannerGrid: React.FC = () => {
  const searchParams = useSearchParams();
  const [isSunStart, setIsSunStart] = useState<boolean>(false);
  const [servings, setServings] = useState<number>(2);
  const [activePreset, setActivePreset] = useState<string>("All");
  const [days, setDays] = useState<DayPlan[]>(() => createEmptyDays(false));
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const [proteinTarget, setProteinTarget] = useState<number | null>(null);

  // Sync protein target from Protein Intake Calculator if present
  useEffect(() => {
    if (!searchParams) return;
    const targetParam = searchParams.get("target");
    const presetParam = searchParams.get("preset");
    if (targetParam) {
      const parsed = parseInt(targetParam);
      if (!isNaN(parsed) && parsed > 0) {
        setProteinTarget(parsed);
        if (presetParam) {
          setActivePreset(presetParam);
        }
      }
    }
  }, [searchParams]);

  // Touch and pointer sensors for dnd-kit
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("panda_dinner_calendar_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.days && Array.isArray(parsed.days)) {
          setDays(parsed.days);
        }
        if (typeof parsed.isSunStart === "boolean") {
          setIsSunStart(parsed.isSunStart);
        }
        if (parsed.servings) {
          setServings(parsed.servings);
        }
        if (parsed.activePreset) {
          setActivePreset(parsed.activePreset);
        }
      } else {
        // Load default starter template "Budget Week" for immediate delight
        loadTemplate("budget-week");
      }
    } catch (e) {
      console.error("Error restoring dinner calendar from localStorage", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save state to localStorage whenever days, start day, or servings change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(
        "panda_dinner_calendar_v2",
        JSON.stringify({ days, isSunStart, servings, activePreset })
      );
    } catch (e) {
      console.error("Error saving to localStorage", e);
    }
  }, [days, isSunStart, servings, activePreset, isHydrated]);

  // Handle Drag & Drop reorder
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setDays((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Mobile move up / down helpers
  const handleMoveDay = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= days.length) return;
    setDays((items) => arrayMove(items, index, targetIndex));
  };

  // Update a single day card
  const handleUpdateDay = (updatedDay: DayPlan) => {
    setDays((prev) => prev.map((d) => (d.id === updatedDay.id ? updatedDay : d)));
  };

  // Toggle Mon vs Sun start
  const handleToggleStartDay = (sunStart: boolean) => {
    setIsSunStart(sunStart);
    setDays((prev) => {
      const dayMap = new Map(prev.map((d) => [d.id, d]));
      const newBase = sunStart ? SUN_DAYS : MON_DAYS;
      return newBase.map((b) => {
        const existing = dayMap.get(b.id);
        return existing
          ? { ...existing, dayName: b.dayName, shortDay: b.shortDay }
          : { ...b, dishName: "", note: "", calories: 0, protein: 0, carbs: 0, fat: 0 };
      });
    });
  };

  // Load starter template
  const loadTemplate = (templateId: string) => {
    const template = STARTER_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;

    setDays((prev) => {
      const templateDayMap = new Map(template.days.map((d) => [d.shortDay, d]));
      return prev.map((day) => {
        const tDay = templateDayMap.get(day.shortDay);
        if (tDay) {
          return {
            ...day,
            dishName: tDay.dishName,
            note: tDay.note,
            calories: tDay.calories,
            protein: tDay.protein,
            carbs: tDay.carbs,
            fat: tDay.fat,
          };
        }
        return day;
      });
    });
    toast.success(`Loaded template: ${template.name}`);
  };

  // Surprise Me - random fill
  const handleSurpriseMe = () => {
    const shuffled = [...allDinnerDishes].sort(() => 0.5 - Math.random());
    setDays((prev) =>
      prev.map((day, idx) => {
        const randomDish = shuffled[idx % shuffled.length];
        return {
          ...day,
          dishName: randomDish.name,
          note: randomDish.isPandaExpress ? "Panda Express favorites" : "Home cooked dish",
          calories: randomDish.calories,
          protein: randomDish.protein,
          carbs: randomDish.carbs,
          fat: randomDish.fat,
          selectedDishId: randomDish.id,
        };
      })
    );
    toast.success("Randomized week's dinner menu!");
  };

  // Reset Grid
  const handleReset = () => {
    setDays(createEmptyDays(isSunStart));
    toast.info("Cleared weekly dinner planner.");
  };

  // Weekly Totals calculation
  const totalCalories = days.reduce((sum, d) => sum + (d.calories || 0), 0);
  const avgDailyCalories = Math.round(totalCalories / 7);
  const totalProtein = days.reduce((sum, d) => sum + (d.protein || 0), 0);
  const totalCarbs = days.reduce((sum, d) => sum + (d.carbs || 0), 0);
  const totalFat = days.reduce((sum, d) => sum + (d.fat || 0), 0);

  return (
    <div id="weekly-planner-container" className="space-y-6">
      {/* Phase 2: Protein Target Synced Banner */}
      {proteinTarget && (
        <div className="rounded-xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 via-primary/10 to-emerald-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              🎯
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-foreground calculator-font">
                  Synced Protein Target: {proteinTarget}g / day
                </span>
                <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30 font-bold">
                  From Calculator
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Weekly Dinners Target: <strong>{proteinTarget * 7}g</strong> | Currently Planned: <strong>{totalProtein}g</strong> ({Math.min(100, Math.round((totalProtein / (proteinTarget * 7)) * 100))}% of week)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                loadTemplate("high-protein");
                toast.success("Loaded High Protein starter template!");
              }}
              className="text-xs h-8 rounded-lg bg-background/80"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-emerald-600" />
              Auto-Fill High Protein Week
            </Button>
            <button
              type="button"
              onClick={() => setProteinTarget(null)}
              className="text-xs text-muted-foreground hover:text-foreground px-2 py-1"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Top Planner Controls Toolbar */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-4 no-print">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Start Day Toggle & Presets */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Monday vs Sunday Start */}
            <div className="inline-flex rounded-lg border border-border bg-muted p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => handleToggleStartDay(false)}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  !isSunStart ? "bg-background text-foreground shadow-sm font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Mon Start
              </button>
              <button
                type="button"
                onClick={() => handleToggleStartDay(true)}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  isSunStart ? "bg-background text-foreground shadow-sm font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sun Start
              </button>
            </div>

            {/* Diet Goal Presets */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                <Filter className="h-3.5 w-3.5" /> Goal:
              </span>
              {["All", "High Protein", "Low Carb", "Under 1800 kcal/day"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setActivePreset(preset)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    activePreset === preset
                      ? "bg-primary text-primary-foreground border-primary font-semibold shadow-xs"
                      : "bg-background text-muted-foreground border-border hover:border-muted-foreground"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Right Action Controls: Templates, Servings, Surprise Me */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Servings Adjuster */}
            <div className="flex items-center gap-1 text-xs">
              <Users className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium text-foreground">Servings:</span>
              <Select value={String(servings)} onValueChange={(v) => setServings(Number(v))}>
                <SelectTrigger className="w-16 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <SelectItem key={num} value={String(num)}>
                      {num} {num === 1 ? "person" : "people"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Starter Template Selector */}
            <Select onValueChange={loadTemplate}>
              <SelectTrigger className="w-44 h-8 text-xs font-medium">
                <SelectValue placeholder="Starter Templates..." />
              </SelectTrigger>
              <SelectContent>
                {STARTER_TEMPLATES.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Surprise Me Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleSurpriseMe}
              className="h-8 text-xs gap-1 text-primary border-primary/30 hover:bg-primary/10"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Surprise Me!
            </Button>
          </div>
        </div>
      </div>

      {/* 7-Day Interactive Grid */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={days.map((d) => d.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-7 gap-4">
            {days.map((day, idx) => (
              <DayCard
                key={day.id}
                day={day}
                activePreset={activePreset}
                onUpdateDay={handleUpdateDay}
                onMoveUp={() => handleMoveDay(idx, "up")}
                onMoveDown={() => handleMoveDay(idx, "down")}
                isFirst={idx === 0}
                isLast={idx === days.length - 1}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Live Calculated Weekly Summary Banner */}
      <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-background p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-foreground calculator-font">
              Weekly Nutrition Totals ({servings} Servings)
            </h3>
            <p className="text-xs text-muted-foreground">
              Calculated sum of planned dinner meals across the week.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap text-xs">
          <div className="text-center px-3 py-1.5 rounded-lg bg-background border border-border">
            <span className="text-muted-foreground block text-[10px] uppercase tracking-wider font-semibold">Total Cal</span>
            <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">{totalCalories} kcal</span>
          </div>

          <div className="text-center px-3 py-1.5 rounded-lg bg-background border border-border">
            <span className="text-muted-foreground block text-[10px] uppercase tracking-wider font-semibold">Daily Avg</span>
            <span className="font-bold text-foreground text-sm">{avgDailyCalories} kcal/day</span>
          </div>

          <div className="text-center px-3 py-1.5 rounded-lg bg-background border border-border">
            <span className="text-muted-foreground block text-[10px] uppercase tracking-wider font-semibold">Total Protein</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">{totalProtein}g</span>
          </div>

          <div className="text-center px-3 py-1.5 rounded-lg bg-background border border-border">
            <span className="text-muted-foreground block text-[10px] uppercase tracking-wider font-semibold">Carbs / Fat</span>
            <span className="font-bold text-foreground text-sm">{totalCarbs}g / {totalFat}g</span>
          </div>
        </div>
      </div>

      {/* Grocery List Auto-Generator */}
      <GroceryListGenerator days={days} servings={servings} />

      {/* Export & Sharing Bar */}
      <ExportBar days={days} servings={servings} onReset={handleReset} />
    </div>
  );
};
