import { Allergen, allergens } from "@/data/menuData";
import { cn } from "@/lib/utils";
import { AlertTriangle, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AllergenFilterProps {
  excluded: Allergen[];
  onChange: (allergens: Allergen[]) => void;
}

export const AllergenFilter = ({ excluded, onChange }: AllergenFilterProps) => {
  const toggleAllergen = (allergen: Allergen) => {
    if (excluded.includes(allergen)) {
      onChange(excluded.filter((a) => a !== allergen));
    } else {
      onChange([...excluded, allergen]);
    }
  };

  const clearAll = () => onChange([]);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "h-9 md:h-10 gap-1.5 md:gap-2 rounded-xl border-border/60 hover:bg-muted/10 calculator-font text-black! hover:text-black! text-xs md:text-sm px-2 md:px-3",
            excluded.length > 0 && "border-primary/50 bg-primary/5"
          )}
        >
          <AlertTriangle className="h-3.5 w-3.5 md:h-4 md:w-4" />
          <h3 className="whitespace-nowrap">Filter by Allergens</h3>
          {excluded.length > 0 && (
            <span className="ml-1 px-1.5 py-0.5 text-[10px] md:text-xs font-semibold bg-primary text-primary-foreground rounded-full">
              {excluded.length}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[calc(100vw-2rem)] max-w-64 p-3 bg-card border-border/60 shadow-elevated rounded-xl"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground calculator-font">
            Exclude Allergens
          </span>
          {excluded.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {allergens.map((allergen) => {
            const isExcluded = excluded.includes(allergen);
            return (
              <button
                key={allergen}
                onClick={() => toggleAllergen(allergen)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-all calculator-font",
                  isExcluded
                    ? "bg-destructive/10 text-destructive border border-destructive/20"
                    : "bg-muted/50 text-foreground hover:bg-muted"
                )}
              >
                {isExcluded && <Check className="h-3 w-3" />}
                {allergen}
              </button>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
