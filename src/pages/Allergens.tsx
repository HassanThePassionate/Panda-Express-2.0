import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { menuItems, allergens, Allergen } from "@/data/menuData";
import {
  AlertTriangle,
  Check,
  X,
  ShieldCheck,
  Info,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const allergenInfo: Record<Allergen, { description: string; icon: string }> = {
  Wheat: {
    description: "Contains wheat or wheat-derived ingredients",
    icon: "🌾",
  },
  Soy: { description: "Contains soy or soy-derived ingredients", icon: "🫘" },
  Milk: { description: "Contains milk or dairy products", icon: "🥛" },
  Egg: { description: "Contains eggs or egg products", icon: "🥚" },
  Peanuts: { description: "Contains peanuts or peanut products", icon: "🥜" },
  "Tree Nuts": {
    description: "Contains tree nuts (almonds, walnuts, etc.)",
    icon: "🌰",
  },
  Sesame: { description: "Contains sesame seeds or sesame oil", icon: "🫘" },
  Fish: {
    description: "Contains fish or fish-derived ingredients",
    icon: "🐟",
  },
  Shellfish: {
    description: "Contains shellfish (shrimp, crab, etc.)",
    icon: "🦐",
  },
};

const Allergens = () => {
  useEffect(() => {
    document.title = "Panda Express Allergen Information & Nutrition Guide";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Check Panda Express allergen information to learn about common allergens and make safe, informed meal choices."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Panda Express Allergen Information & Nutrition Guide"
      );
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Check Panda Express allergen information to learn about common allergens and make safe, informed meal choices."
      );
    }
    // Set robots meta tag
    let metaRobots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.name = "robots";
      document.head.appendChild(metaRobots);
    }
    metaRobots.content = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  }, []);

  const [selectedAllergen, setSelectedAllergen] = useState<Allergen | null>(
    null
  );

  const getItemsWithAllergen = (allergen: Allergen) => {
    return menuItems.filter((item) => item.allergens.includes(allergen));
  };

  const getItemsWithoutAllergen = (allergen: Allergen) => {
    return menuItems.filter((item) => !item.allergens.includes(allergen));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-rose-500/10 via-background to-amber-500/5 py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 text-rose-600 text-sm font-medium mb-4">
                <AlertTriangle className="h-4 w-4" />
                Allergen Information
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 calculator-font">
                Panda Express Allergen Menu Know What You Eat
              </h1>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-6"
              >
                <img
                  src="/panda-express-menu.webp"
                  alt="Panda Express allergen menu guide showing complete menu items with allergen information for wheat, soy, milk, eggs, peanuts, tree nuts, sesame, fish, and shellfish - Know what you eat at Panda Express"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </motion.div>
              <p className="text-lg text-muted-foreground calculator-font">
                Panda Express has a wide variety of food, but some dishes
                include allergens. This page lets you see which menu items have
                common allergens like wheat, soy, milk, eggs, peanuts, and
                sesame. Use it to find safer options before you order.
              </p>
            </motion.div>
          </div>
        </section>

        {/* What Allergens Do We Track */}
        <section className="py-12 container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Info className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  What Allergens Do We Track?
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                We keep track of 9 main food allergens in Panda Express menu
                items:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
                {allergens.map((allergen) => (
                  <div
                    key={allergen}
                    className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg border border-border/40"
                  >
                    <span className="text-2xl">
                      {allergenInfo[allergen].icon}
                    </span>
                    <span className="font-medium text-foreground calculator-font text-sm">
                      {allergen}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground calculator-font">
                Click any allergen above to see which menu items include it and
                which ones are safer choices.
              </p>
            </div>
          </motion.div>

          {/* How to Use the Allergen Tool */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  How to Use the Allergen Tool
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                It's easy to use this allergen checker:
              </p>
              <ol className="space-y-4 list-decimal list-inside">
                <li className="text-foreground calculator-font">
                  <strong>Choose an allergen</strong> from the list.
                </li>
                <li className="text-foreground calculator-font">
                  <strong>See menu items</strong> that contain it.
                </li>
                <li className="text-foreground calculator-font">
                  <strong>Look for safer alternatives</strong>
                </li>
                <li className="text-foreground calculator-font">
                  <strong>Order with more confidence</strong>
                </li>
              </ol>
              <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20">
                <p className="text-sm text-foreground calculator-font">
                  No sign-up needed. No confusion. Just clear answers.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Why This Allergen Menu Is Helpful */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Why This Allergen Menu Is Helpful
                </h2>
              </div>
              <ul className="space-y-3 list-disc list-inside">
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Supports people with food allergies
                  </strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Saves you time</strong>{" "}
                  before you order
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Easy to understand
                  </strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Mobile-friendly</strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Updated regularly</strong>{" "}
                  based on the latest menu information
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Useful for kids, adults, and families
                  </strong>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Allergen Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {allergens.map((allergen, index) => {
              const count = getItemsWithAllergen(allergen).length;
              const isSelected = selectedAllergen === allergen;

              return (
                <motion.button
                  key={allergen}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() =>
                    setSelectedAllergen(isSelected ? null : allergen)
                  }
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                      : "bg-card border-border/60 hover:border-primary/30 hover:shadow-md"
                  )}
                >
                  <span className="text-3xl mb-2 block">
                    {allergenInfo[allergen].icon}
                  </span>
                  <h3 className="font-semibold mb-1">{allergen}</h3>
                  <p
                    className={cn(
                      "text-sm",
                      isSelected
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {count} items contain
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Allergen Details */}
          {selectedAllergen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="bg-card rounded-2xl border border-border/60 p-6">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-5xl">
                    {allergenInfo[selectedAllergen].icon}
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {selectedAllergen}
                    </h2>
                    <p className="text-muted-foreground">
                      {allergenInfo[selectedAllergen].description}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Contains */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                        <X className="h-4 w-4 text-destructive" />
                      </div>
                      <h3 className="font-semibold text-foreground">
                        Contains {selectedAllergen} (
                        {getItemsWithAllergen(selectedAllergen).length})
                      </h3>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {getItemsWithAllergen(selectedAllergen).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 bg-destructive/5 rounded-xl border border-destructive/10"
                        >
                          <span className="font-medium text-foreground">
                            {item.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {item.calories} cal
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Safe */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-success" />
                      </div>
                      <h3 className="font-semibold text-foreground">
                        {selectedAllergen}-Free (
                        {getItemsWithoutAllergen(selectedAllergen).length})
                      </h3>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {getItemsWithoutAllergen(selectedAllergen).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 bg-success/5 rounded-xl border border-success/10"
                        >
                          <span className="font-medium text-foreground">
                            {item.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {item.calories} cal
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Default State */}
          {!selectedAllergen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Select an Allergen
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Click on any allergen above to see which menu items contain it
                and which are safe alternatives.
              </p>
            </motion.div>
          )}
        </section>

        {/* Important Notice */}
        <section className="container pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6">
              <div className="flex gap-4">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2 calculator-font">
                    Important Notice
                  </h3>
                  <p className="text-sm text-muted-foreground calculator-font">
                    Allergen information is for reference only. Panda Express
                    prepares food in shared kitchens, so cross-contamination is
                    possible. If you have a severe allergy, please speak with
                    the restaurant staff before ordering.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Allergens;
