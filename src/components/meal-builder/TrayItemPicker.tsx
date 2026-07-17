"use client";

import { MenuItem } from "@/data/menuData";
import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TrayItemPickerProps {
  title: string;
  subtitle: string;
  items: MenuItem[];
  selectedItems: Map<string, number>;
  maxItems: number;
  currentTotal: number;
  onAdd: (item: MenuItem) => void;
  onRemove: (itemId: string) => void;
}

export function TrayItemPicker({
  title,
  subtitle,
  items,
  selectedItems,
  maxItems,
  currentTotal,
  onAdd,
  onRemove,
}: TrayItemPickerProps) {
  const atLimit = currentTotal >= maxItems;

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        No items match your search
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm md:text-base font-semibold text-foreground calculator-font">
            {title}
          </h4>
          <p className="text-xs text-muted-foreground calculator-font">{subtitle}</p>
        </div>
        <span
          className={cn(
            "text-xs font-semibold px-2.5 py-1 rounded-full calculator-font",
            atLimit
              ? "bg-amber-500/15 text-amber-700"
              : "bg-muted text-muted-foreground",
          )}
        >
          {currentTotal}/{maxItems === 99 ? "∞" : maxItems}
        </span>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
        {items.map((item) => {
          const quantity = selectedItems.get(item.id) || 0;
          const isSelected = quantity > 0;

          return (
            <motion.div
              key={item.id}
              layout
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors",
                isSelected
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/50 bg-muted/20 hover:bg-muted/40",
              )}
            >
              <div className="flex-1 min-w-0">
                <Link
                  href={`/item/${item.id}`}
                  className="text-sm font-medium text-foreground hover:text-primary hover:underline calculator-font truncate block"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-muted-foreground mt-0.5 calculator-font">
                  {item.calories} cal · {item.protein}g protein · {item.servingOz} oz
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {isSelected ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-primary calculator-font">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(item)}
                      disabled={atLimit}
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                        atLimit
                          ? "bg-muted text-muted-foreground cursor-not-allowed"
                          : "bg-primary text-primary-foreground hover:bg-primary/90",
                      )}
                      aria-label={`Add another ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAdd(item)}
                    disabled={atLimit}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors calculator-font",
                      atLimit
                        ? "bg-muted text-muted-foreground cursor-not-allowed"
                        : "bg-primary text-primary-foreground hover:bg-primary/90",
                    )}
                  >
                    Add
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
