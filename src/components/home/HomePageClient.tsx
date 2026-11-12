"use client";

import { useState, useMemo, useEffect } from "react";
import { SearchBar } from "@/components/calculator/SearchBar";
import { CategoryFilter } from "@/components/calculator/CategoryFilter";
import { AllergenFilter } from "@/components/calculator/AllergenFilter";
import { MenuTable } from "@/components/calculator/MenuTable";
import { NutritionSummary } from "@/components/calculator/NutritionSummary";
import { useMenuData } from "@/hooks/useMenuData";
import { Category, Allergen, MenuItem } from "@/data/menuData";
import { ShoppingBag, ChevronUp, UtensilsCrossed, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Client-only: filters, menu table, meal summary, mobile sheet.
 */
type HomePageClientProps = {
  initialCategory?: Category;
};

export default function HomePageClient({ initialCategory = "All" }: HomePageClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>(initialCategory);
  const [excludedAllergens, setExcludedAllergens] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<Map<string, number>>(
    new Map(),
  );

  const { menuItems, getItemsByCategory, filterByAllergens } = useMenuData();

  const filteredItems = useMemo(() => {
    let items = getItemsByCategory(category);
    if (search) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    items = filterByAllergens(items, excludedAllergens);
    return items;
  }, [search, category, excludedAllergens, getItemsByCategory, filterByAllergens]);

  const handleAddItem = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const newMap = new Map(prev);
      const current = newMap.get(item.id) || 0;
      newMap.set(item.id, current + 1);
      return newMap;
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setSelectedItems((prev) => {
      const newMap = new Map(prev);
      const current = newMap.get(itemId) || 0;
      if (current <= 1) {
        newMap.delete(itemId);
      } else {
        newMap.set(itemId, current - 1);
      }
      return newMap;
    });
  };

  const handleClearAll = () => {
    setSelectedItems(new Map());
  };

  const totalItems = Array.from(selectedItems.values()).reduce((a, b) => a + b, 0);
  const totalCalories = Array.from(selectedItems.entries()).reduce(
    (acc, [id, qty]) => {
      const item = menuItems.find((m) => m.id === id);
      return acc + (item ? item.calories * qty : 0);
    },
    0,
  );

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#calculator" || hash === "#faq") {
      setTimeout(() => {
        const section = document.getElementById(hash.substring(1));
        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 min-w-0 w-full">
        <div className="lg:col-span-2 space-y-4 md:space-y-6 min-w-0 w-full">
          <Link
            href="/meal-builder"
            className="flex items-center justify-between gap-3 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/5 rounded-2xl border border-primary/20 shadow-soft p-3.5 sm:p-4 md:p-5 hover:border-primary/40 transition-colors group min-w-0 w-full"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="p-2 sm:p-2.5 rounded-xl bg-primary/15 shrink-0">
                <UtensilsCrossed className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm md:text-base font-semibold text-foreground calculator-font">
                  New: Meal Builder
                </p>
                <p className="text-xs md:text-sm text-muted-foreground calculator-font truncate">
                  Build a complete Panda Express meal by combining your preferred sides and entrées. The meal builder automatically adds the nutrition values for your selections so you can compare calories and macros for different combinations.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-primary shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-3.5 sm:p-4 md:p-5 space-y-4 min-w-0 w-full">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground calculator-font">
              Calculate Calories for Bowls, Plates & All Menu Items
            </h3>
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
                  setCategory("All");
                  setExcludedAllergens([]);
                }}
                className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors calculator-font whitespace-nowrap"
              >
                Clear filters
              </button>
            </div>

            <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2.5 sm:mb-3 md:mb-4 mt-3 sm:mt-4 md:mt-6 text-foreground calculator-font">
              Filter by Nutrition Values
            </h3>
            <CategoryFilter selected={category} onChange={setCategory} />
          </div>

          <div className="min-w-0 bg-card rounded-2xl border border-border/60 shadow-soft p-3 sm:p-4 lg:p-5 overflow-hidden w-full">
            <div className="flex items-center justify-between mb-3 md:mb-4 px-0.5">
              <h2 className="text-base md:text-lg lg:text-xl font-semibold text-foreground calculator-font">
                {category === "All" ? "All Dishes" : category}
              </h2>
              <span className="text-xs md:text-sm text-muted-foreground calculator-font font-medium">
                {filteredItems.length} items
              </span>
            </div>

            <div className="w-full min-w-0">
              <MenuTable
                items={filteredItems}
                selectedItems={selectedItems}
                onAdd={handleAddItem}
                onRemove={handleRemoveItem}
              />
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 max-h-[calc(100vh-7rem)] overflow-y-auto custom-scrollbar">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2 calculator-font">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Your Meal Summary
              </h3>
              <NutritionSummary
                selectedItems={selectedItems}
                menuItems={menuItems}
                onClear={handleClearAll}
                onRemove={handleRemoveItem}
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
                <span className="truncate">View Meal Summary</span>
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
                Nutrition Summary
              </SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto h-full pb-4 md:pb-8">
              <NutritionSummary
                selectedItems={selectedItems}
                menuItems={menuItems}
                onClear={handleClearAll}
                onRemove={handleRemoveItem}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
