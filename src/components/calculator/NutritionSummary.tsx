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
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NutritionSummaryProps {
  selectedItems: Map<string, number>;
  menuItems: MenuItem[];
  onClear: () => void;
  onRemove: (itemId: string) => void;
}

export const NutritionSummary = ({
  selectedItems,
  menuItems,
  onClear,
  onRemove,
}: NutritionSummaryProps) => {
  const selectedList = Array.from(selectedItems.entries())
    .map(([id, quantity]) => ({
      item: menuItems.find((m) => m.id === id)!,
      quantity,
    }))
    .filter((entry) => entry.item);

  const totals = selectedList.reduce(
    (acc, { item, quantity }) => ({
      calories: acc.calories + item.calories * quantity,
      protein: acc.protein + item.protein * quantity,
      carbohydrates: acc.carbohydrates + item.carbohydrates * quantity,
      totalFat: acc.totalFat + item.totalFat * quantity,
      sodium: acc.sodium + item.sodium * quantity,
      sugars: acc.sugars + item.sugars * quantity,
    }),
    { calories: 0, protein: 0, carbohydrates: 0, totalFat: 0, sodium: 0, sugars: 0 }
  );

  const totalItems = selectedList.reduce(
    (acc, { quantity }) => acc + quantity,
    0
  );

  // Calculate daily value percentages (based on 2000 calorie diet)
  const dailyValues = {
    calories: (totals.calories / 2000) * 100,
    protein: (totals.protein / 50) * 100, // 50g recommended
    carbohydrates: (totals.carbohydrates / 300) * 100, // 300g recommended
    totalFat: (totals.totalFat / 65) * 100, // 65g recommended
  };

  if (selectedList.length === 0) {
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
          No items selected
        </p>
        <p className="text-sm">
        Select the dishes you want from the menu to build your meal and see the combined nutrition totals. As you add or remove items, the calculator updates the information so you can easily understand the calories and other nutritional values of your complete order. This helps you compare different combinations and make choices based on your dietary preferences.        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Header with Total */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl p-4 md:p-6 border border-primary/20 shadow-lg relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl -ml-12 -mb-12" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-1.5 md:gap-2">
              <div className="p-1.5 md:p-2 rounded-lg bg-primary/20">
                <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              </div>
              <h4 className="text-xs md:text-sm font-semibold text-foreground calculator-font">
                Total Nutrition
              </h4>
            </div>
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-[10px] md:text-xs px-2 md:px-3 py-1 md:py-1.5 bg-primary/20 text-primary rounded-full font-bold calculator-font shadow-sm"
            >
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </motion.span>
          </div>
          <motion.div
            key={totals.calories}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <motion.p
              key={totals.calories}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-3xl md:text-5xl font-extrabold text-primary calculator-font mb-1.5 md:mb-2 drop-shadow-sm"
            >
              {totals.calories.toLocaleString()}
            </motion.p>
            <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider calculator-font font-medium">
              Total Calories
            </p>
            {dailyValues.calories > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-1.5 md:mt-2"
              >
                <div className="inline-flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 bg-background/60 rounded-full">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary animate-pulse" />
                  <p className="text-[10px] md:text-xs font-semibold text-primary calculator-font">
                    {dailyValues.calories.toFixed(0)}% of daily value
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Totals Grid */}
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-3 md:p-4 text-center border border-primary/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Flame className="h-4 w-4 md:h-5 md:w-5 mx-auto text-primary mb-1.5 md:mb-2" />
          <motion.p
            key={totals.calories}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-primary calculator-font"
          >
            {totals.calories}
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Calories
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 rounded-xl p-3 md:p-4 text-center border border-cyan-500/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Activity className="h-4 w-4 md:h-5 md:w-5 mx-auto text-cyan-600 mb-1.5 md:mb-2" />
          <motion.p
            key={totals.sodium}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-cyan-600 calculator-font"
          >
            {totals.sodium}mg
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Sodium
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.05 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-rose-500/10 to-rose-500/5 rounded-xl p-3 md:p-4 text-center border border-rose-500/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Beef className="h-4 w-4 md:h-5 md:w-5 mx-auto text-rose-600 mb-1.5 md:mb-2" />
          <motion.p
            key={totals.protein}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-rose-600 calculator-font"
          >
            {totals.protein}g
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Protein
          </p>
          {dailyValues.protein > 0 && (
            <p className="text-[9px] md:text-[10px] text-rose-600/70 mt-0.5 calculator-font">
              {dailyValues.protein.toFixed(0)}% DV
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl p-3 md:p-4 text-center border border-amber-500/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Wheat className="h-4 w-4 md:h-5 md:w-5 mx-auto text-amber-600 mb-1.5 md:mb-2" />
          <motion.p
            key={totals.carbohydrates}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-amber-600 calculator-font"
          >
            {totals.carbohydrates}g
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Carbs
          </p>
          {dailyValues.carbohydrates > 0 && (
            <p className="text-[9px] md:text-[10px] text-amber-600/70 mt-0.5 calculator-font">
              {dailyValues.carbohydrates.toFixed(0)}% DV
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-xl p-3 md:p-4 text-center border border-orange-500/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Droplets className="h-4 w-4 md:h-5 md:w-5 mx-auto text-orange-600 mb-1.5 md:mb-2" />
          <motion.p
            key={totals.totalFat}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-orange-600 calculator-font"
          >
            {totals.totalFat}g
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Fat
          </p>
          {dailyValues.totalFat > 0 && (
            <p className="text-[9px] md:text-[10px] text-orange-600/70 mt-0.5 calculator-font">
              {dailyValues.totalFat.toFixed(0)}% DV
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 rounded-xl p-3 md:p-4 text-center border border-pink-500/20 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <Cookie className="h-4 w-4 md:h-5 md:w-5 mx-auto text-pink-600 mb-1.5 md:mb-2" />
          <motion.p
            key={totals.sugars}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl md:text-2xl font-bold text-pink-600 calculator-font"
          >
            {totals.sugars}g
          </motion.p>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide mt-0.5 md:mt-1 calculator-font">
            Sugars
          </p>
        </motion.div>
      </div>

      {/* Selected Items List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground calculator-font">
            Your Selection ({totalItems} {totalItems === 1 ? "item" : "items"})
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

        <div className="space-y-2 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {selectedList.map(({ item, quantity }) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between py-3 px-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-xl border border-border/40 hover:border-primary/30 transition-all group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <motion.span
                    key={quantity}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-primary text-xs font-bold flex items-center justify-center calculator-font border border-primary/20"
                  >
                    {quantity}
                  </motion.span>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-semibold text-foreground calculator-font block truncate">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground calculator-font">
                        {item.calories * quantity} cal
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground calculator-font">
                        {item.protein * quantity}g protein
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="p-2 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-all ml-2"
                  title={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
