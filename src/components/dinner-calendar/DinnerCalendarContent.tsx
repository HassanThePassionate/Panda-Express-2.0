import React from "react";
import Link from "next/link";
import {
  CheckCircle,
  HelpCircle,
  Lightbulb,
  Utensils,
  DollarSign,
  HeartPulse,
  ShoppingBag,
  Target,
  ArrowRight,
  BookOpen,
  Sparkles,
  CalendarDays,
  ShieldCheck,
  Flame,
  Dumbbell,
  Calendar,
} from "lucide-react";
import { SAMPLE_WEEKLY_CALENDAR, HOW_TO_STEPS } from "@/data/dinner-calendar-data";
import { Badge } from "@/components/ui/badge";

export const DinnerCalendarContent: React.FC = () => {
  return (
    <div className="space-y-12 py-8">
      {/* 1. How to Use This Weekly Dinner Calendar */}
      <section id="how-to-use" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <CheckCircle className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
              How to Use This Weekly Dinner Calendar
            </h2>
            <p className="text-xs text-muted-foreground">
              Plan your weekly dinners, keep track of nutrition, and prepare your shopping list in just a few simple steps.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOW_TO_STEPS.map((item) => (
            <div key={item.step} className="rounded-lg border border-border/80 bg-muted/20 p-4 space-y-2 relative">
              <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center">
                {item.step}
              </div>
              <h3 className="font-bold text-sm text-foreground calculator-font pt-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Why Use a Weekly Dinner Calendar? */}
      <section id="why-use" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <DollarSign className="h-4 w-4" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Why Use a Weekly Dinner Calendar?
          </h2>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          Planning your dinners in advance can make your week easier to manage. A weekly dinner calendar helps you decide what to cook before you get hungry, organize your grocery shopping, and make better use of the ingredients you already have.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          <div className="rounded-lg border border-border/60 p-4 bg-background space-y-1.5">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs calculator-font">
              <DollarSign className="h-4 w-4" /> Save Money on Last Minute Meals
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Having a dinner plan can reduce the need for last minute takeout or extra grocery trips. When you know what you are cooking each day, you can shop for the ingredients you actually need and avoid unnecessary purchases.
            </p>
          </div>

          <div className="rounded-lg border border-border/60 p-4 bg-background space-y-1.5">
            <div className="flex items-center gap-2 text-amber-600 font-semibold text-xs calculator-font">
              <HeartPulse className="h-4 w-4" /> Reduce Food Waste
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A planned menu makes it easier to use ingredients across multiple meals. You can plan meals around foods you already have and include ingredients that need to be used soon, helping reduce the chance of unused food being forgotten.
            </p>
          </div>

          <div className="rounded-lg border border-border/60 p-4 bg-background space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-xs calculator-font">
              <ShieldCheck className="h-4 w-4" /> Spend Less Time Deciding What to Cook
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Deciding what to make every evening can become frustrating, especially during a busy week. A weekly dinner calendar gives you a ready-made plan, so you can spend less time making decisions and more time preparing your meal.
            </p>
          </div>
          <div className="rounded-lg border border-border/60 p-4 bg-background space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-xs calculator-font">
              <Calendar className="h-4 w-4" /> Make Weekly Meal Planning Easier
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A dinner calendar gives you a simple overview of your entire week. You can balance quick meals with recipes that take more preparation, plan around busy days, and adjust the schedule whenever your plans change.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Weekly Dinner Planning Tips */}
      <section id="planning-tips" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-start gap-2">
          <div className="h-8 w-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Lightbulb className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
              Weekly Dinner Planning Tips
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">A good dinner plan should make your week easier, not add more work to your routine. A few simple planning habits can help you choose meals faster, use ingredients more efficiently, and keep your weekly menu flexible when your schedule changes.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1.5">
            <h3 className="font-bold text-xs text-foreground calculator-font flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> 1. Try Theme Nights
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Give different days a simple theme to make meal planning easier. For example, you could have Taco Tuesday, Stir Fry Wednesday, or Sheet Pan Thursday. Theme nights reduce the time you spend thinking of new meal ideas while still giving your week some variety.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1.5">
            <h3 className="font-bold text-xs text-foreground calculator-font flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> 2. Cook Once and Use the Leftovers
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Prepare a larger portion of a meal when you have time and use the leftovers for another meal later in the week. Grilled chicken, turkey chili, roasted vegetables, and other foods can often be prepared in larger quantities and reused in different meals.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1.5">
            <h3 className="font-bold text-xs text-foreground calculator-font flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> 3. Plan Around Ingredients You Already Have
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Check your pantry, refrigerator, and freezer before creating your shopping list. Ingredients such as rice, pasta, canned beans, frozen vegetables, and other staples can become the starting point for several dinners. Using what you already have can also help reduce unnecessary purchases.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1.5">
            <h3 className="font-bold text-xs text-foreground calculator-font flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> 4. Keep One or Two Nights Flexible
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              You do not need to plan every dinner in detail. Leave one or two nights open for leftovers, a quick meal, eating out, or changes in your schedule. A flexible plan is easier to maintain than one that requires you to follow a strict schedule every day.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Example Weekly Dinner Calendar */}
      <section id="example-calendar" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <CalendarDays className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
                Example Weekly Dinner Calendar
              </h2>
              <p className="text-xs text-muted-foreground">
                This sample 7-day dinner plan gives you a simple starting point for organizing your meals. It includes a variety of protein sources, vegetables, and carbohydrate-rich foods, with a mix of lighter and more filling options. You can adjust the meals, portions, and ingredients to match your preferences and weekly schedule.
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs border-primary/40 text-primary">
            Average 435 kcal / day
          </Badge>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted text-muted-foreground font-semibold calculator-font border-b border-border">
              <tr>
                <th className="p-3">Day</th>
                <th className="p-3">Planned Dinner Meal</th>
                <th className="p-3">Dietary Highlights</th>
                <th className="p-3 text-right">Calories</th>
                <th className="p-3 text-right">Protein</th>
                <th className="p-3 text-right">Prep Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SAMPLE_WEEKLY_CALENDAR.map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="p-3 font-bold text-foreground calculator-font">{row.day}</td>
                  <td className="p-3 font-medium text-foreground">{row.dish}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {row.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-right font-semibold text-amber-600">{row.calories} kcal</td>
                  <td className="p-3 text-right font-semibold text-emerald-600">{row.protein}</td>
                  <td className="p-3 text-right text-muted-foreground">{row.prepTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. How to Build a Balanced Dinner */}
      <section id="balanced-dinner" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600">
            <Utensils className="h-4 w-4" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            How to Build a Balanced Dinner
          </h2>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          A balanced dinner does not need to follow a strict formula. Instead, aim to include a good source of protein, vegetables or other nutrient-rich foods, and a carbohydrate source that fits your preferences and nutritional needs. You can also include a source of fat for flavor and variety.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="rounded-lg border border-border/80 bg-background p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 calculator-font">
              <Dumbbell className="h-4 w-4" /> 1. Start With a Protein Source
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Include a protein-rich food such as chicken, fish, lean beef, turkey, eggs, tofu, beans, or other options that you enjoy. Protein can make a meal more filling and helps you meet your daily protein needs.
            </p>
          </div>

          <div className="rounded-lg border border-border/80 bg-background p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 calculator-font">
              <Sparkles className="h-4 w-4" /> 2. Add Vegetables
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Vegetables can add fiber, vitamins, minerals, and variety to your dinner. Try options such as broccoli, asparagus, zucchini, leafy greens, carrots, or mixed vegetables.
            </p>
          </div>

          <div className="rounded-lg border border-border/80 bg-background p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 calculator-font">
              <Flame className="h-4 w-4" /> 3. Choose a Carbohydrate Source
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Carbohydrates can be part of a balanced dinner and provide energy. Depending on your preferences, you can choose foods such as potatoes, brown rice, whole grain pasta, quinoa, beans, or whole grain bread.
            </p>
          </div>

          <div className="rounded-lg border border-border/80 bg-background p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 calculator-font">
              <ShieldCheck className="h-4 w-4" /> 4. Include a Source of Fat
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Foods such as avocado, olive oil, nuts, seeds, and cheese can add flavor and fat to a meal. The amount you need depends on the rest of your meal and your individual nutritional needs.
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed pt-1">
          The right balance can vary from person to person. Instead of following exact percentages for every dinner, focus on creating meals that include a variety of nutrient-rich foods and fit your overall eating pattern.
        </p>
      </section>

      {/* 6. Converting Meal Plans to a Grocery List */}
      <section id="grocery-guide" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-600">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Converting Meal Plans to a Grocery List
          </h2>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          Once your weekly dinner plan is complete, the grocery list helps turn your meal choices into a practical shopping plan. Instead of writing down every ingredient manually, the planner can organize the ingredients from your selected meals into simple categories.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1">
            <h3 className="font-bold text-foreground calculator-font">🥦 Produce</h3>
            <p className="text-muted-foreground leading-relaxed">This category can include fresh vegetables, fruits, herbs, and other produce used in your planned meals. Common examples include broccoli, bell peppers, cabbage, garlic, lemons, and cilantro.</p>
          </div>
          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1">
            <h3 className="font-bold text-foreground calculator-font">🥩 Meat and Protein</h3>
            <p className="text-muted-foreground leading-relaxed">Add the main protein sources needed for your dinners, such as chicken, turkey, beef, fish, shrimp, beans, or tofu. When your planner supports serving adjustments, ingredient quantities can be scaled according to the number of people you are planning for.</p>
          </div>
          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1">
            <h3 className="font-bold text-foreground calculator-font">🧀 Dairy and Refrigerated</h3>
            <p className="text-muted-foreground leading-relaxed">This category can include refrigerated ingredients such as milk, yogurt, cheese, butter, and other items used in your selected meals.</p>
          </div>
          <div className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-1">
            <h3 className="font-bold text-foreground calculator-font">🍚 Pantry and Dry Goods</h3>
            <p className="text-muted-foreground leading-relaxed">Pantry items can include rice, pasta, quinoa, canned beans, sauces, cooking oils, tortillas, and other shelf-stable ingredients.</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed pt-1">
          Review the list before shopping and remove anything you already have at home. This keeps your grocery trip focused on the ingredients you actually need for the week.
        </p>
      </section>

      {/* 7. Meal Planning for Different Goals */}
      <section id="goal-planning" className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600">
            <Target className="h-4 w-4" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Meal Planning for Different Goals
          </h2>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          Your weekly dinner plan can be adjusted to suit different dietary preferences, nutritional goals, budgets, and household needs. Use the planner to choose meals that fit your routine, then adjust portions and ingredients as needed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg border border-border/80 bg-background space-y-2">
            <h3 className="font-bold text-sm text-foreground calculator-font flex items-center gap-1.5">
              <Dumbbell className="h-4 w-4 text-emerald-600" /> High Protein
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Choose meals built around protein-rich foods such as chicken, fish, turkey, lean beef, eggs, tofu, or beans. A higher protein dinner can make it easier to include enough protein throughout the day. If your planner includes a High Protein filter, use it to find meals that provide more protein and then compare the nutrition information before adding them to your calendar.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/80 bg-background space-y-2">
            <h3 className="font-bold text-sm text-foreground calculator-font flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-amber-600" /> Weight Loss and Calorie Control
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              If you are trying to manage your calorie intake, focus on meals that provide satisfying portions without adding unnecessary calories. Lean proteins, vegetables, and reasonable portions of calorie-dense ingredients can help you build meals that fit your overall plan. Use the nutrition information in the planner to compare meals and adjust portion sizes when needed.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/80 bg-background space-y-2">
            <h3 className="font-bold text-sm text-foreground calculator-font flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-indigo-600" /> Lower Carb Meals
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              For meals with fewer carbohydrates, choose foods such as chicken, fish, eggs, tofu, non-starchy vegetables, and other lower carbohydrate options. You can also replace higher carbohydrate sides with vegetables when that suits your preferences. If your planner includes a Low Carb filter, use it to find suitable meal options and review the nutrition information before adding them to your plan.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/80 bg-background space-y-2">
            <h3 className="font-bold text-sm text-foreground calculator-font flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-primary" /> Budget and Family Planning
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              A weekly dinner plan can also help you manage your grocery budget and plan meals for the whole household. Choose affordable ingredients such as beans, rice, pasta, seasonal vegetables, and chicken, and look for meals that can be prepared in larger portions. Set your household serving size in the planner so you can organize your meals and grocery quantities around the number of people you are feeding.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="rounded-xl border border-primary/30 bg-gradient-to-br from-primary/15 via-primary/5 to-background p-6 md:p-10 text-center space-y-4 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold calculator-font">
          <Sparkles className="h-3.5 w-3.5" /> Start Planning Your Dinners Today
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font max-w-2xl mx-auto">
          Ready to Plan Your Week?
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Save your completed dinner plan and keep it handy throughout the week. You can print or export your calendar, make changes whenever your schedule changes, and use our other nutrition tools to plan meals and understand what you are eating.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/meal-builder">
            <Badge variant="default" className="text-xs px-4 py-2 hover:opacity-90 cursor-pointer gap-1.5">
              <Utensils className="h-3.5 w-3.5" /> Try the Meal Builder
            </Badge>
          </Link>
          <Link href="/panda-express-menu">
            <Badge variant="secondary" className="text-xs px-4 py-2 hover:bg-secondary/80 cursor-pointer gap-1.5">
              <BookOpen className="h-3.5 w-3.5" /> Explore the Full Nutrition Menu
            </Badge>
          </Link>
          <Link href="/panda-express-allergen-menu">
            <Badge variant="outline" className="text-xs px-4 py-2 border-primary/40 text-primary hover:bg-primary/10 cursor-pointer gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" /> View the Allergen Guide
            </Badge>
          </Link>
        </div>
      </section>
    </div>
  );
};
