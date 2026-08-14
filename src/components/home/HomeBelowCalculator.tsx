import { HelpCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { MatchaSwapCard } from "@/components/affiliate/MatchaSwapCard";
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
                  Knowing the base nutrition for different Panda Express sizes Knowing the nutrition information for different Panda Express meal sizes can make it easier to plan your order. Bowl, Plate, Bigger Plate, and family style options can contain different combinations and portions, so the total calories and nutrients can vary depending on your selections. Understanding the nutrition for each option gives you a better starting point for comparing meals and building an order that fits your preferences.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="calculator-font font-semibold">Meal Type</TableHead>
                        <TableHead className="calculator-font font-semibold">Configuration</TableHead>
                        <TableHead className="calculator-font font-semibold">Avg. Calories</TableHead>
                        <TableHead className="calculator-font font-semibold">Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Bowl</TableCell>
                        <TableCell className="calculator-font">1 Side + 1 Entree</TableCell>
                        <TableCell className="calculator-font">450 – 900</TableCell>
                        <TableCell className="calculator-font">Weight Loss / Light Lunch</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Panda Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 2 Entrees</TableCell>
                        <TableCell className="calculator-font">700 – 1,450</TableCell>
                        <TableCell className="calculator-font">Balanced Dinner</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Bigger Plate</TableCell>
                        <TableCell className="calculator-font">1 Side + 3 Entrees</TableCell>
                        <TableCell className="calculator-font">1,000 – 1,900</TableCell>
                        <TableCell className="calculator-font">High Protein / Bulking</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="calculator-font font-medium">Cub Meal</TableCell>
                        <TableCell className="calculator-font">Junior Side + Entree</TableCell>
                        <TableCell className="calculator-font">250 – 500</TableCell>
                        <TableCell className="calculator-font">Kids & Small Snacks</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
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
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Grilled Teriyaki Chicken: 33g Protein | 275 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          A protein focused choice that works well for an active
                          lifestyle or anyone looking to increase protein intake.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Black Pepper Sirloin Steak: 19g Protein | 210 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          A moderate calorie option that provides a solid amount
                          of protein in a flavorful entrée.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Kung Pao Chicken: 17g Protein | 320 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          A flavorful option that provides protein while adding
                          more calories to your overall meal.
                        </p>
                      </div>
                    </div>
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
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Super Greens: 90 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          A vegetable based side that can be a lighter
                          alternative to some of the more calorie dense choices.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Steamed White Rice: 390 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          A filling side that provides carbohydrates and can be
                          paired with a protein rich entrée.
                        </p>
                      </div>
                    </div>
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

      {/* Complete Nutrition Information Tables Section */}
      <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Complete Panda Express Nutrition Information
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8">
              Browse detailed nutrition information for Panda Express menu items, including entrées, sides, appetizers, beverages, and other available options. Compare calories, protein, carbohydrates, fat, sugar, sodium, and other nutritional details to better understand what you're ordering. Whether you're building a complete meal or checking a single menu item, the nutrition information makes it easier to compare choices and plan your order.
              </p>
              
              <div className="space-y-4">
                {/* More Nutrition Info */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Sauces & More Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Sugars (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Sauce</TableCell>
                            <TableCell>1.80</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>16</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Apple Pie Roll</TableCell>
                            <TableCell>1.94</TableCell>
                            <TableCell>150</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>2</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Sauce</TableCell>
                            <TableCell>1.80</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>115</TableCell>
                            <TableCell>21</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chili Sauce</TableCell>
                            <TableCell>0.25</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>125</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Soy Sauce</TableCell>
                            <TableCell>0.21</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>375</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potsticker Sauce</TableCell>
                            <TableCell>0.40</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>290</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Mustard</TableCell>
                            <TableCell>0.25</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>115</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fortune Cookie</TableCell>
                            <TableCell>0.18</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Tree Top Apple Crisps</TableCell>
                            <TableCell>0.34</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Beef Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Beef Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Beef Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Beijing Beef</TableCell>
                            <TableCell>5.60</TableCell>
                            <TableCell>480</TableCell>
                            <TableCell>27</TableCell>
                            <TableCell>600</TableCell>
                            <TableCell>46</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Beijing Beef – Cub Meal</TableCell>
                            <TableCell>4.20</TableCell>
                            <TableCell>360</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>450</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Sirloin Steak</TableCell>
                            <TableCell>5.10</TableCell>
                            <TableCell>180</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>590</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>19</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Sirloin Steak – Cub Meal</TableCell>
                            <TableCell>3.85</TableCell>
                            <TableCell>130</TableCell>
                            <TableCell>4.5</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef</TableCell>
                            <TableCell>5.44</TableCell>
                            <TableCell>150</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef – Cub Meal</TableCell>
                            <TableCell>4.10</TableCell>
                            <TableCell>110</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Specialty Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Specialty Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Dish</TableHead>
                            <TableHead>Serving (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Protein (g)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Fat (g)</TableHead>
                            <TableHead>Allergens</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Beyond Orange Chicken</TableCell>
                            <TableCell>4.75</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>47</TableCell>
                            <TableCell>22</TableCell>
                            <TableCell>None</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Beyond Orange Chicken – Cub Meal</TableCell>
                            <TableCell>3.6</TableCell>
                            <TableCell>330</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>36</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>None</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Chicken Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Chicken Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Chicken Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Chicken</TableCell>
                            <TableCell>6.30</TableCell>
                            <TableCell>280</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>1130</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Orange Chicken</TableCell>
                            <TableCell>5.92</TableCell>
                            <TableCell>550</TableCell>
                            <TableCell>27</TableCell>
                            <TableCell>950</TableCell>
                            <TableCell>59</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot Orange Chicken – Cub Meal</TableCell>
                            <TableCell>4.44</TableCell>
                            <TableCell>415</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>710</TableCell>
                            <TableCell>44</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Black Pepper Chicken – Cub Meal</TableCell>
                            <TableCell>4.60</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>830</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Kung Pao Chicken</TableCell>
                            <TableCell>6.73</TableCell>
                            <TableCell>320</TableCell>
                            <TableCell>21</TableCell>
                            <TableCell>1050</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Kung Pao Chicken – Cub Meal</TableCell>
                            <TableCell>5.05</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>750</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>275</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>33</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>350</TableCell>
                            <TableCell>10.5</TableCell>
                            <TableCell>24.75</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Chicken</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>630</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>41</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Teriyaki Chicken – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>31</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Mushroom Chicken</TableCell>
                            <TableCell>5.70</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>840</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Mushroom Chicken – Cub Meal</TableCell>
                            <TableCell>4.30</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>650</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken</TableCell>
                            <TableCell>5.92</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>850</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>16</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken – Cub Meal</TableCell>
                            <TableCell>4.44</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>645</TableCell>
                            <TableCell>39</TableCell>
                            <TableCell>14</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potato Chicken</TableCell>
                            <TableCell>5.20</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>8</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Potato Chicken – Cub Meal</TableCell>
                            <TableCell>3.90</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Cub Meals Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Cub Meals Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Cub Meal</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Orange Chicken Cub Meal</TableCell>
                            <TableCell>9.5</TableCell>
                            <TableCell>580</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>705</TableCell>
                            <TableCell>84</TableCell>
                            <TableCell>22</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Grilled Teriyaki Chicken Cub Meal</TableCell>
                            <TableCell>9.3</TableCell>
                            <TableCell>400</TableCell>
                            <TableCell>16</TableCell>
                            <TableCell>700</TableCell>
                            <TableCell>36</TableCell>
                            <TableCell>28</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Broccoli Beef Cub Meal</TableCell>
                            <TableCell>9.5</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>500</TableCell>
                            <TableCell>49</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Appetizers Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Appetizers Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Appetizer</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Chicken Egg Roll (1 roll)</TableCell>
                            <TableCell>2.75</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chicken Potsticker (3 pcs)</TableCell>
                            <TableCell>3.30</TableCell>
                            <TableCell>160</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Cream Cheese Rangoon (3 pcs)</TableCell>
                            <TableCell>2.40</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>180</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Vegetable Spring Roll (2 rolls)</TableCell>
                            <TableCell>3.50</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>560</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>4</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Seafood Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Seafood Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Seafood Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Honey Walnut Shrimp</TableCell>
                            <TableCell>4.39</TableCell>
                            <TableCell>430</TableCell>
                            <TableCell>28</TableCell>
                            <TableCell>700</TableCell>
                            <TableCell>32</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Honey Walnut Shrimp – Cub Meal</TableCell>
                            <TableCell>3.30</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>380</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Wok-Fired Shrimp</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>190</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>1140</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>17</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Wok-Fired Shrimp – Cub Meal</TableCell>
                            <TableCell>4.50</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>860</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Steamed Ginger Fish</TableCell>
                            <TableCell>6.00</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>1990</TableCell>
                            <TableCell>8</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Steamed Ginger Fish – Cub Meal</TableCell>
                            <TableCell>2.00</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>660</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Sides Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Sides Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Side</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Chow Mein</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>600</TableCell>
                            <TableCell>23</TableCell>
                            <TableCell>1000</TableCell>
                            <TableCell>94</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Mein – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>440</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>860</TableCell>
                            <TableCell>57</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fried Rice</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>620</TableCell>
                            <TableCell>19</TableCell>
                            <TableCell>1000</TableCell>
                            <TableCell>101</TableCell>
                            <TableCell>13</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Fried Rice – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>466</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>760</TableCell>
                            <TableCell>76</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">White Steamed Rice</TableCell>
                            <TableCell>11.00</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>118</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">White Steamed Rice – Cub Meal</TableCell>
                            <TableCell>8.25</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>87</TableCell>
                            <TableCell>8</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens</TableCell>
                            <TableCell>10.00</TableCell>
                            <TableCell>130</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens – Cub Meal</TableCell>
                            <TableCell>7.50</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>290</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Fun</TableCell>
                            <TableCell>8.50</TableCell>
                            <TableCell>410</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>1110</TableCell>
                            <TableCell>73</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Chow Fun – Cub Meal</TableCell>
                            <TableCell>6.20</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>810</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Vegetables Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Vegetables Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Vegetable</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens Entree</TableCell>
                            <TableCell>7.00</TableCell>
                            <TableCell>90</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>260</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>6</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Super Greens – Cub Meal</TableCell>
                            <TableCell>5.25</TableCell>
                            <TableCell>60</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>200</TableCell>
                            <TableCell>7</TableCell>
                            <TableCell>4</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Eggplant Tofu</TableCell>
                            <TableCell>6.10</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>24</TableCell>
                            <TableCell>520</TableCell>
                            <TableCell>23</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Eggplant Tofu – Cub Meal</TableCell>
                            <TableCell>4.60</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>18</TableCell>
                            <TableCell>390</TableCell>
                            <TableCell>17</TableCell>
                            <TableCell>5</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Chicken Breast Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Chicken Breast Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Chicken Breast Dish</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Honey Sesame Chicken Breast</TableCell>
                            <TableCell>5.30</TableCell>
                            <TableCell>340</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>540</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>16</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Honey Sesame Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.00</TableCell>
                            <TableCell>250</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>400</TableCell>
                            <TableCell>26</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">String Bean Chicken Breast</TableCell>
                            <TableCell>5.60</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>560</TableCell>
                            <TableCell>13</TableCell>
                            <TableCell>12</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">String Bean Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.20</TableCell>
                            <TableCell>160</TableCell>
                            <TableCell>9</TableCell>
                            <TableCell>420</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweetfire Chicken Breast</TableCell>
                            <TableCell>5.80</TableCell>
                            <TableCell>360</TableCell>
                            <TableCell>15</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>15</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweetfire Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.40</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>11</TableCell>
                            <TableCell>280</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>11</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Chicken Breast</TableCell>
                            <TableCell>5.50</TableCell>
                            <TableCell>300</TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>260</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet & Sour Chicken Breast – Cub Meal</TableCell>
                            <TableCell>4.10</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>10</TableCell>
                            <TableCell>220</TableCell>
                            <TableCell>35</TableCell>
                            <TableCell>9</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Soup Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Soup Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Hot & Sour Soup – Cup</TableCell>
                            <TableCell>12.20</TableCell>
                            <TableCell>120</TableCell>
                            <TableCell>5</TableCell>
                            <TableCell>880</TableCell>
                            <TableCell>14</TableCell>
                            <TableCell>7</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Hot & Sour Soup – Bowl</TableCell>
                            <TableCell>17.40</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>1260</TableCell>
                            <TableCell>20</TableCell>
                            <TableCell>10</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                    </div>
                  </div>
                </details>

                {/* Beverages Nutrition */}
                <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Beverages Nutrition Info</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="details-animate-panel">
                    <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground overflow-x-auto pb-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Sodium (mg)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Sugars (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>135</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>140</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Medium</TableCell>
                            <TableCell>30.00</TableCell>
                            <TableCell>370</TableCell>
                            <TableCell>95</TableCell>
                            <TableCell>100</TableCell>
                            <TableCell>100</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola – Small</TableCell>
                            <TableCell>22.00</TableCell>
                            <TableCell>270</TableCell>
                            <TableCell>70</TableCell>
                            <TableCell>73</TableCell>
                            <TableCell>73</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Coca-Cola Zero Sugar – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>140</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Diet Coke – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>170</TableCell>
                            <TableCell>1</TableCell>
                            <TableCell>0</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sprite – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>470</TableCell>
                            <TableCell>240</TableCell>
                            <TableCell>129</TableCell>
                            <TableCell>128</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Sweet Tea – Large</TableCell>
                            <TableCell>40.00</TableCell>
                            <TableCell>510</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>129</TableCell>
                            <TableCell>126</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Minute Maid Lemonade – Large</TableCell>
                            <TableCell>42.00</TableCell>
                            <TableCell>550</TableCell>
                            <TableCell>350</TableCell>
                            <TableCell>138</TableCell>
                            <TableCell>132</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Watermelon Mango Refresher</TableCell>
                            <TableCell>24.00</TableCell>
                            <TableCell>210</TableCell>
                            <TableCell>0</TableCell>
                            <TableCell>53</TableCell>
                            <TableCell>52</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                    <MatchaSwapCard />
                  </div>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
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
                    The total calories in a Panda Express Plate depend on the
                    side and entrées you choose. Calorie counts can vary
                    significantly between combinations, so using the nutrition
                    calculator is the easiest way to check the total for your
                    specific order.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    What is the lowest calorie meal at Panda Express?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A lower calorie meal can be created by pairing a lighter
                    side, such as Super Greens, with an entrée that fits your
                    calorie preferences. Use the calculator to compare different
                    combinations and find an option that works for your goals.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Does Panda Express use MSG?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Panda Express states that it does not add MSG to its food,
                    although naturally occurring glutamates can be present in
                    some ingredients. If you have a specific dietary concern,
                    check the latest official ingredient and allergen
                    information before ordering.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    What is the best Panda Express meal for weight loss?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    There is no single meal that is best for everyone. A meal
                    with a moderate calorie count, a good source of protein, and
                    a lighter side can be a practical choice when managing
                    overall calorie intake.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    How much protein is in a Panda Express meal?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Protein varies depending on the entrées and sides you
                    select. Chicken, steak, and other protein based entrées can
                    contribute significantly to your total protein intake. Use
                    the meal builder to see the combined protein for your
                    complete order.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Which Panda Express side has the fewest calories?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Side calories vary by menu item and serving size. Lighter
                    vegetable based options can be lower in calories than fried
                    or noodle based sides. Check the current nutrition
                    information to compare the available choices.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    How can I calculate the calories in my Panda Express order?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Select your meal size, then add the sides and entrées you
                    want. The calculator combines the nutrition information for
                    your selections and displays the total calories along with
                    other available nutritional values.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Does Panda Express nutrition information include sodium?
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    Yes, nutrition information can include sodium along with
                    calories, protein, carbohydrates, fat, and sugar. Checking
                    sodium is especially useful when comparing different
                    entrées, sides, and complete meal combinations.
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
