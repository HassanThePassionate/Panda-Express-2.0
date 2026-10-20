"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { LOW_CALORIE_FAQS } from "@/lib/seo/page-faqs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Utensils,
  Leaf,
  Scale,
  Target,
  Lightbulb,
  AlertCircle,
  CheckCircle2,
  Zap,
  Droplets,
  LayoutGrid,
  ListOrdered,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  itemsUnder300CaloriesAsc,
  lowestCalorieEntreesUnder300Asc,
  menuItems,
  type MenuItem,
} from "@/data/menuData";

const SPOTLIGHT_CARD_STYLES = [
  "from-emerald-50 to-emerald-50/50 dark:from-emerald-950/20 dark:to-emerald-950/10 border-emerald-200 dark:border-emerald-900",
  "from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border-blue-200 dark:border-blue-900",
  "from-amber-50 to-amber-50/50 dark:from-amber-950/20 dark:to-amber-950/10 border-amber-200 dark:border-amber-900",
] as const;

const SPOTLIGHT_BADGES = [
  "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  "bg-amber-500/10 text-amber-700 dark:text-amber-400",
] as const;

type MealBudgetRow = {
  maxCalories: number;
  title: string;
  pattern: string;
  itemIds: string[];
  strategy: string;
};

const MEAL_UNDER_BUDGETS: MealBudgetRow[] = [
  {
    maxCalories: 400,
    title: "High protein lunch that feels light",
    pattern: "1 entrée + vegetable entrée portion",
    itemIds: ["grilled-teriyaki-chicken", "super-greens-entree"],
    strategy:
      "Grilled Teriyaki Chicken plus Super Greens Entree keeps calories in the mid-300s while still delivering strong protein ideal when you want a single wok item plus greens without rice or noodles.",
  },
  {
    maxCalories: 550,
    title: "Balanced surf and wok plate",
    pattern: "2 lighter entrées + greens side",
    itemIds: ["string-bean-chicken-breast", "wok-fired-shrimp", "super-greens"],
    strategy:
      "Stacking two lean proteins with the full Super Greens side lands in the low 500s. Skip chow mein or fried rice here so sodium and oil stay easier to manage.",
  },
  {
    maxCalories: 700,
    title: "Two wok favorites with greens buffer",
    pattern: "2 classic entrées + Super Greens Entree",
    itemIds: ["kung-pao-chicken", "mushroom-chicken", "super-greens-entree"],
    strategy:
      "Kung Pao plus Mushroom Chicken hits familiar flavors; the smaller Super Greens Entree portion adds fiber without pushing you past a 650 kcal band in our export still under a 700 kcal ceiling for the whole tray.",
  },
];

function resolveMealItems(ids: string[]): { items: MenuItem[]; totalCalories: number } {
  const items = ids
    .map((id) => {
      const normalizedId = id.trim().toLowerCase().replace(/\s+/g, "-");
      return menuItems.find((m) => m.id === id || m.id === normalizedId);
    })
    .filter((m): m is MenuItem => Boolean(m));
  const totalCalories = items.reduce((sum, m) => sum + m.calories, 0);
  return { items, totalCalories };
}

function entreeSpotlightCopy(item: MenuItem): string {
  if (item.id === "broccoli-beef") {
    return "Broccoli Beef remains the calorie bargain among beef entrées in our dataset great when you want iron and chew without crossing into higher fat Beijing-style plates. Layer vegetables on the side to stretch fullness.";
  }
  if (item.id === "mushroom-chicken") {
    return "Mushroom Chicken keeps calories modest while still reading like a full wok entrée. Pair it with Super Greens instead of noodles when you need a sub 400 kcal dinner.";
  }
  return `${item.name} clocks in at ${item.calories} calories per serving in our nutrition export(${item.protein}g protein). Use the under 300 kcal table below to swap sides, then re total everything in the calculator before you order.`;
}

const LowCaloriesOptions = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">

        {/* Hero */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20">
          <div className="container">
            <div className="mb-6 max-w-3xl mx-auto">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Guides", href: "/guides" },
                  { label: "Low Calories Options" },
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
                <Scale className="h-4 w-4" />
                Low Calorie Guide
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Lowest Calorie Panda Express Options Complete 2026 Guide
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">
                Every menu item under 300 calories in one sortable table, plus ready made meal caps at 400, 550, and 700 calories.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/low-calorie-options-at-panda-express-complete-guide.jpeg"
                alt="Lowest calorie Panda Express options — 2026 guide"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </section>

        {/* Under 300 kcal table + meal budgets */}
        <section className="container py-10 md:py-12">
          <div className="max-w-5xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <ListOrdered className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  All items under 300 calories
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Rows use the same nutrition export as our{" "}
                <Link href="/#calculator" className="text-primary font-semibold hover:underline">
                  meal calculator
                </Link>
                . “Under 300” means strictly fewer than 300 calories per listed serving (299 kcal max). Sorted from lowest to highest calories, then A–Z by name.
              </p>
              <div className="max-h-[min(70vh,560px)] overflow-auto rounded-xl border border-border/60">
                <Table>
                  <TableHeader>
                    <TableRow className="sticky top-0 z-10 bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/80">
                      <TableHead className="w-14">#</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Calories</TableHead>
                      <TableHead className="text-right">Protein (g)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {itemsUnder300CaloriesAsc.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell className="text-muted-foreground font-medium">{index + 1}</TableCell>
                        <TableCell>
                          <Link
                            href={`/item/${item.id}`}
                            className="font-semibold text-primary hover:underline"
                          >
                            {item.name}
                          </Link>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{item.category}</TableCell>
                        <TableCell className="text-right font-mono tabular-nums">{item.calories}</TableCell>
                        <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                          {item.protein}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <LayoutGrid className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Build a meal under X calories
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Pick a calorie ceiling that matches your day each blueprint below sums real line items from our database so you can see how entrées and sides stack before you hit the steam table. Actual scoops vary; use these as guardrails, then verify in the calculator.
              </p>
              <div className="space-y-6">
                {MEAL_UNDER_BUDGETS.map((row) => {
                  const { items, totalCalories } = resolveMealItems(row.itemIds);
                  const headroom = row.maxCalories - totalCalories;
                  return (
                    <div
                      key={row.maxCalories}
                      className="rounded-xl border border-border/60 bg-card/90 p-5 md:p-6 shadow-sm"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-foreground calculator-font">
                          Under {row.maxCalories} calories — {row.title}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-mono tabular-nums"
                        >
                          ≈{totalCalories} kcal
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground calculator-font mb-3">{row.pattern}</p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground calculator-font mb-3">
                        {items.map((m) => (
                          <li key={m.id}>
                            <Link href={`/item/${m.id}`} className="text-primary font-medium hover:underline">
                              {m.name}
                            </Link>
                            <span className="text-muted-foreground"> ({m.calories} kcal)</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-sm text-muted-foreground calculator-font leading-relaxed mb-2">
                        {row.strategy}
                      </p>
                      <p className="text-xs text-muted-foreground calculator-font">
                        About {Math.max(0, headroom)} kcal of headroom before you cross {row.maxCalories} kcal in this model save it for sauce, drink, or a fortune cookie if you track those too.
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="container py-12 md:py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Best Low-Calorie Entrees */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Utensils className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best Low Calorie Entrees
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                If you want to enjoy <a href="/#calculator" className="text-primary hover:underline font-semibold">Panda Express</a> without blowing your calorie budget, start with entrées that sit lowest in our export. The three cards below always mirror the three lowest calorie standard entrées (same Cub Meal exclusions as the protein guide) so they stay aligned with the data tables above.
              </p>

              <div className="space-y-6">
                {lowestCalorieEntreesUnder300Asc.slice(0, 3).map((item, idx) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl bg-gradient-to-r border ${SPOTLIGHT_CARD_STYLES[idx] ?? SPOTLIGHT_CARD_STYLES[2]}`}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <Badge
                        variant="secondary"
                        className={SPOTLIGHT_BADGES[idx] ?? SPOTLIGHT_BADGES[2]}
                      >
                        {item.calories} kcal
                      </Badge>
                      <h3 className="text-xl font-bold text-foreground calculator-font">
                        <Link href={`/item/${item.id}`} className="hover:text-primary hover:underline">
                          {item.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                      {entreeSpotlightCopy(item)}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Best Low-Calorie Sides */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Leaf className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best Low Calorie Sides
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Pairing your entree with the right sides can help you keep your meal low in calories without sacrificing flavor or satisfaction. Panda Express offers some excellent low calorie side options that complement their entrees perfectly. These sides are packed with nutrients and fiber, helping you feel full while sticking to your calorie goals.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      130 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Super Greens
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Super Greens is a nutritious and delicious side made from a blend of fresh broccoli, kale, and cabbage lightly steamed to preserve their natural flavors and nutrients. At only 130 calories per serving, it's a great way to add vitamins, minerals, and fiber to your meal. This side is perfect for anyone looking to boost their vegetable intake without adding extra calories.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      90 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Super Greens Entree
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    For those seeking an even lighter option, the Super Greens Entree offers the same healthy vegetable blend but in a smaller portion size, totaling just 90 calories. It's an ideal choice if you want to keep your meal light or if you're pairing it with another low calorie entree. Both Super Greens options provide a fresh, healthy addition to your Panda Express meal.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vegetarian Low-Calorie Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-teal-500/10">
                  <Leaf className="h-6 w-6 text-teal-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Vegetarian Low Calorie Options
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Panda Express offers several tasty vegetarian options that are perfect for anyone looking to enjoy a low calorie meal without compromising on flavor. Whether you follow a vegetarian diet or simply want to add more plant based dishes to your routine, these options provide healthy, satisfying choices.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                One popular vegetarian low calorie option is the Super Greens, a blend of broccoli, kale, and cabbage packed with fiber and essential nutrients, making it both filling and nutritious. Additionally, the Mixed Veggies side, which typically includes a colorful mix of fresh vegetables lightly steamed, is another great choice for those watching their calorie intake.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                For a more substantial meal, you can combine these vegetable sides with other plant based entrees or customize your bowl with tofu (if available) or extra vegetables to boost protein and fiber without adding many calories.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Choosing vegetarian low calorie options at Panda Express helps support a balanced diet, reduces calorie consumption, and introduces a variety of vitamins and minerals essential for overall health. These choices are ideal for anyone aiming to maintain or lose weight while enjoying flavorful, satisfying meals.
              </p>
            </motion.div>

            {/* Building a Low-Calorie Meal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Building a Low Calorie Meal
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Creating a balanced, low calorie meal at Panda Express is easier than you might think. The key is to combine the right entrees and sides that fit your calorie goals without sacrificing taste or satisfaction. Start by choosing one of the best low calorie entrees, such as Broccoli Beef or Mushroom Chicken, and pair it with a nutritious side like Super Greens. This approach ensures you get a good mix of protein, fiber, and essential nutrients while keeping your meal light.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Portion control also plays a crucial role opting for smaller servings or combining half portions can help you stay within your calorie limit. Additionally, selecting items with lighter sauces or steamed vegetables can further reduce calorie intake. By thoughtfully building your meal, you can enjoy a delicious Panda Express experience that supports your health and weight management goals.
              </p>
            </motion.div>

            {/* Sample Combinations Under 300 Calories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Sample Combinations Under 300 Calories
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Here are some tasty sample meal combinations you can order at Panda Express, all under 300 calories:
              </p>
              <div className="overflow-x-auto mb-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Meal Combination</TableHead>
                      <TableHead>Total Calories</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Broccoli Beef (150 cal) + Super Greens (130 cal)</TableCell>
                      <TableCell className="font-medium">280 calories</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Mushroom Chicken (220 cal) + Super Greens Entree (90 cal)</TableCell>
                      <TableCell className="font-medium">310 calories (slightly above 300, but still low)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Black Pepper Chicken (280 cal) + Small Side of Mixed Veggies (~50 cal)</TableCell>
                      <TableCell className="font-medium">~330 calories (moderate, still a smart choice)</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                For stricter calorie limits, you can mix and match smaller portions or choose vegetable-based sides to keep meals well below 300 calories. These combinations provide flavorful options that fit a low calorie lifestyle without feeling like a sacrifice.
              </p>
            </motion.div>

            {/* Smart Ordering Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Lightbulb className="h-6 w-6 text-orange-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Smart Ordering Tips
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Making smart choices when <a href="https://pandaexpressnutritioncalcu.com/blog/how-to-order-at-panda-express" className="text-primary hover:underline font-semibold">ordering at Panda Express</a> can help you enjoy your meal while staying on track with your low calorie goals. By focusing on the base of your meal, selecting the right proteins, and controlling portions, you can build satisfying dishes that support your health and nutrition needs.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Choose Your Base Wisely
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    The base of your meal, whether it's rice, noodles, or vegetables, significantly impacts your calorie intake. Opting for steamed vegetables or a smaller portion of brown or white rice can drastically reduce calories compared to fried rice or chow mein. Vegetables add fiber and nutrients without many calories, making them a great choice to keep your meal light and balanced.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Protein Selection
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Protein is essential for satiety and muscle maintenance, but not all protein options have the same calorie content. Choose lean proteins like Broccoli Beef, Mushroom Chicken, or Black Pepper Chicken, which are lower in calories but still flavorful and filling. Avoid fried or heavily sauced protein options to keep your calorie count down without sacrificing taste.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Portion Control
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Even healthy foods can add up if eaten in large quantities. Be mindful of portion sizes by ordering smaller servings or sharing larger portions. Many Panda Express locations offer "lighter" or half size options, which can help you enjoy a variety of dishes without overeating. Pairing smaller portions with vegetable sides is a smart way to stay satisfied and keep calories in check.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* High-Calorie Items to Avoid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-red-500/10">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  High Calorie Items to Avoid
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                When aiming for a low calorie meal at Panda Express, it's important to be aware of menu items that tend to be high in calories, fats, and sugars. Avoiding these options can help you stay within your calorie goals and maintain a healthier diet.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Some of the highest calorie entrees include dishes like Orange Chicken, Honey Walnut Shrimp, and Kung Pao Chicken, which are often deep fried and coated in sweet, calorie dense sauces. These meals can easily contain 400 to 500 calories or more per serving, making them less suitable for those watching their calorie intake.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Similarly, sides such as Fried Rice and Chow Mein are higher in calories due to their oil content and preparation methods. Opting for steamed rice or vegetable based sides instead can help you cut unnecessary calories.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Sauces and extras can also add hidden calories. Be cautious with extra sauce portions or dipping sauces, as these often contain added sugars and fats. By steering clear of these high calorie items, you can enjoy Panda Express meals that support your health goals while still tasting great.
              </p>
            </motion.div>

            {/* Tips for Success */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <CheckCircle2 className="h-6 w-6 text-cyan-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Tips for Success
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Sticking to your low calorie goals at Panda Express and in general takes a bit of planning and mindfulness. Here are some effective tips to help you stay on track without feeling deprived:
              </p>
              <ul className="space-y-3 text-muted-foreground calculator-font text-base md:text-lg">
                <li>
                  <strong className="text-foreground">Plan Ahead:</strong> Before you visit, check Panda Express's nutrition information online. Knowing which menu items fit your calorie targets makes ordering easier and reduces impulsive decisions.
                </li>
                <li>
                  <strong className="text-foreground">Stay Hydrated:</strong> Drinking water before and during your meal can help you feel fuller and prevent overeating. Avoid sugary drinks or soda, which add unnecessary calories.
                </li>
                <li>
                  <strong className="text-foreground">Eat Mindfully:</strong> Take your time to savor each bite, and listen to your body's hunger signals. Eating slowly helps you recognize when you're full and prevents overeating.
                </li>
                <li>
                  <strong className="text-foreground">Customize Your Order:</strong> Don't hesitate to ask for lighter sauce portions, steamed vegetables instead of fried sides, or smaller servings. Many locations accommodate special requests that help reduce calories.
                </li>
                <li>
                  <strong className="text-foreground">Balance Your Meal:</strong> Pair protein rich entrees with vegetable based sides to increase fiber and nutrients while keeping calories low. This balance helps maintain energy levels and satisfaction.
                </li>
                <li>
                  <strong className="text-foreground">Track Your Intake:</strong> Using a nutrition app or journal to log your meals can keep you accountable and provide insight into your eating habits.
                </li>
                <li>
                  <strong className="text-foreground">Stay Consistent:</strong> Low calorie eating is about making sustainable choices. Enjoy your favorite Panda Express dishes in moderation while focusing on overall healthy eating patterns.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                Following these tips will make it easier to enjoy tasty meals at Panda Express without compromising your health or weight goals.
              </p>
            </motion.div>

            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Conclusion
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Choosing low calorie options at Panda Express doesn't mean you have to sacrifice flavor or satisfaction. With smart choices like Broccoli Beef, Mushroom Chicken, and nutrient packed sides like Super Greens, you can enjoy delicious meals that support your health and weight management goals. By building balanced meals, controlling portions, and avoiding high calorie items, you can make every visit to Panda Express a step toward better nutrition.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Use the tips shared here to make informed, mindful orders and enjoy your favorite dishes guilt free. Staying consistent with these strategies will help you maintain a healthier lifestyle without missing out on the foods you love.
              </p>
            </motion.div>
          </div>
        </section>
        <PageFaqSection items={LOW_CALORIE_FAQS} />
      </main>

      <Footer />
    </div>
  );
};

export default LowCaloriesOptions;
