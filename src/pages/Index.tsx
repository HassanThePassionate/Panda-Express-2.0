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
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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
                How to Use the Panda Express Meal Calculator
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Whether you are ordering a Bowl, Plate, or Bigger Plate, our tool helps you stay within your daily goals.
                </p>
                <div className="space-y-4 mt-6">
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Select Your Meal Size:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      Choose between a Bowl (1 side, 1 entree), Plate (1 side, 2 entrees), or the Bigger Plate.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Add Your Items:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      Select favorites like Orange Chicken, Beijing Beef, or Super Greens.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Check Your Totals:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      View your total Panda Express calories, protein, carbs, and sodium in real-time.
                    </p>
                  </div>
                </div>
              </div>

              {/* Image Slider */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-8"
              >
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full max-w-sm mx-auto"
                >
                  <CarouselContent>
                    <CarouselItem>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer"
                      >
                        <motion.img
                          src="/panda-express-nuturition.png"
                          alt="Panda Express Nutrition Calculator showing detailed nutrition facts, calories, protein, carbs, and fat information for menu items - Complete nutrition tracking tool"
                          className="w-full rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                          loading="lazy"
                          width={800}
                          height={450}
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </CarouselItem>
                    <CarouselItem>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer"
                      >
                        <motion.img
                          src="/panda-express-calculator.png"
                          alt="Panda Express Nutrition Calculator interface showing meal builder with selected items, real-time calorie calculation, and nutrition summary - Interactive nutrition calculator tool"
                          className="w-full rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                          loading="lazy"
                          width={800}
                          height={450}
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </CarouselItem>
                    <CarouselItem>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer"
                      >
                        <motion.img
                          src="/panda-expres-cal.png"
                          alt="Panda Express calorie calculator displaying menu items with calorie counts, nutrition breakdown, and meal planning features - Calorie tracking calculator"
                          className="w-full rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                          loading="lazy"
                          width={800}
                          height={450}
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </CarouselItem>
                    <CarouselItem>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer"
                      >
                        <motion.img
                          src="/panda-express.png"
                          alt="Panda Express restaurant and nutrition calculator overview showing menu items, healthy meal options, and nutrition information - Panda Express menu and calculator guide"
                          className="w-full rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                          loading="lazy"
                          width={800}
                          height={450}
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2 md:left-4" />
                  <CarouselNext className="right-2 md:right-4" />
                </Carousel>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Panda Express Nutrition PDF Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition Guide
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-6">
                Download or view the complete Panda Express Nutrition PDF guide for detailed nutrition information.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6"
              >
                <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="calculator-font"
                  >
                    <a
                      href="/Panda-Express-Nutrition.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      Download PDF
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="calculator-font"
                  >
                    <a
                      href="/Panda-Express-Nutrition.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in New Tab
                    </a>
                  </Button>
                </div>
                <div className="w-full rounded-xl overflow-hidden border border-border/40 shadow-lg">
                  <iframe
                    src="/Panda-Express-Nutrition.pdf"
                    className="w-full h-[600px] md:h-[800px]"
                    title="Panda Express Nutrition PDF Guide"
                    loading="lazy"
                  />
                </div>
              </motion.div>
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

        {/* Panda Express Nutrition Facts: Popular Meal Sizes Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition Facts: Popular Meal Sizes
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Knowing the base nutrition for different Panda Express sizes is the first step to a healthy meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="calculator-font font-semibold">Meal Type</TableHead>
                        <TableHead className="calculator-font font-semibold">Configuration</TableHead>
                        <TableHead className="calculator-font font-semibold">Avg. Calories</TableHead>
                        <TableHead className="calculator-font font-semibold">Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Bowl</TableCell>
                        <TableCell className="calculator-font">1 Side + 1 Entree</TableCell>
                        <TableCell className="calculator-font">450 – 900</TableCell>
                        <TableCell className="calculator-font">Weight Loss / Light Lunch</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 2 Entrees</TableCell>
                        <TableCell className="calculator-font">700 – 1,450</TableCell>
                        <TableCell className="calculator-font">Balanced Dinner</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Bigger Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 3 Entrees</TableCell>
                        <TableCell className="calculator-font">1,000 – 1,900</TableCell>
                        <TableCell className="calculator-font">High Protein / Bulking</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Cub Meal</TableCell>
                        <TableCell className="calculator-font">Junior Side + Entree</TableCell>
                        <TableCell className="calculator-font">250 – 500</TableCell>
                        <TableCell className="calculator-font">Kids & Small Snacks</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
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

        {/* High Protein & Low Calorie: Panda Express Healthy Options Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                High Protein & Low Calorie: Panda Express "Healthy" Options
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Many users on Reddit and fitness forums look for the "Healthiest Panda Express Meal." Based on 2026 nutritional data, here are the top picks for your macro goals:
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    The Best High Protein Choices
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Grilled Teriyaki Chicken: 33g Protein | 275 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          (Best for muscle building)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Black Pepper Sirloin Steak: 19g Protein | 210 Calories
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Kung Pao Chicken: 17g Protein | 320 Calories
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    The Best Low Calorie "Weight Loss" Sides
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Super Greens: Only 90 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          (The best alternative to Chow Mein)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Steamed White Rice (Cub Size): 390 Calories
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                    <p className="text-foreground calculator-font font-medium">
                      <span className="font-semibold">Senior Tip:</span> Swap your side of Fried Rice for Super Greens to save over 400 calories instantly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Panda Express Allergen & Macro Tracking Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Allergen & Macro Tracking
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  We update our database frequently to ensure accuracy for those with dietary restrictions. Our calculator includes:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sodium Tracking
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Essential for heart health and blood pressure management.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sugar Content
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Monitor the hidden sugars in popular sauces like Sweet & Sour or Orange Chicken.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Allergen Filters
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Quickly filter out dishes containing Peanuts, Sesame, Soy, or Gluten.
                  </p>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 text-center">
                <p className="text-foreground calculator-font text-base md:text-lg">
                  <span className="font-semibold">Note:</span> For a full offline breakdown, you can{" "}
                  <a
                    href="/Panda-Express-Nutrition.pdf"
                    download
                    className="text-primary hover:underline font-semibold"
                  >
                    Download the Panda Express Nutrition PDF (2026) Here
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      {/* Complete Nutrition Information Tables Section */}
      <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Complete Panda Express Nutrition Information
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8">
                Browse detailed nutrition facts for all Panda Express menu items, including entrees, sides, appetizers, beverages, and more.
              </p>
              
              <Accordion type="single" collapsible className="space-y-4">
                {/* More Nutrition Info */}
                <AccordionItem
                  value="more-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Sauces & More Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Sugars (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Sauce</TableCell>
                            <TableCell>1.80</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>16</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Apple Pie Roll</TableCell>
                            <TableCell>1.94</TableCell>
                            <TableCell>150</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>2</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Sauce</TableCell>
                            <TableCell>1.80</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>115</TableCell>
                            <TableCell>21</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chili Sauce</TableCell>
                            <TableCell>0.25</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>125</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Soy Sauce</TableCell>
                            <TableCell>0.21</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>375</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potsticker Sauce</TableCell>
                            <TableCell>0.40</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>290</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Mustard</TableCell>
                            <TableCell>0.25</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>115</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fortune Cookie</TableCell>
                            <TableCell>0.18</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Tree Top Apple Crisps</TableCell>
                            <TableCell>0.34</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Beef Nutrition */}
                <AccordionItem
                  value="beef-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Beef Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Beef Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Beijing Beef</TableCell>
                            <TableCell>5.60</TableCell>
                            <TableCell>480</TableCell>
                            <TableCell>27</TableCell>
                            <TableCell>600</TableCell>
                            <TableCell>46</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Beijing Beef – Cub Meal</TableCell>
                            <TableCell>4.20</TableCell>
                            <TableCell>360</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>450</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Sirloin Steak</TableCell>
                            <TableCell>5.10</TableCell>
                            <TableCell>180</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>590</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>19</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Sirloin Steak – Cub Meal</TableCell>
                            <TableCell>3.85</TableCell>
                            <TableCell>130</TableCell>
                            <TableCell>4.5</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef</TableCell>
                            <TableCell>5.44</TableCell>
                            <TableCell>150</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef – Cub Meal</TableCell>
                            <TableCell>4.10</TableCell>
                            <TableCell>110</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Specialty Nutrition */}
                <AccordionItem
                  value="specialty-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Specialty Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Dish</TableHead>
                            <TableHead>Serving (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Protein (g)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Fat (g)</TableHead>
                            <TableHead>Allergens</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Beyond Orange Chicken</TableCell>
                            <TableCell>4.75</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>47</TableCell>
                            <TableCell>22</TableCell>
                            <TableCell>None</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Beyond Orange Chicken – Cub Meal</TableCell>
                            <TableCell>3.6</TableCell>
                            <TableCell>330</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>36</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>None</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Chicken Nutrition */}
                <AccordionItem
                  value="chicken-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Chicken Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Chicken Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Chicken</TableCell>
                            <TableCell>6.30</TableCell>
                            <TableCell>280</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>1130</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Orange Chicken</TableCell>
                            <TableCell>5.92</TableCell>
                            <TableCell>550</TableCell>
                            <TableCell>27</TableCell>
                            <TableCell>950</TableCell>
                            <TableCell>59</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Orange Chicken – Cub Meal</TableCell>
                            <TableCell>4.44</TableCell>
                            <TableCell>415</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>710</TableCell>
                            <TableCell>44</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Chicken – Cub Meal</TableCell>
                            <TableCell>4.60</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>830</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Kung Pao Chicken</TableCell>
                            <TableCell>6.73</TableCell>
                            <TableCell>320</TableCell>
                            <TableCell>21</TableCell>
                            <TableCell>1050</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Kung Pao Chicken – Cub Meal</TableCell>
                            <TableCell>5.05</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>750</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>275</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>33</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>350</TableCell>
                            <TableCell>10.5</TableCell>
                            <TableCell>24.75</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Chicken</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>630</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>41</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Chicken – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>31</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Mushroom Chicken</TableCell>
                            <TableCell>5.70</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>840</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Mushroom Chicken – Cub Meal</TableCell>
                            <TableCell>4.30</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>650</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken</TableCell>
                            <TableCell>5.92</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>850</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>16</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken – Cub Meal</TableCell>
                            <TableCell>4.44</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>645</TableCell>
                            <TableCell>39</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potato Chicken</TableCell>
                            <TableCell>5.20</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>8</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potato Chicken – Cub Meal</TableCell>
                            <TableCell>3.90</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Cub Meals Nutrition */}
                <AccordionItem
                  value="cub-meals-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Cub Meals Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Cub Meal</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken Cub Meal</TableCell>
                            <TableCell>9.5</TableCell>
                            <TableCell>580</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>705</TableCell>
                            <TableCell>84</TableCell>
                            <TableCell>22</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken Cub Meal</TableCell>
                            <TableCell>9.3</TableCell>
                            <TableCell>400</TableCell>
                            <TableCell>16</TableCell>
                            <TableCell>700</TableCell>
                            <TableCell>36</TableCell>
                            <TableCell>28</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef Cub Meal</TableCell>
                            <TableCell>9.5</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>500</TableCell>
                            <TableCell>49</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Appetizers Nutrition */}
                <AccordionItem
                  value="appetizers-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Appetizers Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Appetizer</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Chicken Egg Roll (1 roll)</TableCell>
                            <TableCell>2.75</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chicken Potsticker (3 pcs)</TableCell>
                            <TableCell>3.30</TableCell>
                            <TableCell>160</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Cream Cheese Rangoon (3 pcs)</TableCell>
                            <TableCell>2.40</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>180</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Vegetable Spring Roll (2 rolls)</TableCell>
                            <TableCell>3.50</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>560</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>4</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Seafood Nutrition */}
                <AccordionItem
                  value="seafood-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Seafood Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Seafood Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Honey Walnut Shrimp</TableCell>
                            <TableCell>4.39</TableCell>
                            <TableCell>430</TableCell>
                            <TableCell>28</TableCell>
                            <TableCell>700</TableCell>
                            <TableCell>32</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Honey Walnut Shrimp – Cub Meal</TableCell>
                            <TableCell>3.30</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Wok-Fired Shrimp</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>1140</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Wok-Fired Shrimp – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>860</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Steamed Ginger Fish</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>1990</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Steamed Ginger Fish – Cub Meal</TableCell>
                            <TableCell>2.00</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>660</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Sides Nutrition */}
                <AccordionItem
                  value="sides-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Sides Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Side</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Chow Mein</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>600</TableCell>
                            <TableCell>23</TableCell>
                            <TableCell>1000</TableCell>
                            <TableCell>94</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Mein – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>860</TableCell>
                            <TableCell>57</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fried Rice</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>620</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>1000</TableCell>
                            <TableCell>101</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fried Rice – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>466</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>760</TableCell>
                            <TableCell>76</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">White Steamed Rice</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>118</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">White Steamed Rice – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>87</TableCell>
                            <TableCell>8</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens</TableCell>
                            <TableCell>10.00</TableCell>
                            <TableCell>130</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens – Cub Meal</TableCell>
                            <TableCell>7.50</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>290</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Fun</TableCell>
                            <TableCell>8.50</TableCell>
                            <TableCell>410</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>1110</TableCell>
                            <TableCell>73</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Fun – Cub Meal</TableCell>
                            <TableCell>6.20</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>810</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Vegetables Nutrition */}
                <AccordionItem
                  value="vegetables-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Vegetables Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Vegetable</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens Entree</TableCell>
                            <TableCell>7.00</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>260</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens – Cub Meal</TableCell>
                            <TableCell>5.25</TableCell>
                            <TableCell>60</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>4</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Eggplant Tofu</TableCell>
                            <TableCell>6.10</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>23</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Eggplant Tofu – Cub Meal</TableCell>
                            <TableCell>4.60</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Chicken Breast Nutrition */}
                <AccordionItem
                  value="chicken-breast-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Chicken Breast Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Chicken Breast Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Honey Sesame Chicken Breast</TableCell>
                            <TableCell>5.30</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>540</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>16</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Honey Sesame Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.00</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>400</TableCell>
                            <TableCell>26</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">String Bean Chicken Breast</TableCell>
                            <TableCell>5.60</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>560</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">String Bean Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.20</TableCell>
                            <TableCell>160</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>420</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweetfire Chicken Breast</TableCell>
                            <TableCell>5.80</TableCell>
                            <TableCell>360</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweetfire Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.40</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>280</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Chicken Breast</TableCell>
                            <TableCell>5.50</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>260</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.10</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Soup Nutrition */}
                <AccordionItem
                  value="soup-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Soup Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Hot & Sour Soup – Cup</TableCell>
                            <TableCell>12.20</TableCell>
                            <TableCell>120</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>880</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot & Sour Soup – Bowl</TableCell>
                            <TableCell>17.40</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>1260</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Beverages Nutrition */}
                <AccordionItem
                  value="beverages-nutrition"
                  className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                    Beverages Nutrition Info
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Sugars (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>135</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>140</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Medium</TableCell>
                            <TableCell>30.00</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>95</TableCell>
                            <TableCell>100</TableCell>
                            <TableCell>100</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Small</TableCell>
                            <TableCell>22.00</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>73</TableCell>
                            <TableCell>73</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola Zero Sugar – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Diet Coke – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sprite – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>129</TableCell>
                            <TableCell>128</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet Tea – Large</TableCell>
                            <TableCell>40.00</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>129</TableCell>
                            <TableCell>126</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Minute Maid Lemonade – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>550</TableCell>
                            <TableCell>350</TableCell>
                            <TableCell>138</TableCell>
                            <TableCell>132</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Watermelon Mango Refresher</TableCell>
                            <TableCell>24.00</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>52</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        {/* Why Use Our Panda Express Nutrition Tool Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Why Use Our Panda Express Nutrition Tool?
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  In 2026, transparency in fast food is more important than ever. Our tool is designed for:
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Fitness Enthusiasts
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Track your Macros (Protein/Carbs/Fats) for MyFitnessPal or Cronometer.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Diabetics
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Monitor sugar and carbohydrate intake accurately.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Families
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Ensure your kids are getting a balanced meal with our Cub Meal calculator.
                  </p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-foreground calculator-font text-lg mb-4">
                  Ready to build your meal?
                </p>
                <Button
                  size="lg"
                  onClick={scrollToCalculator}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl h-14 px-10 text-base font-semibold shadow-lg calculator-font"
                >
                  Scroll up to the calculator
                </Button>
              </div>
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
                    value="plate-calories"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      How many calories are in a Panda Express Plate?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      A typical Panda Express Plate averages between 800 and 1,300 calories, depending on whether you choose calorie-dense sides like Chow Mein or lighter options like Super Greens.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="lowest-calorie"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      What is the lowest calorie meal at Panda Express?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      The lowest calorie combination is a Bowl with Super Greens and Black Pepper Sirloin Steak, totaling approximately 300 calories.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="msg"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      Does Panda Express use MSG?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Panda Express does not add MSG to its ingredients, though it may occur naturally in some components like soy sauce.
                    </AccordionContent>
                  </AccordionItem>
                </div>

                <div>
                  <AccordionItem
                    value="weight-loss"
                    className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                      What is the best Panda Express meal for weight loss?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                      Reddit fitness communities highly recommend the "Power Bowl": Grilled Teriyaki Chicken with Super Greens (No Sauce). It provides high protein with minimal refined carbs.
                    </AccordionContent>
                  </AccordionItem>
                </div>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Panda Express Calculator Video Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                How to Use the Panda Express Nutrition Calculator
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8">
                Watch this video to learn how to use our nutrition calculator to track your meal calories and nutrition information.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 overflow-hidden"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                  <video
                    src="/panda-express-calculator.mp4"
                    controls
                    className="w-full h-full object-cover"
                    poster="/panda-express-calculator.png"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </motion.div>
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
