import React from "react";
import Link from "next/link";
import { Calculator, CalendarDays, Flame, ArrowRight, UtensilsCrossed, Sparkles } from "lucide-react";

export const InternalLinksSection: React.FC = () => {
  return (
    <section
      id="related-tools"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="related-tools-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <UtensilsCrossed className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
          Related Nutrition Tools & Guides
        </span>
      </div>

      <h2
        id="related-tools-heading"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        Related Nutrition Tools & Guides
      </h2>

      <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-8">
        Explore more nutrition tools and guides to help you plan balanced meals, understand your calorie needs, and make better food choices. These resources work together with the protein intake calculator to support your overall nutrition goals.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Food Protein Calculator */}
        <div className="rounded-xl border border-border/70 bg-primary/5 hover:bg-primary/10 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-primary transition-colors">
              Food Protein Calculator & Tracker
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Search any food (chicken breast, eggs, rice, or Panda Express entrees) to instantly calculate protein, calories, and macros by grams, oz, or custom servings.
            </p>
          </div>
          <Link
            href="/protein-calculator"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-primary hover:underline"
          >
            Find Protein in Any Food <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Panda Express Nutrition Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-primary transition-colors">
              Panda Express Nutrition Calculator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Track calories, protein, carbohydrates, fats, and other nutrition information for Panda Express menu items. Use the calculator to compare different meals and find options that better match your daily nutrition targets.
            </p>
          </div>
          <Link
            href="/"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-primary hover:underline"
          >
            Explore Panda Express Nutrition Calculator <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Calorie Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              Calorie Calculator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Estimate your daily calorie needs based on your body information, activity level, and goals. Understanding your calorie requirements can help you create a nutrition plan that supports muscle gain, weight maintenance, or fat loss.
            </p>
          </div>
          <Link
            href="/meal-builder"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Explore Calorie Calculator <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Macro Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Macro Calculator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Calculate your recommended daily protein, carbohydrate, and fat intake to better understand your overall macronutrient balance.
            </p>
          </div>
          <Link
            href="/macro-calculator"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Explore Macro Calculator <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Meal Builder & Nutrition Planner */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <CalendarDays className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              Meal Builder & Nutrition Planner
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Create balanced meals by combining different foods and tracking important nutrition values. A meal planner can help you organize your protein intake and build meals around your daily goals.
            </p>
          </div>
          <Link
            href="/dinner-calendar-planner"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline"
          >
            Explore Meal Builder <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* High Protein Meals Guide */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/40 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              High Protein Meals Guide
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Discover high-protein meal ideas and menu choices that make it easier to reach your daily protein target. Learn which foods provide more protein and how to include them in a balanced diet.
            </p>
          </div>
          <Link
            href="/guides/panda-express-high-protein-meals"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            Explore High Protein Meals Guide <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
