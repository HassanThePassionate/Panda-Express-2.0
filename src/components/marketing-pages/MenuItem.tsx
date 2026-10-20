"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMenuData } from "@/hooks/useMenuData";
import {
  Flame,
  Beef,
  Wheat,
  Droplets,
  AlertTriangle,
  TrendingUp,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getCategoryColor } from "@/data/menuData";
import { generateMenuItemArticle, getComparableItems } from "@/lib/menu-item/generateMenuItemArticle";
import { MenuItemArticle } from "@/components/marketing-pages/MenuItemArticle";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

type MenuItemClientProps = {
  id: string;
};

const MenuItem = ({ id }: MenuItemClientProps) => {
  const { menuItems } = useMenuData();

  const item = menuItems.find((m) => m.id === id);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Menu", href: "/panda-express-menu" },
                { label: "Item not found" },
              ]}
              className="mb-8 text-left"
            />
            <h1 className="text-3xl font-bold text-foreground mb-4 calculator-font">
              Item Not Found
            </h1>
            <p className="text-muted-foreground mb-6 calculator-font">
              The menu item you&apos;re looking for doesn&apos;t exist.
            </p>
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Calculate daily value percentages
  const dailyValues = {
    calories: (item.calories / 2000) * 100,
    protein: (item.protein / 50) * 100,
    carbohydrates: (item.carbohydrates / 300) * 100,
    totalFat: (item.totalFat / 65) * 100,
  };

  // Find related items (same category, excluding current item)
  const relatedItems = getComparableItems(item, 4);

  const article = generateMenuItemArticle(item);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 py-12 border-b border-border/40">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Menu", href: "/panda-express-menu" },
                  { label: item.name },
                ]}
                className="mb-6"
              />

              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-full md:w-80 h-64 md:h-80 rounded-2xl overflow-hidden border-2 border-border/40 shadow-lg bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="text-6xl">🍽️</div>`;
                        }
                      }}
                    />
                  ) : (
                    <div className="text-6xl">🍽️</div>
                  )}
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Badge
                        className={`${getCategoryColor(
                          item.category
                        )} calculator-font`}
                      >
                        {item.category}
                      </Badge>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3 calculator-font">
                      Panda Express {item.name} Nutrition Facts
                    </h1>

                    <p className="text-base text-muted-foreground mb-4 calculator-font">
                      Serving size: {item.servingOz} oz
                    </p>

                    {item.allergens.length > 0 && (
                      <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground calculator-font mb-2">
                          Allergen tags
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.allergens.map((allergen) => (
                            <Badge
                              key={allergen}
                              variant="destructive"
                              className="calculator-font"
                            >
                              {allergen}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-4 border border-primary/20 text-center"
                      >
                        <Flame className="h-5 w-5 mx-auto text-primary mb-2" />
                        <p className="text-2xl font-extrabold text-primary calculator-font">
                          {item.calories}
                        </p>
                        <p className="text-xs text-muted-foreground calculator-font uppercase tracking-wide">
                          Calories
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.25 }}
                        className="bg-gradient-to-br from-rose-500/10 to-rose-500/5 rounded-xl p-4 border border-rose-500/20 text-center"
                      >
                        <Beef className="h-5 w-5 mx-auto text-rose-600 mb-2" />
                        <p className="text-2xl font-extrabold text-rose-600 calculator-font">
                          {item.protein}g
                        </p>
                        <p className="text-xs text-muted-foreground calculator-font uppercase tracking-wide">
                          Protein
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl p-4 border border-amber-500/20 text-center"
                      >
                        <Wheat className="h-5 w-5 mx-auto text-amber-600 mb-2" />
                        <p className="text-2xl font-extrabold text-amber-600 calculator-font">
                          {item.carbohydrates}g
                        </p>
                        <p className="text-xs text-muted-foreground calculator-font uppercase tracking-wide">
                          Carbs
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35 }}
                        className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-xl p-4 border border-orange-500/20 text-center"
                      >
                        <Droplets className="h-5 w-5 mx-auto text-orange-600 mb-2" />
                        <p className="text-2xl font-extrabold text-orange-600 calculator-font">
                          {item.totalFat}g
                        </p>
                        <p className="text-xs text-muted-foreground calculator-font uppercase tracking-wide">
                          Fat
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Detailed Information */}
        <section className="container py-12">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {/* Nutrition Details */}
            <Card className="p-6 border-border/60 shadow-soft">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground calculator-font">
                  Nutrition Facts
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Serving Size
                  </span>
                  <span className="font-semibold text-foreground calculator-font">
                    {item.servingOz} oz
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Calories
                  </span>
                  <div className="text-right">
                    <span className="font-bold text-primary calculator-font">
                      {item.calories}
                    </span>
                    {dailyValues.calories > 0 && (
                      <span className="text-xs text-muted-foreground ml-2 calculator-font">
                        ({dailyValues.calories.toFixed(0)}% DV)
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Protein
                  </span>
                  <div className="text-right">
                    <span className="font-bold text-rose-600 calculator-font">
                      {item.protein}g
                    </span>
                    {dailyValues.protein > 0 && (
                      <span className="text-xs text-muted-foreground ml-2 calculator-font">
                        ({dailyValues.protein.toFixed(0)}% DV)
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Carbohydrates
                  </span>
                  <div className="text-right">
                    <span className="font-bold text-amber-600 calculator-font">
                      {item.carbohydrates}g
                    </span>
                    {dailyValues.carbohydrates > 0 && (
                      <span className="text-xs text-muted-foreground ml-2 calculator-font">
                        ({dailyValues.carbohydrates.toFixed(0)}% DV)
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Total Fat
                  </span>
                  <div className="text-right">
                    <span className="font-bold text-orange-600 calculator-font">
                      {item.totalFat}g
                    </span>
                    {dailyValues.totalFat > 0 && (
                      <span className="text-xs text-muted-foreground ml-2 calculator-font">
                        ({dailyValues.totalFat.toFixed(0)}% DV)
                      </span>
                    )}
                  </div>
                </div>
                {item.saturatedFat !== undefined && (
                  <div className="flex justify-between items-center py-2 pl-4 border-b border-border/30 text-sm">
                    <span className="text-muted-foreground calculator-font">
                      Saturated Fat
                    </span>
                    <span className="font-medium text-foreground calculator-font">
                      {item.saturatedFat}g
                    </span>
                  </div>
                )}
                {item.transFat !== undefined && (
                  <div className="flex justify-between items-center py-2 pl-4 border-b border-border/30 text-sm">
                    <span className="text-muted-foreground calculator-font">
                      Trans Fat
                    </span>
                    <span className="font-medium text-foreground calculator-font">
                      {item.transFat}g
                    </span>
                  </div>
                )}
                {item.cholesterol !== undefined && (
                  <div className="flex justify-between items-center py-3 border-b border-border/40">
                    <span className="text-muted-foreground calculator-font">
                      Cholesterol
                    </span>
                    <span className="font-bold text-foreground calculator-font">
                      {item.cholesterol}mg
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center py-3 border-b border-border/40">
                  <span className="text-muted-foreground calculator-font">
                    Sodium
                  </span>
                  <span className="font-bold text-foreground calculator-font">
                    {item.sodium}mg
                  </span>
                </div>
                {item.dietaryFiber !== undefined && (
                  <div className="flex justify-between items-center py-2 pl-4 border-b border-border/30 text-sm">
                    <span className="text-muted-foreground calculator-font">
                      Dietary Fiber
                    </span>
                    <span className="font-medium text-foreground calculator-font">
                      {item.dietaryFiber}g
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center py-3">
                  <span className="text-muted-foreground calculator-font">
                    Sugars
                  </span>
                  <span className="font-bold text-pink-600 calculator-font">
                    {item.sugars}g
                  </span>
                </div>
              </div>
            </Card>

            {/* Allergen Information */}
            <Card className="p-6 border-border/60 shadow-soft">
              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <h2 className="text-xl font-bold text-foreground calculator-font">
                  Allergen Information
                </h2>
              </div>

              {item.allergens.length === 0 ? (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground calculator-font">
                    The published allergen tags used on this site do not list a
                    major allergen for {item.name}. Shared cooking surfaces can
                    still cause cross contact. Confirm with Panda Express before
                    ordering.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground calculator-font mb-4">
                    This item contains the following allergens:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.allergens.map((allergen) => (
                      <Badge
                        key={allergen}
                        variant="destructive"
                        className="calculator-font"
                      >
                        {allergen}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                    <p className="text-xs text-amber-700 calculator-font flex items-start gap-2">
                      <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>
                        Please note that Panda Express uses shared cooking
                        surfaces, so cross-contact with allergens is possible.
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <MenuItemArticle article={article} itemName={item.name} />

          {/* Protein Calculator Cross-Link Banner */}
          <div className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-foreground calculator-font text-base">
                Track Protein Beyond Restaurant Meals
              </p>
              <p className="text-sm text-muted-foreground calculator-font mt-1">
                Looking beyond restaurant meals? Use our{" "}
                <Link
                  href="/protein-calculator"
                  className="text-primary font-semibold hover:underline"
                >
                  protein calculator
                </Link>{" "}
                to compare your total daily protein intake.
              </p>
            </div>
            <Link
              href="/protein-calculator"
              className="shrink-0 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Open Protein Calculator
            </Link>
          </div>

          {relatedItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6 calculator-font">
                Related Items
              </h2>
              <p className="text-sm text-muted-foreground calculator-font mb-6">
                Other menu listings closest in calories to {item.name}.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedItems.map((relatedItem) => (
                  <Link
                    key={relatedItem.id}
                    href={`/item/${relatedItem.id}`}
                    className="block"
                  >
                    <Card className="p-4 border-border/60 shadow-soft hover:shadow-md transition-all hover:border-primary/30 cursor-pointer h-full">
                      <h3 className="font-semibold text-foreground mb-2 calculator-font line-clamp-2">
                        {relatedItem.name}
                      </h3>
                      <p className="text-sm text-muted-foreground calculator-font">
                        {relatedItem.calories} cal · {relatedItem.protein}g protein · {relatedItem.carbohydrates}g carbs · {relatedItem.totalFat}g fat
                      </p>
                    </Card>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          <PopularLinks links={LINK_SETS.itemPage} />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MenuItem;
