<<<<<<< HEAD:src/components/home/HomePageClient.tsx
"use client";

import { useState, useMemo, useEffect } from "react";
=======
import { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTASection } from "@/components/home/CTASection";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Index.tsx
import { SearchBar } from "@/components/calculator/SearchBar";
import { CategoryFilter } from "@/components/calculator/CategoryFilter";
import { AllergenFilter } from "@/components/calculator/AllergenFilter";
import { MenuTable } from "@/components/calculator/MenuTable";
import { NutritionSummary } from "@/components/calculator/NutritionSummary";
import { useMenuData } from "@/hooks/useMenuData";
import { Category, Allergen, MenuItem } from "@/data/menuData";
<<<<<<< HEAD:src/components/home/HomePageClient.tsx
import { ShoppingBag, ChevronUp } from "lucide-react";
=======
import { ShoppingBag, ChevronUp, Calculator, HelpCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { scrollToCalculator } from "@/utils/scrollToCalculator";
import {
  getWebSiteSchema,
  getOrganizationSchema,
  getFAQSchema,
  getWebPageSchema,
} from "@/lib/seo/schemas";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Index.tsx
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

<<<<<<< HEAD:src/components/home/HomePageClient.tsx
/**
 * Client-only: filters, menu table, meal summary, mobile sheet.
 * Section shell, #calculator id, and intro headings are server-rendered in
 * `HomeCalculatorSection` (see `page.tsx`).
 */
export default function HomePageClient() {
=======
const Index = () => {
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Index.tsx
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [excludedAllergens, setExcludedAllergens] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<Map<string, number>>(
    new Map()
  );

  const { menuItems, getItemsByCategory, filterByAllergens } = useMenuData();

  const filteredItems = useMemo(() => {
    let items = getItemsByCategory(category);
    if (search) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    items = filterByAllergens(items, excludedAllergens);
    return items;
  }, [
    search,
    category,
    excludedAllergens,
    getItemsByCategory,
    filterByAllergens,
  ]);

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

  const totalItems = Array.from(selectedItems.values()).reduce(
    (a, b) => a + b,
    0
  );
  const totalCalories = Array.from(selectedItems.entries()).reduce(
    (acc, [id, qty]) => {
      const item = menuItems.find((m) => m.id === id);
      return acc + (item ? item.calories * qty : 0);
    },
    0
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

  // SEO Schema Markup
  // SEO Configuration
  const currentUrl = `${window.location.origin}/`;
  const pageTitle = "Panda Express Nutrition Calculator - Calculate Calories & Nutrition";
  const pageDescription = "Calculate calories, protein, carbs, and fat for your Panda Express meal. Browse the complete menu with nutrition facts, allergen information, and make healthier choices.";
  
  const websiteSchema = getWebSiteSchema();
  const organizationSchema = getOrganizationSchema();
  const webpageSchema = getWebPageSchema(pageTitle, pageDescription, currentUrl);
  const faqSchema = getFAQSchema([
    {
      question: "How accurate is the nutrition data?",
      answer:
        "The nutrition data is based on Panda Express's published information and is generally accurate, but values may vary slightly by location or preparation method.",
    },
    {
      question: "Can I create a full meal?",
      answer:
        "Yes, you can add your chosen entrée, sides, and extras to build a full meal and see the combined nutrition totals.",
    },
    {
      question: "Does it include Cub Meals?",
      answer:
        "Yes, the calculator includes Cub Meals, so you can check calories and nutrients for those smaller kids' options too.",
    },
    {
      question: "Is the calculator mobile-friendly?",
      answer:
        "Yes, the nutrition calculator works on mobile devices, so you can check nutrition on the go.",
    },
    {
      question: "Does Panda Express take Apple Pay?",
      answer:
        "Yes, many Panda Express locations accept Apple Pay for contactless payment.",
    },
    {
      question: "Does Panda Express take Google Pay?",
      answer:
        "Yes, Google Pay is accepted at most Panda Express restaurants that support contactless payments.",
    },
    {
      question: "Does Panda Express take Tap to Pay?",
      answer:
        "Yes, most stores accept Tap to Pay on cards and mobile wallets at checkout.",
    },
    {
      question: "Does Panda Express use peanut oil?",
      answer:
        "Panda Express uses a blend of oils, including some with soybean and canola; it does not list peanut oil as a main ingredient, but cross-contact is possible. Check with your local store if you have allergies.",
    },
  ]);

  // SEO hook - must be called at top level before return
  const seoElement = useSEO({
    title: pageTitle,
    description: pageDescription,
    keywords:
      "panda express nutrition, panda express calories, panda express menu, nutrition calculator, panda express nutrition facts, panda express allergen menu",
    ogImage: `${window.location.origin}/panda-express-nutrition-calculator.webp`,
    schema: [websiteSchema, organizationSchema, webpageSchema, faqSchema],
  });

  // Debug: Verify schemas are in DOM after render and ensure they're accessible
  useEffect(() => {
    const allSchemas = [websiteSchema, organizationSchema, webpageSchema, faqSchema];
    
    // Check if schemas exist in DOM
    const checkSchemas = () => {
      const schemaScripts = document.querySelectorAll('script[type="application/ld+json"]');
      
      if (import.meta.env.DEV) {
        console.log('🔍 Found schema scripts in DOM:', schemaScripts.length);
        schemaScripts.forEach((script, index) => {
          try {
            const content = JSON.parse(script.textContent || '{}');
            console.log(`  Schema ${index + 1}:`, content['@type'] || 'unknown');
          } catch (e) {
            console.error(`  Schema ${index + 1}: Parse error`, e);
          }
        });
      }
      
      // Fallback: If schemas not found, manually inject them
      if (schemaScripts.length === 0 && allSchemas.length > 0) {
        console.warn('⚠️ No schemas found in DOM, manually injecting...');
        allSchemas.forEach((schema, index) => {
          if (schema) {
            try {
              const script = document.createElement('script');
              script.type = 'application/ld+json';
              script.id = `schema-fallback-${index}`;
              script.textContent = JSON.stringify(schema);
              document.head.appendChild(script);
            } catch (e) {
              console.error('Error injecting schema:', e);
            }
          }
        });
      }
    };
    
    // Check after a short delay to allow Helmet to render
    const timeoutId = setTimeout(checkSchemas, 200);
    
    return () => clearTimeout(timeoutId);
  }, [websiteSchema, organizationSchema, webpageSchema, faqSchema]);

  return (
    <>
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-5 space-y-4">
              <h3 className="text-lg md:text-xl font-semibold text-foreground calculator-font">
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

              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 mt-4 md:mt-6 text-foreground calculator-font">
                Filter by Nutrition Values
              </h3>
              <CategoryFilter selected={category} onChange={setCategory} />
            </div>

            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-3 md:p-4 lg:p-5 overflow-hidden max-sm:max-w-[450px] max-[460px]:max-w-[400px] max-[400px]:max-w-[280px]">
              <div className="flex items-center justify-between mb-3 md:mb-4 px-1">
                <h2 className="text-base md:text-lg lg:text-xl font-semibold text-foreground calculator-font">
                  {category === "All" ? "All Dishes" : category}
                </h2>
                <span className="text-xs md:text-sm text-muted-foreground calculator-font">
                  {filteredItems.length} items
                </span>
              </div>

              <div className="px-1 md:px-0">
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
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-5">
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
<<<<<<< HEAD:src/components/home/HomePageClient.tsx
                {totalItems > 0 && (
                  <span className="font-bold text-sm md:text-base flex-shrink-0 ml-2">
                    {totalCalories} cal
                  </span>
                )}
                <ChevronUp className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="h-[85vh] md:h-[80vh] rounded-t-3xl"
            >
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
=======
              </motion.div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      {seoElement}
    </div>
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Index.tsx
  );
};

export default Index;
