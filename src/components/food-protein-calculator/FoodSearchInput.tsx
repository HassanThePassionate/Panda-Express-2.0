"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, X, Utensils, Sparkles, ChevronRight } from "lucide-react";
import { FoodCategory, FoodItem } from "./types";
import { searchFoods } from "./foodDatabase";
import { cn } from "@/lib/utils";

interface FoodSearchInputProps {
  selectedFood: FoodItem;
  onSelectFood: (food: FoodItem) => void;
}

const CATEGORY_TABS: Array<{ id: FoodCategory; label: string }> = [
  { id: "all", label: "All Foods" },
  { id: "meat_poultry", label: "Poultry & Meat" },
  { id: "seafood", label: "Fish & Seafood" },
  { id: "dairy_eggs", label: "Dairy & Eggs" },
  { id: "plant_protein", label: "Plant-Based" },
  { id: "grains_staples", label: "Grains & Staples" },
  { id: "panda_express", label: "Panda Express" },
];

export const FoodSearchInput: React.FC<FoodSearchInputProps> = ({
  selectedFood,
  onSelectFood,
}) => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FoodCategory>("all");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = searchFoods(query, activeCategory, 18);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (food: FoodItem) => {
    onSelectFood(food);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className="w-full space-y-3" ref={dropdownRef}>
      {/* Label and Helper */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="food-search-input"
          className="text-sm font-bold text-foreground flex items-center gap-1.5"
        >
          <Search className="w-4 h-4 text-primary" />
          <span>Search Any Food</span>
        </label>
        <span className="text-xs text-muted-foreground">
          Over 90+ whole foods & Panda Express items
        </span>
      </div>

      {/* Search Input Container */}
      <div className="relative">
        <div className="relative flex items-center">
          <input
            id="food-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={`Currently viewing: ${selectedFood.name}... Type to switch`}
            className="w-full h-12 pl-11 pr-10 rounded-xl border border-input bg-background/80 hover:bg-background focus:bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
            autoComplete="off"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />

          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted/60 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 mt-2 no-scrollbar">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setIsOpen(true);
              }}
              className={cn(
                "text-xs px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-all border",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-muted/40 text-muted-foreground border-border/50 hover:bg-muted hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Autocomplete Dropdown */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl border border-border bg-card/95 backdrop-blur-md shadow-xl max-h-80 overflow-y-auto divide-y divide-border/40 animate-in fade-in-50 slide-in-from-top-2 duration-150">
            {searchResults.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                <Utensils className="w-8 h-8 mx-auto mb-2 opacity-40 text-muted-foreground" />
                <p className="font-semibold text-foreground">No matching food found</p>
                <p className="text-xs mt-1">
                  Try searching for staples like "chicken", "egg", "rice", "tofu", "salmon", or "teriyaki"
                </p>
              </div>
            ) : (
              searchResults.map((food) => {
                const isSelected = selectedFood.id === food.id;
                return (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() => handleSelect(food)}
                    className={cn(
                      "w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-primary/5 transition-colors group",
                      isSelected && "bg-primary/10"
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {food.name}
                        </span>
                        {food.isPandaExpress ? (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            Panda
                          </span>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                        <span>{food.categoryLabel}</span>
                        <span>•</span>
                        <span>{food.caloriesPer100g} kcal/100g</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {food.proteinPer100g}g P / 100g
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Active Selected Food Card Pill */}
      <div className="p-3 rounded-xl bg-muted/40 border border-border/70 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Active Selection
            </span>
            <span className="text-xs text-muted-foreground">• {selectedFood.categoryLabel}</span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-foreground truncate mt-0.5">
            {selectedFood.name}
          </h3>
          {selectedFood.servingNote ? (
            <p className="text-xs text-muted-foreground truncate">{selectedFood.servingNote}</p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => {
            inputRef.current?.focus();
            setIsOpen(true);
          }}
          className="shrink-0 text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Change Food
        </button>
      </div>
    </div>
  );
};
