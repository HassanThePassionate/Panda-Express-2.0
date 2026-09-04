import { MenuItem } from "@/data/menuData";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MenuTableProps {
  items: MenuItem[];
  selectedItems: Map<string, number>;
  onAdd: (item: MenuItem) => void;
  onRemove: (itemId: string) => void;
}

export const MenuTable = ({ items, selectedItems, onAdd, onRemove }: MenuTableProps) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg">No dishes match your filters</p>
        <p className="text-sm mt-1">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 md:mx-0">
      <table className="w-full hidden md:table">
        <thead>
          <tr className="border-b border-border/60">
            <th className="text-left py-4 px-4 text-sm font-semibold text-muted-foreground calculator-font">Dish</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground whitespace-nowrap calculator-font">Serving (oz)</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Calories</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Protein</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Carbs</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Fat</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Sodium</th>
            <th className="text-right py-4 px-2 text-sm font-semibold text-muted-foreground calculator-font">Sugars</th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-muted-foreground calculator-font">Add</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const quantity = selectedItems.get(item.id) || 0;
            const isSelected = quantity > 0;

            return (
              <tr
                key={item.id}
                className={cn(
                  "border-b border-border/40 transition-colors hover:bg-muted/30",
                  isSelected && "bg-primary/5",
                )}
              >
                <td className="py-4 px-4">
                  <Link
                    href={`/item/${item.id}`}
                    className={cn(
                      "font-medium transition-colors calculator-font hover:text-primary hover:underline inline-block",
                      isSelected ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.name}
                  </Link>
                  {item.allergens.length > 0 ? (
                    <div className="flex gap-1 mt-1">
                      {item.allergens.slice(0, 3).map((allergen) => (
                        <span
                          key={allergen}
                          className="text-[10px] px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded"
                        >
                          {allergen}
                        </span>
                      ))}
                      {item.allergens.length > 3 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded">
                          +{item.allergens.length - 3}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex mt-1 text-[10px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                      No major allergens
                    </span>
                  )}
                </td>
                <td className="text-right py-4 px-2 text-sm text-muted-foreground">{item.servingOz}</td>
                <td className="text-right py-4 px-2 text-sm font-semibold calculator-font">{item.calories}</td>
                <td className="text-right py-4 px-2 text-sm calculator-font">{item.protein}g</td>
                <td className="text-right py-4 px-2 text-sm calculator-font">{item.carbohydrates}g</td>
                <td className="text-right py-4 px-2 text-sm calculator-font">{item.totalFat}g</td>
                <td className="text-right py-4 px-2 text-sm calculator-font">{item.sodium}mg</td>
                <td className="text-right py-4 px-2 text-sm calculator-font">{item.sugars}g</td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    {isSelected && (
                      <>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="w-8 h-8 rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-colors"
                        >
                          <Minus className="h-4 w-4" aria-hidden />
                        </button>
                        <span className="w-6 text-center font-semibold text-primary calculator-font">
                          {quantity}
                        </span>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => onAdd(item)}
                      aria-label={`Add ${item.name}`}
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                        isSelected
                          ? "bg-primary/20 text-primary hover:bg-primary/30"
                          : "bg-primary text-primary-foreground hover:bg-primary/90",
                      )}
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="md:hidden space-y-2.5">
        {items.map((item) => {
          const quantity = selectedItems.get(item.id) || 0;
          const isSelected = quantity > 0;

          return (
            <div
              key={item.id}
              className={cn(
                "p-3 rounded-xl border transition-all mx-1",
                isSelected ? "bg-primary/5 border-primary/30" : "bg-card border-border/60",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0 pr-2">
                  <Link
                    href={`/item/${item.id}`}
                    className={cn(
                      "font-medium truncate calculator-font block hover:text-primary hover:underline transition-colors text-sm",
                      isSelected ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.servingOz} oz</p>
                  {item.allergens.length > 0 ? (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {item.allergens.map((allergen) => (
                        <span
                          key={allergen}
                          className="text-[8px] px-1 py-0.5 bg-amber-100 text-amber-800 rounded"
                        >
                          {allergen}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="inline-flex mt-1.5 text-[8px] px-1 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                      No major allergens
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {isSelected && (
                    <>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="w-7 h-7 rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <span className="w-5 text-center font-semibold text-primary calculator-font text-sm">
                        {quantity}
                      </span>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => onAdd(item)}
                    aria-label={`Add ${item.name}`}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                      isSelected
                        ? "bg-primary/20 text-primary"
                        : "bg-primary text-primary-foreground",
                    )}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 mt-3 pt-3 border-t border-border/40">
                <div className="text-center">
                  <p className="text-sm font-bold text-foreground calculator-font leading-tight">{item.calories}</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Cal</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground calculator-font leading-tight">{item.protein}g</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Protein</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground calculator-font leading-tight">{item.carbohydrates}g</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Carbs</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground calculator-font leading-tight">{item.totalFat}g</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Fat</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground calculator-font leading-tight">{item.sodium}mg</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Sodium</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground calculator-font leading-tight">{item.sugars}g</p>
                  <p className="text-[8px] text-muted-foreground uppercase tracking-wide calculator-font mt-0.5">Sugar</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
