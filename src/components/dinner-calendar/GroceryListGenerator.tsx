"use client";

import React, { useState, useMemo } from "react";
import { ShoppingBag, Plus, Trash2, CheckCircle2, Circle, Printer, Sparkles, Utensils } from "lucide-react";
import { DayPlan, allDinnerDishes, Ingredient } from "@/data/dinner-calendar-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface GroceryListGeneratorProps {
  days: DayPlan[];
  servings: number;
}

interface GroceryItem {
  id: string;
  name: string;
  category: "Produce" | "Protein" | "Dairy" | "Pantry";
  checked: boolean;
  sourceDishes?: string[];
  isManual?: boolean;
}

export const GroceryListGenerator: React.FC<GroceryListGeneratorProps> = ({
  days,
  servings,
}) => {
  const [manualItems, setManualItems] = useState<GroceryItem[]>([]);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<"Produce" | "Protein" | "Dairy" | "Pantry">("Produce");

  // Derive grocery list items from current day plans
  const autoGroceryItems = useMemo(() => {
    const itemMap = new Map<string, { name: string; category: "Produce" | "Protein" | "Dairy" | "Pantry"; dishes: Set<string> }>();

    days.forEach((day) => {
      if (!day.dishName.trim()) return;

      // Find in database
      const matchedDish = allDinnerDishes.find(
        (d) => d.name.toLowerCase() === day.dishName.toLowerCase() || d.id === day.selectedDishId
      );

      if (matchedDish && matchedDish.ingredients.length > 0) {
        matchedDish.ingredients.forEach((ing) => {
          const key = `${ing.category}-${ing.name.toLowerCase()}`;
          if (!itemMap.has(key)) {
            itemMap.set(key, { name: ing.name, category: ing.category, dishes: new Set([day.shortDay]) });
          } else {
            itemMap.get(key)!.dishes.add(day.shortDay);
          }
        });
      } else {
        // Dynamic fallback ingredient parser for custom dish names
        const lowerDish = day.dishName.toLowerCase();
        let addedCategory: "Produce" | "Protein" | "Dairy" | "Pantry" = "Pantry";
        const defaultIngName = day.dishName;

        if (lowerDish.includes("chicken") || lowerDish.includes("beef") || lowerDish.includes("salmon") || lowerDish.includes("shrimp") || lowerDish.includes("turkey") || lowerDish.includes("tofu") || lowerDish.includes("steak")) {
          addedCategory = "Protein";
        } else if (lowerDish.includes("salad") || lowerDish.includes("veggie") || lowerDish.includes("broccoli") || lowerDish.includes("aspargus") || lowerDish.includes("spinach")) {
          addedCategory = "Produce";
        } else if (lowerDish.includes("cheese") || lowerDish.includes("yogurt") || lowerDish.includes("milk") || lowerDish.includes("cream")) {
          addedCategory = "Dairy";
        }

        const key = `${addedCategory}-${defaultIngName.toLowerCase()}`;
        if (!itemMap.has(key)) {
          itemMap.set(key, { name: defaultIngName, category: addedCategory, dishes: new Set([day.shortDay]) });
        } else {
          itemMap.get(key)!.dishes.add(day.shortDay);
        }
      }
    });

    const items: GroceryItem[] = [];
    itemMap.forEach((val, key) => {
      items.push({
        id: key,
        name: val.name,
        category: val.category,
        checked: !!checkedIds[key],
        sourceDishes: Array.from(val.dishes),
      });
    });

    return items;
  }, [days, checkedIds]);

  const allItems = [...autoGroceryItems, ...manualItems];

  const handleToggleCheck = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    setManualItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddManualItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newId = `manual-${Date.now()}`;
    const newItem: GroceryItem = {
      id: newId,
      name: newItemName.trim(),
      category: newItemCategory,
      checked: false,
      isManual: true,
    };

    setManualItems((prev) => [...prev, newItem]);
    setNewItemName("");
  };

  const handleRemoveManualItem = (id: string) => {
    setManualItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearChecked = () => {
    const newChecked = { ...checkedIds };
    autoGroceryItems.forEach((i) => {
      if (newChecked[i.id]) delete newChecked[i.id];
    });
    setCheckedIds(newChecked);
    setManualItems((prev) => prev.filter((i) => !i.checked));
  };

  const categories: Array<"Produce" | "Protein" | "Dairy" | "Pantry"> = [
    "Produce",
    "Protein",
    "Dairy",
    "Pantry",
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-foreground calculator-font">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <span>Weekly Grocery Shopping List</span>
            <Badge variant="outline" className="text-xs border-primary/40 text-primary">
              {servings} {servings === 1 ? "Servings" : "Household Servings"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Auto-built from your planned meals. Check off items as you shop in the aisle!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearChecked}
            className="text-xs h-8"
          >
            Clear Checked
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="text-xs h-8 gap-1"
          >
            <Printer className="h-3.5 w-3.5" />
            Print List
          </Button>
        </div>
      </div>

      {/* Add Manual Grocery Item Form */}
      <form onSubmit={handleAddManualItem} className="flex flex-col sm:flex-row gap-2">
        <Input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add extra item (e.g., Olive oil, Almond milk, Eggs)..."
          className="h-9 text-xs flex-1"
        />
        <Select
          value={newItemCategory}
          onValueChange={(val) => setNewItemCategory(val as typeof newItemCategory)}
        >
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Produce">Produce</SelectItem>
            <SelectItem value="Protein">Protein</SelectItem>
            <SelectItem value="Dairy">Dairy</SelectItem>
            <SelectItem value="Pantry">Pantry</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" size="sm" className="h-9 text-xs gap-1 shrink-0">
          <Plus className="h-4 w-4" /> Add Item
        </Button>
      </form>

      {/* Categorized Grocery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const categoryItems = allItems.filter((item) => item.category === cat);

          return (
            <div key={cat} className="rounded-lg border border-border/80 bg-muted/20 p-3 space-y-2">
              <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                <span className="font-semibold text-xs text-foreground calculator-font flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {cat} ({categoryItems.length})
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {categoryItems.filter((i) => i.checked).length}/{categoryItems.length} checked
                </span>
              </div>

              {categoryItems.length === 0 ? (
                <p className="text-xs text-muted-foreground italic py-2">No items in {cat} yet.</p>
              ) : (
                <ul className="space-y-1.5 text-xs">
                  {categoryItems.map((item) => (
                    <li
                      key={item.id}
                      className={`flex items-center justify-between gap-2 p-1.5 rounded transition-colors ${
                        item.checked ? "line-through text-muted-foreground opacity-60 bg-muted/40" : "hover:bg-background"
                      }`}
                    >
                      <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => handleToggleCheck(item.id)}
                          className="h-4 w-4 rounded border-muted-foreground/40 data-[state=checked]:bg-primary"
                        />
                        <span className="truncate font-medium text-xs text-foreground">
                          {item.name}
                        </span>
                      </label>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.sourceDishes && item.sourceDishes.length > 0 && (
                          <div className="flex gap-0.5">
                            {item.sourceDishes.map((d) => (
                              <Badge key={d} variant="secondary" className="text-[9px] px-1 py-0 bg-muted text-muted-foreground">
                                {d}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {item.isManual && (
                          <button
                            type="button"
                            onClick={() => handleRemoveManualItem(item.id)}
                            className="p-1 text-muted-foreground hover:text-destructive rounded"
                            title="Remove manual item"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
