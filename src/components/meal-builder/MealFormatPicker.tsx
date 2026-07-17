"use client";

import { cn } from "@/lib/utils";
import { MEAL_FORMATS, MealFormatId } from "@/lib/nutrition/mealFormats";
import { motion } from "framer-motion";
import { Soup, Utensils, Layers, Users, SlidersHorizontal } from "lucide-react";

const FORMAT_ICONS: Record<MealFormatId, typeof Soup> = {
  bowl: Soup,
  plate: Utensils,
  "bigger-plate": Layers,
  "family-tray": Users,
  "custom-tray": SlidersHorizontal,
};

interface MealFormatPickerProps {
  selected: MealFormatId;
  onChange: (format: MealFormatId) => void;
}

export function MealFormatPicker({ selected, onChange }: MealFormatPickerProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-base md:text-lg font-semibold text-foreground calculator-font">
        Choose Your Meal Format
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3">
        {MEAL_FORMATS.map((format) => {
          const Icon = FORMAT_ICONS[format.id];
          const isActive = selected === format.id;
          return (
            <motion.button
              key={format.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(format.id)}
              className={cn(
                "relative flex flex-col items-start gap-1.5 rounded-xl border p-3 md:p-4 text-left transition-all calculator-font",
                isActive
                  ? "border-primary bg-primary/10 shadow-sm ring-2 ring-primary/30"
                  : "border-border/60 bg-card hover:border-primary/40 hover:bg-muted/30",
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              />
              <span
                className={cn(
                  "text-sm font-semibold",
                  isActive ? "text-primary" : "text-foreground",
                )}
              >
                {format.label}
              </span>
              <span className="text-[11px] text-muted-foreground leading-tight">
                {format.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
