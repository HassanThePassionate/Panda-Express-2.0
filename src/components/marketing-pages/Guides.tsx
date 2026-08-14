"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { GUIDES_INDEX_FAQS } from "@/lib/seo/page-faqs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  ArrowRight,
  Leaf,
  Scale,
  Dumbbell,
  Heart,
  Target,
  Lightbulb,
  UtensilsCrossed,
  Flame,
  Soup,
  ArrowLeftRight,
} from "lucide-react";

const Guides = () => {
  const guides = [
    {
      id: "healthy-ordering-guide",
      title: "Healthy Ordering Guide",
      description: "Learn how to order healthy at Panda Express with easy tips, meal combos, and nutrition advice for weight loss, heart health, and muscle building.",
      icon: Heart,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      badge: "Complete Guide",
      keywords: ["weight loss", "heart health", "balanced meals"],
      image: "/complete-guide-to-healthy-ordering-panda-express.jpeg",
    },
    {
      id: "low-calories-options",
      title: "Low Calorie Options",
      description: "Discover the best low calorie entrees and sides at Panda Express. Learn smart tips to build healthy meals under 300 calories and stay on track.",
      icon: Scale,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      badge: "Calorie Control",
      keywords: ["low calorie", "weight management", "healthy choices"],
      image: "/low-calorie-options-at-panda-express-complete-guide.jpeg",
    },
    {
      id: "high-proteins-meals",
      title: "High Protein Meals",
      description: "Discover the best high-protein entrees and sides at Panda Express. Learn smart combos, tips, and low-carb options for a healthy, protein rich meal.",
      icon: Dumbbell,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      badge: "Muscle Building",
      keywords: ["high protein", "muscle growth", "fitness"],
      image: "/high-protein-options-at-panda-express-complete-guide.jpeg",
    },
    {
      id: "panda-express-healthy-options",
      title: "Healthiest Panda Express Options",
      description:
        "Nutritionist-style picks: lowest sodium entrees, best protein-to-calorie plates, and sides that keep your meal clean without boring your taste buds.",
      icon: Leaf,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      badge: "Clean Eating",
      keywords: ["healthy picks", "low sodium", "balanced meals"],
      image: "/panda-express-healthy-options-2026-guide.png",
    },
    {
      id: "panda-express-bowl-calories",
      title: "Panda Express Bowl & Plate Calories",
      description:
        "Bowl vs plate vs bigger plate — real calorie ranges, popular combos, and a side-by-entree matrix so you know exactly what your tray totals.",
      icon: Soup,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      badge: "Portion Math",
      keywords: ["bowl calories", "plate", "matrix"],
      image: "/panda-express-bowl-calories-2026-guide.png",
    },
    {
      id: "panda-express-vs-chipotle-nutrition",
      title: "Panda Express vs Chipotle Nutrition",
      description:
        "Side-by-side calories, protein, sodium, fiber, and value — plus which chain fits weight loss, muscle gain, keto, and heart-health goals better.",
      icon: ArrowLeftRight,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      badge: "Chain Compare",
      keywords: ["Chipotle", "comparison", "macros"],
      image: "/panda-express-vs-chipotle-nutrition-2026-guide.png",
    },
    {
      id: "panda-express-keto-options",
      title: "Panda Express Keto Options",
      description:
        "Low-carb entrees, keto-friendly sides, and smart combos so you can stay in ketosis at Panda Express without guessing the menu.",
      icon: Flame,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      badge: "Low Carb / Keto",
      keywords: ["keto", "low carb", "macros"],
      image: "/panda-express-keto-options-2026-guide.png",
    },
    {
      id: "panda-express-high-protein-meals",
      title: "Highest Protein Panda Express Meals",
      description:
        "Ranked high-protein entrees and combos—from Grilled Teriyaki Chicken to bowl builds—so you can hit your protein goals.",
      icon: Dumbbell,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      badge: "Protein Ranked",
      keywords: ["high protein", "gym meals", "macros"],
      image: "/panda-express-high-protein-meals-2026-guide.png",
    },
    {
      id: "lowest-calorie-panda-express-items",
      title: "Lowest Calorie Panda Express Items",
      description:
        "Every low-calorie entree, side, and pick under 300 calories—ideal for weight loss and lighter bowls without sacrificing flavor.",
      icon: Scale,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      badge: "Under 300 Cal",
      keywords: ["low calorie", "weight loss", "ranked list"],
      image: "/lowest-calorie-panda-express-items-2026-guide.png",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
    

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20">
          <div className="container px-4">
            <div className="mb-4 max-w-3xl mx-auto">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Nutrition Guides" },
                ]}
                tone="hero"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <BookOpen className="h-4 w-4" />
                Complete Nutrition Guides
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Panda Express Nutrition Guides
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">
                Expert tips, meal combinations, and smart strategies to help you make healthier choices at Panda Express
              </p>
            </motion.div>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container px-4 py-4 flex justify-center">
            <LastUpdated date={PAGE_LAST_UPDATED.guides} />
          </div>
        </div>

        {/* Guides Grid */}
        <section className="container py-12 md:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {guides.map((guide, index) => {
              const Icon = guide.icon;
              return (
                <motion.div
                  key={guide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/guides/${guide.id}`}
                    className="block h-full group"
                  >
                    <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/60 hover:border-primary/50 cursor-pointer transform hover:-translate-y-1 overflow-hidden">
                      {guide.image && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <img
                            src={guide.image}
                            alt={guide.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      )}
                      <CardHeader className="pb-4">
                        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${guide.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`h-8 w-8 ${guide.color}`} />
                        </div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <CardTitle className="calculator-font text-xl group-hover:text-primary transition-colors line-clamp-2">
                            {guide.title}
                          </CardTitle>
                        </div>
                        <Badge variant="outline" className={`${guide.borderColor} ${guide.color} w-fit`}>
                          {guide.badge}
                        </Badge>
                        <CardDescription className="calculator-font mt-3 line-clamp-3">
                          {guide.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col justify-between pt-0">
                        <div className="space-y-3">
                          <div className="flex flex-wrap gap-2">
                            {guide.keywords.map((keyword, idx) => (
                              <Badge
                                key={idx}
                                variant="secondary"
                                className="text-xs calculator-font"
                              >
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="mt-6 inline-flex items-center gap-2 text-primary group-hover:gap-3 transition-all calculator-font font-medium">
                          Read Guide
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Additional Info Section */}
        <section className="bg-gradient-to-br from-muted/30 via-background to-muted/30 py-12 md:py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4 calculator-font">
                  <Lightbulb className="h-4 w-4" />
                  Why Use Our Guides?
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 calculator-font">
                  Make Informed Nutrition Choices
                </h2>
                <p className="text-lg text-muted-foreground calculator-font">
                  Our comprehensive guides help you navigate Panda Express menu with confidence, whether you're focused on weight loss, muscle building, or maintaining a balanced diet.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-center p-6 rounded-xl bg-card border border-border/60"
                >
                  <Target className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2 calculator-font">Expert Tips</h3>
                  <p className="text-sm text-muted-foreground calculator-font">
                    Learn from nutrition insights and proven strategies
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-center p-6 rounded-xl bg-card border border-border/60"
                >
                  <UtensilsCrossed className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2 calculator-font">Meal Combinations</h3>
                  <p className="text-sm text-muted-foreground calculator-font">
                    Discover the best entrée and side pairings for your goals
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center p-6 rounded-xl bg-card border border-border/60"
                >
                  <Leaf className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2 calculator-font">Healthy Choices</h3>
                  <p className="text-sm text-muted-foreground calculator-font">
                    Make smarter decisions that align with your health goals
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
        <PageFaqSection items={GUIDES_INDEX_FAQS} />
      </main>

      <Footer />
    </div>
  );
};

export default Guides;

