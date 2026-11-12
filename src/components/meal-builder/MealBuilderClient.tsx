"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { SearchBar } from "@/components/calculator/SearchBar";
import { AllergenFilter } from "@/components/calculator/AllergenFilter";
import { MealFormatPicker } from "@/components/meal-builder/MealFormatPicker";
import { TrayItemPicker } from "@/components/meal-builder/TrayItemPicker";
import { TrayNutritionSummary } from "@/components/meal-builder/TrayNutritionSummary";
import { useMenuData } from "@/hooks/useMenuData";
import { Allergen } from "@/data/menuData";
import {
  getMealFormat,
  MealFormatId,
  MEAL_FORMATS,
  trimItemMap,
} from "@/lib/nutrition/mealFormats";
import { filterEntrees, filterSides } from "@/lib/nutrition/menuFilters";
import { mergeItemMaps, totalItemCount } from "@/lib/nutrition/sumMealNutrition";
import Link from "next/link";
import { ShoppingBag, ChevronUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function MealBuilderClient() {
  const [format, setFormat] = useState<MealFormatId>("plate");
  const [search, setSearch] = useState("");
  const [excludedAllergens, setExcludedAllergens] = useState<Allergen[]>([]);
  const [sides, setSides] = useState<Map<string, number>>(new Map());
  const [entrees, setEntrees] = useState<Map<string, number>>(new Map());

  const { menuItems, filterByAllergens } = useMenuData();
  const formatInfo = getMealFormat(format);

  const handleFormatChange = useCallback((newFormat: MealFormatId) => {
    const info = getMealFormat(newFormat);
    setFormat(newFormat);
    setSides((prev) => trimItemMap(prev, info.maxSides));
    setEntrees((prev) => trimItemMap(prev, info.maxEntrees));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("format");
    const match = MEAL_FORMATS.find((item) => item.id === requested);
    if (match) {
      handleFormatChange(match.id);
    }
  }, [handleFormatChange]);

  const filteredSides = useMemo(() => {
    let items = filterSides(menuItems);
    if (search) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    return filterByAllergens(items, excludedAllergens);
  }, [menuItems, search, excludedAllergens, filterByAllergens]);

  const filteredEntrees = useMemo(() => {
    let items = filterEntrees(menuItems);
    if (search) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    return filterByAllergens(items, excludedAllergens);
  }, [menuItems, search, excludedAllergens, filterByAllergens]);

  const sidesTotal = totalItemCount(sides);
  const entreesTotal = totalItemCount(entrees);

  const handleAddSide = (item: { id: string }) => {
    if (sidesTotal >= formatInfo.maxSides) return;
    setSides((prev) => {
      const next = new Map(prev);
      next.set(item.id, (next.get(item.id) ?? 0) + 1);
      return next;
    });
  };

  const handleAddEntree = (item: { id: string }) => {
    if (entreesTotal >= formatInfo.maxEntrees) return;
    setEntrees((prev) => {
      const next = new Map(prev);
      next.set(item.id, (next.get(item.id) ?? 0) + 1);
      return next;
    });
  };

  const handleRemoveSide = (itemId: string) => {
    setSides((prev) => {
      const next = new Map(prev);
      const current = next.get(itemId) ?? 0;
      if (current <= 1) next.delete(itemId);
      else next.set(itemId, current - 1);
      return next;
    });
  };

  const handleRemoveEntree = (itemId: string) => {
    setEntrees((prev) => {
      const next = new Map(prev);
      const current = next.get(itemId) ?? 0;
      if (current <= 1) next.delete(itemId);
      else next.set(itemId, current - 1);
      return next;
    });
  };

  const handleClearAll = () => {
    setSides(new Map());
    setEntrees(new Map());
  };

  const allItems = mergeItemMaps(sides, entrees);
  const totalItems = totalItemCount(allItems);
  const totalCalories = useMemo(() => {
    return Array.from(allItems.entries()).reduce((acc, [id, qty]) => {
      const item = menuItems.find((m) => m.id === id);
      return acc + (item ? item.calories * qty : 0);
    }, 0);
  }, [allItems, menuItems]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 min-w-0 w-full">
        <div className="lg:col-span-2 space-y-4 md:space-y-6 min-w-0 w-full">
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-5 space-y-4">
            <MealFormatPicker selected={format} onChange={handleFormatChange} />
          </div>

          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-5 space-y-4">
            <SearchBar value={search} onChange={setSearch} />
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <AllergenFilter
                excluded={excludedAllergens}
                onChange={setExcludedAllergens}
              />
              <div className="h-6 w-px bg-border hidden sm:block" />
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setExcludedAllergens([]);
                }}
                className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors calculator-font whitespace-nowrap"
              >
                Clear filters
              </button>
            </div>
            <p className="text-xs text-muted-foreground calculator-font flex items-start gap-1.5">
              <Shield className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
              <span>
                Filter items using available allergen information. Always{" "}
                <Link
                  href="/panda-express-allergen-menu"
                  className="text-primary hover:underline"
                >
                  verify allergens
                </Link>{" "}
                with the restaurant if you have a serious food allergy.
              </span>
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-5 space-y-6">
            <TrayItemPicker
              title="Sides"
              subtitle="Rice, noodles, super greens & more"
              items={filteredSides}
              selectedItems={sides}
              maxItems={formatInfo.maxSides}
              currentTotal={sidesTotal}
              onAdd={handleAddSide}
              onRemove={handleRemoveSide}
            />

            <div className="border-t border-border/40" />

            <TrayItemPicker
              title="Entrées"
              subtitle="Chicken, beef, seafood & vegetables"
              items={filteredEntrees}
              selectedItems={entrees}
              maxItems={formatInfo.maxEntrees}
              currentTotal={entreesTotal}
              onAdd={handleAddEntree}
              onRemove={handleRemoveEntree}
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 max-h-[calc(100vh-7rem)] overflow-y-auto custom-scrollbar">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2 calculator-font">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Your Complete Meal Nutrition
              </h3>
              <TrayNutritionSummary
                format={format}
                sides={sides}
                entrees={entrees}
                menuItems={menuItems}
                onClear={handleClearAll}
                onRemoveSide={handleRemoveSide}
                onRemoveEntree={handleRemoveEntree}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-background via-background to-transparent z-50 pb-safe">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              size="lg"
              className="w-full h-12 md:h-14 rounded-xl shadow-floating text-sm md:text-base font-semibold gap-2 md:gap-3 calculator-font"
            >
              <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                <ShoppingBag className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="truncate">View Meal Nutrition</span>
                {totalItems > 0 && (
                  <span className="px-2 md:px-2.5 py-0.5 bg-primary-foreground/20 rounded-full text-xs md:text-sm flex-shrink-0">
                    {totalItems} items
                  </span>
                )}
              </div>
              {totalItems > 0 && (
                <span className="font-bold text-sm md:text-base flex-shrink-0 ml-2">
                  {totalCalories} cal
                </span>
              )}
              <ChevronUp className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] md:h-[80vh] rounded-t-3xl">
            <SheetHeader className="pb-3 md:pb-4">
              <SheetTitle className="flex items-center gap-2 text-lg md:text-xl calculator-font">
                <ShoppingBag className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                Your Complete Meal Nutrition
              </SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto h-full pb-4 md:pb-8">
              <TrayNutritionSummary
                format={format}
                sides={sides}
                entrees={entrees}
                menuItems={menuItems}
                onClear={handleClearAll}
                onRemoveSide={handleRemoveSide}
                onRemoveEntree={handleRemoveEntree}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
