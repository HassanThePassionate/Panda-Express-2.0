import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SearchBar } from "@/components/calculator/SearchBar";
import { CategoryFilter } from "@/components/calculator/CategoryFilter";
import { AllergenFilter } from "@/components/calculator/AllergenFilter";
import { MenuTable } from "@/components/calculator/MenuTable";
import { NutritionSummary } from "@/components/calculator/NutritionSummary";
import { useMenuData } from "@/hooks/useMenuData";
import { Category, Allergen, MenuItem } from "@/data/menuData";
import { ShoppingBag, ChevronUp, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [excludedAllergens, setExcludedAllergens] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<Map<string, number>>(new Map());

  const { menuItems, getItemsByCategory, searchItems, filterByAllergens } = useMenuData();

  const filteredItems = useMemo(() => {
    let items = getItemsByCategory(category);
    if (search) {
      const searched = searchItems(search);
      items = items.filter(item => searched.includes(item));
    }
    items = filterByAllergens(items, excludedAllergens);
    return items;
  }, [search, category, excludedAllergens, getItemsByCategory, searchItems, filterByAllergens]);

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
  const totalCalories = Array.from(selectedItems.entries()).reduce((acc, [id, qty]) => {
    const item = menuItems.find((m) => m.id === id);
    return acc + (item ? item.calories * qty : 0);
  }, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Calculator className="h-4 w-4" />
                Nutrition Calculator
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                Calculate Your Meal
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto calculator-font">
                Select dishes to calculate total nutrition. Filter by category and allergens to find your perfect meal.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-8 pb-28 md:pb-12">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Filters Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 space-y-4"
              >
                <SearchBar value={search} onChange={setSearch} />
                
                <div className="flex flex-wrap items-center gap-3">
                  <AllergenFilter excluded={excludedAllergens} onChange={setExcludedAllergens} />
                  <div className="h-6 w-px bg-border hidden sm:block" />
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                      setExcludedAllergens([]);
                    }}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors calculator-font"
                  >
                    Clear filters
                  </button>
                </div>

                <CategoryFilter selected={category} onChange={setCategory} />
              </motion.div>

              {/* Menu Table Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground calculator-font">
                    {category === "All" ? "All Dishes" : category}
                  </h2>
                  <span className="text-sm text-muted-foreground calculator-font">
                    {filteredItems.length} items
                  </span>
                </div>
                
                <MenuTable
                  items={filteredItems}
                  selectedItems={selectedItems}
                  onAdd={handleAddItem}
                  onRemove={handleRemoveItem}
                />
              </motion.div>
            </div>

            {/* Summary Sidebar - Desktop */}
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="sticky top-24"
              >
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-5">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2 calculator-font">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                    Nutrition Summary
                  </h3>
                  <NutritionSummary
                    selectedItems={selectedItems}
                    menuItems={menuItems}
                    onClear={handleClearAll}
                    onRemove={handleRemoveItem}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Summary Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              size="lg"
              className="w-full h-14 rounded-xl shadow-floating text-base font-semibold gap-3 calculator-font"
            >
              <div className="flex items-center gap-3 flex-1">
                <ShoppingBag className="h-5 w-5" />
                <span>View Summary</span>
                {totalItems > 0 && (
                  <span className="px-2.5 py-0.5 bg-primary-foreground/20 rounded-full text-sm">
                    {totalItems} items
                  </span>
                )}
              </div>
              {totalItems > 0 && (
                <span className="font-bold">{totalCalories} cal</span>
              )}
              <ChevronUp className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl">
            <SheetHeader className="pb-4">
              <SheetTitle className="flex items-center gap-2 text-xl calculator-font">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Nutrition Summary
              </SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto h-full pb-8">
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

      <Footer />
    </div>
  );
};

export default Menu;