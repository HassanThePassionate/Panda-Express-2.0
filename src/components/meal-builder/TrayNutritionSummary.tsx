"use client";

import { MenuItem } from "@/data/menuData";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Beef,
  Wheat,
  Droplets,
  Cookie,
  Trash2,
  TrendingUp,
  Sparkles,
  Salad,
  Drumstick,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getDailyValuePercentages,
  mergeItemMaps,
  NutritionTotals,
  sumNutritionFromMap,
  totalItemCount,
} from "@/lib/nutrition/sumMealNutrition";
import { MealFormatId } from "@/lib/nutrition/mealFormats";
import { getMealFormat } from "@/lib/nutrition/mealFormats";

interface TrayNutritionSummaryProps {
  format: MealFormatId;
  sides: Map<string, number>;
  entrees: Map<string, number>;
  menuItems: MenuItem[];
  onClear: () => void;
  onRemoveSide: (itemId: string) => void;
  onRemoveEntree: (itemId: string) => void;
}

function MacroCard({
  icon: Icon,
  value,
  label,
  subLabel,
  colorClass,
  borderClass,
  bgClass,
  delay = 0,
}: {
  icon: typeof Flame;
  value: string;
  label: string;
  subLabel?: string;
  colorClass: string;
  borderClass: string;
  bgClass: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05 }}
      className={`bg-gradient-to-br ${bgClass} rounded-xl p-3 md:p-4 text-center border ${borderClass} shadow-sm hover:shadow-md transition-shadow`}
    >
      <Icon className={`h-4 w-4 md:h-5 md:w-5 mx-auto ${colorClass} mb-1.5 md:mb-2`} />
      <p className={`text-xl md:text-2xl font-bold ${colorClass} calculator-font`}>
        {value}
      </p>
      <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
        {label}
      </p>
      {subLabel && (
        <p className={`text-[9px] md:text-[10px] ${colorClass}/70 mt-0.5 calculator-font`}>
          {subLabel}
        </p>
      )}
    </motion.div>
  );
}

function ItemGroup({
  title,
  icon: Icon,
  items,
  menuItems,
  onRemove,
}: {
  title: string;
  icon: typeof Salad;
  items: Map<string, number>;
  menuItems: MenuItem[];
  onRemove: (id: string) => void;
}) {
  const list = Array.from(items.entries())
    .map(([id, quantity]) => ({
      item: menuItems.find((m) => m.id === id)!,
      quantity,
    }))
    .filter((e) => e.item);

  if (list.length === 0) return null;

  const groupTotals = sumNutritionFromMap(items, menuItems);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <h5 className="text-xs font-semibold text-foreground uppercase tracking-wide calculator-font">
            {title}
          </h5>
        </div>
        <span className="text-xs text-muted-foreground calculator-font">
          {groupTotals.calories} cal
        </span>
      </div>
      <div className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {list.map(({ item, quantity }) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center justify-between py-2 px-3 bg-muted/40 rounded-lg group"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center calculator-font">
                  {quantity}
                </span>
                <span className="text-sm text-foreground truncate calculator-font">
                  {item.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground calculator-font">
                  {item.calories * quantity} cal
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="p-1 rounded hover:bg-destructive/10 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function TrayNutritionSummary({
  format,
  sides,
  entrees,
  menuItems,
  onClear,
  onRemoveSide,
  onRemoveEntree,
}: TrayNutritionSummaryProps) {
  const allItems = mergeItemMaps(sides, entrees);
  const totalItems = totalItemCount(allItems);
  const formatInfo = getMealFormat(format);

  const sidesTotals = sumNutritionFromMap(sides, menuItems);
  const entreesTotals = sumNutritionFromMap(entrees, menuItems);
  const totals: NutritionTotals = {
    calories: sidesTotals.calories + entreesTotals.calories,
    protein: sidesTotals.protein + entreesTotals.protein,
    carbohydrates: sidesTotals.carbohydrates + entreesTotals.carbohydrates,
    totalFat: sidesTotals.totalFat + entreesTotals.totalFat,
    sugars: sidesTotals.sugars + entreesTotals.sugars,
    servingOz: sidesTotals.servingOz + entreesTotals.servingOz,
  };

  const dailyValues = getDailyValuePercentages(totals);

  if (totalItems === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted/50 mb-4"
        >
          <Sparkles className="h-8 w-8 text-primary/40" />
        </motion.div>
        <p className="text-lg font-semibold calculator-font text-foreground mb-1">
          Build your tray
        </p>
        <p className="text-sm">
          Add sides and entrées to see the full nutritional breakdown
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl p-4 md:p-6 border border-primary/20 shadow-lg relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/20">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-foreground calculator-font">
                  {formatInfo.label} — Full Tray Nutrition
                </h4>
                <p className="text-[10px] text-muted-foreground calculator-font">
                  {totalItemCount(sides)} side{totalItemCount(sides) !== 1 ? "s" : ""} ·{" "}
                  {totalItemCount(entrees)} entrée{totalItemCount(entrees) !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <span className="text-[10px] px-2 py-1 bg-primary/20 text-primary rounded-full font-bold calculator-font">
              {totalItems} items
            </span>
          </div>

          <div className="text-center">
            <p className="text-3xl md:text-5xl font-extrabold text-primary calculator-font mb-1">
              {totals.calories.toLocaleString()}
            </p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider calculator-font">
              Total Calories
            </p>
            {dailyValues.calories > 0 && (
              <p className="text-[10px] font-semibold text-primary calculator-font mt-1.5">
                {dailyValues.calories.toFixed(0)}% of daily value (2,000 cal)
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Sides vs Entrées breakdown */}
      {(sidesTotals.calories > 0 || entreesTotals.calories > 0) && (
        <div className="grid grid-cols-2 gap-2">
          {sidesTotals.calories > 0 && (
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-center">
              <Salad className="h-4 w-4 mx-auto text-amber-600 mb-1" />
              <p className="text-lg font-bold text-amber-700 calculator-font">
                {sidesTotals.calories}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase calculator-font">
                Sides cal
              </p>
            </div>
          )}
          {entreesTotals.calories > 0 && (
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-center">
              <Drumstick className="h-4 w-4 mx-auto text-rose-600 mb-1" />
              <p className="text-lg font-bold text-rose-700 calculator-font">
                {entreesTotals.calories}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase calculator-font">
                Entrées cal
              </p>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        <MacroCard
          icon={Flame}
          value={String(totals.calories)}
          label="Calories"
          colorClass="text-primary"
          borderClass="border-primary/20"
          bgClass="from-primary/10 to-primary/5"
        />
        <MacroCard
          icon={Beef}
          value={`${totals.protein}g`}
          label="Protein"
          subLabel={dailyValues.protein > 0 ? `${dailyValues.protein.toFixed(0)}% DV` : undefined}
          colorClass="text-rose-600"
          borderClass="border-rose-500/20"
          bgClass="from-rose-500/10 to-rose-500/5"
          delay={0.05}
        />
        <MacroCard
          icon={Wheat}
          value={`${totals.carbohydrates}g`}
          label="Carbs"
          subLabel={
            dailyValues.carbohydrates > 0
              ? `${dailyValues.carbohydrates.toFixed(0)}% DV`
              : undefined
          }
          colorClass="text-amber-600"
          borderClass="border-amber-500/20"
          bgClass="from-amber-500/10 to-amber-500/5"
          delay={0.1}
        />
        <MacroCard
          icon={Droplets}
          value={`${totals.totalFat}g`}
          label="Fat"
          subLabel={
            dailyValues.totalFat > 0 ? `${dailyValues.totalFat.toFixed(0)}% DV` : undefined
          }
          colorClass="text-orange-600"
          borderClass="border-orange-500/20"
          bgClass="from-orange-500/10 to-orange-500/5"
          delay={0.15}
        />
        <MacroCard
          icon={Cookie}
          value={`${totals.sugars}g`}
          label="Sugars"
          colorClass="text-pink-600"
          borderClass="border-pink-500/20"
          bgClass="from-pink-500/10 to-pink-500/5"
          delay={0.2}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground calculator-font">
            Your Tray
          </h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-muted-foreground hover:text-destructive h-8 px-2 calculator-font"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>

        <div className="space-y-4 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          <ItemGroup
            title="Sides"
            icon={Salad}
            items={sides}
            menuItems={menuItems}
            onRemove={onRemoveSide}
          />
          <ItemGroup
            title="Entrées"
            icon={Drumstick}
            items={entrees}
            menuItems={menuItems}
            onRemove={onRemoveEntree}
          />
        </div>
      </div>
    </div>
  );
}
