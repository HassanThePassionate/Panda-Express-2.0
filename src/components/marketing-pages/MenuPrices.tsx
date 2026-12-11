"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  Utensils,
  DollarSign,
  Flame,
  Dumbbell,
  Users,
  CheckCircle,
  XCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Apple,
} from "lucide-react";
import { PANDA_EXPRESS_MENU_PRICES_FAQS } from "@/lib/seo/hours-and-menu-faqs";
import { AuthorByline } from "@/components/layout/AuthorByline";
import { AuthorCard } from "@/components/layout/AuthorCard";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

export default function MenuPrices() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
          <div className="container">
            <div className="mb-6 max-w-4xl mx-auto">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Menu" },
                ]}
                tone="hero"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <Utensils className="h-4 w-4" />
                2026 Complete Menu, Prices &amp; Nutrition Guide
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font tracking-tight">
                Panda Express Menu with Prices &amp; Calories
              </h1>
              <p className="text-base sm:text-lg text-primary-foreground/90 calculator-font leading-relaxed max-w-3xl mx-auto">
                Looking for the latest Panda Express menu with prices, calories, and popular food options? This complete guide covers everything you need to know before ordering, including bowls, plates, entrees, sides, appetizers, family meals, and nutrition information.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container px-4 py-4 flex justify-center">
            <AuthorByline date="2026-12-11" />
          </div>
        </div>

        <section className="container max-w-4xl mx-auto py-12 px-4 sm:px-6 space-y-12">
          {/* Featured Menu Dish Image */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-border/60 shadow-soft">
            <Image
              src="/panda-express-orange-chicken.webp"
              alt="Panda Express Menu Orange Chicken wok-tossed dish"
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Intro Overview */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
            <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
              Panda Express offers American Chinese cuisine with a wide variety of wok-tossed dishes, including fan favorites like Orange Chicken, Beijing Beef, Kung Pao Chicken, and Grilled Teriyaki Chicken. Whether you are ordering a quick lunch, planning a family meal, or checking calories before choosing your meal, understanding the menu options makes ordering easier.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
              In this updated Panda Express menu guide, you can explore current prices, meal sizes, popular dishes, healthier choices, and the best menu combinations to find the right option for your budget and dietary goals.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
              Prices vary by location. Use our{" "}
              <Link href="/" className="font-semibold text-primary hover:underline">Panda Express nutrition calculator</Link>{" "}
              to build your meal, then compare location examples in our{" "}
              <Link href="/blog/panda-express-menu-with-prices-2026" className="font-semibold text-primary hover:underline">menu with prices guide</Link>{" "}
              and protein options in our{" "}
              <Link href="/blog/grilled-teriyaki-chicken-panda-express-calories-protein-and-complete-guide-2026" className="font-semibold text-primary hover:underline">Grilled Teriyaki Chicken guide</Link>.
            </p>
          </div>

          {/* What Is on the Panda Express Menu? */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Utensils className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                What Is on the Panda Express Menu?
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express menu offers a wide selection of American Chinese dishes designed for different tastes, budgets, and meal preferences. Customers can choose from individual entrees, combination meals, family meals, sides, appetizers, drinks, and catering options.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The menu is built around wok-tossed dishes featuring popular proteins like chicken, beef, and shrimp, along with classic sides such as Chow Mein, Fried Rice, White Steamed Rice, and Super Greens. Whether you prefer something sweet and savory like Orange Chicken, a spicy option like Kung Pao Chicken, or a protein-focused meal like Grilled Teriyaki Chicken, there are plenty of choices available.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express menu items are usually organized into different meal formats:
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                <h3 className="font-bold text-foreground text-lg">Bowl</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A Panda Express Bowl is a simple single-person meal that includes one side and one entree. It is a popular choice for customers looking for a quick and affordable meal.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                <h3 className="font-bold text-foreground text-lg">Plate</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Panda Express Plate includes one side and two entrees, allowing customers to combine multiple flavors in one meal. It is one of the most commonly ordered options.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                <h3 className="font-bold text-foreground text-lg">Bigger Plate</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Bigger Plate comes with one side and three entrees, making it ideal for larger appetites or customers who want more variety.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                <h3 className="font-bold text-foreground text-lg">Family Meal</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Panda Express Family Meal is designed for sharing and includes multiple large entrees and sides, making it a convenient option for groups and families.
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Along with these meal options, the Panda Express menu also includes appetizers such as Spring Rolls, Cream Cheese Rangoon, and Chicken Egg Rolls, plus a variety of beverages and seasonal menu items.
            </p>
          </div>

          {/* Panda Express Menu Prices */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <DollarSign className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Menu Prices
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express menu prices vary slightly depending on location, taxes, and restaurant type, but most meals fall within an affordable fast-casual price range. Customers can choose from individual meals, combination plates, family-sized options, and a la carte items.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The most popular Panda Express meal options include the Bowl, Plate, and Bigger Plate. These options allow customers to customize their meal by choosing sides and entrees according to their appetite and budget.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Meal Prices
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Menu Item</th>
                      <th className="text-left p-4 font-semibold">Includes</th>
                      <th className="text-center p-4 font-semibold">Starting Price</th>
                      <th className="text-center p-4 font-semibold">Calories Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-bold text-foreground">Bowl</td>
                      <td className="p-4 text-muted-foreground">1 Side + 1 Entree</td>
                      <td className="p-4 text-center font-semibold text-primary">$9.30+</td>
                      <td className="p-4 text-center text-muted-foreground">115 to 1,170 Cal</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors bg-muted/20">
                      <td className="p-4 font-bold text-foreground">Plate</td>
                      <td className="p-4 text-muted-foreground">1 Side + 2 Entrees</td>
                      <td className="p-4 text-center font-semibold text-primary">$11.10+</td>
                      <td className="p-4 text-center text-muted-foreground">150 to 1,730 Cal</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-bold text-foreground">Bigger Plate</td>
                      <td className="p-4 text-muted-foreground">1 Side + 3 Entrees</td>
                      <td className="p-4 text-center font-semibold text-primary">$12.90+</td>
                      <td className="p-4 text-center text-muted-foreground">185 to 2,290 Cal</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors bg-muted/20">
                      <td className="p-4 font-bold text-foreground">Panda Cub Meal</td>
                      <td className="p-4 text-muted-foreground">Jr. Side + Jr. Entree + Drink</td>
                      <td className="p-4 text-center font-semibold text-primary">$7.80+</td>
                      <td className="p-4 text-center text-muted-foreground">Varies by choice</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Panda Express Bowl Price</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  The Panda Express Bowl is one of the most affordable ways to enjoy a complete meal. It includes your choice of one side and one entree, making it a good option for customers looking for a quick lunch or dinner.
                </p>
                <p className="text-sm font-semibold text-primary">Starting Price: Around $9.30+</p>
                <p className="text-xs text-muted-foreground">Includes: 1 Side, 1 Entree</p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Panda Express Plate Price</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  The Panda Express Plate gives more variety by including two entrees with one side. It is a popular choice for customers who want to combine different flavors in one meal.
                </p>
                <p className="text-sm font-semibold text-primary">Starting Price: Around $11.10+</p>
                <p className="text-xs text-muted-foreground">Includes: 1 Side, 2 Entrees</p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Panda Express Bigger Plate Price</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  The Bigger Plate is designed for bigger appetites and includes an additional entree compared with the standard Plate.
                </p>
                <p className="text-sm font-semibold text-primary">Starting Price: Around $12.90+</p>
                <p className="text-xs text-muted-foreground">Includes: 1 Side, 3 Entrees</p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Panda Express Family Meal Price</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  For groups and families, Panda Express offers larger meal options with multiple entrees and sides. These bundles provide better value compared with ordering several individual meals.
                </p>
                <p className="text-sm font-semibold text-primary">Starting Price: Around $43.00+</p>
                <p className="text-xs text-muted-foreground">Includes: 2 Large Sides, 3 Large Entrees</p>
              </div>
            </div>
          </div>

          {/* Panda Express Menu Categories */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Menu Categories
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express menu is divided into several categories, making it easier to choose meals based on taste, portion size, and dietary preferences. From signature entrees and premium dishes to sides, appetizers, and drinks, customers can customize their meals with different combinations.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Below are the main categories available on the Panda Express menu.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                  Panda Express Entrees Menu
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Panda Express entrees are the main dishes of the menu and include a variety of chicken, beef, and seafood options. Most entrees are wok-tossed with flavorful sauces, vegetables, and traditional American Chinese-inspired seasonings.
                </p>

                <h4 className="font-bold text-foreground text-base mb-3">Popular Panda Express Chicken Entrees</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Orange Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Panda Express Orange Chicken is the brand’s most popular dish. It features crispy chicken pieces coated in a sweet, tangy, and slightly spicy orange sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 560 Cal</span>
                      <span className="text-primary">Protein: 19g</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Grilled Teriyaki Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Grilled Teriyaki Chicken is a high-protein option made with grilled chicken served with a sweet teriyaki sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 280 Cal</span>
                      <span className="text-primary">Protein: 38g</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Kung Pao Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Kung Pao Chicken combines chicken, peanuts, vegetables, and a spicy Sichuan-inspired sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 270 Cal</span>
                      <span className="text-primary">Protein: 20g</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Mushroom Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Mushroom Chicken includes tender chicken, mushrooms, and zucchini tossed in a light ginger soy sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 180 Cal</span>
                      <span className="text-primary">Protein: 13g</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20 sm:col-span-2">
                    <p className="font-bold text-foreground">String Bean Chicken Breast</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      A lighter chicken option made with chicken breast, string beans, and onions in a savory sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 210 Cal</span>
                      <span className="text-primary">Protein: 15g</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-foreground text-base mb-3">Panda Express Beef Entrees</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Panda Express beef dishes offer rich flavors with wok-cooked beef, vegetables, and signature sauces.
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Beijing Beef</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Crispy beef strips combined with bell peppers, onions, and a sweet-tangy sauce.
                    </p>
                    <div className="text-xs font-semibold space-y-0.5">
                      <p>Calories: 480 Cal</p>
                      <p className="text-primary">Protein: 14g</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Broccoli Beef</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Tender beef with fresh broccoli in a ginger soy sauce.
                    </p>
                    <div className="text-xs font-semibold space-y-0.5">
                      <p>Calories: 190 Cal</p>
                      <p className="text-primary">Protein: 17g</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Black Pepper Sirloin Steak</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Sirloin steak wok-seared with vegetables and black pepper sauce.
                    </p>
                    <div className="text-xs font-semibold space-y-0.5">
                      <p>Calories: 200 Cal</p>
                      <p className="text-primary">Protein: 17g</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-foreground text-base mb-3">Panda Express Premium Entrees</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Premium entrees include higher-cost proteins such as shrimp, steak, and specialty dishes. These items may include an additional charge depending on the meal option.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Honey Walnut Shrimp</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Large tempura-battered shrimp tossed in honey sauce and topped with glazed walnuts.
                    </p>
                    <p className="text-xs font-semibold">Calories: 340 Cal</p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground">Shanghai Angus Steak</p>
                    <p className="text-xs text-muted-foreground mb-2">
                      Premium steak entree served with savory sauce.
                    </p>
                    <div className="flex gap-4 text-xs font-semibold">
                      <span>Calories: 310 Cal</span>
                      <span className="text-primary">Protein: 22g</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-foreground text-base mb-3">Panda Express Sides Menu</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Sides complete every Panda Express meal and can be selected with Bowls, Plates, and Bigger Plates. Popular side options include:
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Chow Mein</p>
                    <p className="text-xs text-muted-foreground">Stir-fried noodles with vegetables and savory seasoning.</p>
                    <p className="text-xs font-semibold mt-1">Calories: 520 Cal</p>
                  </div>
                  <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Fried Rice</p>
                    <p className="text-xs text-muted-foreground">Traditional fried rice with vegetables, eggs, and seasonings.</p>
                    <p className="text-xs font-semibold mt-1">Calories: 610 Cal</p>
                  </div>
                  <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">White Steamed Rice</p>
                    <p className="text-xs text-muted-foreground">A simple rice option that pairs well with any entree.</p>
                    <p className="text-xs font-semibold mt-1">Calories: 570 Cal</p>
                  </div>
                  <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Brown Steamed Rice</p>
                    <p className="text-xs text-muted-foreground">A whole-grain rice option with a slightly nutty flavor.</p>
                    <p className="text-xs font-semibold mt-1">Calories: 420 Cal</p>
                  </div>
                  <div className="p-3 rounded-xl border border-border/60 bg-muted/20 sm:col-span-2">
                    <p className="font-bold text-foreground text-sm">Super Greens</p>
                    <p className="text-xs text-muted-foreground">A vegetable-based side made with broccoli, kale, and cabbage.</p>
                    <p className="text-xs font-semibold mt-1 text-green-600">Calories: 180 Cal</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-foreground text-base mb-2">Panda Express Appetizers Menu</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Panda Express appetizers are smaller items that can be added to meals or shared. Popular appetizer options include:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                  <li>• Veggie Spring Rolls</li>
                  <li>• Cream Cheese Rangoon</li>
                  <li>• Chicken Egg Roll</li>
                  <li>• Chicken Potstickers</li>
                  <li>• Hot &amp; Sour Soup</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">These options are commonly chosen as side additions or quick snacks.</p>
              </div>

              <div>
                <h4 className="font-bold text-foreground text-base mb-2">Panda Express Drinks Menu</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  The drinks menu includes fountain beverages, bottled drinks, and crafted refreshers. Popular drink options include:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                  <li>• Strawberry Dragonfruit Refresher</li>
                  <li>• Mango Guava Tea</li>
                  <li>• Peach Lychee Refresher</li>
                  <li>• Pomegranate Lemonade</li>
                  <li>• Coca-Cola Products</li>
                  <li>• Bottled Water</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">Customers can choose drinks individually or add them to meal bundles.</p>
              </div>
            </div>
          </div>

          {/* Panda Express Entrees Menu With Prices & Calories */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Entrees Menu With Prices &amp; Calories
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express entrees menu includes a variety of chicken, beef, shrimp, and specialty dishes prepared with wok-tossed cooking techniques and signature sauces. Customers can select these entrees individually or combine them with sides in a Bowl, Plate, or Bigger Plate meal.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Below is the updated list of popular Panda Express entrees with estimated prices, calories, and protein information.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Chicken Entrees
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Entree</th>
                      <th className="text-left p-3.5 font-semibold">Description</th>
                      <th className="text-center p-3.5 font-semibold">Price</th>
                      <th className="text-center p-3.5 font-semibold">Calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { name: "Orange Chicken", desc: "Crispy chicken pieces tossed in a sweet and tangy orange sauce", price: "$5.40+", cal: "560 Cal" },
                      { name: "Hot Orange Chicken", desc: "Spicy version of Orange Chicken with added chili flavors", price: "$5.40+", cal: "380 Cal" },
                      { name: "Grilled Teriyaki Chicken", desc: "Grilled chicken served with teriyaki sauce", price: "$5.40+", cal: "280 Cal" },
                      { name: "Kung Pao Chicken", desc: "Chicken with peanuts, vegetables, and spicy Sichuan sauce", price: "$5.40+", cal: "270 Cal" },
                      { name: "Mushroom Chicken", desc: "Chicken, mushrooms, and zucchini in ginger soy sauce", price: "$5.40+", cal: "180 Cal" },
                      { name: "String Bean Chicken Breast", desc: "Chicken breast with string beans and onions", price: "$5.40+", cal: "210 Cal" },
                      { name: "Honey Sesame Chicken Breast", desc: "Crispy chicken with vegetables and honey sesame sauce", price: "$5.40+", cal: "420 Cal" },
                      { name: "Black Pepper Chicken", desc: "Chicken with celery, onions, and black pepper sauce", price: "$5.40+", cal: "200 Cal" },
                      { name: "SweetFire Chicken Breast", desc: "Crispy chicken with sweet chili sauce and vegetables", price: "$5.40+", cal: "360 Cal" },
                      { name: "Sweet & Sour Chicken", desc: "Crispy chicken breast with peppers, onions, and sauce", price: "$5.40+", cal: "300 Cal" },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground whitespace-nowrap">{row.name}</td>
                        <td className="p-3.5 text-muted-foreground text-xs sm:text-sm">{row.desc}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                        <td className="p-3.5 text-center font-medium text-foreground whitespace-nowrap">{row.cal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Beef Entrees
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Entree</th>
                      <th className="text-left p-3.5 font-semibold">Description</th>
                      <th className="text-center p-3.5 font-semibold">Price</th>
                      <th className="text-center p-3.5 font-semibold">Calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { name: "Beijing Beef", desc: "Crispy beef with bell peppers, onions, and sweet-tangy sauce", price: "$5.40+", cal: "480 Cal" },
                      { name: "Broccoli Beef", desc: "Tender beef with broccoli in ginger soy sauce", price: "$5.40+", cal: "190 Cal" },
                      { name: "Black Pepper Sirloin Steak", desc: "Premium steak with vegetables and black pepper sauce", price: "$6.90+", cal: "200 Cal" },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground whitespace-nowrap">{row.name}</td>
                        <td className="p-3.5 text-muted-foreground text-xs sm:text-sm">{row.desc}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                        <td className="p-3.5 text-center font-medium text-foreground whitespace-nowrap">{row.cal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                Panda Express Shrimp &amp; Premium Entrees
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Premium entrees include higher-cost ingredients and may have an additional charge when added to meal combinations.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Entree</th>
                      <th className="text-left p-3.5 font-semibold">Description</th>
                      <th className="text-center p-3.5 font-semibold">Price</th>
                      <th className="text-center p-3.5 font-semibold">Calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { name: "Honey Walnut Shrimp", desc: "Tempura-battered shrimp with honey sauce and glazed walnuts", price: "$6.90+", cal: "340 Cal" },
                      { name: "Shanghai Angus Steak", desc: "Premium steak entree with savory sauce", price: "$6.90+", cal: "310 Cal" },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground whitespace-nowrap">{row.name}</td>
                        <td className="p-3.5 text-muted-foreground text-xs sm:text-sm">{row.desc}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                        <td className="p-3.5 text-center font-medium text-foreground whitespace-nowrap">{row.cal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Best Panda Express Entrees for Different Goals
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best High-Protein Option</p>
                  <p className="text-primary font-bold text-base mt-1">Grilled Teriyaki Chicken</p>
                  <p className="text-xs text-muted-foreground">Calories: 460 | Protein: 46g with Super Greens</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    A strong choice for customers looking for a protein-focused meal with fewer calories.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Most Popular Panda Express Entree</p>
                  <p className="text-primary font-bold text-base mt-1">Orange Chicken</p>
                  <p className="text-xs text-muted-foreground">560 Cal | Protein: 19g</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Orange Chicken remains one of the most recognized Panda Express menu items because of its crispy texture and signature sweet orange glaze.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Lower-Calorie Entree Choice</p>
                  <p className="text-primary font-bold text-base mt-1">Broccoli Beef</p>
                  <p className="text-xs text-muted-foreground">Calories: 190 Cal</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    A lighter option when paired with vegetables or Super Greens.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Panda Express Sides Menu With Prices & Calories */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Sides Menu With Prices &amp; Calories
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express sides menu includes classic Chinese-inspired side dishes that complete your meal. Customers can choose from noodles, rice options, and vegetable-based sides when ordering a Bowl, Plate, or Bigger Plate.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Whether you prefer a traditional combination like Chow Mein with Orange Chicken or a lighter option like Super Greens, Panda Express offers different side choices to match your taste and nutrition goals.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Side Options
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Side Item</th>
                      <th className="text-left p-3.5 font-semibold">Description</th>
                      <th className="text-center p-3.5 font-semibold">Price</th>
                      <th className="text-center p-3.5 font-semibold">Calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { name: "Chow Mein", desc: "Stir-fried noodles with vegetables and savory seasoning", price: "$4.60+", cal: "520 Cal" },
                      { name: "Fried Rice", desc: "Rice cooked with vegetables, eggs, and seasonings", price: "$4.60+", cal: "610 Cal" },
                      { name: "White Steamed Rice", desc: "Steamed white rice with a simple flavor", price: "$4.60+", cal: "570 Cal" },
                      { name: "Brown Steamed Rice", desc: "Whole-grain rice option with a nutty flavor", price: "$4.60+", cal: "420 Cal" },
                      { name: "Super Greens", desc: "Fresh vegetables including broccoli, kale, and cabbage", price: "$4.60+", cal: "180 Cal" },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground whitespace-nowrap">{row.name}</td>
                        <td className="p-3.5 text-muted-foreground text-xs sm:text-sm">{row.desc}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                        <td className="p-3.5 text-center font-medium text-foreground whitespace-nowrap">{row.cal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Chow Mein</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Panda Express Chow Mein is one of the most popular side choices. It features stir-fried noodles mixed with cabbage, celery, and onions for a savory and satisfying addition to any entree.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Calories: 520 Cal</span>
                  <span>Protein: 14g</span>
                  <span className="text-primary">Price: $4.60+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Fried Rice</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Panda Express Fried Rice combines cooked rice with vegetables, eggs, and traditional seasonings. It is a classic side option that pairs well with almost every entree.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Calories: 610 Cal</span>
                  <span>Protein: 15g</span>
                  <span className="text-primary">Price: $4.60+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">White Steamed Rice</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  White Steamed Rice is a simple side option that works well for customers who want a mild flavor to balance stronger sauces and spicy entrees.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Calories: 570 Cal</span>
                  <span>Protein: 11g</span>
                  <span className="text-primary">Price: $4.60+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Brown Steamed Rice</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Brown Steamed Rice provides a whole-grain alternative to traditional white rice. It has a slightly richer flavor and is often selected by customers looking for a more balanced meal.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Calories: 420 Cal</span>
                  <span>Protein: 9g</span>
                  <span className="text-primary">Price: $4.60+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Super Greens</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Super Greens is the lowest-calorie side option on the Panda Express menu. It combines vegetables like broccoli, kale, and cabbage, making it a popular choice for lighter meals.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span className="text-green-600">Calories: 180 Cal</span>
                  <span>Protein: 8g</span>
                  <span className="text-primary">Price: $4.60+</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Best Panda Express Side Choices
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Lowest Calorie Side</p>
                  <p className="text-green-600 font-bold text-base mt-1">Mixed Vegetables</p>
                  <p className="text-xs text-muted-foreground">Mixed Vegetables: 80 Calories | Protein: 4g</p>
                  <p className="text-xs text-muted-foreground mt-2">Great option for lighter meals</p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Most Popular Side</p>
                  <p className="text-primary font-bold text-base mt-1">Chow Mein</p>
                  <p className="text-xs text-muted-foreground">Classic Panda Express pairing</p>
                  <p className="text-xs text-muted-foreground mt-2">Works well with chicken and beef entrees</p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best Balanced Combination</p>
                  <p className="text-primary font-bold text-base mt-1">Super Greens + Grilled Teriyaki Chicken</p>
                  <p className="text-xs text-muted-foreground">Higher protein</p>
                  <p className="text-xs text-muted-foreground mt-2">Lower calorie meal option</p>
                </div>
              </div>
            </div>
          </div>

          {/* Panda Express Appetizers Menu With Prices & Calories */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Appetizers Menu With Prices &amp; Calories
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express appetizers menu includes smaller portions of crispy and flavorful items that can be enjoyed as a snack, side addition, or shared with others. These appetizers are a popular choice for customers who want something extra with their Bowl, Plate, or Bigger Plate meal.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              From crispy spring rolls to creamy Rangoon and savory egg rolls, Panda Express offers several appetizer options inspired by classic American Chinese flavors.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Appetizers Price &amp; Nutrition Table
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Appetizer</th>
                      <th className="text-left p-3.5 font-semibold">Description</th>
                      <th className="text-center p-3.5 font-semibold">Price</th>
                      <th className="text-center p-3.5 font-semibold">Calories</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { name: "Veggie Spring Roll (2 pcs)", desc: "Crispy vegetable-filled rolls served as a light appetizer", price: "$2.10+", cal: "240 Cal" },
                      { name: "Cream Cheese Rangoon (3 pcs)", desc: "Crispy wonton shells filled with cream cheese and savory flavors", price: "$2.10+", cal: "190 Cal" },
                      { name: "Chicken Egg Roll", desc: "Fried egg roll filled with chicken and vegetables", price: "$2.10+", cal: "200 Cal" },
                      { name: "Chicken Potstickers (3 pcs)", desc: "Pan-seared dumplings filled with chicken and vegetables", price: "$2.10+", cal: "160 Cal" },
                      { name: "Hot & Sour Soup", desc: "Tangy soup with tofu, mushrooms, and vegetables", price: "$2.50+", cal: "140 Cal" },
                    ].map((row, idx) => (
                      <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground whitespace-nowrap">{row.name}</td>
                        <td className="p-3.5 text-muted-foreground text-xs sm:text-sm">{row.desc}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                        <td className="p-3.5 text-center font-medium text-foreground whitespace-nowrap">{row.cal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Veggie Spring Roll</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Panda Express Veggie Spring Rolls are crispy rolls filled with vegetables and cooked until golden. They are a simple appetizer choice that pairs well with any entree.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Serving Size: 2 pieces</span>
                  <span>Calories: 240 Cal</span>
                  <span className="text-primary">Price: $2.10+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Cream Cheese Rangoon</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Cream Cheese Rangoon features crispy wonton shells filled with a creamy cheese mixture. It is one of the most popular appetizer choices for customers who enjoy a crunchy and creamy combination.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Serving Size: 3 pieces</span>
                  <span>Calories: 190 Cal</span>
                  <span className="text-primary">Price: $2.10+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Chicken Egg Roll</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  The Chicken Egg Roll combines seasoned chicken with vegetables wrapped in a crispy outer shell. It is a classic appetizer option that adds extra flavor and texture to a Panda Express meal.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Serving Size: 1 piece</span>
                  <span>Calories: 200 Cal</span>
                  <span className="text-primary">Price: $2.10+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Chicken Potstickers</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Panda Express Chicken Potstickers are filled dumplings with a savory chicken and vegetable filling. They offer a softer texture compared with fried appetizers while still providing a flavorful side option.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Serving Size: 3 pieces</span>
                  <span>Calories: 160 Cal</span>
                  <span className="text-primary">Price: $2.10+</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-1">Hot &amp; Sour Soup</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                  Hot &amp; Sour Soup is a warm appetizer option made with tofu, mushrooms, and vegetables. It provides a lighter alternative compared with fried appetizers.
                </p>
                <div className="flex gap-4 text-xs font-semibold">
                  <span>Calories: 140 Cal for a cup</span>
                  <span>Protein: 9g</span>
                  <span className="text-primary">Price: $2.50+</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Best Panda Express Appetizer Choices
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best Crispy Appetizer</p>
                  <p className="text-primary font-bold text-base mt-1">Chicken Egg Roll</p>
                  <p className="text-xs text-muted-foreground">Classic flavor, crispy texture</p>
                  <p className="text-xs text-muted-foreground mt-1">Pairs well with most entrees</p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Lowest Calorie Option</p>
                  <p className="text-green-600 font-bold text-base mt-1">Hot &amp; Sour Soup</p>
                  <p className="text-xs text-muted-foreground">Around 120 calories</p>
                  <p className="text-xs text-muted-foreground mt-1">Good choice for a lighter addition</p>
                </div>
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best Sharing Option</p>
                  <p className="text-primary font-bold text-base mt-1">Cream Cheese Rangoon</p>
                  <p className="text-xs text-muted-foreground">Easy to share</p>
                  <p className="text-xs text-muted-foreground mt-1">Popular side choice</p>
                </div>
              </div>
            </div>
          </div>

          {/* Panda Express Family Meals & Catering Menu With Prices */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Family Meals &amp; Catering Menu With Prices
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express Family Meal menu is designed for groups, families, office lunches, and gatherings. Instead of ordering separate individual meals, customers can choose larger bundles that include multiple entrees and sides at a better overall value.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Family meals allow customers to mix different Panda Express favorites, making them a convenient option when serving multiple people with different tastes.
            </p>

            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
              <h3 className="text-lg font-bold text-foreground calculator-font">
                Panda Express Family Meal Price
              </h3>
              <p className="text-sm text-muted-foreground">
                The standard Panda Express Family Meal includes multiple large portions of sides and entrees, making it suitable for sharing.
              </p>
              <p className="text-lg font-bold text-primary">5-Person Family Meal: Around $43.00+</p>
              <div className="text-xs text-muted-foreground space-y-1">
                <p><strong>Includes:</strong> 2 Large Sides, 3 Large Entrees</p>
                <p><strong>Best For:</strong> Family dinners, small gatherings, group meals</p>
              </div>
              <p className="text-xs text-muted-foreground pt-1">
                The Family Meal provides a lower cost per person compared with ordering multiple individual Plates or Bigger Plates.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Bundle Options
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                  <h4 className="font-bold text-foreground">Bowl Bundle</h4>
                  <p className="text-xs text-muted-foreground">
                    A Bowl Bundle combines a single entree meal with a drink for customers who want a complete individual meal.
                  </p>
                  <p className="text-xs font-semibold text-foreground">Includes: 1 Side, 1 Entree, Medium Drink</p>
                  <p className="text-sm font-bold text-primary">Price: Around $11.60+</p>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                  <h4 className="font-bold text-foreground">Plate Bundle</h4>
                  <p className="text-xs text-muted-foreground">
                    The Plate Bundle offers more variety with two entrees and a drink.
                  </p>
                  <p className="text-xs font-semibold text-foreground">Includes: 1 Side, 2 Entrees, Medium Drink</p>
                  <p className="text-sm font-bold text-primary">Price: Around $13.40+</p>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                  <h4 className="font-bold text-foreground">Bigger Plate Bundle</h4>
                  <p className="text-xs text-muted-foreground">
                    The Bigger Plate Bundle is ideal for customers who want extra food and more entree choices.
                  </p>
                  <p className="text-xs font-semibold text-foreground">Includes: 1 Side, 3 Entrees, Medium Drink</p>
                  <p className="text-sm font-bold text-primary">Price: Around $15.20+</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                Panda Express Catering Menu
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                The Panda Express catering menu is designed for larger events, including business meetings, parties, celebrations, and group gatherings. Catering options include party-size entrees, large sides, appetizers, and complete party bundles.
              </p>

              <div className="overflow-x-auto rounded-xl border border-border/60 mb-4">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Catering Item</th>
                      <th className="text-center p-3.5 font-semibold">Serves</th>
                      <th className="text-center p-3.5 font-semibold">Starting Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-border/60">
                    {[
                      { item: "Party Size Side", serves: "10–12 People", price: "$17.00+" },
                      { item: "Party Size Entree", serves: "12–14 People", price: "$42.00+" },
                      { item: "Party Size Appetizer", serves: "12–14 People", price: "$42.00+" },
                      { item: "12–16 Person Party Bundle", serves: "12–16 People", price: "$112.00+" },
                      { item: "18–22 Person Party Bundle", serves: "18–22 People", price: "$159.00+" },
                      { item: "26–30 Person Party Bundle", serves: "26–30 People", price: "$201.00+" },
                    ].map((row, idx) => (
                      <tr key={row.item} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground">{row.item}</td>
                        <td className="p-3.5 text-center text-muted-foreground">{row.serves}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h4 className="font-bold text-foreground text-base mb-2">What Comes With Panda Express Catering?</h4>
                <p className="text-xs text-muted-foreground mb-2">Depending on the package selected, Panda Express catering can include:</p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1 mb-3">
                  <li>Large entree trays</li>
                  <li>Large side trays</li>
                  <li>Appetizers</li>
                  <li>Fortune cookies</li>
                  <li>Serving portions for groups</li>
                </ul>
                <p className="text-xs text-muted-foreground">Popular catering entree choices include: Orange Chicken, Beijing Beef, Grilled Teriyaki Chicken, Chow Mein, and Fried Rice.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best Value for Families</p>
                  <p className="text-primary font-bold text-sm mt-1">5-Person Family Meal</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    It provides multiple large entrees and sides, making it one of the easiest ways to serve a group while keeping the overall cost lower.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                  <p className="font-bold text-foreground text-sm">Best For Office Lunches</p>
                  <p className="text-primary font-bold text-sm mt-1">Panda Express Catering Bundles</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Large trays allow businesses and events to serve many guests with different food preferences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Healthy Panda Express Options */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Apple className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Healthy Panda Express Options (Low Calorie &amp; High Protein Choices)
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Choosing a healthier meal at Panda Express is possible by selecting the right combination of entrees and sides. While many menu items are known for bold flavors and sauces, customers can build balanced meals by focusing on lean proteins, vegetables, and portion sizes.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express nutrition menu includes several options that work well for customers who are tracking calories, increasing protein intake, or looking for lighter meal choices.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground">Best Low-Calorie Panda Express Meals</h3>
                <p className="text-primary font-bold text-sm">Super Greens + Broccoli Beef</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  This combination is one of the lowest-calorie meal choices available at Panda Express.
                </p>
                <p className="text-xs font-semibold text-foreground">Nutrition: 370 Cal | Protein: 25g</p>
                <p className="text-xs text-muted-foreground">
                  This option provides vegetables, protein, and a lighter meal without adding high-calorie sides.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground">Best High-Protein Panda Express Meals</h3>
                <p className="text-primary font-bold text-sm">Grilled Teriyaki Chicken Plate</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Grilled Teriyaki Chicken is one of the best protein-focused choices on the Panda Express menu.
                </p>
                <p className="text-xs font-semibold text-foreground">Entree nutrition: 280 Cal | Protein: 38g. With Super Greens: 460 Cal | Protein: 46g</p>
                <p className="text-xs text-muted-foreground">
                  Pairing it with Super Greens creates a balanced meal with a strong protein-to-calorie ratio.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
              <h3 className="font-bold text-foreground text-base">Double Protein Plate</h3>
              <p className="text-xs text-muted-foreground">
                For customers looking to maximize protein intake, the Double Protein Plate combines two protein-based entrees with a side.
              </p>
              <div className="text-xs space-y-1 font-medium text-foreground">
                <p>• Recommended Combination: Grilled Teriyaki Chicken + Black Pepper Sirloin Steak + Super Greens</p>
                <p>• Nutrition: Protein: 63g | Calories: 660 Cal</p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-3">
                  Best Panda Express Options For Weight Loss
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 space-y-2">
                    <p className="font-bold text-green-700 dark:text-green-400 text-sm flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4" /> Choose:
                    </p>
                    <ul className="text-xs sm:text-sm text-foreground space-y-1">
                      <li>✅ Super Greens</li>
                      <li>✅ Grilled Teriyaki Chicken</li>
                      <li>✅ Broccoli Beef</li>
                      <li>✅ String Bean Chicken Breast</li>
                      <li>✅ Smaller meal portions like Bowls</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
                    <p className="font-bold text-red-700 dark:text-red-400 text-sm flex items-center gap-1.5">
                      <XCircle className="h-4 w-4" /> Limit:
                    </p>
                    <ul className="text-xs sm:text-sm text-foreground space-y-1">
                      <li>❌ Large portions of fried sides</li>
                      <li>❌ Extra sauces</li>
                      <li>❌ High-calorie fried combinations</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Healthiest Panda Express Side Options
                </h3>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1.5">
                  <li><strong>Super Greens:</strong> Super Greens is one of the best side choices for customers looking for more vegetables. (Calories: 180 Cal)</li>
                  <li><strong>Brown Steamed Rice:</strong> Brown Steamed Rice provides a whole-grain alternative compared with traditional rice options. (Calories: 420 Cal)</li>
                  <li><strong>White Steamed Rice:</strong> A simple side option that can help balance stronger-flavored entrees. (Calories: 570 Cal)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-3">
                  Highest Protein Panda Express Options
                </h3>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3.5 font-semibold">Menu Item</th>
                        <th className="text-center p-3.5 font-semibold">Calories</th>
                        <th className="text-center p-3.5 font-semibold">Protein</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {[
                        { name: "Teriyaki Chicken", cal: "340 Cal", protein: "41g" },
                        { name: "Grilled Teriyaki Chicken", cal: "280 Cal", protein: "38g" },
                        { name: "Grilled Asian Chicken", cal: "300 Cal", protein: "36g" },
                        { name: "Chinese Spare Ribs", cal: "370 Cal", protein: "28g" },
                      ].map((row, idx) => (
                        <tr key={row.name} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                          <td className="p-3.5 font-bold text-foreground">{row.name}</td>
                          <td className="p-3.5 text-center text-muted-foreground">{row.cal}</td>
                          <td className="p-3.5 text-center font-bold text-primary">{row.protein}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground text-base">How to Build a Balanced Panda Express Meal</h3>
                <p className="text-xs text-muted-foreground mb-2">A balanced Panda Express order usually includes:</p>
                <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 pl-4 list-disc">
                  <li><strong>1 Protein Choice:</strong> Grilled Teriyaki Chicken, Black Pepper Sirloin Steak, or Chicken Breast Entrees</li>
                  <li><strong>1 Vegetable Side:</strong> Super Greens</li>
                  <li><strong>1 Optional Carb:</strong> Brown Rice, White Rice, or Chow Mein</li>
                </ul>
                <p className="text-xs text-muted-foreground pt-1">
                  This combination helps create a meal with protein, carbohydrates, and vegetables while keeping portions controlled.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Nutrition Information & Calories Guide */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Flame className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Nutrition Information &amp; Calories Guide
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Understanding the Panda Express nutrition menu can help you choose meals that match your health goals, whether you are tracking calories, increasing protein intake, or simply making better food choices.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express provides a wide range of options, from higher-calorie crispy entrees to lighter protein-focused meals and vegetable-based sides. Calories, protein, and portion sizes can vary depending on the entree and side combination you choose.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                Panda Express Calories By Menu Category
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                The calorie amount of a Panda Express meal depends mainly on your entree choice, side selection, sauces, and portion size.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Menu Category</th>
                      <th className="text-center p-3.5 font-semibold">Average Calories</th>
                      <th className="text-center p-3.5 font-semibold">Protein Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { cat: "Chicken Entrees", cal: "180 to 560 Cal", pro: "8 to 41g" },
                      { cat: "Beef Entrees", cal: "190 to 480 Cal", pro: "14 to 22g" },
                      { cat: "Seafood Entrees", cal: "190 to 360 Cal", pro: "9 to 17g" },
                      { cat: "Sides", cal: "80 to 610 Cal", pro: "4 to 15g" },
                      { cat: "Appetizers", cal: "130 to 240 Cal", pro: "4 to 6g" },
                    ].map((row, idx) => (
                      <tr key={row.cat} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-bold text-foreground">{row.cat}</td>
                        <td className="p-3.5 text-center text-muted-foreground">{row.cal}</td>
                        <td className="p-3.5 text-center font-semibold text-primary">{row.pro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Panda Express High Protein Foods
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  For customers focused on protein intake, some Panda Express menu items provide significantly more protein compared with other choices.
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Grilled Teriyaki Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">One of the highest protein standard entrees on the menu.</p>
                    <p className="text-xs font-semibold">Calories: 280 Cal | Protein: 38g</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Teriyaki Chicken</p>
                    <p className="text-xs text-muted-foreground mb-2">The highest protein standard entree in the current site data.</p>
                    <p className="text-xs font-semibold">Calories: 340 Cal | Protein: 41g</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Black Pepper Sirloin Steak</p>
                    <p className="text-xs text-muted-foreground mb-2">A premium protein option with vegetables and savory sauce.</p>
                    <p className="text-xs font-semibold">Calories: 200 Cal | Protein: 17g</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Lowest Calorie Panda Express Options
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Customers looking for lighter meals can choose lower-calorie combinations by selecting vegetable sides and leaner entrees.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Lowest Calorie Side</p>
                    <p className="text-green-600 font-bold text-sm mt-1">Mixed Vegetables</p>
                    <p className="text-xs text-muted-foreground">Calories: 80 Cal | Protein: 4g</p>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/20">
                    <p className="font-bold text-foreground text-sm">Lowest Calorie Entree Choices</p>
                    <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                      <li>• Mixed Veggies entree: 35 Cal</li>
                      <li>• Super Greens entree: 45 Cal</li>
                      <li>• Hot Szechuan Tofu: 140 Cal</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Panda Express Calories: Bowl vs Plate vs Bigger Plate
                </h3>
                <p className="text-xs text-muted-foreground mb-3">Meal size has a major impact on total calories.</p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3.5 font-semibold">Meal Size</th>
                        <th className="text-left p-3.5 font-semibold">Includes</th>
                        <th className="text-center p-3.5 font-semibold">Calories Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Bowl</td>
                        <td className="p-3.5 text-muted-foreground">1 Side + 1 Entree</td>
                        <td className="p-3.5 text-center font-semibold text-primary">115 to 1,170 Cal</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3.5 font-bold text-foreground">Plate</td>
                        <td className="p-3.5 text-muted-foreground">1 Side + 2 Entrees</td>
                        <td className="p-3.5 text-center font-semibold text-primary">150 to 1,730 Cal</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Bigger Plate</td>
                        <td className="p-3.5 text-muted-foreground">1 Side + 3 Entrees</td>
                        <td className="p-3.5 text-center font-semibold text-primary">185 to 2,290 Cal</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Choosing a Bowl instead of a larger meal can help control portion size and total calorie intake.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-sm mb-2">How To Make A Healthier Panda Express Order</h4>
                  <div className="text-xs text-muted-foreground space-y-2">
                    <div>
                      <p className="font-semibold text-foreground">Choose A Protein:</p>
                      <p>Good options: Grilled Teriyaki Chicken, String Bean Chicken Breast, Mushroom Chicken</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Add Vegetables:</p>
                      <p>Recommended side: Super Greens</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Control Higher-Calorie Additions:</p>
                      <p>Consider limiting: Large fried sides, multiple crispy entrees, extra sauces</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-sm mb-2">Panda Express Nutrition Tips</h4>
                  <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4">
                    <li>Check calories before choosing your entree and side combination.</li>
                    <li>Pair protein-rich entrees with vegetable sides for a more balanced meal.</li>
                    <li>Smaller portions like Bowls can make calorie control easier.</li>
                    <li>Protein-focused choices can help create more satisfying meals.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions Section */}
          <section id="faqs" className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                <HelpCircle className="h-4 w-4" aria-hidden />
                20 Common Questions Answered
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground calculator-font">
                Frequently Asked Questions About Panda Express Menu
              </h2>
            </div>

            <div className="space-y-3">
              {PANDA_EXPRESS_MENU_PRICES_FAQS.map((item, i) => (
                <details
                  key={i}
                  className="group details-animate bg-background border border-border/60 rounded-xl px-5 transition-shadow hover:border-primary/40"
                >
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-3 text-left font-medium text-foreground py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span className="font-semibold text-sm sm:text-base">{item.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <div className="pb-4 text-sm text-muted-foreground calculator-font leading-relaxed border-t border-border/40 pt-3">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Final Thoughts */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Final Thoughts
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The Panda Express menu offers plenty of options for every type of customer, whether you are looking for an affordable meal, a high-protein choice, a family dinner, or a quick lunch. Understanding the different meal sizes, prices, calories, and menu categories makes it easier to choose the right combination.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              From popular favorites like Orange Chicken and Beijing Beef to lighter choices like Grilled Teriyaki Chicken and Super Greens, Panda Express provides a variety of meals to match different tastes and nutrition goals.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Before placing your order, you can use this guide to compare menu prices, explore calories, and build a meal that fits your budget and preferences. Whether you are ordering a Bowl, Plate, Bigger Plate, or Family Meal, knowing your options helps you make a better choice every time.
            </p>
          </div>

          {/* Author Byline & Bio */}
          <AuthorCard variant="featured" />

          {/* Popular Links */}
          <PopularLinks links={LINK_SETS.menuPage} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
