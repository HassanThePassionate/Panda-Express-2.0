import { HelpCircle } from "lucide-react";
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
import { getItemById } from "@/data/menuData";

const HIGH_PROTEIN_PICKS = [
  {
    id: "grilled-teriyaki-chicken",
    blurb:
      "A protein focused choice that works well for an active lifestyle or anyone looking to increase protein intake.",
  },
  {
    id: "black-pepper-sirloin-steak",
    blurb:
      "A moderate calorie option that provides a solid amount of protein in a flavorful entrée.",
  },
  {
    id: "kung-pao-chicken",
    blurb:
      "A flavorful option that provides protein while adding more calories to your overall meal.",
  },
] as const;

const LIGHTER_SIDES = [
  {
    id: "super-greens",
    blurb:
      "A vegetable based side that can be a lighter alternative to some of the more calorie dense choices.",
  },
  {
    id: "white-steamed-rice",
    blurb:
      "A filling side that provides carbohydrates and can be paired with a protein rich entrée.",
  },
] as const;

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

      <div className="py-12 md:py-16 bg-background">
        <div className="container px-3 md:px-4 lg:px-6">
          <UserTestimonials />
        </div>
      </div>

        {/* Panda Express Nutrition PDF Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition Guide
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-6">
              Access the complete Panda Express nutrition guide to explore detailed information about the menu items. Review calories, protein, carbohydrates, fat, sugar, and other available nutritional values for individual dishes before building your meal. The guide makes it easier to compare options and understand the nutrition information behind your selections.
              </p>
              <div
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6"
              >
                <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center">
                  <a href="/Panda-Express-Nutrition.pdf" target="_blank" rel="noopener noreferrer" download className={cn(buttonVariants({ size: "lg" }), "calculator-font")}>Download PDF</a>
                  <a href="/Panda-Express-Nutrition.pdf" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "calculator-font")}>Open in New Tab</a>
                </div>
                <div className="w-full rounded-xl overflow-hidden border border-border/40 shadow-lg">
                  <iframe
                    src="/Panda-Express-Nutrition.pdf"
                    className="w-full h-[600px] md:h-[800px]"
                    title="Panda Express Nutrition PDF Guide"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

  

        {/* Popular Panda Express Meal Combinations Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Popular Panda Express Meal Combinations
              </h2>
              <div className="mb-6">
                <img
                  src="/popular-panda-express-meal-combos.webp"
                  alt="Popular Panda Express meal combos showing delicious combination meals with entrees, sides, and complete meal options - Best Panda Express combo deals and nutrition information"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Panda Express meal combos are a simple, filling option for
                  people who want a quick, tasty meal. Most popular combos
                  include one main entrée with chow mein or fried rice, while
                  bigger combos let you pick two or three entrées for more
                  variety. These combos are popular because they balance flavor,
                  portion size, and price, making them a good option for lunch
                  or dinner.
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Balanced Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A balanced meal can combine a protein-rich entrée with a
                    side and vegetables for added variety. This type of
                    combination can provide a mix of carbohydrates, protein, and
                    fats while giving you flexibility to choose portions that
                    match your preferences. Use the meal builder to compare
                    different combinations and review their overall nutrition
                    before ordering.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Lower Calorie Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A lower calorie meal at Panda Express can be built by
                    choosing lighter sides and pairing them with a more moderate
                    portion of your preferred entrée. Steamed vegetables can be
                    a simple option when you want to add more volume without
                    significantly increasing calories. Using the meal builder,
                    you can compare different combinations and check the total
                    calories and nutrition before deciding what to order.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Panda Express Nutrition Facts: Popular Meal Sizes Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition Facts: Popular Meal Sizes
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Knowing the nutrition information for different Panda Express meal sizes makes it easier to plan your order. Bowl, Plate, Bigger Plate, and Cub Meal options feature different combinations and portion sizes, so total calories and macronutrients vary according to your selections. Use our reference guide below and the interactive calculator above to plan meals that fit your nutrition targets.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="calculator-font font-semibold">Meal Type</TableHead>
                        <TableHead className="calculator-font font-semibold">Configuration</TableHead>
                        <TableHead className="calculator-font font-semibold">Typical Range (Calories)*</TableHead>
                        <TableHead className="calculator-font font-semibold">Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Bowl</TableCell>
                        <TableCell className="calculator-font">1 Side + 1 Entree</TableCell>
                        <TableCell className="calculator-font">405 – 1,150</TableCell>
                        <TableCell className="calculator-font">Weight Loss / Light Lunch</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 2 Entrees</TableCell>
                        <TableCell className="calculator-font">555 – 1,590</TableCell>
                        <TableCell className="calculator-font">Balanced Dinner</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Bigger Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 3 Entrees</TableCell>
                        <TableCell className="calculator-font">705 – 2,100</TableCell>
                        <TableCell className="calculator-font">High Protein / Bulking</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Cub Meal</TableCell>
                        <TableCell className="calculator-font">Junior Side + Entree</TableCell>
                        <TableCell className="calculator-font">250 – 600</TableCell>
                        <TableCell className="calculator-font">Kids & Small Snacks</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                <div className="p-4 bg-muted/20 border-t border-border/40 text-xs text-muted-foreground calculator-font">
                  *Typical calorie ranges represent lowest possible combinations (e.g. Super Greens side with lower-calorie entrées) to highest combinations (e.g. Fried Rice or Chow Mein with breaded, sweet entrées) from official Panda Express nutrition disclosures.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tips for Healthier Choices Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Tips for Healthier Choices
              </h2>
              <div
                className="mb-6 cursor-pointer"
              >
                <img
                  src="/tips-for-healthier-choices.webp"
                  alt="Tips for healthier choices at Panda Express - Guide to making nutritious meal selections with lower calories, balanced nutrition, and smart food choices for better health"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                Making a more balanced choice at Panda Express can start with simple adjustments to your order. Consider adding vegetables, choosing options that provide more protein, and being mindful of dishes with heavier sauces when you want to manage calories. You can also choose a smaller meal size or adjust your combination rather than giving up the foods you enjoy. Reviewing the nutrition information before ordering makes it easier to compare options and build a meal that fits your preferences.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
                <ul className="space-y-4 calculator-font">
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Choose grilled or lightly sauced dishes when you want a
                      lighter option.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Add vegetables to bring more variety to meals with higher
                      calorie items.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Watch portion sizes, especially when choosing calorie dense
                      sides.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Limit fried or specialty dishes if you are trying to reduce
                      your overall calorie intake.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Combine protein with vegetables for a more balanced meal.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Check calories and sodium before ordering so you can
                      compare different options more easily.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* High Protein & Low Calorie: Panda Express Healthy Options Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                High Protein & Low Calorie: Panda Express "Healthy" Options
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                Finding a meal that is both higher in protein and lower in calories comes down to choosing your entrées and sides carefully. Look for dishes that provide a good amount of protein without adding excessive calories, and consider pairing them with lighter sides such as vegetables. Since nutrition can vary significantly between combinations and portion sizes, use the meal builder to compare calories, protein, carbs, fat, and other nutritional values before ordering. This makes it easier to create a meal that fits your personal preferences and nutrition goals without giving up the flavors you enjoy.
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    High Protein Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A higher protein meal can be built by choosing a protein
                    rich entrée and pairing it with a simple side. This
                    combination can be a practical choice for people who want to
                    include more protein in their meals, stay satisfied for
                    longer, or support an active lifestyle. Use the meal builder
                    to compare different entrées and sides and check the total
                    protein and calorie content before ordering.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    The Best High Protein Choices
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
                    If you&apos;re looking to add more protein without making your
                    meal unnecessarily large, these entrées can be useful options
                    to compare:
                  </p>
                  <div className="space-y-4">
                    {HIGH_PROTEIN_PICKS.map((pick) => {
                      const item = getItemById(pick.id);
                      if (!item) return null;
                      return (
                    <div key={item.id} className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          {item.name}: {item.protein}g Protein | {item.calories} Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          {pick.blurb}
                        </p>
                      </div>
                    </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Lower Calorie Side Options
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
                    Your choice of side can make a significant difference to the
                    total nutrition of your order. Consider these options when
                    you want to keep the overall calorie count more moderate:
                  </p>
                  <div className="space-y-4">
                    {LIGHTER_SIDES.map((pick) => {
                      const item = getItemById(pick.id);
                      if (!item) return null;
                      return (
                    <div key={item.id} className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          {item.name}: {item.calories} Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          {pick.blurb}
                        </p>
                      </div>
                    </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                    <p className="text-foreground calculator-font font-medium">
                      <span className="font-semibold">Helpful Tip:</span> If
                      you&apos;re trying to reduce calories, compare your preferred
                      side with Super Greens before ordering. A simple side swap
                      can make a noticeable difference in the overall nutrition of
                      your meal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Panda Express Allergen & Macro Tracking Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Allergen & Macro Tracking
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                We regularly review and update our nutrition database to make it easier to compare menu items and make informed choices. Our calculator provides several useful details beyond calories, helping you understand what is included in your meal and identify options that may better match your dietary preferences.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sodium Tracking
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Check the sodium content of individual dishes and your
                    complete meal. This makes it easier to compare options when
                    sodium intake is an important part of your food choices.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sugar Content
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Review the sugar content of different menu items and see how
                    sauces and prepared dishes can contribute to the total amount
                    in your meal. Comparing these values can help you make more
                    informed selections.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Allergen Information
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Use available allergen information to identify dishes that
                    may contain common ingredients such as peanuts, sesame, soy,
                    or gluten. Always verify ingredient and allergen information
                    with Panda Express directly if you have a serious food
                    allergy or dietary restriction.
                  </p>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 text-center">
                <p className="text-foreground calculator-font text-base md:text-lg">
                  <span className="font-semibold">Note:</span> For a complete offline reference, you can download the {" "}
                  <a
                    href="/Panda-Express-Nutrition.pdf"
                    download
                    className="text-primary hover:underline font-semibold"
                  >
                    Download the Panda Express Nutrition PDF (2026)
                  </a> {" "}
                  and keep the detailed nutrition information available on your device.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Panda Express Nutrition by Menu Category */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition by Menu Category
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Explore nutrition information across different Panda Express
                  menu categories in one place. Compare individual dishes and
                  see how each option contributes to your overall meal,
                  including calories, protein, carbohydrates, fat, sugar, and
                  sodium. Whether you are checking a single entrée or planning a
                  complete order, browsing by category makes it easier to find
                  and compare the foods you want.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Entrées
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Explore nutrition facts for popular Panda Express entrées,
                    including Orange Chicken, Grilled Teriyaki Chicken, Kung Pao
                    Chicken, Black Pepper Sirloin Steak, and other available
                    dishes. Compare calories, protein, carbs, fat, sugar, and
                    sodium to understand how each entrée fits into your meal.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sides
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Check the nutrition information for popular sides such as
                    Chow Mein, Fried Rice, White Rice, Super Greens, and more.
                    Comparing sides can help you understand how your choice
                    affects the total calories and nutritional values of your
                    complete order.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Appetizers
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Browse nutrition facts for Panda Express appetizers,
                    including Spring Rolls, Chicken Egg Roll, Cream Cheese
                    Rangoon, and other available options. Review the nutritional
                    information before adding an appetizer to your meal.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Beverages
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Explore nutrition information for available soft drinks,
                    teas, lemonades, and other beverages. Check calories, sugar,
                    and other available nutritional values to see how your drink
                    contributes to your total order.
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                  Compare Individual Menu Items
                </h3>
                <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                  Looking for nutrition information for a specific Panda Express
                  item? Browse the categories above to quickly find individual
                  dishes and compare their nutritional values. You can also add
                  multiple items to the meal builder to see the combined
                  nutrition totals for your complete order.
                </p>
              </div>

              <div className="bg-amber-500/10 rounded-xl border border-amber-500/20 p-6">
                <p className="text-foreground calculator-font text-base md:text-lg">
                  <span className="font-semibold">Tip:</span> Nutrition
                  information and menu availability can change, so use the
                  latest available data when comparing individual items.
                </p>
              </div>
            </div>
          </div>
        </section>

      <HomeNutritionTables />

        {/* Why Use Our Panda Express Nutrition Tool Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Why Choose Our Panda Express Nutrition Tool?
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Understanding the nutrition of your order can make meal
                  planning much easier. Our Panda Express nutrition tool brings
                  key information into one place, so you can compare menu items,
                  build different meal combinations, and review the overall
                  nutrition before ordering. It can be useful for anyone who
                  wants a clearer picture of calories and macros without
                  manually calculating each item.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Fitness Enthusiasts
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Track calories and macros such as protein, carbohydrates, and
                    fat to make it easier to plan meals around your fitness and
                    nutrition goals. Compare different entrées and sides to find
                    combinations that fit your preferred nutrition targets.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    People Monitoring Carbohydrates
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Review carbohydrate and sugar information for individual
                    dishes and complete meal combinations. This can help you
                    make more informed food choices when keeping track of
                    carbohydrate intake is important to you.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Families
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Build family meals and compare the nutrition of different
                    combinations in one place. The tool can help parents review
                    calories, protein, carbohydrates, fat, and other available
                    nutrition information when choosing meals for the whole
                    family.
                  </p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-foreground calculator-font text-lg mb-4">
                  Ready to build your meal?
                </p>
                <a href="#calculator" className={cn(buttonVariants({ size: "lg" }), "bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl h-14 px-10 text-base font-semibold shadow-lg calculator-font")}>Scroll up to the calculator</a>
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        <section id="faq" className="py-16 bg-background scroll-mt-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                  <HelpCircle className="h-4 w-4" />
                  Help Center
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>

              <div className="space-y-4">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    How many calories are in a Panda Express Plate?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A Panda Express Plate (1 side + 2 entrées) typically contains between 555 and 1,590 calories. A lighter combination like Super Greens (130 cal) with Grilled Teriyaki Chicken (275 cal) and Broccoli Beef (150 cal) totals just 555 calories. A heavier combination like Chow Mein (600 cal) with Orange Chicken (510 cal) and Beijing Beef (470 cal) totals 1,580 calories. Use our interactive calculator above to calculate the exact totals for your custom order.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    What is the lowest calorie meal at Panda Express?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    The lowest-calorie meal configuration is a Panda Bowl built with Super Greens (130 calories) and Broccoli Beef (150 calories), totaling just 280 calories and 24g of protein. For a two-entrée Plate, pairing Super Greens with Broccoli Beef and Black Pepper Sirloin Steak (180 cal) yields a filling meal at only 460 calories.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Does Panda Express use MSG?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Panda Express states that it does not add MSG to its food during preparation, although naturally occurring glutamates are present in basic ingredients like soy sauce and seasonings. If you have specific dietary sensitivities, check the allergen and ingredient disclosures before ordering.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    What is the best Panda Express meal for weight loss?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    For weight loss and calorie control, choose Super Greens (130 cal, 7g fiber) as your side instead of rice or noodles, and pair it with lean entrées such as Broccoli Beef (150 cal, 15g protein), Black Pepper Sirloin Steak (180 cal, 19g protein), String Bean Chicken Breast (210 cal, 12g protein), or Grilled Teriyaki Chicken (275 cal, 33g protein). This keeps your meal under 500 calories with over 30g of satiating protein.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    How much protein is in a Panda Express meal?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Protein content ranges widely: a Bowl can provide 17g to 50g of protein, while a Plate (1 side + 2 entrées) can provide 27g to over 80g. For example, pairing Grilled Teriyaki Chicken (33g protein) with Teriyaki Chicken (41g) and Super Greens (9g) delivers an impressive 83g of protein in a single Plate.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Which Panda Express side has the fewest calories?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Super Greens is by far the lowest-calorie side at Panda Express, containing just 130 calories, 4g of fat, and 9g of protein. In contrast, Chow Fun has 410 calories, White Steamed Rice has 520 calories, Chow Mein has 600 calories, and Fried Rice has 620 calories.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    How can I calculate the calories in my Panda Express order?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Select your meal size (Bowl, Plate, Bigger Plate, or Cub Meal), then click on the entrées and sides you want. Our calculator instantly sums the calories, protein, carbohydrates, fats, sodium, and sugars, while highlighting any major food allergens present in your selections.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Does Panda Express nutrition information include sodium?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Yes. Our calculator tracks verified sodium milligrams across every entrée, side, appetizer, soup, and beverage directly from official Panda Express nutrition disclosures. Dishes range from 0mg (White Steamed Rice) up to 1,990mg (Steamed Ginger Fish).
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Can I build a Panda Express family meal with the calculator?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Yes. You can use the meal builder to combine multiple sides
                    and entrées and review the nutrition totals for your
                    selected combination. This makes it easier to compare
                    different family meal options before ordering.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Is the Panda Express Nutrition Calculator free to use?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Yes, you can use the calculator to explore menu items, build
                    meals, and review nutrition information without needing to
                    create an account or sign up for a subscription.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Panda Express Calculator Video Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              How to Use Our Panda Express Nutrition Calculator
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8">
              Watch the video below to see how our nutrition calculator works and how you can use it to check the calories and nutritional information for your meal. Follow along to learn how to select menu items, build your order, and quickly view the total calories, protein, carbohydrates, fat, and other available nutrition details.
              </p>
              <div
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 overflow-hidden"
              >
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
            </div>
          </div>
        </section>

    </>
  );
}
