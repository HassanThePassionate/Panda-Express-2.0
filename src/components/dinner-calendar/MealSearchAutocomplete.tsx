"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, Utensils, Flame, Dumbbell, X } from "lucide-react";
import { allDinnerDishes, DinnerDish } from "@/data/dinner-calendar-data";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface MealSearchAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  onSelectDish: (dish: DinnerDish) => void;
  activePreset?: string;
  placeholder?: string;
  id?: string;
}

export const MealSearchAutocomplete: React.FC<MealSearchAutocompleteProps> = ({
  value,
  onChange,
  onSelectDish,
  activePreset,
  placeholder = "Type or search dish name...",
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter dishes based on search query and optional diet goal preset
  const filteredDishes = allDinnerDishes.filter((dish) => {
    const matchesQuery = dish.name.toLowerCase().includes(value.toLowerCase());
    
    if (!matchesQuery) return false;

    if (activePreset === "High Protein" && !dish.isHighProtein) {
      return false;
    }
    if (activePreset === "Low Carb" && !dish.isLowCarb) {
      return false;
    }
    if (activePreset === "Under 1800 kcal/day" && !dish.isUnder500Cal) {
      return false;
    }

    return true;
  }).slice(0, 8); // Top 8 results

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div className="relative flex items-center">
        <Search className="absolute left-2.5 h-3.5 w-3.5 text-muted-foreground pointer-events-none shrink-0" />
        <Input
          id={id}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          title={value}
          className="pl-8 pr-7 text-xs font-semibold focus-visible:ring-primary h-9 bg-background/80 hover:bg-background border-border/80 rounded-lg transition-colors truncate"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setIsOpen(false);
            }}
            className="absolute right-2 text-muted-foreground hover:text-foreground p-0.5 rounded-full hover:bg-muted"
            title="Clear text"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {isOpen && filteredDishes.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-1 max-h-64 overflow-y-auto rounded-lg border border-border bg-popover p-1.5 shadow-xl text-popover-foreground text-xs animate-in fade-in-50 slide-in-from-top-1">
          <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            Nutrition Database Suggestions
          </div>
          {filteredDishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => {
                onSelectDish(dish);
                setIsOpen(false);
              }}
              className="w-full text-left px-2.5 py-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-between gap-2 group"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Utensils className="h-3.5 w-3.5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span className="truncate font-medium text-foreground text-xs">{dish.name}</span>
                {dish.isPandaExpress && (
                  <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-primary/30 text-primary shrink-0">
                    Panda Express
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0 text-[11px] text-muted-foreground font-mono">
                <span className="flex items-center gap-0.5 text-amber-600 font-semibold">
                  <Flame className="h-3 w-3" />
                  {dish.calories}
                </span>
                <span className="flex items-center gap-0.5 text-emerald-600 font-semibold">
                  <Dumbbell className="h-3 w-3" />
                  {dish.protein}g
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
