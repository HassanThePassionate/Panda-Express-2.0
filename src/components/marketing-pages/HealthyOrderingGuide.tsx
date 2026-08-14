"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { HEALTHY_ORDERING_FAQS } from "@/lib/seo/page-faqs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  BookOpen,
  Info,
  Target,
  Heart,
  Dumbbell,
  Apple,
  Leaf,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  UtensilsCrossed,
  Scale,
  Droplets,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const HealthyOrderingGuide = () => {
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
                  { label: "Healthy Ordering Guide" },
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
                Complete Nutrition Guide
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                How to Order Healthy at Panda Express Complete 2026 Guide
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">
                Numbered ordering steps, quick comparison tables, and five go to meal combos plus deeper tips for calories, sodium, and protein.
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
                src="/complete-guide-to-healthy-ordering-panda-express.jpeg"
                alt="How to order healthy at Panda Express — 2026 guide"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </section>

        {/* Numbered guide, comparison table, five combos (2026) */}
        <section className="container py-10 md:py-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Numbered step guide: order healthy at Panda Express
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Use this sequence every visit so you do not improvise under hunger or time pressure. Each step builds on the last: you lock in your calorie budget, pick a meal format, choose proteins and sides deliberately, then adjust sauces and drinks before you pay. For exact numbers on your favorite items, cross check with our{" "}
                <a href="/#calculator" className="text-primary font-semibold hover:underline">
                  free nutrition calculator
                </a>{" "}
                and the official Panda Express nutrition PDF when your health goals depend on precision (allergies, sodium limits, competition prep, and so on).
              </p>
              <ol className="list-decimal list-outside pl-6 md:pl-8 space-y-6 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary marker:font-bold">
                <li>
                  <strong className="text-foreground">Pick your calorie lane before you join the line.</strong> Decide whether today is a lighter day (roughly 400–550 calories), a balanced day (about 550–750), or a higher fuel day (training, long shifts). That single choice determines bowl versus plate, how many starches you allow, and whether fried entrees are on the table.
                </li>
                <li>
                  <strong className="text-foreground">Choose bowl, plate, or bigger plate to match hunger not habit.</strong> Smaller formats naturally cap portions. If you always default to a bigger plate, you are buying extra oil, sugar, and sodium even when your appetite does not need it.
                </li>
                <li>
                  <strong className="text-foreground">Lead with one lean protein entrée.</strong> Grilled chicken, shrimp forward dishes, string bean chicken, or broccoli beef (with sauce controlled) anchor protein and fullness. If you want a saucier signature item, plan smaller sides or share.
                </li>
                <li>
                  <strong className="text-foreground">Make vegetables half of what you see on the tray.</strong> Super Greens and mixed vegetables add volume and fiber so you are satisfied with less chow mein or fried rice. Fiber also slows digestion, which helps steady energy after the meal.
                </li>
                <li>
                  <strong className="text-foreground">Select starch last and downsize when possible.</strong> White or brown rice is usually easier to portion control than noodles cooked in oil. If you crave chow mein, shrink the scoop or pair it with extra greens instead of doubling starches.
                </li>
                <li>
                  <strong className="text-foreground">Treat sauce as a condiment, not a soup.</strong> Ask for light sauce or sauce on the side, mix in half, and taste before adding more. Most of the hidden sugar and sodium lives here, so this step often matters more than swapping proteins.
                </li>
                <li>
                  <strong className="text-foreground">Skip liquid calories and ultra sweet add ons.</strong> Water, sparkling water, or unsweetened tea keeps the meal aligned with your earlier calorie lane. Sugary lemonades and large sodas can erase an otherwise careful tray.
                </li>
                <li>
                  <strong className="text-foreground">Name one takeaway for next time.</strong> Maybe you needed more protein, less sodium, or simply a smaller plate. Small adjustments compound especially if Panda Express is a weekly staple in 2026.
                </li>
              </ol>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Scale className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Comparison table: common sides at a glance
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Figures are rounded estimates for a typical scoop or portion; real servings vary by location and crew habit. Use the table to compare energy density and sodium tendency, not as a lab report.
              </p>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Side</TableHead>
                      <TableHead>Approx. calories</TableHead>
                      <TableHead>Sodium tendency</TableHead>
                      <TableHead>Best when you want…</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Super Greens</TableCell>
                      <TableCell>~90–130</TableCell>
                      <TableCell>Lower than noodles</TableCell>
                      <TableCell>Volume, fiber, lighter trays</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Steamed mixed vegetables</TableCell>
                      <TableCell>~70–110</TableCell>
                      <TableCell>Moderate</TableCell>
                      <TableCell>Color and crunch without much oil</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Steamed brown rice</TableCell>
                      <TableCell>~200–280</TableCell>
                      <TableCell>Low–moderate</TableCell>
                      <TableCell>Slower carbs and steady energy</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Steamed white rice</TableCell>
                      <TableCell>~200–380</TableCell>
                      <TableCell>Low</TableCell>
                      <TableCell>Simple fuel; easy to pair with protein</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Chow mein</TableCell>
                      <TableCell>~480–560</TableCell>
                      <TableCell>Higher</TableCell>
                      <TableCell>Flavor-forward days; shrink portion or share</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Fried rice</TableCell>
                      <TableCell>~480–620</TableCell>
                      <TableCell>Higher</TableCell>
                      <TableCell>Occasional treat; balance with greens</TableCell>
                    </TableRow>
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
                  Five recommended meal combos for 2026
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Mix and match by location availability, but these five patterns cover the most common goals: lighter calories, heart conscious sodium, high protein, balanced everyday eating, and vegetarian forward plates. Adjust sauces to taste.
              </p>
              <ul className="space-y-5">
                {[
                  {
                    name: "1. Lighter protein bowl (~450–600 kcal lane)",
                    body:
                      "Grilled Teriyaki Chicken + Super Greens + small steamed white or brown rice. Lean protein, high volume from greens, controlled starch. Ask for teriyaki on the side if you want to cap sugar.",
                  },
                  {
                    name: "2. Heart smart wok plate",
                    body:
                      "String Bean Chicken Breast + mixed vegetables + brown rice (medium scoop). Generally less heavy than cream or mayo style dishes; still watch total sodium and skip extra soy at the table.",
                  },
                  {
                    name: "3. High protein fitness plate",
                    body:
                      "Broccoli Beef + extra serving of grilled chicken or shrimp (where offered) + half rice / half Super Greens. Prioritizes amino acids for recovery while using vegetables to keep the tray filling.",
                  },
                  {
                    name: "4. Balanced ‘occasional favorite’ plate",
                    body:
                      "One saucier entrée you genuinely love (for example Orange Chicken) in a modest portion + Super Greens + steamed rice instead of chow mein. Keeps satisfaction high without stacking two heavy items.",
                  },
                  {
                    name: "5. Vegetarian forward bowl",
                    body:
                      "Eggplant Tofu (confirm allergens) + Super Greens + mixed vegetables + small rice if needed. Skip or halve sauce if you are oil sensitive; pair with the official allergen chart if soy or gluten is a concern.",
                  },
                ].map((combo) => (
                  <li
                    key={combo.name}
                    className="rounded-xl border border-border/60 bg-card/90 p-4 md:p-5 shadow-sm"
                  >
                    <p className="font-bold text-foreground calculator-font text-lg mb-2">{combo.name}</p>
                    <p className="text-muted-foreground calculator-font leading-relaxed">{combo.body}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="container py-12 md:py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Understanding Panda Express Nutrition Basics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Info className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Understanding Panda Express Nutrition Basics
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Understanding <a href="/#calculator" className="text-primary hover:underline font-semibold">Panda Express nutrition</a> basics helps you make better food choices without guessing. Most Panda Express meals are made from a mix of proteins, vegetables, sauces, and sides, which means nutrition can change fast based on what you order. Calories and sodium often come from sauces and fried items, while protein usually comes from chicken, beef, shrimp, or tofu. Knowing how these elements work together lets you build a meal that fits your health goals, whether that is weight loss, muscle building, or balanced eating. Panda Express also provides nutrition information online, making it easier to plan your order ahead of time and avoid hidden calories.
              </p>
            </motion.div>

            {/* Key Nutritional Components Explained */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Apple className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Key Nutritional Components Explained
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                The main nutritional components at Panda Express include protein, carbohydrates, fats, and sodium. Protein helps keep you full and supports muscle health. Carbohydrates come mostly from rice, noodles, and sauces and provide quick energy. Fats are found in cooking oils, fried items, and rich sauces, adding flavor but also increasing calories. Sodium is one of the biggest concerns because many Panda Express dishes use soy sauce and seasonings. Paying attention to these components helps you choose items that are grilled, lightly sauced, or vegetable based to keep your meal healthier.
              </p>
            </motion.div>

            {/* Calories, Protein, Fat, and Sodium Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Scale className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Calories, Protein, Fat, and Sodium Overview
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Calories at Panda Express can range from under 200 to over 500 per item, depending on cooking style and sauce. Protein content is generally high in entrees like grilled chicken, beef, and shrimp, making them good for filling meals. Fat levels increase in fried or heavily sauced dishes, while steamed options stay lower. Sodium is often the highest nutrient to watch, as some entrees can reach most of your daily limit in one serving. Choosing lighter sauces, smaller portions, and veggie sides can help balance calories, fat, and sodium in your meal.
              </p>
            </motion.div>

            {/* Best Panda Express Choices by Health Goal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best Panda Express Choices by Health Goal
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Choosing the best Panda Express meals depends on your health goal. Not every menu item fits every lifestyle, so understanding what your body needs makes ordering much easier. If your goal is weight management, you'll want lower calories and lighter sauces. For heart health, lower sodium and less saturated fat matter most. If you're focused on muscle building, high protein is the priority. Panda Express offers enough variety to support all these goals if you choose wisely and balance your plate with the right sides and portions.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50/50 dark:from-emerald-950/20 dark:to-emerald-950/10 border border-emerald-200 dark:border-emerald-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10">
                      <Scale className="h-5 w-5 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Best Panda Express for Weight Management
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    For weight management, focus on meals that are lower in calories but still filling. Grilled or wok cooked options with vegetables are usually better than fried items. Choose entrees with lean protein and go light on sauces, as sauces can quickly add extra calories. Pair your entrée with steamed vegetables or a smaller portion of rice instead of chow mein. Controlling portion size and avoiding sugary drinks also helps keep your overall calorie intake in check while still enjoying Panda Express.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-rose-50 to-rose-50/50 dark:from-rose-950/20 dark:to-rose-950/10 border border-rose-200 dark:border-rose-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-rose-500/10">
                      <Heart className="h-5 w-5 text-rose-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Best Panda Express for Heart Health
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Heart healthy choices at Panda Express focus on lower sodium, less saturated fat, and more vegetables. Steamed or grilled items are generally better than crispy or battered dishes. Adding mixed vegetables boosts fiber, which supports heart health. Since sodium can be high, asking for light sauce or splitting an entrée can make a big difference. Choosing brown rice over chow mein can also help improve your meal's overall nutritional balance.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border border-blue-200 dark:border-blue-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-1.5 rounded-lg bg-blue-500/10">
                      <Dumbbell className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Best Panda Express for Muscle Building
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    If muscle building is your goal, prioritize high protein entrees. Chicken, beef, shrimp, and tofu based dishes provide the protein needed for muscle growth and recovery. Pair your protein with a moderate amount of carbohydrates, such as rice, to support energy for workouts. Avoid overly greasy options that add extra fat without much benefit. A balanced, protein rich meal from Panda Express can support your fitness goals when combined with regular training and proper hydration.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* How to Build a Balanced Panda Express Plate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <UtensilsCrossed className="h-6 w-6 text-purple-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  How to Build a Balanced Panda Express Plate
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Building a <a href="/panda-express-menu" className="text-primary hover:underline font-semibold">balanced plate using the Panda Express menu</a> means choosing the right mix of protein, carbs, and vegetables to meet your nutritional goals. A well balanced meal provides energy, supports muscle repair, and keeps you full longer. Start with a protein source like grilled chicken, beef, shrimp, or tofu. Add a serving of complex carbs such as steamed rice or brown rice. Finally, include plenty of vegetables either steamed or from the Super Greens side to add fiber and vitamins. Avoid overloading on sauces and fried items, which can add extra calories and sodium.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                  Step by step balanced plate (quick recap)
                </h3>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                  For the full eight step ordering workflow, scroll to the{" "}
                  <strong className="text-foreground">Numbered step guide</strong>{" "}
                  near the top of this page. Below is a fast visual checklist you can remember at the steam table:
                </p>
                <div className="space-y-3">
                  {[
                    { icon: "🥩", title: "Choose Your Protein", text: "Pick one lean protein like grilled chicken, shrimp, or tofu." },
                    { icon: "🍚", title: "Add Complex Carbs", text: "Select steamed rice or brown rice for sustained energy." },
                    { icon: "🥬", title: "Include Vegetables", text: "Add steamed mixed vegetables or Super Greens for fiber and nutrients." },
                    { icon: "🍯", title: "Watch Your Sauces", text: "Ask for sauce on the side or use lightly to control calories and sodium." },
                    { icon: "⚖️", title: "Control Portion Size", text: "Choose smaller portions or bowls instead of plates if you want to reduce calories." },
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                      <span className="text-2xl">{step.icon}</span>
                      <div>
                        <strong className="text-foreground calculator-font">{step.title}:</strong>
                        <span className="text-muted-foreground calculator-font ml-2">{step.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                  Panda Express Plate vs Bowl vs Bigger Plate Comparison
                </h3>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Feature</TableHead>
                        <TableHead>Bowl</TableHead>
                        <TableHead>Plate</TableHead>
                        <TableHead>Bigger Plate</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Portion Size</TableCell>
                        <TableCell>Smaller, usually 2 items</TableCell>
                        <TableCell>Medium, usually 3 items</TableCell>
                        <TableCell>Larger, 4+ items</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Calories (approximate)</TableCell>
                        <TableCell>400-600</TableCell>
                        <TableCell>600-900</TableCell>
                        <TableCell>900+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Best For</TableCell>
                        <TableCell>Light meals, weight control</TableCell>
                        <TableCell>Balanced meals, moderate hunger</TableCell>
                        <TableCell>Bigger appetite, muscle building</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Typical Items</TableCell>
                        <TableCell>Protein + one side</TableCell>
                        <TableCell>Protein + 2 sides</TableCell>
                        <TableCell>Protein + 3+ sides</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Cost</TableCell>
                        <TableCell>Lower</TableCell>
                        <TableCell>Moderate</TableCell>
                        <TableCell>Higher</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                <p className="text-muted-foreground leading-relaxed calculator-font text-sm mt-4">
                  Choosing a bowl is ideal for calorie control, while a plate fits balanced eating needs. The bigger plate is better if you need more fuel, like for muscle building or high activity days. Adjust your choice based on your goals.
                </p>
              </div>
            </motion.div>

            {/* Special Dietary Considerations */}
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
                  Special Dietary Considerations at Panda Express
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Panda Express offers several options for people with special dietary needs. Whether you're vegetarian, gluten-sensitive, following a low carb diet, or avoiding <a href="https://pandaexpressnutritioncalcu.com/panda-express-allergen-menu" className="text-primary hover:underline font-semibold">dairy and allergens</a>, you can find choices that fit your lifestyle. Understanding these options helps you enjoy your meal without compromising your health or dietary restrictions.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Vegetarian Panda Express Options
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    While Panda Express is known for its meat dishes, there are vegetarian friendly options available:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Mixed Vegetables (steamed or wok cooked)</li>
                    <li>Super Greens side (broccoli, kale, cabbage)</li>
                    <li>Eggplant Tofu (contains soy, check for allergens)</li>
                    <li>Chow Mein (contains egg, so not vegan)</li>
                    <li>Steamed White or Brown Rice</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-sm mt-3 italic">
                    Note: Most sauces may contain animal based ingredients, so ask for sauce on the side or check ingredient details.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Gluten Sensitive Panda Express Choices
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Gluten sensitivity requires avoiding wheat and gluten-containing soy sauces or batter:
                  </p>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Gluten Status</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Steamed White/Brown Rice</TableCell>
                          <TableCell>Gluten Free</TableCell>
                          <TableCell>Safe base for most diets</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Mixed Vegetables</TableCell>
                          <TableCell>Gluten Free</TableCell>
                          <TableCell>Avoid fried vegetables</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Grilled Chicken (No Sauce)</TableCell>
                          <TableCell>Generally Gluten Free*</TableCell>
                          <TableCell>Confirm no marinade/sauce</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Eggplant Tofu</TableCell>
                          <TableCell>May contain gluten</TableCell>
                          <TableCell>Check sauce ingredients</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-sm mt-3 italic">
                    Note: Panda Express uses soy sauce in many dishes, which contains gluten. Ask for gluten free sauce alternatives or no sauce.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Lower Carb Panda Express Options
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    If you're watching carbs, focus on protein and vegetables while limiting rice and noodles:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Grilled Chicken or Beef (no sauce or light sauce)</li>
                    <li>Shrimp with Broccoli</li>
                    <li>Super Greens side</li>
                    <li>Mixed Vegetables (steamed)</li>
                    <li>Avoid rice, chow mein, and sugary sauces</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Dairy Free and Allergen-Aware Choices
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Most Panda Express items are naturally dairy free, but cross contamination can happen. For allergen safety:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Stick to grilled proteins without creamy sauces</li>
                    <li>Choose steamed vegetables or Super Greens</li>
                    <li>Avoid dishes with cheese or creamy dressings (rare at Panda Express)</li>
                    <li>Always ask staff about allergen info if you have severe allergies</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Smart Panda Express Ordering Strategies */}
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
                  Smart Panda Express Ordering Strategies
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                <a href="https://pandaexpressnutritioncalcu.com/blog/how-to-order-at-panda-express" className="text-primary hover:underline font-semibold">Ordering smartly at Panda Express</a> means making choices that fit your health goals without sacrificing flavor. Small adjustments like controlling portions, managing sauces, and customizing your meal can make a big difference in calories, sodium, and overall nutrition. These strategies help you enjoy your favorite dishes while staying on track with weight, heart health, or fitness goals.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Portion Control Tips
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Managing portion size is one of the easiest ways to keep your meal healthy at Panda Express. Here are some effective portion control tips:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Choose a bowl instead of a plate to reduce total servings.</li>
                    <li>Order fewer sides; stick to one vegetable side instead of rice and noodles.</li>
                    <li>Split larger meals with a friend or save half for later.</li>
                    <li>Avoid upsizing combo meals to keep calories in check.</li>
                    <li>Use a smaller plate at home if reheating leftovers to trick your brain into feeling satisfied with less.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Sauce and Topping Management
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Sauces and toppings add flavor but can be a hidden source of extra calories, fat, and sodium. Manage them wisely:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Ask for sauce on the side so you control how much you use.</li>
                    <li>Limit high calorie sauces like Orange Chicken sauce or Honey Sesame.</li>
                    <li>Use lighter options such as soy sauce or vinegar sparingly.</li>
                    <li>Avoid extra toppings like fried onions or crispy noodles.</li>
                    <li>Check if Panda Express offers reduced sodium sauce versions and choose those if available.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Customization Tips to Reduce Calories
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Customizing your order helps reduce unnecessary calories without losing taste:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                    <li>Swap fried items for steamed or grilled versions.</li>
                    <li>Request no added oil or extra sauce during cooking.</li>
                    <li>Add extra vegetables instead of extra rice or noodles.</li>
                    <li>Skip sugary beverages; opt for water or unsweetened tea.</li>
                    <li>Ask for less salt if possible, especially if you have hypertension concerns.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-3">
                    Using these strategies will help you enjoy Panda Express meals that support your health goals while still tasting great.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Best Panda Express Meal Combinations */}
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
                  Best Panda Express Meal Combinations
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Choosing the right meal combination at Panda Express can help you meet your nutrition goals easily. Whether you want to lose weight, maintain balanced nutrition, or boost protein for muscle gain, Panda Express offers options that fit each need. Below are some meal combos organized by calorie and protein targets to guide your ordering.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Weight Loss Meals (Under 400 Calories)
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    For weight loss, focus on meals low in calories but satisfying enough to keep you full.
                  </p>
                  <p className="text-muted-foreground calculator-font text-base font-semibold mb-3">
                    Examples under 400 calories:
                  </p>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Meal Combination</TableHead>
                          <TableHead>Approximate Calories</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Grilled Teriyaki Chicken + Super Greens</TableCell>
                          <TableCell>350</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>String Bean Chicken Breast + Mixed Vegetables</TableCell>
                          <TableCell>380</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Broccoli Beef (light sauce) + Steamed White Rice (small portion)</TableCell>
                          <TableCell>390</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-muted-foreground calculator-font text-base font-semibold">Tips:</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground calculator-font text-sm">
                      <li>Choose grilled or steamed items</li>
                      <li>Avoid fried entrees and heavy sauces</li>
                      <li>Stick to one side of vegetables or small rice portion</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Balanced Nutrition Meals (500–600 Calories)
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    Balanced meals offer moderate calories with a good mix of protein, carbs, and vegetables for steady energy.
                  </p>
                  <p className="text-muted-foreground calculator-font text-base font-semibold mb-3">
                    Examples in 500–600 calorie range:
                  </p>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Meal Combination</TableHead>
                          <TableHead>Approximate Calories</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Orange Chicken (light sauce) + Chow Mein + Mixed Vegetables</TableCell>
                          <TableCell>550</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Beijing Beef (light sauce) + Steamed Brown Rice + Super Greens</TableCell>
                          <TableCell>580</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>SweetFire Chicken Breast + Mixed Vegetables + Steamed White Rice</TableCell>
                          <TableCell>600</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-muted-foreground calculator-font text-base font-semibold">Tips:</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground calculator-font text-sm">
                      <li>Include vegetables for fiber</li>
                      <li>Use light sauces or ask for sauce on the side</li>
                      <li>Moderate your rice or noodle portions</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    High Protein Panda Express Meals (40g+ Protein)
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                    High protein meals support muscle repair and growth, ideal for fitness enthusiasts.
                  </p>
                  <p className="text-muted-foreground calculator-font text-base font-semibold mb-3">
                    High protein combos with 40g+ protein:
                  </p>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Meal Combination</TableHead>
                          <TableHead>Approximate Protein (g)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Grilled Teriyaki Chicken + Mixed Vegetables + Brown Rice</TableCell>
                          <TableCell>42</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>String Bean Chicken Breast + Super Greens + Steamed Rice</TableCell>
                          <TableCell>45</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Broccoli Beef + Steamed Rice + Side of Extra Chicken</TableCell>
                          <TableCell>50+</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-muted-foreground calculator-font text-base font-semibold">Tips:</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground calculator-font text-sm">
                      <li>Choose grilled or lean protein options</li>
                      <li>Add extra protein servings if needed</li>
                      <li>Pair protein with moderate carbs for energy</li>
                    </ul>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                    Use these meal combos to order confidently at Panda Express while hitting your nutrition goals.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Top Nutrition Mistakes to Avoid */}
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
                  Top Nutrition Mistakes to Avoid
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Overloading on Sauces", text: "Sauces like Orange Chicken or Honey Sesame are tasty but high in sugar, calories, and sodium. Using too much adds extra calories quickly." },
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Choosing Fried Over Grilled", text: "Fried items such as Crispy Chicken add unnecessary fat and calories compared to grilled or steamed options." },
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Ignoring Portion Sizes", text: "Ordering large plates or multiple sides can easily double your calorie intake without realizing it." },
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Skipping Vegetables", text: "Vegetables provide fiber and nutrients that help balance the meal. Choosing only rice and protein misses this important part." },
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Not Watching Sodium Intake", text: "Many Panda Express dishes are high in sodium, which can lead to bloating and high blood pressure if consumed excessively." },
                  { icon: XCircle, color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", title: "Ordering Sugary Drinks", text: "Sugary sodas and sweetened teas add empty calories that can sabotage weight loss or heart health goals." },
                ].map((mistake, idx) => {
                  const Icon = mistake.icon;
                  return (
                    <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg ${mistake.bg} border border-red-200 dark:border-red-900/50`}>
                      <Icon className={`h-5 w-5 ${mistake.color} mt-0.5 flex-shrink-0`} />
                      <div className="flex-1">
                        <strong className="text-foreground calculator-font text-base">{mistake.title}:</strong>
                        <span className="text-muted-foreground calculator-font text-base ml-2">{mistake.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                By avoiding these mistakes and focusing on balanced meals, portion control, and mindful sauce usage, you can enjoy Panda Express without compromising your nutrition.
              </p>
            </motion.div>

            {/* Is Panda Express Healthy? */}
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
                  Is Panda Express Healthy?
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Panda Express can be a healthy option if you choose wisely. The restaurant offers grilled proteins, steamed vegetables, and rice, which provide a balanced mix of nutrients. However, many menu items are high in calories, sodium, and added sugars due to fried foods and heavy sauces. To eat healthily at Panda Express, focus on grilled or steamed dishes, ask for sauces on the side, control portion sizes, and include plenty of vegetables. With these smart choices, Panda Express can fit into a balanced diet and support weight management, heart health, or muscle building goals.
              </p>

              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                  Tips for Long Term Success
                </h3>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-3">
                  Maintaining healthy eating habits at Panda Express—or anywhere requires planning and consistency. Here are some tips to help you stay on track long-term:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground calculator-font">
                  <li><strong className="text-foreground">Plan Your Meals Ahead:</strong> Use Panda Express nutrition info online to decide what fits your goals before you order.</li>
                  <li><strong className="text-foreground">Practice Portion Control:</strong> Avoid large portions and share meals or save leftovers for later.</li>
                  <li><strong className="text-foreground">Balance Your Plate:</strong> Always include protein, vegetables, and moderate carbs to keep meals satisfying and nutritious.</li>
                  <li><strong className="text-foreground">Limit Sauces and Fried Foods:</strong> Sauces add hidden calories and sodium; opt for light sauce or no sauce when possible.</li>
                  <li><strong className="text-foreground">Stay Hydrated:</strong> Choose water or unsweetened drinks instead of sugary sodas.</li>
                  <li><strong className="text-foreground">Be Flexible:</strong> Allow occasional treats but get back to healthy choices the next meal.</li>
                  <li><strong className="text-foreground">Track Your Progress:</strong> Monitor your energy, weight, or fitness to adjust your choices as needed.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                  By following these simple tips, you can enjoy Panda Express meals while supporting your health goals for the long haul.
                </p>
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
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Final Thoughts on Healthy Ordering at Panda Express
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Ordering healthy at Panda Express is all about making mindful choices. By focusing on grilled proteins, plenty of vegetables, and controlling portions, you can enjoy flavorful meals without sacrificing your health goals. Avoiding fried items, heavy sauces, and sugary drinks helps reduce extra calories, fat, and sodium. Remember, customization is your best tool ask for sauces on the side, swap sides, and control your portion sizes.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                With these strategies, Panda Express can fit into a balanced diet whether you're managing weight, supporting heart health, or building muscle. Making small, consistent changes leads to big results over time, so enjoy your meals while staying on track.
              </p>
            </motion.div>
          </div>
        </section>
        <PageFaqSection items={HEALTHY_ORDERING_FAQS} />
      </main>

      <Footer />
    </div>
  );
};

export default HealthyOrderingGuide;
