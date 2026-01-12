import { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTASection } from "@/components/home/CTASection";
import { SearchBar } from "@/components/calculator/SearchBar";
import { CategoryFilter } from "@/components/calculator/CategoryFilter";
import { AllergenFilter } from "@/components/calculator/AllergenFilter";
import { MenuTable } from "@/components/calculator/MenuTable";
import { NutritionSummary } from "@/components/calculator/NutritionSummary";
import { useMenuData } from "@/hooks/useMenuData";
import { Category, Allergen, MenuItem } from "@/data/menuData";
import { ShoppingBag, ChevronUp, Calculator, HelpCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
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
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Index = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [excludedAllergens, setExcludedAllergens] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<Map<string, number>>(
    new Map()
  );

  const { menuItems, getItemsByCategory, searchItems, filterByAllergens } =
    useMenuData();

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

  // Handle hash scrolling on page load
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
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        {/* What Is the Panda Express Nutrition Calculator Section */}
        <section className="py-12 mt-20 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                What Is the Panda Express Nutrition Calculator?
              </h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-6 cursor-pointer"
              >
                <motion.img
                  src="/panda-express-nutrition-calculator.webp"
                  alt="panda-express-nutrition-calculator"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-primary-foreground/20 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary-foreground/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
                <p>
                  The{" "}
                  <a
                    href="/#calculator"
                    className="text-primary hover:underline font-semibold"
                  >
                    Panda Express Nutrition Calculator
                  </a>{" "}
                  is a simple online tool that helps you understand the
                  nutritional value of your meal before you order. You can view
                  calories, protein, carbs, fat, and other nutritional details
                  for various Panda Express menu items in one place.
                </p>
                <p>
                  By selecting your favorite entrees, sides, and extras, the
                  calculator provides a clear nutrition breakdown, allowing you
                  to make informed food choices. It's especially helpful if you
                  are counting calories, following a diet plan, or just want to
                  know what you are eating.
                </p>
                <p>
                  This tool is designed to be fast, easy to use, and accurate,
                  making it perfect for anyone who wants quick Panda Express
                  nutrition information without confusion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Complete Calculator Section */}
        <section
          id="calculator"
          className="py-8 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background scroll-mt-20 pb-20 md:pb-16"
        >
          <div className="container px-3 md:px-4 lg:px-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                <Calculator className="h-4 w-4" />
                Nutrition Calculator
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                Build Your Meal & Calculate Calories
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto calculator-font">
                Build your own meal by choosing your favorite ingredients and
                instantly calculating the total calories. Stay on track with
                your diet in a simple and fun way.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                {/* Filters Card */}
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

                {/* Menu Table Card */}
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

              {/* Summary Sidebar - Desktop */}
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

            {/* Mobile Sticky Summary Button */}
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
          </div>
        </section>

        {/* How to Use the Panda Express Nutrition Calculator Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                How to Use the Panda Express Nutrition Calculator
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
                <p>
                  Using the Panda Express Nutrition Calculator is quick and
                  easy. Start by selecting your meal items, such as entrees,
                  sides, or appetizers, from the menu. As you choose each item,
                  the calculator automatically updates the nutrition details.
                </p>
                <p>
                  You can view calories, protein, carbohydrates, fat, and other
                  important values in real time. If you want to compare
                  different options, simply change the items and see how the
                  numbers adjust instantly.
                </p>
                <p>
                  This makes it easy to plan your meal, manage your diet goals,
                  and choose options that fit your lifestyle before placing your
                  order.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Panda Express Meal Combos Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Popular Panda Express Meal Combos
              </h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 cursor-pointer"
              >
                <motion.img
                  src="/popular-panda-express-meal-combos.webp"
                  alt="Popular Panda Express meal combos showing delicious combination meals with entrees, sides, and complete meal options - Best Panda Express combo deals and nutrition information"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
                <p>
                  Panda Express meal combos are a simple, filling option for
                  people who want a quick, tasty meal. Most popular combos
                  include one main entrée with chow mein or fried rice, while
                  bigger combos let you pick two or three entrées for more
                  variety. These combos are popular because they balance flavor,
                  portion size, and price, making them a good option for lunch
                  or dinner.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Combinations Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center calculator-font">
                Popular Combinations
              </h2>
              <div className="space-y-8">
                {/* Low-Calorie Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Low-Calorie Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A low-calorie Panda Express meal usually includes lighter
                    options like steamed vegetables with a small portion of lean
                    entrée. This combination is good for people who want to
                    enjoy the taste while keeping calories under control.
                  </p>
                </div>

                {/* Balanced Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Balanced Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A balanced meal combines one flavorful entrée with chow mein
                    or fried rice and adds vegetables for better nutrition. This
                    type of combo gives a good mix of carbs, protein, and fats
                    for daily energy.
                  </p>
                </div>

                {/* High Protein Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    High Protein Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A high-protein meal focuses on protein-rich entrées paired
                    with a simple side. This combination is popular among people
                    who want to feel fuller for longer and support a muscle- or
                    active lifestyle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Panda Express Nutrition Facts Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Popular Panda Express Nutrition Facts
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Panda Express nutrition facts help you understand what you're
                  eating so you can make smarter choices. Each item shows
                  calories, protein, carbs, and fats. For example, lighter
                  options tend to have fewer calories and more veggies, while
                  bigger portions or fried dishes have higher calories and
                  carbs. Knowing these facts makes it easier to pick meals that
                  match your goals, whether you want something balanced, lower
                  in calories, or higher in protein.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Orange Chicken Calories */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                    Orange Chicken Calories
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Orange Chicken at Panda Express has a higher calorie count
                    because it's breaded and coated in a sweet sauce. This makes
                    it flavorful but also one of the more calorie-rich choices,
                    so it's best enjoyed in moderation.
                  </p>
                </div>

                {/* Chow Mein Calories */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                    Chow Mein Calories
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Chow Mein contains a moderate amount of calories, mostly
                    from noodles and oil used in cooking. It's satisfying and
                    flavorful, but if you're watching calories, you might choose
                    a smaller portion.
                  </p>
                </div>

                {/* Fried Rice Calories */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                    Fried Rice Calories
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Fried Rice has more calories than steamed rice because it's
                    cooked with oil, egg, and sometimes bits of meat or veggies.
                    It gives good energy, but the calories add up faster than
                    lighter sides.
                  </p>
                </div>

                {/* Teriyaki Chicken Calories */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                    Teriyaki Chicken Calories
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Teriyaki Chicken generally has fewer calories than breaded
                    items because it's grilled and glazed with a lighter sauce.
                    This makes it a solid choice if you want more protein with a
                    lower calorie count.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tips for Healthier Choices Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Tips for Healthier Choices
              </h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 cursor-pointer"
              >
                <motion.img
                  src="/tips-for-healthier-choices.webp"
                  alt="Tips for healthier choices at Panda Express - Guide to making nutritious meal selections with lower calories, balanced nutrition, and smart food choices for better health"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Making healthier choices at Panda Express starts with small
                  decisions. Choose items with more protein and vegetables, and
                  limit dishes with heavy sauces. Picking smaller portions can
                  also help control calories without skipping your favorite
                  foods.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
                <ul className="space-y-4 calculator-font">
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Choose grilled or lightly sauced items when possible.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Add vegetables to balance higher-calorie dishes.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Keep portion sizes small, especially sides.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Pick water or low-sugar drinks instead of sweet beverages.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Limit fried and specialty items.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Mix protein + vegetables for a more balanced meal.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Check calories and sodium before ordering. </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why Panda Express Nutrition Calculator Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Why Panda Express Nutrition Calculator?
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-10">
                <p>
                  A Panda Express nutrition calculator helps you quickly see
                  calories, protein, carbs, and fats before ordering your meal.
                  It makes meal planning easier, especially if you are trying to
                  eat healthy, lose weight, or build muscle. Using the
                  calculator, you can compare items, control portions, and
                  choose meals that align with your daily nutrition goals
                  without any confusion.
                </p>
              </div>
              <FeaturesSection />
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        <section id="faq" className="py-16 bg-background scroll-mt-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                  <HelpCircle className="h-4 w-4" />
                  Help Center
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                <div>
                  <AccordionItem
                    value="accuracy"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      How accurate is the nutrition data?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      The nutrition data is based on Panda Express's published
                      information and is generally accurate, but values may vary
                      slightly by location or preparation method.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="full-meal"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Can I create a full meal?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, you can add your chosen entrée, sides, and extras to
                      build a full meal and see the combined nutrition totals.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="cub-meals"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does it include Cub Meals?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, the calculator includes Cub Meals, so you can check
                      calories and nutrients for those smaller kids' options
                      too.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="mobile-friendly"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Is the calculator mobile-friendly?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, the nutrition calculator works on mobile devices, so
                      you can check nutrition on the go.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="apple-pay"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does Panda Express take Apple Pay?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, many Panda Express locations accept Apple Pay for
                      contactless payment.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="google-pay"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does Panda Express take Google Pay?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, Google Pay is accepted at most Panda Express
                      restaurants that support contactless payments.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="tap-to-pay"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does Panda Express take Tap to Pay?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Yes, most stores accept Tap to Pay on cards and mobile
                      wallets at checkout.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="peanut-oil"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does Panda Express use peanut oil?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Panda Express uses a blend of oils, including some with
                      soybean and canola; it does not list peanut oil as a main
                      ingredient, but cross-contact is possible. Check with your
                      local store if you have allergies.
                    </AccordionContent>
                  </AccordionItem>
                </div>
              </Accordion>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      {seoElement}
    </div>
  );
};

export default Index;
