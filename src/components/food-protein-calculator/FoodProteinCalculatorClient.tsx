"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { FoodItem, MealLogItem, MealTotals, UnitType } from "./types";
import {
  FOOD_DATABASE,
  getFoodById,
  calculateMacrosForFood,
} from "./foodDatabase";
import { FoodSearchInput } from "./FoodSearchInput";
import { QuantityUnitSelector } from "./QuantityUnitSelector";
import { FoodOutputCard } from "./FoodOutputCard";
import { MealRunningList } from "./MealRunningList";
import { ProteinTargetProgressBar } from "./ProteinTargetProgressBar";
import { FoodComparisonMode } from "./FoodComparisonMode";
import { TopProteinGrid } from "./TopProteinGrid";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Calculator, ArrowRightLeft, Award } from "lucide-react";

export const FoodProteinCalculatorClient: React.FC = () => {
  const searchParams = useSearchParams();

  // Selected food item (default: Cooked Chicken Breast)
  const [selectedFood, setSelectedFood] = useState<FoodItem>(() => {
    const foodParam = searchParams?.get("food");
    if (foodParam) {
      const match = getFoodById(foodParam);
      if (match) return match;
    }
    return getFoodById("cooked-chicken-breast") || FOOD_DATABASE[0];
  });

  // Quantity & Unit
  const [quantity, setQuantity] = useState<number>(selectedFood.defaultQuantity);
  const [unit, setUnit] = useState<UnitType>(selectedFood.defaultUnit);
  const [isJustAdded, setIsJustAdded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Running meal log
  const [mealItems, setMealItems] = useState<MealLogItem[]>([]);

  // Update quantity/unit whenever selected food changes
  const handleSelectFood = useCallback((food: FoodItem) => {
    setSelectedFood(food);
    setQuantity(food.defaultQuantity);
    setUnit(food.defaultUnit);
  }, []);

  const handleSelectPreset = (qty: number, u: UnitType) => {
    setQuantity(qty);
    setUnit(u);
  };

  // Live macros for active item
  const currentMacros = useMemo(() => {
    return calculateMacrosForFood(selectedFood, quantity, unit);
  }, [selectedFood, quantity, unit]);

  // Restore meal items from URL param or localStorage on initial render
  useEffect(() => {
    try {
      const mealParam = searchParams?.get("meal");
      if (mealParam) {
        // Format: foodId:qty:unit,foodId:qty:unit
        const parts = mealParam.split(",");
        const restored: MealLogItem[] = [];

        parts.forEach((part, index) => {
          const [foodId, qStr, uStr] = part.split(":");
          const food = getFoodById(foodId);
          if (food) {
            const q = parseFloat(qStr) || food.defaultQuantity;
            const u = (uStr as UnitType) || food.defaultUnit;
            const macros = calculateMacrosForFood(food, q, u);
            restored.push({
              uid: `${food.id}-${Date.now()}-${index}`,
              food,
              quantity: q,
              unit: u,
              grams: macros.grams,
              protein: macros.protein,
              calories: macros.calories,
              carbs: macros.carbs,
              fat: macros.fat,
            });
          }
        });

        if (restored.length > 0) {
          setMealItems(restored);
          return;
        }
      }

      // If no URL param, try loading from localStorage
      const cached = localStorage.getItem("panda_food_calculator_meal");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid: MealLogItem[] = [];
          parsed.forEach((p, idx) => {
            const food = getFoodById(p.foodId);
            if (food) {
              const q = Number(p.quantity) || 1;
              const u = (p.unit as UnitType) || food.defaultUnit;
              const macros = calculateMacrosForFood(food, q, u);
              valid.push({
                uid: `${food.id}-${Date.now()}-${idx}`,
                food,
                quantity: q,
                unit: u,
                grams: macros.grams,
                protein: macros.protein,
                calories: macros.calories,
                carbs: macros.carbs,
                fat: macros.fat,
              });
            }
          });
          if (valid.length > 0) {
            setMealItems(valid);
          }
        }
      }
    } catch {
      // ignore
    }
  }, [searchParams]);

  // Persist meal items to localStorage
  useEffect(() => {
    try {
      if (mealItems.length > 0) {
        const data = mealItems.map((item) => ({
          foodId: item.food.id,
          quantity: item.quantity,
          unit: item.unit,
        }));
        localStorage.setItem("panda_food_calculator_meal", JSON.stringify(data));
      } else {
        localStorage.removeItem("panda_food_calculator_meal");
      }
    } catch {
      // ignore
    }
  }, [mealItems]);

  // Add active food to meal log
  const handleAddToMeal = () => {
    const newItem: MealLogItem = {
      uid: `${selectedFood.id}-${Date.now()}`,
      food: selectedFood,
      quantity,
      unit,
      grams: currentMacros.grams,
      protein: currentMacros.protein,
      calories: currentMacros.calories,
      carbs: currentMacros.carbs,
      fat: currentMacros.fat,
    };

    setMealItems((prev) => [...prev, newItem]);
    setIsJustAdded(true);
    setTimeout(() => setIsJustAdded(false), 1800);
  };

  // Update item quantity in running list
  const handleUpdateItemQuantity = (uid: string, newQty: number) => {
    setMealItems((prev) =>
      prev.map((item) => {
        if (item.uid !== uid) return item;
        const newMacros = calculateMacrosForFood(item.food, newQty, item.unit);
        return {
          ...item,
          quantity: newQty,
          grams: newMacros.grams,
          protein: newMacros.protein,
          calories: newMacros.calories,
          carbs: newMacros.carbs,
          fat: newMacros.fat,
        };
      })
    );
  };

  // Remove item from running list
  const handleRemoveItem = (uid: string) => {
    setMealItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  // Clear all items
  const handleClearAll = () => {
    setMealItems([]);
  };

  // Share meal URL
  const handleShareMeal = () => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    if (mealItems.length > 0) {
      const paramStr = mealItems
        .map((i) => `${i.food.id}:${i.quantity}:${i.unit}`)
        .join(",");
      url.searchParams.set("meal", paramStr);
    } else {
      url.searchParams.delete("meal");
    }

    navigator.clipboard.writeText(url.toString());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2200);
  };

  // Running totals across all meal items
  const mealTotals: MealTotals = useMemo(() => {
    return mealItems.reduce(
      (acc, item) => ({
        protein: Math.round((acc.protein + item.protein) * 10) / 10,
        calories: acc.calories + item.calories,
        carbs: Math.round((acc.carbs + item.carbs) * 10) / 10,
        fat: Math.round((acc.fat + item.fat) * 10) / 10,
        totalGrams: acc.totalGrams + item.grams,
      }),
      { protein: 0, calories: 0, carbs: 0, fat: 0, totalGrams: 0 }
    );
  }, [mealItems]);

  return (
    <div className="w-full space-y-8">
      {/* Daily Target Progress Bar */}
      <ProteinTargetProgressBar
        currentProteinGrams={mealItems.length > 0 ? mealTotals.protein : currentMacros.protein}
      />

      {/* Main Tabs: Calculator & Meal Builder / Compare / Top 20 */}
      <Tabs defaultValue="calculator" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto h-11 p-1 bg-muted/70 rounded-xl mb-6">
          <TabsTrigger
            value="calculator"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs"
          >
            <Calculator className="w-4 h-4 text-primary" />
            Food Calculator
          </TabsTrigger>
          <TabsTrigger
            value="comparison"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs"
          >
            <ArrowRightLeft className="w-4 h-4 text-primary" />
            Compare
          </TabsTrigger>
          <TabsTrigger
            value="top20"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold rounded-lg data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs"
          >
            <Award className="w-4 h-4 text-emerald-600" />
            Top 20 Foods
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Food Calculator & Meal Builder */}
        <TabsContent value="calculator" className="space-y-8 focus-visible:outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Search & Portion Controls (7 cols) */}
            <div className="lg:col-span-7 bg-card rounded-2xl border border-border p-5 sm:p-7 shadow-soft space-y-6">
              <FoodSearchInput
                selectedFood={selectedFood}
                onSelectFood={handleSelectFood}
              />

              <div className="pt-2 border-t border-border/60">
                <QuantityUnitSelector
                  food={selectedFood}
                  quantity={quantity}
                  unit={unit}
                  onQuantityChange={setQuantity}
                  onUnitChange={setUnit}
                  onSelectPreset={handleSelectPreset}
                />
              </div>
            </div>

            {/* Right Column: Output Card (5 cols) */}
            <div className="lg:col-span-5">
              <FoodOutputCard
                food={selectedFood}
                quantity={quantity}
                macros={currentMacros}
                onAddToMeal={handleAddToMeal}
                isJustAdded={isJustAdded}
              />
            </div>
          </div>

          {/* Running Meal List Section */}
          <MealRunningList
            items={mealItems}
            totals={mealTotals}
            onUpdateQuantity={handleUpdateItemQuantity}
            onRemoveItem={handleRemoveItem}
            onClearAll={handleClearAll}
            onShare={handleShareMeal}
            isCopied={isCopied}
          />
        </TabsContent>

        {/* Tab 2: Comparison Mode */}
        <TabsContent value="comparison" className="focus-visible:outline-none">
          <FoodComparisonMode />
        </TabsContent>

        {/* Tab 3: Top 20 Highest Protein Foods */}
        <TabsContent value="top20" className="focus-visible:outline-none">
          <TopProteinGrid onSelectFood={handleSelectFood} />
        </TabsContent>
      </Tabs>
    </div>
  );
};
