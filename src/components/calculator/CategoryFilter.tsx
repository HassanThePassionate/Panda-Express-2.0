import { Category, categories, getCategoryColor } from "@/data/menuData";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CategoryFilterProps {
  selected: Category;
  onChange: (category: Category) => void;
}

export const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-1.5 md:gap-2">
      {categories.map((category) => {
        const isSelected = selected === category;
        return (
          <motion.button
            key={category}
            onClick={() => onChange(category)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "category-chip transition-all duration-200 calculator-font text-xs md:text-sm px-2.5 md:px-3 py-1.5 md:py-2",
              isSelected
                ? "bg-primary text-primary-foreground shadow-md"
                : getCategoryColor(category)
            )}
          >
            {category}
          </motion.button>
        );
      })}
    </div>
  );
};
