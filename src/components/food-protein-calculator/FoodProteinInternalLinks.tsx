import React from "react";
import Link from "next/link";
import { Dumbbell, Calculator, Sparkles, UtensilsCrossed, ArrowRight } from "lucide-react";

export const FoodProteinInternalLinks: React.FC = () => {
  const links = [
    {
      title: "Protein Intake Calculator",
      href: "/protein-intake-calculator",
      description:
        "Determine your optimal daily protein target in grams per kilogram based on your body weight, activity level, and muscle building or fat loss goals.",
      icon: Dumbbell,
      tag: "ISSN Evidence-Based",
      cta: "Calculate Daily Target",
    },
    {
      title: "Chicken Breast Protein Guide",
      href: "/blog/chicken-breast-calories-and-protein-guide-nutrition-facts-benefits-and-serving-sizes",
      description:
        "Comprehensive guide to chicken breast protein, calories by serving size (raw vs. cooked, 4 oz, 6 oz, 8 oz), amino acid profile, and healthy preparation methods.",
      icon: Sparkles,
      tag: "Nutrition Guide",
      cta: "Read Chicken Guide",
    },
    {
      title: "High-Protein Meals Guide",
      href: "/guides/panda-express-high-protein-meals",
      description:
        "Full nutritional breakdown and rankings of the highest protein Panda Express dishes, including Grilled Teriyaki Chicken, String Bean Chicken Breast, and high-protein combos.",
      icon: Sparkles,
      tag: "Entree Rankings",
      cta: "Read Protein Guide",
    },
    {
      title: "Macro Calculator",
      href: "/macro-calculator",
      description:
        "Calculate your Total Daily Energy Expenditure (TDEE) and establish your complete macronutrient split across protein, carbohydrates, and dietary fats.",
      icon: Calculator,
      tag: "Mifflin-St Jeor Formula",
      cta: "Calculate Macros",
    },
    {
      title: "Panda Express Meal Builder",
      href: "/meal-builder",
      description:
        "Assemble custom Panda Express bowls, plates, and bigger plates with real-time live calorie, protein, and sodium tracking as you customize sides and entrees.",
      icon: UtensilsCrossed,
      tag: "Interactive Tool",
      cta: "Build Custom Meal",
    },
  ];

  return (
    <section
      id="related-tools"
      className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="related-tools-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <UtensilsCrossed className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Related Nutrition Resources
        </span>
      </div>

      <h2
        id="related-tools-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-4"
      >
        Explore Related Nutrition Calculators & Guides
      </h2>

      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 max-w-3xl">
        Combine this food protein calculator with our evidence-based intake calculators and meal guides to take complete control of your macronutrient nutrition.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.href}
              className="p-5 rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-bold text-foreground text-sm sm:text-base mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.href}
                className="pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-primary hover:underline"
              >
                <span>{item.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};
