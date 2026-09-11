import React from "react";
import Link from "next/link";
import {
  Layers,
  Dumbbell,
  Wheat,
  Droplet,
  Flame,
  Scale,
  TrendingUp,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Utensils,
  Target,
  Sparkles,
  HelpCircle,
  BarChart3,
  Calendar,
} from "lucide-react";

export const MacroContentSection: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* 1. What Are Macronutrients? */}
      <section
        id="what-are-macronutrients"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="what-are-macros-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Nutritional Science
          </span>
        </div>

        <h2
          id="what-are-macros-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          What Are Macronutrients?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-base mb-6">
          <p>
            Macronutrients are the nutrients your body needs in large amounts to produce energy, support body functions, and maintain overall health. The three main macronutrients are protein, carbohydrates, and fats. Each one plays a different role in helping your body perform daily activities, recover from exercise, and maintain a healthy composition.
          </p>
          <p>
            Protein, carbohydrates, and fats provide calories that your body uses as fuel. While total calorie intake affects whether you gain, maintain, or lose weight, your macronutrient balance helps determine how your body uses that energy.
          </p>
          <p>
            Understanding your daily macronutrient intake allows you to create a nutrition plan that matches your specific goals, whether you want to lose body fat, build muscle, improve workout performance, or maintain your current weight. Learn more in our comprehensive guide on{" "}
            <Link
              href="/blog/what-are-macros-a-beginner-s-guide-to-macronutrients"
              className="text-primary font-semibold hover:underline"
            >
              what are macronutrients
            </Link>
            .
          </p>
        </div>

        {/* 3 Macro Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Protein */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-bold text-foreground text-base calculator-font">
                  Protein
                </h3>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  4 kcal / g
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Protein is an essential macronutrient that supports muscle repair, tissue growth, and many important functions inside the body. It is made up of amino acids, which help maintain and rebuild body tissues.
              </p>
            </div>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium pt-2 border-t border-emerald-500/20">
              People who exercise regularly often focus on protein intake because it supports muscle recovery and helps maintain lean muscle during calorie reduction.
            </p>
          </div>

          {/* Carbohydrates */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                <Wheat className="w-5 h-5" />
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-bold text-foreground text-base calculator-font">
                  Carbohydrates
                </h3>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  4 kcal / g
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Carbohydrates are the body’s main source of quick energy. They fuel daily activities, exercise sessions, and high intensity training by providing glucose that your muscles can use for energy.
              </p>
            </div>
            <p className="text-[11px] text-amber-700 dark:text-amber-300 font-medium pt-2 border-t border-amber-500/20">
              The right amount of carbohydrates can help improve workout performance and support recovery after physical activity.
            </p>
          </div>

          {/* Healthy Fats */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-5 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
                <Droplet className="w-5 h-5" />
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-bold text-foreground text-base calculator-font">
                  Healthy Fats
                </h3>
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                  9 kcal / g
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Fats are an important source of energy and support several essential body functions, including hormone production, brain health, and vitamin absorption.
              </p>
            </div>
            <p className="text-[11px] text-rose-700 dark:text-rose-300 font-medium pt-2 border-t border-rose-500/20">
              Including healthy fats in your diet helps maintain a balanced nutrition plan and supports long term health.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Protein, Carbohydrates, and Fat Calories Per Gram */}
      <section
        id="calories-per-gram"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="calories-per-gram-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Flame className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Energy Breakdown
          </span>
        </div>

        <h2
          id="calories-per-gram-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Protein, Carbohydrates, and Fat Calories Per Gram
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Each macronutrient provides a different amount of energy when your body breaks it down. Understanding how many calories come from protein, carbohydrates, and fats helps you better understand your daily calorie intake and how your macro targets are calculated. Your total daily calories come from the combination of these three macronutrients. A macro calculator uses these values to convert your protein, carbohydrate, and fat targets into a balanced nutrition plan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              Protein: 4 Calories Per Gram
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Protein provides 4 calories per gram and plays an important role in muscle repair, tissue growth, and recovery. It is made up of amino acids that support many essential processes throughout the body.
            </p>
            <div className="p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs font-medium text-foreground">
              Example: 100 grams of protein = 400 calories.
            </div>
          </div>

          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              Carbohydrates: 4 Calories Per Gram
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Carbohydrates also provide 4 calories per gram and act as the body’s primary source of energy. They help fuel physical activity, exercise performance, and daily movement.
            </p>
            <div className="p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs font-medium text-foreground">
              Example: 100 grams of carbs = 400 calories.
            </div>
          </div>

          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              Fat: 9 Calories Per Gram
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Fat provides 9 calories per gram, making it the most calorie dense macronutrient. Healthy fats support hormone production, brain function, and the absorption of fat soluble vitamins.
            </p>
            <div className="p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs font-medium text-foreground">
              Example: 100 grams of fat = 900 calories.
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-primary/25 bg-primary/5">
          <h3 className="text-sm font-bold text-foreground calculator-font mb-2">
            How Macro Calories Are Calculated
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            A macro calculator converts your daily grams of protein, carbohydrates, and fats into total calories using these values:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs text-foreground font-semibold mb-3">
            <div className="p-2 rounded-lg bg-background border border-border/60 text-center">
              Protein: 4 kcal / gram
            </div>
            <div className="p-2 rounded-lg bg-background border border-border/60 text-center">
              Carbohydrates: 4 kcal / gram
            </div>
            <div className="p-2 rounded-lg bg-background border border-border/60 text-center">
              Fat: 9 kcal / gram
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            By understanding this calculation, you can see how your daily macro targets contribute to your overall calorie goal and create a more balanced nutrition plan.
          </p>
        </div>
      </section>

      {/* 3. How Many Macros Do I Need? */}
      <section
        id="how-many-macros"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="how-many-macros-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Target className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Individual Requirements
          </span>
        </div>

        <h2
          id="how-many-macros-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Many Macros Do I Need?
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          The amount of macros you need each day depends on your body size, activity level, calorie requirements, and personal fitness goals. There is no single macro ratio that works for everyone because your body requires different amounts of protein, carbohydrates, and fats depending on whether you want to lose weight, build muscle, improve performance, or maintain your current weight.
        </p>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          A personalized macro calculator helps estimate your daily macro needs by analyzing your body information and creating targets that match your goals. It calculates the amount of protein, carbohydrates, and fats you need to consume while keeping your total calorie intake aligned with your energy requirements.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* Weight Loss */}
          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Macros for Weight Loss
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              When your goal is weight loss, your macros should support a calorie deficit while providing enough nutrients to maintain energy and lean muscle. Many people increase protein intake during fat loss because protein helps support muscle maintenance and keeps you feeling satisfied.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside font-medium">
              <li>Higher protein intake to support lean muscle</li>
              <li>Balanced carbohydrates for energy</li>
              <li>Healthy fats for hormones and overall health</li>
            </ul>
          </div>

          {/* Muscle Gain */}
          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Macros for Muscle Gain
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Building muscle requires enough energy, protein, and nutrients to support recovery and growth. A muscle gain macro plan usually includes a calorie surplus along with sufficient protein and carbohydrates to fuel training.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside font-medium">
              <li>Adequate protein for muscle repair</li>
              <li>Higher carbohydrates for workout performance</li>
              <li>Healthy fats for balanced nutrition</li>
            </ul>
          </div>

          {/* Weight Maintenance */}
          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Macros for Weight Maintenance
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              If your goal is to maintain your current weight, your calorie intake should match the amount of energy your body uses each day. Your macros should provide enough protein, carbohydrates, and fats to support your lifestyle and activity level.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside font-medium">
              <li>Maintain your current body composition</li>
              <li>Support daily energy needs</li>
              <li>Create a sustainable eating routine</li>
            </ul>
          </div>
        </div>

        {/* Factors */}
        <div className="p-5 rounded-xl border border-border/70 bg-muted/10">
          <h3 className="text-sm font-bold text-foreground calculator-font mb-3">
            Factors That Affect Your Daily Macro Needs
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            Your ideal macro intake depends on several factors, including:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-muted-foreground font-medium">
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Body weight</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Height</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Age</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Activity level</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Training frequency</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Fitness goals</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Diet preferences</div>
            <div className="p-2.5 rounded-lg bg-card border border-border/60">Metabolic rate</div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mt-4">
            Because every person has different requirements, using a daily macro calculator provides a more personalized estimate than following general macro recommendations.
          </p>
        </div>
      </section>

      {/* 4. Best Macro Ratio for Different Goals */}
      <section
        id="best-macro-ratio"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="best-ratio-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Macro Ratios & Splits
          </span>
        </div>

        <h2
          id="best-ratio-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Best Macro Ratio for Different Goals
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          The best macro ratio depends on your fitness goal, activity level, body composition, and personal preferences. There is no single macro split that works for everyone. A balanced approach adjusts protein, carbohydrates, and fats based on how your body uses energy and what you want to achieve.
        </p>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          A macro calculator helps you find a personalized ratio by considering your calorie needs and fitness goal. However, general macro ranges can provide a useful starting point for different goals.
        </p>

        {/* Macro Ratio Table */}
        <div className="overflow-x-auto rounded-xl border border-border/80 mb-8">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border/80">
                <th className="py-3 px-4 font-bold text-foreground calculator-font">Goal</th>
                <th className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400 calculator-font">Protein</th>
                <th className="py-3 px-4 font-bold text-amber-600 dark:text-amber-400 calculator-font">Carbohydrates</th>
                <th className="py-3 px-4 font-bold text-rose-600 dark:text-rose-400 calculator-font">Fats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-semibold text-foreground">Balanced Nutrition</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate</td>
              </tr>
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-semibold text-foreground">Weight Loss</td>
                <td className="py-3 px-4 text-muted-foreground font-medium text-emerald-600 dark:text-emerald-400">Higher Protein</td>
                <td className="py-3 px-4 text-muted-foreground">Controlled Carbs</td>
                <td className="py-3 px-4 text-muted-foreground">Healthy Fats</td>
              </tr>
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-semibold text-foreground">Muscle Gain</td>
                <td className="py-3 px-4 text-muted-foreground font-medium text-emerald-600 dark:text-emerald-400">High Protein</td>
                <td className="py-3 px-4 text-muted-foreground font-medium text-amber-600 dark:text-amber-400">Higher Carbs</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate Fats</td>
              </tr>
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-semibold text-foreground">Low Carb Diet</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate to High Protein</td>
                <td className="py-3 px-4 text-muted-foreground">Lower Carbs</td>
                <td className="py-3 px-4 text-muted-foreground font-medium text-rose-600 dark:text-rose-400">Higher Fats</td>
              </tr>
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-semibold text-foreground">Keto Diet</td>
                <td className="py-3 px-4 text-muted-foreground">Moderate Protein</td>
                <td className="py-3 px-4 text-muted-foreground">Very Low Carbs</td>
                <td className="py-3 px-4 text-muted-foreground font-medium text-rose-600 dark:text-rose-400">High Fats</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 4 Detail Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Macro Ratio for Weight Loss
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              A weight loss macro ratio usually focuses on higher protein intake to support lean muscle while reducing overall calorie intake. Carbohydrates and fats are adjusted based on personal preference, activity level, and energy requirements.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
              <li>Higher protein to support muscle maintenance</li>
              <li>Enough carbohydrates to maintain energy levels</li>
              <li>Healthy fats to support hormones and overall health</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Macro Ratio for Muscle Gain
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Muscle growth requires enough calories, protein, and energy to support training and recovery. A muscle gain macro ratio usually includes higher carbohydrate intake because carbohydrates provide fuel for intense workouts.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
              <li>High protein intake for muscle repair</li>
              <li>Higher carbohydrates for training performance</li>
              <li>Balanced fats for recovery and health</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Balanced Macro Ratio
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              A balanced macro split works well for people who want general health, steady energy, and sustainable nutrition. It provides a combination of all three macronutrients without heavily restricting any food group.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
              <li>Maintaining body weight</li>
              <li>Supporting an active lifestyle</li>
              <li>Creating long term healthy eating habits</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Keto Macro Ratio
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              A ketogenic macro ratio significantly reduces carbohydrate intake and increases fat intake to encourage the body to use fat as an energy source. People following keto typically consume very low carbohydrates with moderate protein and higher fats.
            </p>
            <p className="text-xs text-muted-foreground italic">
              The ideal macro ratio depends on your individual needs, and using a macro calculator can help create targets that match your specific goals.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Macro Calculator for Weight Loss & Muscle Gain */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Weight Loss Focus */}
        <section
          id="macro-calculator-for-weight-loss"
          className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft scroll-mt-20 flex flex-col justify-between"
          aria-labelledby="weight-loss-heading"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 rotate-180" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 calculator-font">
                Fat Reduction
              </span>
            </div>

            <h2
              id="weight-loss-heading"
              className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-3 tracking-tight"
            >
              Macro Calculator for Weight Loss
            </h2>

            <p className="text-muted-foreground leading-relaxed text-sm mb-4">
              A macro calculator for weight loss helps you determine the right balance of protein, carbohydrates, and fats to support fat reduction while maintaining energy and muscle mass. Instead of focusing only on reducing calories, a macro based approach helps you understand where your calories come from and how each nutrient supports your body.
            </p>

            <p className="text-muted-foreground leading-relaxed text-sm mb-4">
              Successful weight loss depends on creating a calorie deficit, which means consuming fewer calories than your body uses. However, the quality and balance of those calories also matter. Getting enough protein, choosing suitable carbohydrate amounts, and including healthy fats can help create a sustainable nutrition plan.
            </p>

            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              How Macros Help With Weight Loss
            </h3>
            <ul className="text-xs text-muted-foreground space-y-2 mb-4">
              <li><strong>Protein:</strong> Helps protect lean muscle while your body loses fat. It also helps increase fullness, making it easier to manage your daily calorie intake.</li>
              <li><strong>Carbohydrates:</strong> Provide energy for workouts, daily movement, and physical performance. Adjusting carbohydrate intake based on your activity level can help maintain energy while staying within your calorie target.</li>
              <li><strong>Healthy fats:</strong> Support important body functions, including hormone production and nutrient absorption. Including enough dietary fat helps maintain a balanced approach to weight loss.</li>
            </ul>

            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Why Protein Is Important During Weight Loss
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Maintaining adequate protein intake is an important part of many weight loss plans. When calories are reduced, protein helps support muscle maintenance and recovery, especially when combined with resistance training. A balanced weight loss macro plan focuses on enough protein to support lean muscle, controlled calories to create a deficit, carbohydrates based on activity needs, and healthy fats for overall nutrition.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-xs text-emerald-800 dark:text-emerald-200">
            <strong>Can Macros Help You Lose Weight?</strong> Yes, tracking macros can help with weight loss because it provides a structured way to manage calorie intake while maintaining nutritional balance. A personalized macro target makes it easier to plan meals, monitor progress, and adjust your diet based on your results.
          </div>
        </section>

        {/* Muscle Gain Focus */}
        <section
          id="macro-calculator-for-muscle-gain"
          className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 shadow-soft scroll-mt-20 flex flex-col justify-between"
          aria-labelledby="muscle-gain-heading"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Dumbbell className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
                Hypertrophy & Growth
              </span>
            </div>

            <h2
              id="muscle-gain-heading"
              className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-3 tracking-tight"
            >
              Macro Calculator for Muscle Gain
            </h2>

            <p className="text-muted-foreground leading-relaxed text-sm mb-4">
              A macro calculator for muscle gain helps you determine the right amount of protein, carbohydrates, and fats needed to support muscle growth and strength development. Building muscle requires more than just increasing calories. Your body needs a balanced combination of nutrients that provides enough energy for training and enough protein for muscle repair.
            </p>

            <p className="text-muted-foreground leading-relaxed text-sm mb-4">
              A personalized muscle gain macro plan considers your body weight, activity level, workout routine, and fitness goals. By calculating your daily calorie needs and adjusting your macros, you can create a nutrition strategy that supports lean muscle growth while managing unnecessary fat gain.
            </p>

            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              How Macros Support Muscle Growth
            </h3>
            <ul className="text-xs text-muted-foreground space-y-2 mb-4">
              <li><strong>Protein:</strong> Provides amino acids that help repair and build muscle tissue after resistance training. Getting enough protein helps your body recover and adapt to workouts.</li>
              <li><strong>Carbohydrates:</strong> Provide energy for intense training sessions. They help maintain muscle glycogen levels, which support strength, endurance, and workout performance.</li>
              <li><strong>Healthy fats:</strong> Support hormone production, cell function, and overall health. They also help your body absorb important fat soluble vitamins.</li>
            </ul>

            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              What Is a Lean Bulk?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              A lean bulk is a muscle building approach that focuses on gaining muscle while limiting unnecessary fat gain. Instead of consuming excessive calories, a lean bulk uses a controlled calorie surplus combined with proper training and balanced macros. A macro calculator helps create a more structured lean bulk plan by showing how many calories and nutrients your body needs each day.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-primary/30 bg-primary/5 text-xs text-primary font-medium">
            <strong>Can Macros Help Build Muscle?</strong> Yes, tracking macros can support muscle growth by helping you consume the right amount of calories and nutrients consistently. When combined with proper strength training, sufficient recovery, and a balanced diet, personalized macros can help improve muscle building results.
          </div>
        </section>
      </div>

      {/* 6. How To Track Your Macros */}
      <section
        id="how-to-track-macros"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="tracking-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <BarChart3 className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Practical Execution
          </span>
        </div>

        <h2
          id="tracking-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How To Track Your Macros
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Tracking your macros means monitoring the amount of protein, carbohydrates, and fats you consume each day. It helps you understand your food choices, stay within your calorie target, and make adjustments based on your fitness goals. Unlike simply counting calories, macro tracking shows the quality and balance of your daily nutrition. It allows you to see whether you are getting enough protein for muscle support, enough carbohydrates for energy, and enough healthy fats for overall health.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
              1
            </div>
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Step 1: Calculate Your Daily Macro Targets
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Before tracking your macros, you need to know your daily targets. A macro calculator uses your body information, activity level, and goal to estimate how many grams of protein, carbohydrates, and fats you need each day.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
              2
            </div>
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Step 2: Measure Your Food Portions
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Accurate portion sizes help you track your daily intake more effectively. Common methods include using a food scale, checking nutrition labels, using verified food databases, and recording serving sizes.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
              3
            </div>
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Step 3: Log Your Meals
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Meal tracking helps you compare your actual food intake with your daily macro goals. You can record meals manually or use nutrition tracking tools. Consistent tracking makes it easier to identify areas needing adjustment.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
              4
            </div>
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
              Step 4: Adjust Your Macros Based on Results
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your macro needs can change over time as your body, activity level, and goals change. Reviewing your progress regularly helps you decide whether to increase, reduce, or maintain your current intake.
            </p>
          </div>
        </div>

        {/* Tips for Successful Tracking */}
        <div className="p-5 rounded-xl border border-border/80 bg-muted/15">
          <h3 className="text-sm font-bold text-foreground calculator-font mb-3">
            Tips for Successful Macro Tracking
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs text-muted-foreground">
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Focus on consistency instead of perfection.</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Prioritize protein at each meal.</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Choose mostly nutrient rich foods.</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Plan meals ahead of time.</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Adjust gradually based on your results.</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-card border border-border/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Build a routine that fits your lifestyle.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Real Food Examples For Your Macro Targets */}
      <section
        id="real-food-examples"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="food-examples-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Utensils className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Whole Foods & Meal Planning
          </span>
        </div>

        <h2
          id="food-examples-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Real Food Examples For Your Macro Targets
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Understanding your daily macro targets becomes easier when you connect numbers with real foods. After using a macro calculator, you can build meals by choosing foods that provide the right amounts of protein, carbohydrates, and fats to match your nutrition goals. A balanced macro plan does not require eating the same foods every day. You can combine different whole foods and meal options to reach your daily targets while maintaining variety and enjoying your meals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* Protein Sources */}
          <div className="p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-emerald-700 dark:text-emerald-300">
              High Protein Food Examples
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Protein rich foods help you reach your daily protein target and support muscle repair, recovery, and lean body maintenance:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-4">
              <li>Chicken breast</li>
              <li>Eggs</li>
              <li>Fish (salmon, tuna, cod)</li>
              <li>Greek yogurt</li>
              <li>Lean beef</li>
              <li>Turkey</li>
              <li>Whey protein</li>
              <li>Tofu and plant-based proteins</li>
            </ul>
            <p className="text-[11px] text-muted-foreground italic">
              Example: A meal with grilled chicken, vegetables, and rice provides a quality balance of protein and complex carbs.
            </p>
          </div>

          {/* Carb Sources */}
          <div className="p-5 rounded-xl border border-amber-500/30 bg-amber-500/5">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-amber-700 dark:text-amber-300">
              Carbohydrate Food Examples
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Carbohydrates provide energy for workouts, movement, and daily activities. Choosing quality carbohydrate sources helps maintain steady energy:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-4">
              <li>Rice (white, brown, jasmine)</li>
              <li>Oats</li>
              <li>Potatoes & sweet potatoes</li>
              <li>Whole grain bread</li>
              <li>Fresh fruits</li>
              <li>Beans & legumes</li>
              <li>Whole grain pasta</li>
            </ul>
            <p className="text-[11px] text-muted-foreground italic">
              People with intense training routines may need more carbohydrates to support recovery and performance.
            </p>
          </div>

          {/* Fat Sources */}
          <div className="p-5 rounded-xl border border-rose-500/30 bg-rose-500/5">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-700 dark:text-rose-300">
              Healthy Fat Food Examples
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Healthy fats provide essential energy and support important body functions, including hormone production and nutrient absorption:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-4">
              <li>Avocado</li>
              <li>Extra virgin olive oil</li>
              <li>Nuts (almonds, walnuts)</li>
              <li>Seeds (chia, flax, pumpkin)</li>
              <li>Peanut butter & nut butters</li>
              <li>Egg yolks</li>
              <li>Fatty fish (salmon, mackerel)</li>
            </ul>
            <p className="text-[11px] text-muted-foreground italic">
              Including healthy fats in your meals helps create a balanced nutrition plan and supports long term health.
            </p>
          </div>
        </div>

        {/* Example Macro Based Meal Plan */}
        <div className="p-5 md:p-6 rounded-xl border border-border/80 bg-muted/20 mb-6">
          <h3 className="text-base font-bold text-foreground calculator-font mb-2">
            Example Macro Based Meal Plan
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            A simple day of meals structured to match your macro targets may look like:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-background border border-border/70">
              <span className="text-xs font-bold text-primary block mb-1">Breakfast</span>
              <p className="text-xs text-muted-foreground">Eggs with oats and fresh berries or fruit.</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border/70">
              <span className="text-xs font-bold text-primary block mb-1">Lunch</span>
              <p className="text-xs text-muted-foreground">Grilled chicken with rice and steamed mixed vegetables.</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border/70">
              <span className="text-xs font-bold text-primary block mb-1">Snack</span>
              <p className="text-xs text-muted-foreground">Greek yogurt with a handful of nuts or a whey protein shake.</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border/70">
              <span className="text-xs font-bold text-primary block mb-1">Dinner</span>
              <p className="text-xs text-muted-foreground">Fish or lean meat with roasted potatoes and a fresh leafy green salad.</p>
            </div>
          </div>
        </div>

        {/* Panda Express Foods Section */}
        <div className="p-5 rounded-xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-foreground calculator-font mb-1">
              Using Panda Express Foods With Your Macro Goals
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              You can also include restaurant meals while tracking your macros. Understanding the protein, carbohydrate, and fat content of different menu items helps you make choices that fit your daily nutrition targets. By comparing food options with your macro goals, you can enjoy flexible eating while staying consistent with your fitness plan.
            </p>
          </div>
          <Link
            href="/meal-builder"
            className="shrink-0 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors shadow-xs"
          >
            Build a Macro Meal
          </Link>
        </div>
      </section>

      {/* 8. Macro Calculator vs Calorie Calculator */}
      <section
        id="macro-vs-calorie-calculator"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="macro-vs-calorie-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Methodology Comparison
          </span>
        </div>

        <h2
          id="macro-vs-calorie-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Macro Calculator vs Calorie Calculator
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Both a macro calculator and a calorie calculator help you understand your daily nutrition needs, but they focus on different aspects of your diet. A calorie calculator shows how much energy you need each day, while a macro calculator explains where those calories should come from. Understanding the difference between calories and macros can help you choose a nutrition strategy that matches your fitness goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="p-5 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              What Does a Calorie Calculator Do?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              A calorie calculator estimates the total number of calories your body needs each day based on factors such as age, weight, height, activity level, and goals. It helps you understand:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-4">
              <li>Your daily energy requirements</li>
              <li>Calories needed for weight loss</li>
              <li>Calories needed for maintenance</li>
              <li>Calories needed for weight gain</li>
            </ul>
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              However, a calorie calculator only shows the total amount of energy you should consume. It does not explain the balance of protein, carbohydrates, and fats within those calories.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-primary/30 bg-primary/5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              What Does a Macro Calculator Do?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              A macro calculator goes one step further by dividing your daily calories into specific macronutrients. It calculates your:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-4">
              <li>Protein intake (supports muscle repair and recovery)</li>
              <li>Carbohydrate intake (provides energy for daily activities and workouts)</li>
              <li>Fat intake (supports hormones and overall health)</li>
            </ul>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This helps you create a more detailed nutrition plan because each macronutrient has a different role in your body.
            </p>
          </div>
        </div>

        {/* Calories vs Macros: Which One Should You Track? */}
        <div className="p-5 rounded-xl border border-border/80 bg-muted/15 space-y-3">
          <h3 className="text-sm font-bold text-foreground calculator-font">
            Calories vs Macros: Which One Should You Track?
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The best approach depends on your goals and how detailed you want your nutrition tracking to be. Tracking calories may be enough for people who simply want to manage their body weight. Tracking macros can be more useful for people who want to improve body composition, build muscle, lose fat while maintaining muscle, or optimize athletic performance.
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Many people use both methods together. Calories help control total energy intake, while macros help maintain the right balance of nutrients. Macro tracking provides more control over your nutrition because it shows the quality and structure of your calories. For example, two meals can contain the same number of calories but have very different amounts of protein, carbohydrates, and fats. A balanced macro approach helps ensure your body receives the nutrients it needs to support your specific goal.
          </p>
        </div>
      </section>

      {/* 9. Common Macro Tracking Mistakes */}
      <section
        id="common-macro-mistakes"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="mistakes-heading"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 calculator-font">
            Pitfalls to Avoid
          </span>
        </div>

        <h2
          id="mistakes-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Common Macro Tracking Mistakes
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Tracking macros can help you create a structured nutrition plan, but small mistakes can affect your results. Many people focus only on numbers without understanding how to accurately calculate, measure, and adjust their daily protein, carbohydrate, and fat intake. Avoiding common macro tracking mistakes can help you create a more realistic and sustainable approach to nutrition.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 1: Focusing Only on Calories
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Calories are important, but they do not tell the complete story. Two diets can contain the same number of calories while having very different amounts of protein, carbohydrates, and fats. Tracking macros helps ensure your calories come from a balanced combination of nutrients that support your specific goal.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 2: Not Eating Enough Protein
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Protein plays an important role in muscle repair, recovery, and maintaining lean body mass. A common mistake is reducing calories without paying attention to protein intake. Including enough protein in your daily diet can help support muscle health, especially during weight loss or intense training.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 3: Estimating Food Portions Incorrectly
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Many people underestimate portion sizes, which can make macro calculations inaccurate. Better accuracy comes from measuring food portions, checking nutrition labels, using reliable food databases, and tracking cooking oils and condiments.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 4: Following Someone Else’s Macros
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Macro needs are different for every person. A plan that works for one individual may not work for another because factors such as body weight, height, activity level, and goals affect nutritional requirements. A personalized macro calculator provides targets based on your own body and lifestyle.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 5: Changing Macros Too Frequently
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Results take time, and constantly changing your macro targets can make it difficult to understand what is working. Give your nutrition plan enough time before making major adjustments. Track your progress consistently and make gradual changes when needed.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/20">
            <h3 className="font-bold text-foreground text-sm calculator-font mb-2 text-rose-600 dark:text-rose-400">
              Mistake 6: Ignoring Food Quality
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              While macros focus on protein, carbohydrates, and fats, food quality still matters. Choosing nutrient rich foods can support better energy levels, recovery, and overall health. A balanced approach combines accurate macro tracking with healthy food choices.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
