import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMenuData } from "@/hooks/useMenuData";
import {
  ArrowLeft,
  Flame,
  Beef,
  Wheat,
  Droplets,
  Cookie,
  AlertTriangle,
  Utensils,
  TrendingUp,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getCategoryColor } from "@/data/menuData";
import { useSEO } from "@/hooks/useSEO";
import {
  getMenuItemSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo/schemas";

const MenuItem = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { menuItems } = useMenuData();

  const item = menuItems.find((m) => m.id === id);

  // Generate SEO schemas - must be done before conditional return
  const currentUrl = item 
    ? `${window.location.origin}/item/${item.id}`
    : `${window.location.origin}/item/${id || 'unknown'}`;
  const pageTitle = item
    ? `${item.name} Nutrition Facts | Panda Express Menu`
    : "Menu Item Not Found | Panda Express Menu";
  const pageDescription = item
    ? `Nutrition facts for ${item.name} from Panda Express. ${item.calories} calories, ${item.protein}g protein, ${item.carbohydrates}g carbs, ${item.totalFat}g fat per serving.`
    : "The menu item you're looking for doesn't exist.";

  const menuItemSchema = item ? getMenuItemSchema(
    {
      name: item.name,
      description: pageDescription,
      calories: item.calories,
      protein: item.protein,
      carbohydrates: item.carbohydrates,
      totalFat: item.totalFat,
      servingSize: `${item.servingOz} oz`,
      allergens: item.allergens,
      image: item.image,
    },
    currentUrl
  ) : null;

  const breadcrumbSchema = item ? getBreadcrumbSchema([
    { name: "Home", url: `${window.location.origin}/` },
    { name: "Menu", url: `${window.location.origin}/panda-express-menu` },
    { name: item.name, url: currentUrl },
  ]) : null;

  const webpageSchema = getWebPageSchema(
    pageTitle,
    pageDescription,
    currentUrl
  );

  // Build schema array - only include valid schemas
  const schemas = [webpageSchema];
  if (item && menuItemSchema) {
    schemas.push(menuItemSchema);
  }
  if (item && breadcrumbSchema) {
    schemas.push(breadcrumbSchema);
  }

  // SEO hook - must be called unconditionally at top level
  const seoElement = useSEO({
    title: pageTitle,
    description: pageDescription,
    keywords: item ? `${item.name}, panda express nutrition, ${item.name} calories, panda express menu item, nutrition facts` : "panda express menu",
    ogImage: item ? (item.image || `${window.location.origin}/panda-express-menu.webp`) : `${window.location.origin}/panda-express-menu.webp`,
    ogType: "article",
    canonical: currentUrl,
    schema: schemas,
  });

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4 calculator-font">
              Item Not Found
            </h1>
            <p className="text-muted-foreground mb-6 calculator-font">
              The menu item you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/">Go Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
        {seoElement}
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
  const relatedItems = menuItems
    .filter((m) => m.category === item.category && m.id !== item.id)
    .slice(0, 4);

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
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mb-6 calculator-font"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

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
                      {item.allergens.length === 0 && (
                        <Badge
                          variant="outline"
                          className="border-emerald-500/50 text-emerald-700 calculator-font"
                        >
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Allergen Free
                        </Badge>
                      )}
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 calculator-font">
                      {item.name}
                    </h1>

                    <div className="flex items-center gap-4 text-muted-foreground mb-6 calculator-font">
                      <div className="flex items-center gap-2">
                        <Utensils className="h-4 w-4" />
                        <span className="font-medium">
                          {item.servingOz} oz serving
                        </span>
                      </div>
                    </div>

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
                  Nutrition Information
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
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-4">
                    <AlertTriangle className="h-8 w-8 text-emerald-600" />
                  </div>
                  <p className="font-semibold text-foreground calculator-font mb-1">
                    Allergen Free
                  </p>
                  <p className="text-sm text-muted-foreground calculator-font">
                    This item does not contain any common allergens.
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

          {/* Related Items */}
          {relatedItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6 calculator-font">
                More from {item.category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedItems.map((relatedItem) => (
                  <Link
                    key={relatedItem.id}
                    to={`/item/${relatedItem.id}`}
                    className="block"
                  >
                    <Card className="p-4 border-border/60 shadow-soft hover:shadow-md transition-all hover:border-primary/30 cursor-pointer h-full">
                      <h3 className="font-semibold text-foreground mb-2 calculator-font line-clamp-2">
                        {relatedItem.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground calculator-font">
                          {relatedItem.calories} cal
                        </span>
                        <span className="text-sm font-semibold text-primary calculator-font">
                          {relatedItem.protein}g protein
                        </span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Card className="p-8 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-4 calculator-font">
                Want to calculate your meal?
              </h3>
              <p className="text-muted-foreground mb-6 calculator-font">
                Add this item and more to build your complete meal and see total
                nutrition.
              </p>
              <Button
                onClick={() => {
                  navigate("/#calculator");
                }}
                size="lg"
                className="calculator-font"
              >
                Go to Calculator
                <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
              </Button>
            </Card>
          </motion.div>
        </section>
      </main>

      <Footer />
      {seoElement}
    </div>
  );
};

export default MenuItem;
