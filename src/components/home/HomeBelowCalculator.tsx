import { HelpCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { HomeScreensCarousel } from "@/components/home/HomeScreensCarousel";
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
        {/* How to Use the Panda Express Nutrition Calculator Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                How to Use the Panda Express Meal Calculator
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Whether you are ordering a Bowl, Plate, or Bigger Plate, our tool helps you stay within your daily goals.
                </p>
                <div className="space-y-4 mt-6">
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Select Your Meal Size:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      Choose between a Bowl (1 side, 1 entree), Plate (1 side, 2 entrees), or the Bigger Plate.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Add Your Items:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      Select favorites like Orange Chicken, Beijing Beef, or Super Greens.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl border border-border/60 p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                      Check Your Totals:
                    </h3>
                    <p className="text-muted-foreground calculator-font">
                      View your total Panda Express calories, protein, carbs, and sodium in real-time.
                    </p>
                  </div>
                </div>
              </div>

              {/* App screenshots: one at a time, arrows only (no autoplay) */}
              <HomeScreensCarousel />
            </div>
          </div>
        </section>

        {/* Panda Express Nutrition PDF Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Panda Express Nutrition Guide
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-6">
                Download or view the complete Panda Express Nutrition PDF guide for detailed nutrition information.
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

  

        {/* Popular Panda Express Meal Combos Section */}
        <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
                Popular Panda Express Meal Combos
              </h2>
              <div
                className="mb-6 cursor-pointer"
              >
                <img
                  src="/popular-panda-express-meal-combos.webp"
                  alt="Popular Panda Express meal combos showing delicious combination meals with entrees, sides, and complete meal options - Best Panda Express combo deals and nutrition information"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary/40"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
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
            </div>
          </div>
        </section>

        {/* Popular Combinations Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center calculator-font">
                Popular Combinations
              </h2>
              <div className="space-y-8">
                {/* Low-Calorie Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Low Calorie Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A low calorie Panda Express meal usually includes lighter
                    options like steamed vegetables with a small portion of lean
                    entrée. This combination is good for people who want to
                    enjoy the taste while keeping calories under control.
                  </p>
                </div>

                {/* Balanced Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    Balanced Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A balanced meal combines one flavorful entrée with chow mein
                    or fried rice and adds vegetables for better nutrition. This
                    type of combo gives a good mix of carbs, protein, and fats
                    for daily energy.
                  </p>
                </div>

                {/* High Protein Meal */}
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    High Protein Meal
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                    A high protein meal focuses on protein rich entrées paired
                    with a simple side. This combination is popular among people
                    who want to feel fuller for longer and support a muscle- or
                    active lifestyle.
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
                  Knowing the base nutrition for different Panda Express sizes is the first step to a healthy meal.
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
                  Making healthier choices at Panda Express starts with small
                  decisions. Choose items with more protein and vegetables, and
                  limit dishes with heavy sauces. Picking smaller portions can
                  also help control calories without skipping your favorite
                  foods.
                </p>
              </div>

              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
                <ul className="space-y-4 calculator-font">
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Choose grilled or lightly sauced items when possible.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Add vegetables to balance higher calorie dishes.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Keep portion sizes small, especially sides.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Pick water or low sugar drinks instead of sweet beverages.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Limit fried and specialty items.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>
                      Mix protein + vegetables for a more balanced meal.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground text-base md:text-lg">
                    <span className="text-primary font-semibold mt-1">•</span>
                    <span>Check calories and sodium before ordering. </span>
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
                  Many users on Reddit and fitness forums look for the "Healthiest Panda Express Meal." Based on 2026 nutritional data, here are the top picks for your macro goals:
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    The Best High Protein Choices
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Grilled Teriyaki Chicken: 33g Protein | 275 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          (Best for muscle building)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Black Pepper Sirloin Steak: 19g Protein | 210 Calories
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Kung Pao Chicken: 17g Protein | 320 Calories
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 calculator-font">
                    The Best Low Calorie "Weight Loss" Sides
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Super Greens: Only 90 Calories
                        </p>
                        <p className="text-muted-foreground calculator-font text-sm mt-1">
                          (The best alternative to Chow Mein)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-emerald-500/5 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground calculator-font text-lg">
                          Steamed White Rice (Cub Size): 390 Calories
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                    <p className="text-foreground calculator-font font-medium">
                      <span className="font-semibold">Senior Tip:</span> Swap your side of Fried Rice for Super Greens to save over 400 calories instantly.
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
                  We update our database frequently to ensure accuracy for those with dietary restrictions. Our calculator includes:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sodium Tracking
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Essential for heart health and blood pressure management.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Sugar Content
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Monitor the hidden sugars in popular sauces like Sweet & Sour or Orange Chicken.
                  </p>
                </div>

                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Allergen Filters
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Quickly filter out dishes containing Peanuts, Sesame, Soy, or Gluten.
                  </p>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 text-center">
                <p className="text-foreground calculator-font text-base md:text-lg">
                  <span className="font-semibold">Note:</span> For a full offline breakdown, you can{" "}
                  <a
                    href="/Panda-Express-Nutrition.pdf"
                    download
                    className="text-primary hover:underline font-semibold"
                  >
                    Download the Panda Express Nutrition PDF (2026) Here
                  </a>
                  .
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
                Browse detailed nutrition facts for all Panda Express menu items, including entrees, sides, appetizers, beverages, and more.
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
                Why Use Our Panda Express Nutrition Tool?
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  In 2026, transparency in fast food is more important than ever. Our tool is designed for:
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Fitness Enthusiasts
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Track your Macros (Protein/Carbs/Fats) for MyFitnessPal or Cronometer.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Diabetics
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Monitor sugar and carbohydrate intake accurately.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:col-span-2">
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    Families
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    Ensure your kids are getting a balanced meal with our Cub Meal calculator.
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
                <div>
                  <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                    <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>How many calories are in a Panda Express Plate?</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                    <div className="details-animate-panel">
                      <div className="details-animate-panel-inner">
                    <div className="text-muted-foreground pb-4 calculator-font">
                      A typical Panda Express Plate averages between 800 and 1,300 calories, depending on whether you choose calorie dense sides like Chow Mein or lighter options like Super Greens.
                    </div>
                    </div>
                  </div>
                  </details>
                </div>

                <div>
                  <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                    <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>What is the lowest calorie meal at Panda Express?</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                    <div className="details-animate-panel">
                      <div className="details-animate-panel-inner">
                    <div className="text-muted-foreground pb-4 calculator-font">
                      The lowest calorie combination is a Bowl with Super Greens and Black Pepper Sirloin Steak, totaling approximately 300 calories.
                    </div>
                    </div>
                  </div>
                  </details>
                </div>

                <div>
                  <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                    <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>Does Panda Express use MSG?</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                    <div className="details-animate-panel">
                      <div className="details-animate-panel-inner">
                    <div className="text-muted-foreground pb-4 calculator-font">
                      Panda Express does not add MSG to its ingredients, though it may occur naturally in some components like soy sauce.
                    </div>
                    </div>
                  </div>
                  </details>
                </div>

                <div>
                  <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
                    <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span>What is the best Panda Express meal for weight loss?</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180" aria-hidden />
                  </summary>
                    <div className="details-animate-panel">
                      <div className="details-animate-panel-inner">
                    <div className="text-muted-foreground pb-4 calculator-font">
                      Reddit fitness communities highly recommend the "Power Bowl": Grilled Teriyaki Chicken with Super Greens (No Sauce). It provides high protein with minimal refined carbs.
                    </div>
                    </div>
                  </div>
                  </details>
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
                How to Use the Panda Express Nutrition Calculator
              </h2>
              <p className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8">
                Watch this video to learn how to use our nutrition calculator to track your meal calories and nutrition information.
              </p>
              <div
                className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 overflow-hidden"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                  <video
                    src="/panda-express-calculator.mp4"
                    controls
                    className="w-full h-full object-cover"
                    poster="/panda-express-calculator.png"
                  >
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
