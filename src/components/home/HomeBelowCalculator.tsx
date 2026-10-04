import Link from "next/link";
import { HelpCircle, ExternalLink, FileText, ArrowRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FeaturesSection } from "./FeaturesSection";
import { UserTestimonials } from "./UserTestimonials";
import { HomeNutritionTables } from "./HomeNutritionTables";

/** Server-rendered home content below the interactive calculator (SEO / crawlers). */
export function HomeBelowCalculator() {
  return (
    <>
      {/* Features Section */}
      <div className="py-12 md:py-16 bg-muted/20 border-y border-border/50">
        <div className="container px-3 md:px-4 lg:px-6">
          <FeaturesSection />
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-12 md:py-16 bg-background">
        <div className="container px-3 md:px-4 lg:px-6">
          <UserTestimonials />
        </div>
      </div>

      {/* Step 6: Panda Express Nutrition Guide & Data Source */}
      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Panda Express Nutrition Guide & Data Source
            </h2>
            <div className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-6 space-y-3">
              <p>
                Review detailed Panda Express nutrition information for
                individual menu items, including calories, protein,
                carbohydrates, fat, sugar, sodium, and serving sizes.
              </p>
              <p>
                Our calculator organizes published Panda Express nutrition data
                into an easier-to-use format so you can search menu items,
                compare options, and calculate the nutrition totals for a
                complete meal.
              </p>
              <p>
                Nutrition values and menu availability can change over time, so
                we regularly review the data and recommend checking the latest
                Panda Express nutrition information when accuracy is especially
                important.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center">
                <a
                  href="/Panda-Express-Nutrition.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "calculator-font gap-2")}
                >
                  <FileText className="h-5 w-5" />
                  View Nutrition PDF
                </a>
                <a
                  href="/Panda-Express-Nutrition.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "calculator-font gap-2")}
                >
                  <ExternalLink className="h-5 w-5" />
                  Open Source
                </a>
              </div>
              <div className="w-full rounded-xl overflow-hidden border border-border/40 shadow-lg">
                <iframe
                  src="/Panda-Express-Nutrition.pdf"
                  className="w-full h-[600px] md:h-[800px]"
                  title="Panda Express Nutrition Reference PDF"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl border border-primary/20 p-4 text-center text-sm md:text-base calculator-font text-muted-foreground">
              <p>
                Data source: Panda Express published nutrition information.{" "}
                <Link
                  href="/data-sources"
                  className="text-primary hover:underline font-semibold"
                >
                  Learn how we source and review nutrition data
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 7: Popular Panda Express Meal Combinations */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Popular Panda Express Meal Combinations
            </h2>
            <div className="mb-6">
              <img
                src="/popular-panda-express-meal-combos.webp"
                alt="Popular Panda Express meal combinations showing Bowl, Plate, and Bigger Plate options"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-6">
              <p>
                Panda Express meals can be built in several ways, including
                Bowls, Plates, Bigger Plates, Cub Meals, and custom combinations.
              </p>
              <p>
                Because each side and entrée has different calories and macros,
                two meals of the same size can have very different nutrition
                totals. Use the calculator above to compare combinations before
                ordering.
              </p>
            </div>
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                Common meal formats include:
              </h3>
              <ul className="space-y-2.5 text-muted-foreground text-base md:text-lg calculator-font">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><strong>Bowl:</strong> 1 side + 1 entrée</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><strong>Plate:</strong> 1 side + 2 entrées</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><strong>Bigger Plate:</strong> 1 side + 3 entrées</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><strong>Cub Meal:</strong> smaller meal configuration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span><strong>Custom Meal:</strong> multiple items combined in the calculator</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Step 8: Panda Express Bowl, Plate & Bigger Plate Calories */}
      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Panda Express Bowl, Plate & Bigger Plate Calories
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-3 text-base md:text-lg leading-relaxed mb-8">
              <p>
                Panda Express meal calories depend on the side and entrées you
                choose. A Bowl, Plate, and Bigger Plate can have very different
                calorie and macro totals even when the meal size is the same.
              </p>
              <p>
                Use the calculator above to select your exact combination and
                see the total calories, protein, carbs, fat, sugar, and sodium.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border/60 shadow-soft overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="calculator-font font-semibold">Meal Type</TableHead>
                      <TableHead className="calculator-font font-semibold">Standard Configuration</TableHead>
                      <TableHead className="calculator-font font-semibold">Calories</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="calculator-font font-medium">Panda Express Bowl</TableCell>
                      <TableCell className="calculator-font">1 side + 1 entrée</TableCell>
                      <TableCell className="calculator-font">Varies by selections</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="calculator-font font-medium">Panda Express Plate</TableCell>
                      <TableCell className="calculator-font">1 side + 2 entrées</TableCell>
                      <TableCell className="calculator-font">Varies by selections</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="calculator-font font-medium">Panda Express Bigger Plate</TableCell>
                      <TableCell className="calculator-font">1 side + 3 entrées</TableCell>
                      <TableCell className="calculator-font">Varies by selections</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="calculator-font font-medium">Cub Meal</TableCell>
                      <TableCell className="calculator-font">Smaller meal configuration</TableCell>
                      <TableCell className="calculator-font">Varies by selections</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className="p-4 bg-muted/20 border-t border-border/40 text-sm text-muted-foreground calculator-font">
                For the most accurate estimate, add the exact items you plan to order to the calorie calculator rather than relying on a general calorie range.
              </div>
            </div>

            <p className="text-sm md:text-base text-muted-foreground calculator-font text-center">
              For a detailed breakdown of portion sizes and combination strategies, see our dedicated guide to{" "}
              <Link
                href="/guides/panda-express-bowl-calories"
                className="text-primary hover:underline font-semibold"
              >
                Panda Express Bowl, Plate & Bigger Plate Calories
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Step 9: Compare Panda Express Meal Options */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Compare Panda Express Meal Options
            </h2>
            <div className="mb-6 cursor-pointer">
              <img
                src="/tips-for-healthier-choices.webp"
                alt="Compare Panda Express meal options and nutrition combinations"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4 text-base md:text-lg text-muted-foreground calculator-font leading-relaxed">
              <p>
                Nutrition can vary significantly depending on the entrée, side,
                drink, sauce, and portion you choose.
              </p>
              <p>
                Use the calculator above to compare different Panda Express meal
                combinations side by side. You can check how changing one item
                affects total calories, protein, carbohydrates, fat, sugar, and
                sodium before deciding what to order.
              </p>
              <p>
                For more detailed recommendations, see our dedicated guides for{" "}
                <Link
                  href="/guides/lowest-calorie-panda-express-items"
                  className="text-primary hover:underline font-semibold"
                >
                  lower-calorie options
                </Link>{" "}
                and{" "}
                <Link
                  href="/guides/panda-express-high-protein-meals"
                  className="text-primary hover:underline font-semibold"
                >
                  high-protein Panda Express meals
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 10: Panda Express High-Protein & Low-Calorie Guides */}
      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Panda Express High-Protein &amp; Low-Calorie Guides
            </h2>
            <div className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8 max-w-2xl mx-auto space-y-2">
              <p className="font-semibold text-foreground">
                Looking for a more specific type of meal?
              </p>
              <p>
                Explore our dedicated Panda Express nutrition guides to compare
                higher-protein entrées, lower-calorie menu options, and different
                meal combinations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <article className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 flex flex-col justify-between hover:border-primary/40 transition-colors">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 calculator-font">
                    <Link
                      href="/guides/panda-express-high-protein-meals"
                      className="hover:text-primary hover:underline"
                    >
                      High-Protein Panda Express Meals
                    </Link>
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Compare protein-focused entrées and meal combinations.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-border/40">
                  <Link
                    href="/guides/panda-express-high-protein-meals"
                    className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline calculator-font"
                  >
                    <span>Read High-Protein Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>

              <article className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 flex flex-col justify-between hover:border-primary/40 transition-colors">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 calculator-font">
                    <Link
                      href="/guides/lowest-calorie-panda-express-items"
                      className="hover:text-primary hover:underline"
                    >
                      Low-Calorie Panda Express Options
                    </Link>
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Explore lower-calorie entrées, sides, and meal ideas.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-border/40">
                  <Link
                    href="/guides/lowest-calorie-panda-express-items"
                    className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline calculator-font"
                  >
                    <span>Read Low-Calorie Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </div>

            <p className="text-center text-sm md:text-base text-muted-foreground calculator-font">
              Use the calculator above to check the exact calories and macros for the combination you plan to order.
            </p>
          </div>
        </div>
      </section>

      {/* Step 11: Panda Express Nutrition & Allergen Information */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Panda Express Nutrition & Allergen Information
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-3 text-base md:text-lg leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              <p>
                The calculator provides more than calorie totals. You can also
                review protein, carbohydrates, fat, sugar, sodium, and listed
                allergen information for individual Panda Express menu items.
              </p>
              <p>
                Use these values to compare different menu options and see how
                your complete order changes as you add or remove items.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Sodium Information
                </h3>
                <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                  Check the sodium listed for individual menu items and see the
                  combined sodium total for your selected meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Sugar Information
                </h3>
                <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                  Review the listed sugar content for individual items and see
                  how drinks, sauces, sides, and entrées contribute to the total
                  for your meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground calculator-font">
                    Allergen Information
                  </h3>
                </div>
                <div className="text-muted-foreground calculator-font text-base leading-relaxed space-y-2">
                  <p>
                    Review listed allergens for individual Panda Express menu
                    items while planning your order.
                  </p>
                  <p>
                    Because restaurant food may be prepared with shared
                    equipment, allergen information should not be treated as a
                    guarantee that an item is completely free from a specific
                    allergen. If you have a serious food allergy or dietary
                    restriction, verify the latest information directly with
                    Panda Express before ordering.
                  </p>
                  <p className="pt-2">
                    View the full allergen breakdown on our{" "}
                    <Link
                      href="/panda-express-allergen-menu"
                      className="text-primary hover:underline font-semibold"
                    >
                      Panda Express Allergen Menu
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 text-center">
              <p className="text-foreground calculator-font text-base md:text-lg">
                You can also view our{" "}
                <Link
                  href="/data-sources"
                  className="text-primary hover:underline font-semibold"
                >
                  nutrition reference and data sources
                </Link>{" "}
                for more detailed information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 12: Merged Category Nutrition Tables */}
      <HomeNutritionTables />

      {/* Step 13: Why Choose Our Panda Express Nutrition Tool? */}
      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              Why Choose Our Panda Express Nutrition Tool?
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-6">
              <p>
                The calculator brings Panda Express calories and nutrition
                information into one place so you can compare menu items, build
                complete meals, and review nutrition totals before ordering.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4 calculator-font">
                Use it to:
              </h3>
              <ul className="space-y-2.5 text-muted-foreground text-base md:text-lg calculator-font">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Calculate total calories for a full meal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Compare protein, carbs, fat, sugar, and sodium</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Build Bowls, Plates, Bigger Plates, and custom combinations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Search individual menu items quickly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Review listed allergen information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Compare different meal combinations without manual calculations</span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <p className="text-foreground calculator-font text-lg mb-4">
                Ready to build your meal?
              </p>
              <a
                href="#calculator"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl h-14 px-10 text-base font-semibold shadow-lg calculator-font",
                )}
              >
                Scroll up to the calculator
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Step 14: Frequently Asked Questions Section */}
      <section id="faq" className="py-16 bg-background scroll-mt-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                <HelpCircle className="h-4 w-4" />
                Help Center
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  How do I calculate the calories in my Panda Express order?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  Add the sides, entrées, drinks, sauces, and extras in your
                  order to the calculator. The meal summary automatically
                  combines the listed calorie values for your selections and
                  shows the total for your complete meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  How many calories are in a Panda Express Plate?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  A Panda Express Plate includes one side and two entrées, so
                  the total calories depend on the specific items you choose.
                  Select your exact side and entrées in the calculator to see
                  the combined calorie and nutrition totals.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  How many calories are in a Panda Express Bowl?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  A Panda Express Bowl usually combines one side with one
                  entrée. Because each menu item has different nutrition values,
                  the total calories vary by combination. Use the calculator
                  above to check your exact order.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  How many calories are in a Panda Express Bigger Plate?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  A Bigger Plate includes one side and three entrées. The total
                  calorie count depends on the items selected, so there is no
                  single calorie number for every Bigger Plate. Add your exact
                  selections to the calculator for the combined total.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Does the Panda Express nutrition calculator show macros?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  Yes. The calculator can show available protein, carbohydrates,
                  and fat values for individual menu items and combine them for
                  your selected meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Does the calculator include sodium and sugar?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  Yes. Where available in the nutrition data, the calculator
                  displays sodium and sugar along with calories, protein,
                  carbohydrates, and fat.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Where does the nutrition information come from?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  The calculator is based on published Panda Express nutrition
                  information. We organize the data into a searchable format so
                  users can compare items and calculate nutrition totals for
                  complete meals.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Can I use the calculator for a Bowl, Plate, or Bigger Plate?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  Yes. You can combine the sides and entrées in your order to
                  calculate the nutrition for a Bowl, Plate, Bigger Plate, Cub
                  Meal, or custom meal.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Does the calculator include allergen information?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  The calculator displays listed allergen information for
                  available menu items. Because restaurant food may be prepared
                  using shared equipment, allergen information should not be
                  treated as a guarantee that an item is completely free from a
                  specific allergen.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Is this an official Panda Express website?
                </h3>
                <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                  No. This is an independent nutrition calculator and
                  informational website. It is not affiliated with, sponsored
                  by, or endorsed by Panda Express or Panda Restaurant Group.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 15: Panda Express Calculator Video Section & Bottom Summary */}
      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              How to Use Our Panda Express Nutrition Calculator
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8 max-w-2xl mx-auto">
              Watch the video below to see how to search Panda Express menu
              items, build a meal, and view the combined calories, protein,
              carbs, fat, sugar, and sodium for your order.
            </p>
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 overflow-hidden mb-8">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                <video
                  src="/panda-express-calculator.mp4"
                  controls
                  preload="none"
                  className="w-full h-full object-cover"
                  poster="/panda-express-calculator.png"
                >
                  <track
                    kind="captions"
                    src="/panda-express-calculator-captions.vtt"
                    srcLang="en"
                    label="English captions"
                    default
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Bottom summary block per Step 15 */}
            <div className="text-center pt-8 border-t border-border/60">
              <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-2">
                Panda Express Calorie & Nutrition Calculator
              </h3>
              <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto calculator-font mb-2">
                Build your meal and check calories, protein, carbs, fat, sugar,
                sodium, and listed allergen information in one place.
              </p>
              <p className="text-xs text-muted-foreground/80 calculator-font">
                Independent website. Not affiliated with Panda Express or Panda
                Restaurant Group.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
