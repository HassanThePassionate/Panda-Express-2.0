"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { HIGH_PROTEIN_FAQS } from "@/lib/seo/page-faqs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Utensils,
  Leaf,
  Target,
  Lightbulb,
  CheckCircle2,
  Zap,
  Dumbbell,
  Fish,
  Beef,
  ListOrdered,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { entreesRankedByProteinDesc, menuItems, type MenuItem } from "@/data/menuData";

function formatProteinGrams(g: number) {
  return Math.round(g * 10) / 10;
}

const SPOTLIGHT_CARD_STYLES = [
  "from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border-blue-200 dark:border-blue-900",
  "from-indigo-50 to-indigo-50/50 dark:from-indigo-950/20 dark:to-indigo-950/10 border-indigo-200 dark:border-indigo-900",
  "from-amber-50 to-amber-50/50 dark:from-amber-950/20 dark:to-amber-950/10 border-amber-200 dark:border-amber-900",
] as const;

const BADGE_STYLES = [
  "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400",
  "bg-amber-500/10 text-amber-700 dark:text-amber-400",
] as const;

type ComboBlueprint = {
  title: string;
  pattern: string;
  itemIds: string[];
  note: string;
};

const COMBOS_40G_PLUS: ComboBlueprint[] = [
  {
    title: "Max protein + greens bowl",
    pattern: "Bowl style plate",
    itemIds: ["teriyaki-chicken", "super-greens"],
    note: "Teriyaki Chicken leads our data at 41g protein per serving; pairing with Super Greens adds 9g more without heavy carbs.",
  },
  {
    title: "Grilled chicken + noodles",
    pattern: "Plate (entrée + noodle side)",
    itemIds: ["grilled-teriyaki-chicken", "chow-mein"],
    note: "Grilled Teriyaki Chicken (33g) plus Chow Mein (15g) lands in the high 40s — great when you want extra training fuel.",
  },
  {
    title: "Balanced grilled plate",
    pattern: "Plate (entrée + two sides)",
    itemIds: ["grilled-teriyaki-chicken", "super-greens", "white-steamed-rice"],
    note: "Adds complete rice carbs for recovery days while Super Greens keeps fiber high; total protein clears 50g in our dataset.",
  },
  {
    title: "Signature flavor, still 40g+",
    pattern: "Plate (entrée + two sides)",
    itemIds: ["orange-chicken", "chow-mein", "super-greens"],
    note: "Orange Chicken is lighter in protein than grilled options, but Chow Mein + Super Greens push the tray past 40g combined.",
  },
  {
    title: "Surf and turf style bigger plate",
    pattern: "Two entrées + noodle side",
    itemIds: ["kung-pao-chicken", "wok-fired-shrimp", "chow-mein"],
    note: "Splitting protein across chicken and shrimp with a noodle side mimics a Bigger Plate order and stays near 50g protein.",
  },
];

function resolveCombo(ids: string[]): { items: MenuItem[]; totalProtein: number } {
  const items = ids
    .map((id) => {
      const normalizedId = id.trim().toLowerCase().replace(/\s+/g, "-");
      return menuItems.find((m) => m.id === id || m.id === normalizedId);
    })
    .filter((m): m is MenuItem => Boolean(m));
  const totalProtein = items.reduce((sum, m) => sum + m.protein, 0);
  return { items, totalProtein };
}

function spotlightParagraph(item: MenuItem): string {
  if (item.id === "teriyaki-chicken") {
    return "Teriyaki Chicken is the highest protein entrée in our current dataset, with a grilled prep style that keeps fat moderate compared to breaded options. The glaze adds sugar and sodium, so balance the tray with vegetables or ask for sauce on the side when you need tighter macros.";
  }
  if (item.id === "grilled-teriyaki-chicken") {
    return "Grilled Teriyaki Chicken stays in the low 300 calorie range while still delivering very strong protein numbers  ideal when you want muscle support without a deep-fried entrée. Pair it with Chow Mein or rice depending on whether you are chasing carbs for training or keeping the plate lighter.";
  }
  return `${item.name} registers ${formatProteinGrams(item.protein)}g protein and ${item.calories} calories per serving in our nutrition export. Use the leaderboard above to see exactly where it sits versus other entrées, then add sides from the 40g+ combo section when you need an easy preset.`;
}

const HighProteinsMeals = () => {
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
                  { label: "High Protein Meals" },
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
                <Dumbbell className="h-4 w-4" />
                High Protein Guide
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Highest Protein Meals at Panda Express Ranked for 2026
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">
                Full entrée protein leaderboard from our calculator data, plus meal builds that hit a 40g+ protein target.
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
                src="/high-protein-options-at-panda-express-complete-guide.jpeg"
                alt="Highest protein meals at Panda Express ranked for 2026"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </section>

        {/* Protein ranking + 40g+ combos */}
        <section className="container py-10 md:py-12">
          <div className="max-w-5xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <ListOrdered className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Protein ranking table all entrées (2026 data)
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Every row below is pulled from the same{" "}
                <Link href="/#calculator" className="text-primary font-semibold hover:underline">
                  Panda Express nutrition dataset
                </Link>{" "}
                we use on this site: standard entrée SKUs only (no Cub Meal portions). Sorting is descending by protein per listed serving. Use our{" "}
                <Link href="/protein-calculator" className="text-primary font-semibold hover:underline">
                  protein calculator
                </Link>{" "}
                to check how much protein your favorite foods provide and calculate complete meal macros.
              </p>
              <div className="max-h-[min(70vh,560px)] overflow-auto rounded-xl border border-border/60">
                <Table>
                  <TableHeader>
                    <TableRow className="sticky top-0 z-10 bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/80">
                      <TableHead className="w-14">#</TableHead>
                      <TableHead>Entrée</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Protein (g)</TableHead>
                      <TableHead className="text-right">Calories</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entreesRankedByProteinDesc.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                        <TableCell>
                          <Link
                            href={`/item/${item.id}`}
                            className="font-semibold text-primary hover:underline"
                          >
                            {item.name}
                          </Link>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{item.category}</TableCell>
                        <TableCell className="text-right font-mono tabular-nums">
                          {formatProteinGrams(item.protein)}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                          {item.calories}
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
                <div className="p-2 rounded-lg bg-indigo-500/10">
                  <Zap className="h-6 w-6 text-indigo-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Meal combos with 40g+ protein targets
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Totals sum proteins from individual line items in our database (actual trays may vary by scoop). Use these as templates, then fine tune in the calculator.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border/60 bg-card/80">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Combo</TableHead>
                      <TableHead>Pattern</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead className="text-right">Total protein</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {COMBOS_40G_PLUS.map((combo) => {
                      const { items, totalProtein } = resolveCombo(combo.itemIds);
                      return (
                        <TableRow key={combo.title}>
                          <TableCell className="font-semibold text-foreground max-w-[200px]">
                            {combo.title}
                          </TableCell>
                          <TableCell className="text-muted-foreground whitespace-nowrap">
                            {combo.pattern}
                          </TableCell>
                          <TableCell>
                            <ul className="list-disc list-inside text-sm text-muted-foreground calculator-font space-y-1">
                              {items.map((m) => (
                                <li key={m.id}>
                                  <Link
                                    href={`/item/${m.id}`}
                                    className="text-primary font-medium hover:underline"
                                  >
                                    {m.name}
                                  </Link>
                                  <span className="text-muted-foreground">
                                    {" "}
                                    ({formatProteinGrams(m.protein)}g)
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <p className="text-xs text-muted-foreground mt-2 calculator-font leading-snug">
                              {combo.note}
                            </p>
                          </TableCell>
                          <TableCell className="text-right align-top">
                            <Badge
                              variant="secondary"
                              className="bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-base font-bold tabular-nums"
                            >
                              ≈{formatProteinGrams(totalProtein)}g
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="container py-12 md:py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Best High Protein Entrees */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Utensils className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best High Protein Entrees
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                <a href="/#calculator" className="text-primary hover:underline font-semibold">Panda Express</a> offers several entrée options that are especially appealing if you're trying to increase your protein intake without over complicating your order. These dishes combine solid protein content with familiar flavors, making them easy choices for gym goers, busy professionals, and anyone focused on balanced meals. Among all entrées, chicken and beef based options generally provide the highest protein per serving while remaining widely available at most locations.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Choosing the right high protein entrée can help support muscle maintenance, satiety, and overall energy levels throughout the day. The three callouts below always mirror the top three rows in the ranking table so the numbers never drift out of sync with our menu export.
              </p>

              <div className="space-y-6">
                {entreesRankedByProteinDesc.slice(0, 3).map((item, idx) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl bg-gradient-to-r border ${SPOTLIGHT_CARD_STYLES[idx] ?? SPOTLIGHT_CARD_STYLES[2]}`}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <Badge
                        variant="secondary"
                        className={BADGE_STYLES[idx] ?? BADGE_STYLES[2]}
                      >
                        {formatProteinGrams(item.protein)}g protein
                      </Badge>
                      <h3 className="text-xl font-bold text-foreground calculator-font">
                        <Link href={`/item/${item.id}`} className="hover:text-primary hover:underline">
                          {item.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                      {spotlightParagraph(item)}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* High Protein Sides */}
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
                  High Protein Sides
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                While entrées usually provide the majority of protein at Panda Express, choosing the right side can significantly increase your total protein intake. High protein sides are especially useful when you want a more filling meal or when pairing a lighter entrée with something more substantial. The key is balancing protein content with calories, carbs, and overall meal goals.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Among the available side options, Super Greens and Chow Mein stand out for their protein contribution, each serving a different purpose depending on whether you're aiming for a lighter or more energy dense meal.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      9g Protein
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Super Greens
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Super Greens is the best high protein side for those who want to keep calories and carbs low. Made with broccoli, kale, and cabbage, it provides plant based protein along with fiber and essential micro nutrients. This side works especially well with high protein chicken entrées, helping create a balanced, nutrient dense meal without adding excess calories.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-amber-50/50 dark:from-amber-950/20 dark:to-amber-950/10 border border-amber-200 dark:border-amber-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      15g Protein
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Chow Mein
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Chow Mein offers the highest protein among Panda Express sides, largely due to its wheat noodles and added vegetables. However, it is also higher in calories and carbohydrates compared to Super Greens. This makes it a better choice for people with higher energy needs, such as active individuals or those looking for a more filling meal. Pairing Chow Mein with a grilled entrée can help balance protein with sustained energy.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Building High Protein Meals */}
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
                  Building High Protein Meals at Panda Express
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Creating a high protein meal at Panda Express is less about ordering more food and more about making smart combinations. By pairing the right entrée with a complementary side, you can significantly increase protein intake while keeping calories and fat under control. This approach works well for people focused on muscle maintenance, satiety, or steady energy throughout the day.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Understanding how protein and calories interact is key. A meal that is high in protein but excessively high in calories may not align with fitness or weight management goals. The sections below explain how to build meals that deliver strong protein numbers without unnecessary extras.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Maximum Protein Combinations
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                    For maximum protein, start with a grilled chicken entrée such as Teriyaki Chicken or Grilled Teriyaki Chicken. Pairing these with Super Greens creates a high protein, lower calorie meal that emphasizes lean protein. If you need more calories and fullness, combining a chicken entrée with Chow Mein boosts total protein while providing additional carbohydrates for energy.
                  </p>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    A double entrée plate with two chicken based proteins is another effective strategy for those with higher protein needs, such as athletes or physically active individuals.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Protein vs Calories: Finding the Right Balance
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    High protein does not always mean healthy if calorie intake climbs too high. Grilled entrées generally offer better protein to calorie ratios than fried options. Choosing Super Greens over heavier sides helps maintain balance, while Chow Mein is better suited for those with higher daily calorie requirements. The goal is selecting combinations that match your lifestyle rather than chasing protein numbers alone.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Protein Content by Category */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <Zap className="h-6 w-6 text-cyan-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Protein Content by Category
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Understanding protein content by category makes it easier to choose meals that match your dietary preferences and nutrition goals. Panda Express organizes its menu around chicken, beef, and seafood entrées, each offering different protein levels, flavors, and nutritional tradeoffs. Comparing these categories helps you quickly identify which options deliver the most protein and which are better suited for balanced or occasional meals.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border border-blue-200 dark:border-blue-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-blue-500/10">
                      <Utensils className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Chicken Options
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Chicken based entrées are the highest and most consistent sources of protein at Panda Express. Grilled chicken dishes, especially Teriyaki Chicken and Grilled Teriyaki Chicken, provide lean protein with relatively lower fat compared to breaded or fried options. Chicken is ideal for those focused on muscle support, satiety, and calorie control, making it the most reliable category for high protein meals.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-red-50/50 dark:from-red-950/20 dark:to-red-950/10 border border-red-200 dark:border-red-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-red-500/10">
                      <Beef className="h-5 w-5 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Beef Options
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Beef entrées generally offer moderate protein levels and a richer flavor profile. Options like Black Pepper Sirloin Steak provide less protein than chicken but contribute important nutrients such as iron and zinc. Beef works well for balanced meals where taste and variety matter as much as protein intake, though portions tend to be slightly higher in fat and calories.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-50 to-cyan-50/50 dark:from-cyan-950/20 dark:to-cyan-950/10 border border-cyan-200 dark:border-cyan-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10">
                      <Fish className="h-5 w-5 text-cyan-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Seafood Options
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Seafood dishes typically contain lower protein compared to chicken and beef options. While they may include beneficial fats and lighter flavors, seafood entrées are better suited for variety rather than maximum protein goals. If choosing seafood, pairing it with a higher protein side or adding an extra entrée can help maintain adequate protein intake.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vegetarian & Plant-Based Protein Options */}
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
                  Vegetarian & Plant Based Protein Options
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Even at Panda Express, vegetarians and plant based eaters can find protein rich options to support their daily needs. While protein levels in plant based entrées are generally lower than chicken or beef, careful selection and combination with high protein sides can create a balanced meal. Understanding the best options and limitations ensures you get enough protein without overloading on carbs or fats.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Best Vegetarian Protein Choices
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font text-base md:text-lg">
                    <li><strong className="text-foreground">Super Greens:</strong> 9g protein per serving; rich in fiber and micronutrients, making it the top plant based choice.</li>
                    <li><strong className="text-foreground">Chow Mein:</strong> 15g protein per serving; provides a higher protein boost, though with more carbs.</li>
                    <li><strong className="text-foreground">Egg Rolls or Tofu (if available):</strong> moderate protein additions; pair with Super Greens for a balanced meal.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    Pairing these sides with noodles or vegetable based entrées can help increase total protein intake while keeping meals flavorful and filling.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Protein Limitations in Vegetarian Meals
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Vegetarian and plant based options at Panda Express naturally have lower protein content compared to meat based dishes. Most plant based entrées rely on vegetables and noodles, which provide fiber but less concentrated protein. To maximize protein:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Combine multiple high protein sides in one meal.</li>
                    <li>Avoid relying solely on vegetables for protein; consider tofu or egg based additions if offered.</li>
                    <li>Be mindful of calorie to protein ratio, especially with carbohydrate heavy options like Chow Mein.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    This approach ensures vegetarian diners can still achieve a high protein meal without compromising taste or satiety.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Tips for Maximizing Protein Intake */}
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
                  Tips for Maximizing Protein Intake
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Maximizing protein at Panda Express isn't just about choosing the highest protein entrée  it's about smart combinations, portion control, and timing. These tips help you increase protein intake effectively while keeping meals balanced and enjoyable.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Choose the Right Base
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Start with a high protein entrée as the foundation of your meal. Grilled options like Teriyaki Chicken or Grilled Teriyaki Chicken provide the most lean protein. Avoid fried entrées if your goal is maximum protein with minimal added fat. Pair your base with Super Greens or another protein rich side to further boost your total intake.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Protein Boosting Strategies
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li><strong className="text-foreground">Double up on protein:</strong> Choose two high protein entrées if your calorie allowance permits.</li>
                    <li><strong className="text-foreground">Mix and match:</strong> Combine a protein heavy entrée with a side that contains moderate protein, like Chow Mein.</li>
                    <li><strong className="text-foreground">Add ons:</strong> Include any available protein extras, such as tofu or egg rolls, to increase total grams without increasing meal volume significantly.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Meal Timing Considerations
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Consuming protein at strategic times helps with satiety and muscle recovery. Eating a high protein meal at lunch or immediately after a workout maximizes benefits. Splitting protein intake across meals, rather than eating most at once, supports steady energy and muscle support throughout the day.
                  </p>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    This combination of smart base selection, protein boosting strategies, and timing ensures you get the most out of every Panda Express meal.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Smart Ordering Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-indigo-500/10">
                  <Zap className="h-6 w-6 text-indigo-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Smart Ordering Tips at Panda Express
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                <a href="https://pandaexpressnutritioncalcu.com/blog/how-to-order-at-panda-express" className="text-primary hover:underline font-semibold">Ordering smartly at Panda Express</a> can help you get more protein without overloading on calories or fat. By customizing your meal, you can maximize protein intake while keeping it balanced and tailored to your personal nutrition goals.
              </p>

              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                  Customizing Orders for Extra Protein
                </h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                  <li><strong className="text-foreground">Choose grilled over fried:</strong> Grilled entrées like Teriyaki Chicken provide higher protein with lower fat.</li>
                  <li><strong className="text-foreground">Double up wisely:</strong> Add an extra protein rich entrée to your plate for a substantial protein boost.</li>
                  <li><strong className="text-foreground">Select high protein sides:</strong> Pair your entrée with Super Greens or Chow Mein instead of heavier carb focused options.</li>
                  <li><strong className="text-foreground">Mix and match:</strong> Combine chicken and beef options for variety and increased total protein.</li>
                  <li><strong className="text-foreground">Request sauce on the side:</strong> This prevents added sugar and calories from diluting your protein to calorie ratio.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                  By using these strategies, you can enjoy a high protein, satisfying meal that fits your fitness and dietary goals.
                </p>
              </div>
            </motion.div>

            {/* Is Panda Express a Healthy High Protein Choice? */}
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
                  Is Panda Express a Healthy High Protein Choice?
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Panda Express can be a healthy option for high protein meals if you make thoughtful choices. Grilled entrées like Teriyaki Chicken provide lean protein while keeping fat and calories moderate. Pairing these with high protein, low carb sides such as Super Greens maximizes nutrition without unnecessary carbs or calories. Avoid fried options and heavy sauces to maintain a better protein to calorie ratio. Overall, with careful selection, Panda Express meals can support muscle maintenance, satiety, and balanced energy intake.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Best High Protein Low Carb Options
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li><strong className="text-foreground">Grilled Teriyaki Chicken + Super Greens</strong> – Lean protein with minimal carbs.</li>
                    <li><strong className="text-foreground">Teriyaki Chicken + Mixed Veggies (if available)</strong> – High protein, fiber rich, low sugar.</li>
                    <li><strong className="text-foreground">Double Grilled Chicken Plate</strong> – Maximizes protein intake for active individuals.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    These combinations provide high protein while keeping carb intake controlled, ideal for fitness conscious diners or those following a low carb plan.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Who Should Choose High Protein Meals Here?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    High protein meals at Panda Express are best suited for:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li><strong className="text-foreground">Fitness enthusiasts and athletes</strong> – Supporting muscle recovery and growth.</li>
                    <li><strong className="text-foreground">Busy professionals</strong> – Seeking convenient, filling meals.</li>
                    <li><strong className="text-foreground">Anyone aiming for satiety or weight management</strong> – Protein helps control appetite.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    People with specific dietary restrictions or very low carb goals should focus on grilled entrées with vegetable sides to ensure meals remain balanced and nutritious.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Final Thoughts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Dumbbell className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Final Thoughts
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Panda Express offers convenient high protein options that can fit into a balanced diet when chosen wisely. By focusing on grilled entrées and protein rich sides, you can enjoy flavorful meals that support muscle maintenance, satiety, and overall nutrition goals. Customizing your order and pairing the right combinations ensures that you get the most protein without unnecessary calories or carbs.
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Who Should Choose Panda Express for High Protein Meals?
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Fitness enthusiasts and athletes looking for quick, protein rich meals.</li>
                    <li>Busy individuals who need convenient, satisfying lunches or dinners.</li>
                    <li>People aiming for balanced meals that combine protein with fiber rich vegetables.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    These meals provide a simple way to increase protein intake while enjoying familiar, tasty options.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    When to Avoid Certain High Protein Options
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li><strong className="text-foreground">Fried entrées</strong> – higher in fat and calories, reducing the protein to calorie ratio.</li>
                    <li><strong className="text-foreground">Sauce-heavy dishes</strong> – may add sugar and sodium, which can offset health benefits.</li>
                    <li><strong className="text-foreground">Carb-dense combinations like Chow Mein with fried entrées</strong> – best avoided if following a low carb or calorie conscious plan.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    By choosing wisely, you can make Panda Express a healthy and protein focused meal choice without compromising taste or convenience.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        <PageFaqSection items={HIGH_PROTEIN_FAQS} />
      </main>

      <Footer />
    </div>
  );
};

export default HighProteinsMeals;
