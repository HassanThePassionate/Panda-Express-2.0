import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Flame,
  Dumbbell,
  Scale,
  Heart,
  ShieldCheck,
  DollarSign,
  Sparkles,
  Info,
  UtensilsCrossed,
  Layers,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { BASE_URL } from "@/lib/seo/canonical";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Chipotle Nutrition vs Panda Express (2026): Which Is Healthier?",
    description:
      "Compare Chipotle nutrition vs Panda Express in 2026. Explore calories, protein, carbs, sodium, and fiber to find the healthiest meals for your goals.",
    keywords:
      "chipotle nutrition vs panda express, panda express vs chipotle nutrition 2026, panda express vs chipotle, is chipotle healthier than panda express, chipotle calories vs panda express, panda express chipotle protein sodium",
    canonicalPath: "/guides/panda-express-vs-chipotle-nutrition",
    ogImage: `${BASE_URL}/panda-express-vs-chipotle-nutrition-2026-guide.png`,
  });
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Chipotle Nutrition vs Panda Express (2026)",
      item: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Chipotle Nutrition vs Panda Express (2026): Which Is Healthier?",
  description:
    "Compare Chipotle nutrition vs Panda Express in 2026. Explore calories, protein, carbs, sodium, and fiber to find the healthiest meals for your goals.",
  url: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
  dateModified: new Date(PAGE_LAST_UPDATED.chipotleGuide).toISOString(),
  datePublished: "2024-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
};

const faqs = [
  {
    question: "Is Chipotle healthier than Panda Express?",
    answer:
      "Chipotle can be a healthier choice if you prioritize customizable ingredients, beans, vegetables, and fiber. Panda Express also offers lighter entrees and protein-rich meals. Neither restaurant is always healthier because calories, sodium, saturated fat, and overall nutrition depend on your specific order and portion sizes.",
  },
  {
    question: "Which has fewer calories, Chipotle or Panda Express?",
    answer:
      "Both restaurants offer lower-calorie options. Panda Express has individual entrees such as Broccoli Beef and Mushroom Chicken, while Chipotle lets you build lighter Bowls and Salads by adjusting ingredients. Compare complete meals rather than individual items, since rice, noodles, sauces, and toppings can significantly increase calories.",
  },
  {
    question: "Which has more protein, Chipotle or Panda Express?",
    answer:
      "Both restaurants offer substantial protein. Chipotle Chicken provides 32 grams of protein per standard serving, while Panda Express Grilled Teriyaki Chicken is another protein-rich option. Chipotle also allows extra meat and beans, but your total protein and calories depend on the complete meal.",
  },
  {
    question: "Is Chipotle good for weight loss?",
    answer:
      "Chipotle can fit into a weight-loss diet when your meal supports your daily calorie goals. Choose suitable portions of protein, vegetables, beans, and rice while accounting for calorie-dense toppings such as cheese, sour cream, and guacamole. Weight loss depends on your overall calorie intake, not one restaurant.",
  },
  {
    question: "Which has less sodium, Panda Express or Chipotle?",
    answer:
      "Neither restaurant consistently has less sodium. Chipotle salsas, proteins, and other ingredients can add substantial sodium, while Panda Express entrees and sauces may also contain high amounts. The best approach is to compare the sodium content of your complete order using official nutrition information.",
  },
  {
    question: "Is Chipotle or Panda Express better for keto?",
    answer:
      "Chipotle generally offers more flexibility for keto and low-carb diets. You can build a Salad with protein, lettuce, cheese, and guacamole while skipping rice, beans, and tortillas. Panda Express has some lower-carb options, but sauces and other ingredients may add carbohydrates. Always check total and net carbs.",
  },
  {
    question: "Which has better gluten-free options, Chipotle or Panda Express?",
    answer:
      "Chipotle generally offers more choices made without gluten-containing ingredients, including many Bowl and Salad combinations. Its flour tortillas contain wheat, and cross-contact remains possible. Panda Express has more limitations due to ingredients and shared preparation equipment. Neither restaurant guarantees completely gluten-free food.",
  },
  {
    question: "Is Panda Express cheaper than Chipotle?",
    answer:
      "Panda Express can be more affordable for certain orders, particularly when you want multiple entrees in a Plate or Bigger Plate. Chipotle prices depend on your protein choice and extras such as guacamole or double meat. Prices vary by location, so compare equivalent meals before deciding which offers better value.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const headToHeadTable = [
  { metric: "Calories", panda: "405", chipotle: "370", diff: "Chipotle -35 cal", winner: "chipotle" },
  { metric: "Protein", panda: "42g", chipotle: "42g", diff: "Tied at 42g", winner: "tie" },
  { metric: "Carbohydrates", panda: "28g", chipotle: "34g", diff: "Panda -6g carbs", winner: "panda" },
  { metric: "Total Fat", panda: "14g", chipotle: "8.5g", diff: "Chipotle -5.5g fat", winner: "chipotle" },
  { metric: "Saturated Fat", panda: "3g", chipotle: "3g", diff: "Tied at 3g", winner: "tie" },
  { metric: "Sodium", panda: "840mg", chipotle: "1,235mg", diff: "Panda -395mg sodium", winner: "panda" },
  { metric: "Dietary Fiber", panda: "7g", chipotle: "11g", diff: "Chipotle +4g fiber", winner: "chipotle" },
  { metric: "Sugar", panda: "15g", chipotle: "6g", diff: "Chipotle -9g sugar", winner: "chipotle" },
];

const pandaLowCalCombos = [
  { meal: "Super Greens + Broccoli Beef", calories: 280, note: "Lowest calorie bowl on the menu" },
  { meal: "Super Greens + String Bean Chicken Breast", calories: 340, note: "Lean breast meat + lowest sodium entree" },
  { meal: "Super Greens + Mushroom Chicken", calories: 350, note: "Wok-seared chicken, zucchini, and mushrooms" },
];

const chipotleLowCalCombos = [
  { meal: "Chicken + Supergreens Salad Mix + Fajita Vegetables + Fresh Tomato Salsa", calories: 240, note: "Base salad without beans or dressing" },
  { meal: "Same Salad + Black Beans", calories: 370, note: "Adds 7g dietary fiber & complex carbs" },
  { meal: "Chicken + White Rice + Black Beans + Fajita Vegetables + Fresh Tomato Salsa", calories: 565, note: "Full standard bowl baseline" },
];

const proteinComparisonData = [
  { restaurant: "Panda Express", item: "Grilled Teriyaki Chicken", calories: 275, protein: "33g", density: "12.0g / 100 cal", isPanda: true },
  { restaurant: "Panda Express", item: "Black Pepper Sirloin Steak", calories: 180, protein: "19g", density: "10.6g / 100 cal", isPanda: true },
  { restaurant: "Panda Express", item: "Broccoli Beef", calories: 150, protein: "15g", density: "10.0g / 100 cal", isPanda: true },
  { restaurant: "Chipotle", item: "Chicken", calories: 180, protein: "32g", density: "17.8g / 100 cal", isPanda: false },
  { restaurant: "Chipotle", item: "Barbacoa", calories: 170, protein: "24g", density: "14.1g / 100 cal", isPanda: false },
  { restaurant: "Chipotle", item: "Steak", calories: 150, protein: "21g", density: "14.0g / 100 cal", isPanda: false },
];

export default function PandaExpressVsChipotlePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="chipotle"
        heroBadgeLabel="Restaurant comparison"
        title="Chipotle Nutrition vs Panda Express (2026): Which Is Healthier?"
        subtitle="Is Chipotle healthier than Panda Express? Compare calories, protein, carbs, fiber, and sodium side by side to see which chain fits your dietary goals."
        heroImageSrc="/panda-express-vs-chipotle-nutrition-2026-guide.png"
        heroImageAlt="Chipotle Nutrition vs Panda Express (2026) — Side by side healthy comparison"
        currentPath="/guides/panda-express-vs-chipotle-nutrition"
      >
        {/* Intro / Executive Summary Box */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              <strong>Is Chipotle healthier than Panda Express?</strong> Neither restaurant is automatically healthier. Chipotle lets you customize meals with protein, beans, rice, and vegetables, making it easier to adjust ingredients and add fiber. Panda Express offers individual entrees and sides, including lighter options like Broccoli Beef and Super Greens. At both restaurants, calories, protein, sodium, and fat depend on your food choices and portion sizes.
            </p>
          </div>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            This 2026 Chipotle nutrition comparison breaks down calories, protein, carbs, fiber, and sodium at both chains to help you find meals that fit your diet goals. You can also use our{" "}
            <Link href="/" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
              Panda Express Nutrition Calculator
            </Link>{" "}
            to compare individual items and calculate the nutrition of your complete order.
          </p>
        </div>

        {/* Quick Decision Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-primary/5 to-transparent border-2 border-primary/40 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🐼</span>
              <h3 className="font-bold text-base text-foreground">Choose Panda Express if you want</h3>
            </div>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <span><strong>Lower calorie entrees:</strong> Standalone entrees starting from just 150 calories</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <span><strong>Predictable portion control:</strong> Fixed side and entree serving containers</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <span><strong>Lower sodium combos:</strong> Bowls like Super Greens + Teriyaki can save ~400mg sodium</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <span><strong>Budget-friendly multi-protein meals:</strong> Plates and Bigger Plates offer predictable pricing</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-500/5 to-transparent border-2 border-blue-500/30 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🌯</span>
              <h3 className="font-bold text-base text-foreground">Choose Chipotle if you want</h3>
            </div>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Higher dietary fiber:</strong> Black & pinto beans provide 7g–11g+ fiber per bowl</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Leaner protein density:</strong> Chipotle Chicken delivers ~18g protein per 100 calories</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Maximum ingredient customization:</strong> Pick exact amounts of beans, veggies, and salsa</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Superior gluten-free flexibility:</strong> Wide variety of gluten-conscious bowl ingredients</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 1: Head-to-Head Example Comparison */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Panda Express vs Chipotle Nutrition Comparison
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Chipotle nutrition and Panda Express nutrition vary depending on your meal ingredients and portion sizes. Both restaurants offer protein-rich meals, but their calories, carbs, fiber, fat, and sodium can differ significantly.
            </p>
          </div>

          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            To make the comparison clearer, let&apos;s look at two example meals using standard serving sizes from their published nutrition tables:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
              <div className="text-xs uppercase tracking-wider font-semibold text-primary mb-1">🐼 Panda Express Bowl</div>
              <div className="font-semibold text-foreground">Super Greens + Grilled Teriyaki Chicken</div>
              <p className="text-xs text-muted-foreground mt-1">Standard wok-tossed vegetable side paired with grilled whole chicken breast.</p>
            </div>
            <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5">
              <div className="text-xs uppercase tracking-wider font-semibold text-blue-600 mb-1">🌯 Chipotle Chicken Salad</div>
              <div className="font-semibold text-foreground">Chicken + Black Beans + Fajita Vegetables + Fresh Tomato Salsa + Supergreens Salad Mix</div>
              <p className="text-xs text-muted-foreground mt-1">Standard serving portions without added vinaigrette or cheese.</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3.5 font-semibold text-foreground">Nutrition Metric</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">🐼 Panda Express Bowl</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">🌯 Chipotle Salad</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">Comparison Takeaway</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {headToHeadTable.map((row, i) => (
                  <tr key={row.metric} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className="p-3.5 font-semibold text-foreground">{row.metric}</td>
                    <td className={`p-3.5 text-center font-medium ${row.winner === "panda" ? "text-primary font-bold" : "text-muted-foreground"}`}>
                      {row.panda}
                    </td>
                    <td className={`p-3.5 text-center font-medium ${row.winner === "chipotle" ? "text-blue-600 font-bold" : "text-muted-foreground"}`}>
                      {row.chipotle}
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
                        row.winner === "panda"
                          ? "bg-primary/10 text-primary"
                          : row.winner === "chipotle"
                          ? "bg-blue-500/10 text-blue-600"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {row.diff}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-muted/30 rounded-xl p-4 md:p-5 border border-border/60 space-y-3">
            <p className="text-sm md:text-base text-foreground leading-relaxed">
              In this comparison, the <strong>Chipotle meal contains 35 fewer calories, less fat, and more fiber</strong>. Both meals provide 42 grams of protein. However, the <strong>Panda Express Bowl contains 395mg less sodium</strong>.
            </p>
            <p className="text-sm md:text-base text-foreground leading-relaxed">
              These results show why neither restaurant is always the healthier choice. Adding rice, cheese, guacamole, dressing, or extra sauce can change the nutrition totals considerably.
            </p>
            <p className="text-sm text-muted-foreground">
              For more entree and side options, explore our{" "}
              <Link href="/panda-express-menu" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                Panda Express menu nutrition
              </Link>{" "}
              before building your meal.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs md:text-sm text-muted-foreground flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>Note:</strong> These are calculated examples based on published U.S. nutrition tables, not restaurant-wide averages. Panda Express&apos;s location-specific menus may list different values from its full nutrition table. Actual portions, recipes, and menu availability may vary. Check the current restaurant-specific nutrition information before ordering.
            </p>
          </div>
        </div>

        {/* Section 2: Calories Compared */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Chipotle vs Panda Express Calories: Which Is Lower?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Both Chipotle and Panda Express offer meals under 400 calories, but the total depends on what you order. Panda Express has several lower-calorie entrees, while Chipotle lets you control calories by adjusting rice, beans, toppings, and dressings.
            </p>
          </div>

          {/* Subheading: Lowest Calorie Panda Express Options */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font flex items-center gap-2">
              <span>🐼 Lowest Calorie Panda Express Options</span>
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Panda Express offers lighter choices such as Broccoli Beef (150 calories), String Bean Chicken Breast (210 calories), and Mushroom Chicken (220 calories). Super Greens contains 130 calories per standard side serving.
            </p>
            <p className="text-sm font-semibold text-foreground">Here are some lower-calorie meal combinations:</p>

            <div className="overflow-x-auto rounded-xl border border-border/60">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-3.5 font-semibold text-foreground">Panda Express Meal</th>
                    <th className="text-center p-3.5 font-semibold text-foreground">Calories</th>
                    <th className="text-left p-3.5 font-semibold text-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {pandaLowCalCombos.map((combo, i) => (
                    <tr key={combo.meal} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                      <td className="p-3.5 font-medium text-foreground">{combo.meal}</td>
                      <td className="p-3.5 text-center font-bold text-primary">{combo.calories} cal</td>
                      <td className="p-3.5 text-xs text-muted-foreground">{combo.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground">
              These combinations exclude extra sauces, drinks, and appetizers. For more choices, explore our{" "}
              <Link href="/guides/lowest-calorie-panda-express-items" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                lowest calorie Panda Express items
              </Link>{" "}
              guide.
            </p>
          </div>

          {/* Subheading: Lowest Calorie Chipotle Options */}
          <div className="space-y-4 pt-4 border-t border-border/60">
            <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font flex items-center gap-2">
              <span>🌯 Lowest Calorie Chipotle Options</span>
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Chipotle nutrition is more customizable because you can select individual ingredients for your Bowl or Salad. A standard chicken serving contains 180 calories, while fajita vegetables add 20 calories and Supergreens Salad Mix adds 15 calories.
            </p>
            <p className="text-sm font-semibold text-foreground">Here are three example combinations:</p>

            <div className="overflow-x-auto rounded-xl border border-border/60">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-3.5 font-semibold text-foreground">Chipotle Meal</th>
                    <th className="text-center p-3.5 font-semibold text-foreground">Calories</th>
                    <th className="text-left p-3.5 font-semibold text-foreground">Ingredient Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {chipotleLowCalCombos.map((combo, i) => (
                    <tr key={combo.meal} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                      <td className="p-3.5 font-medium text-foreground">{combo.meal}</td>
                      <td className="p-3.5 text-center font-bold text-blue-600">{combo.calories} cal</td>
                      <td className="p-3.5 text-xs text-muted-foreground">{combo.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-muted/30 rounded-xl p-4 md:p-5 border border-border/60 space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                These totals use listed ingredient portions. The salads exclude vinaigrette, cheese, and other extras. Adding Chipotle-Honey Vinaigrette contributes another 220 calories per standard serving, while guacamole adds 230 calories.
              </p>
              <p className="text-sm md:text-base text-foreground font-medium leading-relaxed">
                <strong>Which is lower in calories?</strong> Neither restaurant always wins. Panda Express offers convenient lighter entree-and-side combinations, while Chipotle makes it easy to customize a meal without rice or calorie-dense toppings. Comparing complete orders is the best way to stay within your calorie budget.
              </p>
              <p className="text-xs text-muted-foreground italic">
                Note: Nutrition figures are based on published U.S. serving sizes. Actual portions, recipes, and availability may vary.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Protein Comparison */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Which Has More Protein: Chipotle or Panda Express?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Both Chipotle and Panda Express offer high-protein meals, but Chipotle gives you more flexibility to increase protein through extra meat and beans. At Panda Express, Grilled Teriyaki Chicken provides 33 grams of protein per serving, while Chipotle Chicken contains 32 grams.
            </p>
          </div>

          <p className="text-sm font-semibold text-foreground">Here&apos;s how some popular protein options compare:</p>

          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3.5 font-semibold text-foreground">Restaurant</th>
                  <th className="text-left p-3.5 font-semibold text-foreground">Protein Option</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">Calories</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">Protein</th>
                  <th className="text-center p-3.5 font-semibold text-foreground">Protein Efficiency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {proteinComparisonData.map((item, i) => (
                  <tr key={item.restaurant + item.item} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className="p-3.5 font-medium text-foreground">
                      {item.isPanda ? "🐼 Panda Express" : "🌯 Chipotle"}
                    </td>
                    <td className="p-3.5 font-semibold text-foreground">{item.item}</td>
                    <td className="p-3.5 text-center text-muted-foreground">{item.calories}</td>
                    <td className={`p-3.5 text-center font-bold ${item.isPanda ? "text-primary" : "text-blue-600"}`}>
                      {item.protein}
                    </td>
                    <td className="p-3.5 text-center text-xs font-mono text-muted-foreground">{item.density}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Subheading: Best for High Protein With Fewer Calories */}
          <div className="space-y-4 pt-4 border-t border-border/60">
            <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
              Best for High Protein With Fewer Calories
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-blue-500/20 bg-blue-500/5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-blue-600">
                  <Dumbbell className="h-5 w-5" />
                  <span>Chipotle Chicken: 17.8g per 100 cal</span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  Chipotle Chicken offers approximately 18 grams of protein per 100 calories, compared with 12 grams for Panda Express Grilled Teriyaki Chicken. This makes Chipotle Chicken more protein-efficient in this comparison.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <Flame className="h-5 w-5" />
                  <span>Panda Express Teriyaki: 33g per serving</span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  For larger protein goals, Chipotle also offers customizable double-protein meals. However, adding extra meat increases both protein and total calories.
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Panda Express remains a practical option, especially if you prefer chicken-based entrees with vegetables. Explore our{" "}
              <Link href="/guides/panda-express-high-protein-meals" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                high protein Panda Express meals
              </Link>{" "}
              for additional combinations.
            </p>

            <div className="p-4 rounded-xl bg-card border border-border/60 shadow-xs">
              <p className="text-sm md:text-base text-foreground font-medium">
                <strong>The bottom line:</strong> Chipotle Chicken provides more protein relative to calories, but the better choice depends on your complete order, calorie target, and overall nutrition needs.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Sodium, Fiber, Carbs, Fat */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Sodium, Fiber, Carbs, and Fat Compared
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Calories and protein aren&apos;t the only factors that matter when choosing between Panda Express and Chipotle. Sodium, fiber, carbohydrates, and fat also affect a meal&apos;s overall nutritional balance.
            </p>
          </div>

          <div className="grid gap-6">
            {/* Subheading: Less Sodium */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span>Which Restaurant Has Less Sodium?</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Neither restaurant is always lower in sodium. A Panda Express Bowl with Super Greens and Grilled Teriyaki Chicken contains <strong>840mg of sodium</strong>, while a Chipotle Chicken Salad with black beans, fajita vegetables, fresh tomato salsa, and salad greens contains <strong>1,235mg</strong>.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                At Chipotle, Fresh Tomato Salsa alone adds 550mg of sodium. Panda Express dishes can also be high in sodium, particularly when combined with certain sides and sauces. See our guide to{" "}
                <Link href="/blog/panda-express-high-sodium-foods-to-avoid-2026-complete-low-sodium-guide" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                  Panda Express high sodium foods
                </Link>{" "}
                for more details.
              </p>
            </div>

            {/* Subheading: More Fiber */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-600" />
                <span>Which Restaurant Offers More Fiber?</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Chipotle makes it easy to add fiber-rich ingredients like beans and vegetables. In our example meals, the <strong>Chipotle Salad provides 11g of fiber</strong>, compared with <strong>7g in the Panda Express Bowl</strong>.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Black beans alone provide 7g of fiber per standard Chipotle serving, making them a useful addition when fiber is a priority.
              </p>
            </div>

            {/* Subheading: Carbs, Sugar, and Fat */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Scale className="h-5 w-5 text-indigo-500" />
                <span>Carbs, Sugar, and Fat</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                The Chipotle Salad contains <strong>34g of carbs, 8.5g of fat, and 6g of sugar</strong>. The Panda Express Bowl has <strong>28g of carbs, 14g of fat, and 15g of sugar</strong>.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Both meals contain 3g of saturated fat. However, adding rice, noodles, cheese, dressing, or extra sauces can substantially change these totals.
              </p>
              <p className="text-sm text-foreground font-medium pt-1">
                Overall, the healthier choice depends on your ingredients and dietary needs, not simply the restaurant.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Diet Specific Guidance */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Is Chipotle Healthier Than Panda Express for Your Diet?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Chipotle may be a better choice for some dietary goals because you can customize individual ingredients, but Panda Express also offers lighter, protein-rich options. The healthier restaurant depends on whether you&apos;re focusing on weight loss, muscle building, carbs, heart health, or food restrictions.
            </p>
          </div>

          <div className="space-y-4">
            {/* For Weight Loss */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Scale className="h-5 w-5 text-primary" />
                <span>For Weight Loss</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Both restaurants can fit into a weight-loss plan. At Panda Express, choosing a lighter entree with Super Greens helps limit calories. At Chipotle, you can reduce calories by skipping rice, limiting cheese or sour cream, and choosing vegetables. Your total calorie intake and portions matter more than the restaurant itself.
              </p>
            </div>

            {/* For Muscle Building */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-blue-600" />
                <span>For Muscle Building</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Chipotle makes it easy to increase protein with extra chicken, steak, or beans. Panda Express offers protein-rich choices like Grilled Teriyaki Chicken. Both can support your protein needs, but remember to consider total calories, carbohydrates, and overall meal balance.
              </p>
            </div>

            {/* For Keto and Low-Carb Diets */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-500" />
                <span>For Keto and Low-Carb Diets</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Chipotle generally offers more flexibility for low-carb eating. You can build a Salad with chicken, lettuce, cheese, and guacamole while avoiding rice, beans, and tortillas. Panda Express has fewer low-carb combinations because many entrees contain sauces with added carbohydrates. Check our{" "}
                <Link href="/guides/panda-express-keto-options" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                  Panda Express Keto Options Guide
                </Link>{" "}
                for suitable choices.
              </p>
            </div>

            {/* For Heart-Healthy Eating */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500" />
                <span>For Heart-Healthy Eating</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Neither restaurant is automatically heart-healthier. Some meals contain substantial sodium or saturated fat. Chipotle lets you adjust toppings, while Panda Express offers vegetable sides and different protein choices. Compare sodium, saturated fat, and fiber before ordering, especially if you&apos;re following a heart-healthy eating plan.
              </p>
            </div>

            {/* For Gluten-Free and Other Dietary Restrictions */}
            <div className="p-5 rounded-xl border border-border/60 bg-muted/10 space-y-2">
              <h3 className="text-lg md:text-xl font-bold text-foreground calculator-font flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <span>For Gluten-Free and Other Dietary Restrictions</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Chipotle offers several options without wheat-based ingredients, including many Bowl and Salad combinations. However, its flour tortillas contain gluten, and cross-contact remains possible.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Panda Express uses shared cooking equipment and ingredients containing major allergens, including wheat and soy. If you have food allergies or celiac disease, review the{" "}
                <Link href="/panda-express-allergen-menu" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                  Panda Express Allergen Menu
                </Link>{" "}
                and each restaurant&apos;s official allergen guidance before ordering. Neither restaurant guarantees an allergen-free meal.
              </p>
            </div>
          </div>
        </div>

        {/* Section 6: Prices and Portion Sizes */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              Panda Express vs Chipotle Prices and Portion Sizes
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Panda Express and Chipotle have similar starting prices for some meals, but portion sizes, protein choices, and extras affect the final cost. Panda Express offers fixed meal formats, while Chipotle allows you to customize individual ingredients.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <DollarSign className="h-5 w-5 text-primary" />
                <span>🐼 Panda Express Meal Formats</span>
              </div>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• <strong>Bowl (1 side + 1 entree):</strong> ~$9.30</li>
                <li>• <strong>Plate (1 side + 2 entrees):</strong> ~$11.10</li>
                <li>• <strong>Bigger Plate (1 side + 3 entrees):</strong> ~$12.90</li>
              </ul>
              <p className="text-xs text-muted-foreground">
                Independent September 2026 pricing checks found fixed pricing tiers that offer outstanding caloric value and protein variety.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-blue-500/20 bg-blue-500/5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <span>🌯 Chipotle Custom Bowls</span>
              </div>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• <strong>Chicken Bowl:</strong> ~$9.00 – $12.00</li>
                <li>• <strong>Steak / Barbacoa Bowl:</strong> ~$10.50 – $13.50</li>
                <li>• <strong>Extras:</strong> Guacamole (+$2.50+), Queso (+$1.75+), Double Meat (+$3.50+)</li>
              </ul>
              <p className="text-xs text-muted-foreground">
                Base bowls offer ample ingredients, but premium additions quickly raise the final receipt total.
              </p>
            </div>
          </div>

          <div className="bg-muted/30 rounded-xl p-4 md:p-5 border border-border/60 space-y-2">
            <p className="text-sm md:text-base text-foreground font-medium leading-relaxed">
              <strong>Which offers better value?</strong> Panda Express may suit customers who want multiple entrees at a predictable starting price. Chipotle offers more control over ingredients and meal composition. However, larger portions are not necessarily healthier or lower in calories.
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              For a closer look at portions and calories, check our{" "}
              <Link href="/guides/panda-express-bowl-calories" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                Panda Express Bowl Calories Guide
              </Link>{" "}
              before ordering.
            </p>
            <p className="text-xs text-muted-foreground italic">
              Prices are illustrative U.S. examples, not nationwide fixed rates. Check your local restaurant for current prices, taxes, and delivery fees.
            </p>
          </div>
        </div>

        {/* Section 7: How to Build a Healthier Meal */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="border-b border-border/60 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
              How to Build a Healthier Meal at Either Restaurant
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
              Building a healthier meal at Chipotle or Panda Express starts with choosing ingredients that match your nutrition goals. Whether you want fewer calories, more protein, or less sodium, small changes can make a difference.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "Start With Protein",
                desc: "Choose chicken, steak, or another protein source that fits your needs. Compare calories and protein rather than focusing on portion size alone.",
              },
              {
                step: "2",
                title: "Add More Vegetables",
                desc: "At Chipotle, consider fajita vegetables and lettuce. At Panda Express, Super Greens adds vegetables without relying on rice or noodles.",
              },
              {
                step: "3",
                title: "Adjust Rice and Other Carbs",
                desc: "Choose portions that fit your calorie needs. Chipotle offers customizable rice and beans, while Panda Express offers different side combinations.",
              },
              {
                step: "4",
                title: "Watch Sauces and Toppings",
                desc: "Dressings, queso, sour cream, and sauces can increase calories, fat, or sodium. Check their nutrition before adding extras.",
              },
              {
                step: "5",
                title: "Check Your Complete Meal",
                desc: "Compare calories, protein, fiber, and sodium together. You can use our Panda Express Meal Builder to calculate your complete Panda Express order before visiting.",
                isBuilder: true,
              },
            ].map((tip) => (
              <div key={tip.step} className="flex gap-4 p-4 rounded-xl border border-border/60 bg-card items-start">
                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 text-sm">
                  {tip.step}
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-base text-foreground">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tip.desc}
                    {tip.isBuilder && (
                      <>
                        {" "}
                        Use our{" "}
                        <Link href="/meal-builder" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
                          Panda Express Meal Builder
                        </Link>{" "}
                        to customize and calculate order totals in real-time.
                      </>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 8: FAQs */}
        <GuideHomeStyleFaq items={faqs} />

        {/* Section 9: Methodology & Sources */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-foreground tracking-tight calculator-font">
            Nutrition Sources and Methodology
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            This Chipotle nutrition vs Panda Express comparison uses published nutrition information from{" "}
            <a
              href="https://www.chipotle.com/nutrition-calculator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 font-medium hover:opacity-80"
            >
              Chipotle
            </a>{" "}
            and{" "}
            <a
              href="https://www.pandaexpress.com/nutritioninformation"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 font-medium hover:opacity-80"
            >
              Panda Express
            </a>
            . We compare calories, protein, carbohydrates, fat, sodium, and fiber using listed standard serving sizes.
          </p>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Meal totals are calculated by adding the nutrition values of individual ingredients or menu items. Actual values may differ due to portion sizes, preparation methods, recipe changes, and regional availability. Chipotle comparisons also reference its published March 2025 nutrition chart, so some values may differ from its current menu.
          </p>
          <p className="text-sm text-muted-foreground">
            For more information about our research and verification process, visit our{" "}
            <Link href="/data-sources" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
              Data Sources and Methodology
            </Link>{" "}
            page.
          </p>
          <p className="text-xs text-muted-foreground italic pt-2 border-t border-border/60">
            This independent website is not affiliated with, sponsored by, or endorsed by Panda Express, Panda Restaurant Group, or Chipotle Mexican Grill.
          </p>
        </div>

        {/* Section 10: Final Verdict */}
        <div className="bg-gradient-to-br from-primary/10 via-card to-background rounded-2xl border-2 border-primary/30 shadow-soft p-6 md:p-8 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight calculator-font">
            Final Verdict: Panda Express or Chipotle: Which Is Healthier?
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Neither Chipotle nor Panda Express is always the healthier choice. Chipotle offers more flexibility to customize meals with beans, vegetables, and protein, while Panda Express provides lighter individual entrees and convenient meal combinations.
          </p>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            If you prioritize fiber and ingredient customization, Chipotle may suit your needs. Panda Express can also work well for calorie-conscious eating when you choose lighter entrees and sides. At either restaurant, sodium, sauces, toppings, and portion sizes can significantly affect nutrition.
          </p>
          <p className="text-sm md:text-base text-foreground font-medium leading-relaxed">
            Ultimately, comparing complete meals matters more than choosing a restaurant based on its reputation. Before ordering, use our{" "}
            <Link href="/" className="font-semibold text-primary underline underline-offset-2 hover:opacity-80">
              Panda Express Nutrition Calculator
            </Link>{" "}
            to check calories, protein, carbs, and fat and find a combination that fits your goals.
          </p>
        </div>

        {/* Related Guides Grid */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-4 calculator-font">Related nutrition guides & tools</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Panda Express Items" },
              { href: "/guides/panda-express-high-protein-meals", label: "High Protein Panda Express Meals" },
              { href: "/guides/panda-express-keto-options", label: "Panda Express Keto Options Guide" },
              { href: "/guides/panda-express-bowl-calories", label: "Panda Express Bowl Calories Guide" },
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Panda Express Options" },
              { href: "/panda-express-allergen-menu", label: "Panda Express Allergen Menu" },
              { href: "/meal-builder", label: "Interactive Meal Builder" },
              { href: "/panda-express-menu", label: "Panda Express Menu Nutrition" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 text-sm text-primary hover:underline group p-2 rounded-lg hover:bg-primary/5 transition-colors"
              >
                <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center px-2">
          Panda Express data sourced from official Panda Express nutrition disclosures. Chipotle data sourced from Chipotle&apos;s official nutrition information. Updated 2026. Not affiliated with Panda Restaurant Group, Inc. or Chipotle Mexican Grill, Inc.
        </p>
      </GuidePageShell>
    </>
  );
}