"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Flame, Dumbbell, ArrowUp, ArrowDown, Edit3, Check, Sparkles, Tag, Trash2 } from "lucide-react";
import { DayPlan, DinnerDish } from "@/data/dinner-calendar-data";
import { MealSearchAutocomplete } from "./MealSearchAutocomplete";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

interface DayCardProps {
  day: DayPlan;
  activePreset?: string;
  onUpdateDay: (updated: DayPlan) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
}

export const DayCard: React.FC<DayCardProps> = ({
  day,
  activePreset,
  onUpdateDay,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: day.id });

  const [isEditingMacros, setIsEditingMacros] = useState(false);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : 1,
  };

  const handleSelectDish = (dish: DinnerDish) => {
    onUpdateDay({
      ...day,
      dishName: dish.name,
      calories: dish.calories,
      protein: dish.protein,
      carbs: dish.carbs,
      fat: dish.fat,
      selectedDishId: dish.id,
    });
  };

  const handleClearDay = () => {
    onUpdateDay({
      ...day,
      dishName: "",
      note: "",
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      selectedDishId: undefined,
    });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-xl border border-border/80 bg-card p-3.5 shadow-xs transition-all hover:shadow-md hover:border-primary/40 flex flex-col justify-between space-y-3 ${
        isDragging ? "ring-2 ring-primary border-primary shadow-xl scale-[1.02]" : ""
      }`}
    >
      {/* Top Day Header Bar */}
      <div>
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-border/60">
          <div className="flex items-center gap-2">
            {/* Drag handle for desktop & touch */}
            <button
              type="button"
              {...attributes}
              {...listeners}
              className="p-1 text-muted-foreground/60 hover:text-foreground cursor-grab active:cursor-grabbing rounded touch-none hover:bg-muted transition-colors"
              title="Drag to reorder day"
              aria-label={`Drag ${day.dayName}`}
            >
              <GripVertical className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 text-primary font-bold text-xs calculator-font tracking-wide">
              {day.dayName}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {/* Clear Meal Button */}
            {(day.dishName || day.calories > 0) && (
              <button
                type="button"
                onClick={handleClearDay}
                className="p-1 text-muted-foreground/60 hover:text-destructive rounded hover:bg-destructive/10 transition-colors"
                title="Clear this day's meal"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Mobile touch quick reorder fallback buttons */}
            <div className="flex items-center gap-0.5 sm:hidden">
              {!isFirst && onMoveUp && (
                <button
                  type="button"
                  onClick={onMoveUp}
                  className="p-1 text-muted-foreground hover:text-foreground rounded hover:bg-muted"
                  title="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              )}
              {!isLast && onMoveDown && (
                <button
                  type="button"
                  onClick={onMoveDown}
                  className="p-1 text-muted-foreground hover:text-foreground rounded hover:bg-muted"
                  title="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dish Name Field / Autocomplete */}
        <div className="space-y-2">
          <div>
            <label className="sr-only" htmlFor={`dish-input-${day.id}`}>
              {day.dayName} Dinner Dish
            </label>
            <MealSearchAutocomplete
              id={`dish-input-${day.id}`}
              value={day.dishName}
              onChange={(val) => onUpdateDay({ ...day, dishName: val })}
              onSelectDish={handleSelectDish}
              activePreset={activePreset}
              placeholder={`Plan ${day.dayName}'s dinner...`}
            />
          </div>

          {/* Short Note Field */}
          <div className="relative flex items-center">
            <Tag className="absolute left-2.5 h-3 w-3 text-muted-foreground/60 pointer-events-none" />
            <label className="sr-only" htmlFor={`note-input-${day.id}`}>
              {day.dayName} Note
            </label>
            <Input
              id={`note-input-${day.id}`}
              type="text"
              value={day.note}
              onChange={(e) => onUpdateDay({ ...day, note: e.target.value })}
              placeholder="Note (e.g., Leftovers, 15-min quick meal)..."
              title={day.note}
              className="pl-7 h-7 text-[11px] text-muted-foreground bg-muted/30 focus-visible:ring-primary/40 rounded-md border-border/60 truncate"
            />
          </div>
        </div>
      </div>

      {/* Nutrition Badges & Manual Edit */}
      <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-1 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge variant="secondary" className="bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-[11px] gap-1 px-2 py-0.5">
            <Flame className="h-3 w-3 shrink-0 text-amber-600" />
            <span>{day.calories} kcal</span>
          </Badge>

          <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-[11px] gap-1 px-2 py-0.5">
            <Dumbbell className="h-3 w-3 shrink-0 text-emerald-600" />
            <span>{day.protein}g protein</span>
          </Badge>
        </div>

        {/* Manual Macro Adjustment Popover */}
        <Popover open={isEditingMacros} onOpenChange={setIsEditingMacros}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground shrink-0">
              <Edit3 className="h-3.5 w-3.5" />
              <span className="sr-only">Edit nutrition for {day.dayName}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-3" align="end">
            <div className="space-y-3">
              <h4 className="font-semibold text-xs text-foreground flex items-center gap-1.5 calculator-font">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Custom Nutrition ({day.shortDay})
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <Label htmlFor={`cal-${day.id}`} className="text-[11px]">Calories (kcal)</Label>
                  <Input
                    id={`cal-${day.id}`}
                    type="number"
                    value={day.calories || 0}
                    onChange={(e) => onUpdateDay({ ...day, calories: Math.max(0, parseInt(e.target.value) || 0) })}
                    className="h-7 text-xs mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor={`prot-${day.id}`} className="text-[11px]">Protein (g)</Label>
                  <Input
                    id={`prot-${day.id}`}
                    type="number"
                    value={day.protein || 0}
                    onChange={(e) => onUpdateDay({ ...day, protein: Math.max(0, parseInt(e.target.value) || 0) })}
                    className="h-7 text-xs mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor={`carbs-${day.id}`} className="text-[11px]">Carbs (g)</Label>
                  <Input
                    id={`carbs-${day.id}`}
                    type="number"
                    value={day.carbs || 0}
                    onChange={(e) => onUpdateDay({ ...day, carbs: Math.max(0, parseInt(e.target.value) || 0) })}
                    className="h-7 text-xs mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor={`fat-${day.id}`} className="text-[11px]">Fat (g)</Label>
                  <Input
                    id={`fat-${day.id}`}
                    type="number"
                    value={day.fat || 0}
                    onChange={(e) => onUpdateDay({ ...day, fat: Math.max(0, parseInt(e.target.value) || 0) })}
                    className="h-7 text-xs mt-1"
                  />
                </div>
              </div>
              <Button size="sm" className="w-full h-7 text-xs" onClick={() => setIsEditingMacros(false)}>
                <Check className="h-3 w-3 mr-1" /> Done
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
