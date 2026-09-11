import React from "react";
import Link from "next/link";
import {
  Dumbbell,
  Calculator,
  CalendarDays,
  Flame,
  ArrowRight,
  UtensilsCrossed,
  BookOpen,
  Sparkles,
} from "lucide-react";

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
          Nutrition Ecosystem
        </span>
      </div>

      <h2
        id="related-tools-heading"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        Related Nutrition Tools and Guides
      </h2>

      <p className="text-muted-foreground leading-relaxed text-base mb-4">
        A complete nutrition strategy requires more than knowing your daily macros. Using additional nutrition tools can help you plan meals, understand food choices, and make better decisions based on your health and fitness goals.
      </p>

      <p className="text-muted-foreground leading-relaxed text-base mb-8">
        Explore our collection of calculators and guides to create a more structured approach to nutrition planning.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {/* Protein Intake Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              Protein Intake Calculator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Protein plays an important role in muscle repair, recovery, and maintaining lean body mass. Our{" "}
              <Link
                href="/protein-intake-calculator"
                className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                protein intake calculator
              </Link>{" "}
              helps estimate how much protein you need based on your body weight, activity level, and fitness goals. Use it to create a protein target that supports muscle growth, weight loss, or an active lifestyle.
            </p>
          </div>
          <Link
            href="/protein-intake-calculator"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Open protein intake calculator <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Calorie Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-primary transition-colors">
              Calorie Calculator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              A{" "}
              <Link
                href="#macro-calculator-tool"
                className="font-semibold text-primary hover:underline"
              >
                daily calorie calculator
              </Link>{" "}
              helps estimate your daily energy requirements based on your body information and activity level. Understanding your calorie needs is the first step toward creating a nutrition plan for weight loss, maintenance, or muscle gain.
            </p>
          </div>
          <Link
            href="#macro-calculator-tool"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-primary hover:underline"
          >
            Calculate with daily calorie calculator <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Meal Builder */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              Meal Builder
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Our{" "}
              <Link
                href="/meal-builder"
                className="font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                macro friendly meal planner
              </Link>{" "}
              helps you create food combinations that match your daily calorie and macro targets. It allows you to organize meals while keeping your protein, carbohydrate, and fat intake aligned with your goals.
            </p>
          </div>
          <Link
            href="/meal-builder"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            Open macro friendly meal planner <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Weekly Dinner Planner */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <CalendarDays className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              Weekly Dinner Planner
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Planning meals ahead can make it easier to stay consistent with your nutrition goals. A{" "}
              <Link
                href="/dinner-calendar-planner"
                className="font-semibold text-purple-600 dark:text-purple-400 hover:underline"
              >
                weekly dinner planner
              </Link>{" "}
              helps organize meals, manage food choices, and create a structured eating routine.
            </p>
          </div>
          <Link
            href="/dinner-calendar-planner"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline"
          >
            Open weekly dinner planner <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Nutrition Guides */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Nutrition Guides
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Our{" "}
              <Link
                href="/guides"
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                nutrition guides
              </Link>{" "}
              provide practical information about macronutrients, food choices, meal planning, and healthy eating strategies. These resources help you understand how nutrition works and how to apply it to your lifestyle.
            </p>
          </div>
          <Link
            href="/guides"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Explore nutrition guides <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* What Are Macros Guide */}
        <div className="rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/30 p-6 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-foreground calculator-font text-base mb-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
              What Are Macros?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Learn the fundamentals of{" "}
              <Link
                href="/blog/what-are-macros-a-beginner-s-guide-to-macronutrients"
                className="font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                what are macronutrients
              </Link>
              , how your body metabolizes energy from proteins, carbs, and fats, and how to structure sustainable meals for longevity and performance.
            </p>
          </div>
          <Link
            href="/blog/what-are-macros-a-beginner-s-guide-to-macronutrients"
            className="pt-3 border-t border-border/40 flex items-center text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
          >
            Read what are macronutrients guide <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Continue Building Your Nutrition Plan Callout Box */}
      <div className="p-5 md:p-6 rounded-xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-primary" />
            <h4 className="text-sm font-bold text-foreground calculator-font">
              Continue Building Your Nutrition Plan
            </h4>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
            Use our calculators and guides together to create a complete nutrition strategy. Start with your macro targets, choose foods that match your goals, and adjust your plan as your body and lifestyle change.
          </p>
        </div>
        <Link
          href="#macro-calculator-tool"
          className="shrink-0 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors shadow-xs"
        >
          Calculate Your Macros Now
        </Link>
      </div>
    </section>
  );
};
