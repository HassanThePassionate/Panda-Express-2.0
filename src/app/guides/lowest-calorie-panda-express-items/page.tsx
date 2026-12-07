import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";
import {
  Utensils,
  Leaf,
  Scale,
  Flame,
  CheckCircle2,
  AlertCircle,
  Layers,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Lowest Calorie Panda Express Items in 2026 (Meals Under 400 Calories)",
    description:
      "Looking for the lowest calorie Panda Express items? Broccoli Beef has just 150 calories per serving. See low-calorie entrees, sides, and meal combinations under 400 calories.",
    keywords:
      "lowest calorie panda express, panda express low calorie options, panda express meals under 400 calories, panda express under 400 calories, lowest calorie panda express entrees, panda express low calorie sides, panda express diet food 2026",
    canonicalPath: "/guides/lowest-calorie-panda-express-items",
    ogImage: `${BASE_URL}/lowest-calorie-panda-express-items-2026-guide.png`,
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
      name: "Lowest Calorie Panda Express Items",
      item: `${BASE_URL}/guides/lowest-calorie-panda-express-items`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Lowest Calorie Panda Express Items in 2026 (Meals Under 400 Calories)",
  description:
    "Looking for the lowest calorie Panda Express items? Broccoli Beef has just 150 calories per standard entree serving. See low-calorie entrees, sides, and meal combinations under 400 calories.",
  url: `${BASE_URL}/guides/lowest-calorie-panda-express-items`,
  dateModified: new Date(PAGE_LAST_UPDATED.lowestCalorieGuide).toISOString(),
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
    question: "What is the lowest calorie item at Panda Express?",
    answer:
      "Super Greens is one of the lowest calorie options at Panda Express. Its smaller 3.5 oz entree portion contains just 45 calories, while a full 10 oz side has 180 calories. Among meat entrees, Mushroom Chicken is a lighter choice at 180 calories per serving.",
  },
  {
    question: "Which Panda Express entrees are under 200 calories?",
    answer:
      "Mushroom Chicken has 180 calories, and Broccoli Beef contains 190 calories per standard serving. Both are practical options for a lower-calorie order. Remember that these values cover individual entrees only, not the rice, noodles, vegetables, or sauces added to a complete meal.",
  },
  {
    question: "Can you get a Panda Express meal under 400 calories?",
    answer:
      "Yes. Pairing Super Greens with Mushroom Chicken gives you a 360-calorie Bowl. Broccoli Beef with Super Greens totals 370 calories, while String Bean Chicken Breast with Super Greens contains 390 calories. These totals use standard servings and exclude extra sauces, appetizers, and drinks.",
  },
  {
    question: "What is the lowest calorie Panda Express Bowl?",
    answer:
      "A Bowl with Super Greens and Mushroom Chicken contains 360 calories, making it one of the lowest-calorie combinations with a meat entree. Your total may differ if you choose another entree, add sauce, or change portion sizes. Menu availability may also vary by location.",
  },
  {
    question: "Is Panda Express Broccoli Beef low in calories?",
    answer:
      "Yes. Broccoli Beef contains 190 calories and 17 grams of protein per standard serving. It includes beef and broccoli, making it a relatively light meat entree. However, it also contains sodium, and adding rice, noodles, or sauce increases the meal's total calories.",
  },
  {
    question: "Are Super Greens lower in calories than rice or noodles?",
    answer:
      "Yes. A standard 10 oz serving of Super Greens contains 180 calories, compared with 520 calories for Chow Mein, 570 for White Steamed Rice, and 610 for Fried Rice. Choosing Super Greens can substantially reduce your meal's total calories while adding vegetables and fiber.",
  },
  {
    question: "Do sauces count toward Panda Express meal calories?",
    answer:
      "Yes. Sauces can add calories, sugar, and sodium to your meal. Even a lighter entree may exceed your calorie target if you add several sauce packets or other extras. Check the nutrition information for each sauce and include the amount you actually use when calculating your total.",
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

const lowCalEntrees = [
  { name: "Super Greens (Entree)", serving: "7 oz", calories: 90, protein: "6g", carbs: "10g", fat: "3g", id: "super-greens-entree" },
  { name: "Broccoli Beef", serving: "5.44 oz", calories: 150, protein: "15g", carbs: "12g", fat: "6g", id: "broccoli-beef" },
  { name: "Black Pepper Sirloin Steak", serving: "5.1 oz", calories: 180, protein: "19g", carbs: "12g", fat: "6g", id: "black-pepper-sirloin-steak" },
  { name: "Potato Chicken", serving: "5.2 oz", calories: 190, protein: "8g", carbs: "18g", fat: "10g", id: "potato-chicken" },
  { name: "Steamed Ginger Fish", serving: "6 oz", calories: 200, protein: "15g", carbs: "8g", fat: "12g", id: "steamed-ginger-fish" },
  { name: "String Bean Chicken Breast", serving: "5.6 oz", calories: 210, protein: "12g", carbs: "13g", fat: "12g", id: "string-bean-chicken-breast" },
  { name: "Mushroom Chicken", serving: "5.7 oz", calories: 220, protein: "13g", carbs: "10g", fat: "14g", id: "mushroom-chicken" },
  { name: "Grilled Teriyaki Chicken", serving: "6 oz", calories: 275, protein: "33g", carbs: "14g", fat: "10g", id: "grilled-teriyaki-chicken" },
  { name: "Black Pepper Chicken", serving: "6.3 oz", calories: 280, protein: "13g", carbs: "15g", fat: "19g", id: "black-pepper-chicken" },
  { name: "Kung Pao Chicken", serving: "6.73 oz", calories: 320, protein: "17g", carbs: "15g", fat: "21g", id: "kung-pao-chicken" },
];

const lowCalSides = [
  { name: "Super Greens", serving: "10 oz", calories: 180, protein: "8g", carbs: "17g", fat: "9g", id: "super-greens" },
  { name: "Chow Mein", serving: "12 oz", calories: 520, protein: "14g", carbs: "89g", fat: "12g", id: "chow-mein" },
  { name: "White Steamed Rice", serving: "12 oz", calories: 570, protein: "11g", carbs: "129g", fat: "0g", id: "white-steamed-rice" },
  { name: "Fried Rice", serving: "12 oz", calories: 610, protein: "15g", carbs: "109g", fat: "13g", id: "fried-rice" },
];

const mealsUnder400 = [
  {
    side: "Super Greens",
    sideId: "super-greens",
    entree: "Mushroom Chicken",
    entreeId: "mushroom-chicken",
    calories: "360 cal",
    protein: "21g",
  },
  {
    side: "Super Greens",
    sideId: "super-greens",
    entree: "Broccoli Beef",
    entreeId: "broccoli-beef",
    calories: "370 cal",
    protein: "25g",
  },
  {
    side: "Super Greens",
    sideId: "super-greens",
    entree: "String Bean Chicken Breast",
    entreeId: "string-bean-chicken-breast",
    calories: "390 cal",
    protein: "23g",
  },
];

export default function LowestCaloriePandaExpressPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <GuidePageShell
        variant="lowest-calorie"
        heroBadgeLabel="Low Calorie Guide"
        title="Lowest Calorie Panda Express Items in 2026 (Meals Under 400 Calories)"
        subtitle="Ranked entrees and sides, light meal combos under 400 calories, and smart ordering tips."
        heroImageSrc="/lowest-calorie-panda-express-items-2026-guide.png"
        heroImageAlt="Lowest calorie Panda Express items and meals under 400 calories guide"
        currentPath="/guides/lowest-calorie-panda-express-items"
      >
        {/* Intro Highlight Box */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              Looking for the lowest calorie Panda Express items? <strong>Broccoli Beef has just 150 calories</strong> per standard entree serving, followed by <strong>String Bean Chicken Breast at 210 calories</strong> and <strong>Mushroom Chicken at 220 calories</strong>. For a lighter side, <strong>Super Greens contains 130 calories</strong> per full serving. Pairing it with Broccoli Beef gives you a <strong>280-calorie Bowl</strong> before extra sauces or drinks.
            </p>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            This guide covers low-calorie entrees, sides, and meal combinations under 400 calories, along with simple tips for making smarter choices without sacrificing your favorite foods. You can also use our{" "}
            <Link href="/" className="text-primary font-semibold hover:underline">
              Panda Express nutrition calculator
            </Link>{" "}
            to compare calories, protein, carbs, and fat before placing your order.
          </p>
        </div>

        {/* Section 1: Entrees Ranked */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-5">
          <div>
            <h2 id="entrees-ranked" className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">
              Lowest Calorie Panda Express Entrees Ranked
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Broccoli Beef is one of the lowest calorie Panda Express meat entrees, with 150 calories per standard serving. Other lighter choices include Black Pepper Sirloin Steak (180 calories), String Bean Chicken Breast (210 calories), and Mushroom Chicken (220 calories). Panda Express also lists a smaller Super Greens entree portion at just 90 calories.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The table below compares low-calorie Panda Express entrees by serving size, protein, carbohydrates, and fat to help you choose an option that fits your needs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Serving</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Fat</th>
                </tr>
              </thead>
              <tbody>
                {lowCalEntrees.map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center text-muted-foreground">{item.serving}</td>
                    <td className="p-3 text-center font-bold text-foreground">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}</td>
                    <td className="p-3 text-center">{item.carbs}</td>
                    <td className="p-3 text-center">{item.fat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 pt-2 text-muted-foreground leading-relaxed">
            <p>
              For a lower-calorie meat option, Broccoli Beef is a practical choice. If protein matters more, Grilled Teriyaki Chicken provides 33 grams of protein for 275 calories. However, calories alone do not determine how healthy a dish is. Sodium, protein, vegetables, and serving sizes also matter.
            </p>
            <p>
              These figures cover individual entrees, not complete meals. Some dishes are regional or available only at select locations. Adding rice, noodles, sauces, or drinks can increase your total calories.
            </p>
          </div>
        </div>

        {/* Section 2: Sides Ranked */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-5">
          <div>
            <h2 id="sides-ranked" className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">
              Lowest Calorie Panda Express Sides Ranked
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Super Greens is the lowest calorie Panda Express side, with 180 calories per standard 10 oz serving. It contains broccoli, kale, and cabbage, making it a lighter alternative to rice or noodles. Chow Mein has 520 calories, while White Steamed Rice and Fried Rice contain 570 and 610 calories, respectively.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Here is how the main Panda Express sides compare:
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Side</th>
                  <th className="text-center p-3 font-semibold">Serving</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Fat</th>
                </tr>
              </thead>
              <tbody>
                {lowCalSides.map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center text-muted-foreground">{item.serving}</td>
                    <td className="p-3 text-center font-bold text-foreground">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}</td>
                    <td className="p-3 text-center">{item.carbs}</td>
                    <td className="p-3 text-center">{item.fat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 pt-2 text-muted-foreground leading-relaxed">
            <p>
              Super Greens is a practical choice when you want to limit calories while adding vegetables and fiber to your meal. White Steamed Rice contains no fat, but it has significantly more calories and carbohydrates. Chow Mein and Fried Rice are also higher-calorie options.
            </p>
            <p>
              You can also choose a half-and-half base to combine Super Greens with rice or noodles. This gives you more flexibility, but the total calories depend on the portions selected. For an accurate estimate, count each portion separately rather than using the full-serving values shown above.
            </p>
            <div className="bg-muted/40 rounded-xl p-4 text-xs text-muted-foreground border border-border/50">
              <strong>Note:</strong> Nutrition values reflect listed standard portions. Smaller servings, extra sauces, and actual restaurant portions may change your total.
            </div>
          </div>
        </div>

        {/* Section 3: Meals Under 400 Calories */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div>
            <h2 id="meals-under-400" className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">
              Best Panda Express Meals Under 400 Calories
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              You can build a Panda Express Bowl for under 400 calories by pairing Super Greens with a lighter entree. A standard serving of{" "}
              <Link href="/item/super-greens" className="text-primary hover:underline font-medium">
                Super Greens
              </Link>{" "}
              contains 180 calories, making it a useful base for a lower-calorie meal.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Here are three Panda Express meal combinations that stay below 400 calories, based on listed standard servings.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Meal Combination</th>
                  <th className="text-center p-3 font-semibold">Total Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                </tr>
              </thead>
              <tbody>
                {mealsUnder400.map((item, i) => (
                  <tr key={item.entreeId} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3 font-medium">
                      <Link href={`/item/${item.sideId}`} className="text-foreground hover:text-primary">
                        {item.side}
                      </Link>{" "}
                      +{" "}
                      <Link href={`/item/${item.entreeId}`} className="text-primary hover:underline">
                        {item.entree}
                      </Link>
                    </td>
                    <td className="p-3 text-center font-bold text-primary">{item.calories}</td>
                    <td className="p-3 text-center font-medium">{item.protein}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 mb-2">
                  Lowest Calorie Choice
                </span>
                <h3 className="text-base font-bold text-foreground mb-2 calculator-font">
                  1. Lowest Calorie Choice: Mushroom Chicken Bowl
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  At 360 calories, this combination provides 21 grams of protein and includes vegetables from Super Greens and Mushroom Chicken. It is a practical option when keeping your meal under 400 calories is your main priority.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center text-sm font-bold">
                <span className="text-muted-foreground">Total:</span>
                <span className="text-foreground">360 cal · 21g protein</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/15 text-blue-700 dark:text-blue-400 mb-2">
                  Balanced Choice
                </span>
                <h3 className="text-base font-bold text-foreground mb-2 calculator-font">
                  2. Balanced Choice: Broccoli Beef Bowl
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This 370-calorie meal provides 25 grams of protein. Broccoli Beef combines beef and vegetables, while Super Greens adds more fiber and volume. It offers a good balance of calories and protein among these three combinations.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center text-sm font-bold">
                <span className="text-muted-foreground">Total:</span>
                <span className="text-foreground">370 cal · 25g protein</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 mb-2">
                  Chicken Option
                </span>
                <h3 className="text-base font-bold text-foreground mb-2 calculator-font">
                  3. Chicken Option: String Bean Chicken Bowl
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  At 390 calories, this Bowl provides 23 grams of protein. It combines chicken breast, green beans, and a vegetable base, making it another option for people who prefer chicken.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 flex justify-between items-center text-sm font-bold">
                <span className="text-muted-foreground">Total:</span>
                <span className="text-foreground">390 cal · 23g protein</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-xl border border-primary/20 p-4 text-sm text-muted-foreground flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Remember:</strong> These totals exclude additional sauces, appetizers, and drinks. Menu recipes and actual portions can also vary by location. Before ordering, use our{" "}
              <Link href="/meal-builder" className="text-primary font-semibold hover:underline">
                Panda Express Meal Builder
              </Link>{" "}
              to compare combinations and check the listed nutrition values.
            </p>
          </div>
        </div>

        {/* Section 4: Which Meal Is Best For Your Goals? */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div>
            <h2 id="best-meal-for-goals" className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">
              Which Low Calorie Panda Express Meal Is Best for Your Goals?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The best low calorie Panda Express meal depends on your goals. Some options help you keep calories lower, while others provide more protein or vegetables. Here is how to choose a meal that fits your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-border/60 p-5 bg-card space-y-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground calculator-font">
                For Fewer Calories
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Choose Mushroom Chicken with Super Greens if your priority is keeping the meal under 400 calories. This combination includes chicken, mushrooms, and vegetables without adding a high-calorie rice or noodle base.
              </p>
            </div>

            <div className="rounded-xl border border-border/60 p-5 bg-card space-y-3">
              <div className="h-9 w-9 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground calculator-font">
                For More Protein
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Broccoli Beef with Super Greens offers a balance of protein and calories. If your main goal is maximizing protein rather than staying under 400 calories, Grilled Teriyaki Chicken is worth considering. Explore our{" "}
                <Link href="/guides/panda-express-high-protein-meals" className="text-primary font-semibold hover:underline">
                  high protein Panda Express meals
                </Link>{" "}
                for more options.
              </p>
            </div>

            <div className="rounded-xl border border-border/60 p-5 bg-card space-y-3">
              <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground calculator-font">
                For More Vegetables
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                String Bean Chicken Breast with Super Greens combines chicken, green beans, broccoli, kale, and cabbage. It is a practical choice when you want vegetables alongside your protein.
              </p>
            </div>
          </div>

          <div className="bg-muted/40 rounded-xl p-4 text-sm text-muted-foreground border border-border/50">
            <strong>Keep in mind:</strong> A lower-calorie meal is not automatically the healthiest choice. Consider sodium, fiber, protein, portion size, and your overall daily calorie needs before ordering.
          </div>
        </div>

        {/* Section 5: How to Order Low Calorie */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div>
            <h2 id="how-to-order-low-calorie" className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">
              How to Order Low Calorie at Panda Express
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ordering a low calorie meal at Panda Express is easier when you pay attention to portion sizes, sides, sauces, and drinks. A few simple choices can help you enjoy your favorite dishes without going over your calorie budget.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-border/60 p-4 sm:p-5 bg-card flex gap-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                1
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground calculator-font">
                  Start With a Lighter Entree
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Choose vegetable-based or lean-protein options such as Broccoli Beef, Mushroom Chicken, or String Bean Chicken Breast. Compare their calories and protein before deciding rather than assuming every chicken dish is low in calories.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 p-4 sm:p-5 bg-card flex gap-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                2
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground calculator-font">
                  Choose Your Side Carefully
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Super Greens is generally a lower-calorie choice than Fried Rice, Chow Mein, or White Steamed Rice. If you prefer rice or noodles, consider a half-and-half side with Super Greens and check the combined calories.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 p-4 sm:p-5 bg-card flex gap-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                3
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground calculator-font">
                  Watch Sauces and Extras
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Extra sauces can increase calories, sugar, and sodium. For example,{" "}
                  <Link href="/item/teriyaki-sauce" className="text-primary hover:underline font-medium">
                    Teriyaki Sauce
                  </Link>{" "}
                  adds calories beyond the entree itself. Skip unnecessary sauce packets or ask whether sauce can be served separately.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 p-4 sm:p-5 bg-card flex gap-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                4
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground calculator-font">
                  Avoid Calories From Sugary Drinks
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Water or unsweetened tea can help keep your meal lighter. Regular soda, lemonade, and sweetened drinks add calories without providing the same nutrients as a meal.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 p-4 sm:p-5 bg-card flex gap-4">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                5
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground calculator-font">
                  Check the Complete Meal
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A low-calorie entree does not always mean a low-calorie meal. Add up your entree, side, sauces, and drink before ordering. Also consider protein, fiber, and sodium to make a more balanced choice.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            For more practical meal-planning advice, explore our{" "}
            <Link href="/guides/healthy-ordering-guide" className="text-primary font-semibold hover:underline">
              Healthy Ordering Guide
            </Link>
            .
          </p>
        </div>

        {/* Section 6: Entree vs Bowl vs Plate */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-2 text-primary font-semibold text-sm">
            <Layers className="h-4 w-4" />
            <span>Portion Breakdown</span>
          </div>
          <h2 id="entree-vs-bowl-vs-plate" className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
            Low Calorie Entree vs Bowl vs Plate: What Changes?
          </h2>
          <div className="space-y-3 text-muted-foreground leading-relaxed">
            <p>
              The difference between a Panda Express entree, Bowl, and Plate comes down to portion combinations. An individual entree contains one dish, a Bowl includes one side and one entree, while a Plate includes one side and two entrees. A Bigger Plate comes with three entrees and one side.
            </p>
            <p>
              If you&apos;re trying to stay under 400 calories, a Bowl with Super Greens and a lighter entree is generally a better starting point than a Plate. Adding another entree increases the total calories, even when you choose lower-calorie dishes.
            </p>
            <p>
              Remember that rice, noodles, sauces, and drinks also count toward your meal&apos;s calorie total. For detailed comparisons and meal combinations, check our{" "}
              <Link href="/guides/panda-express-bowl-calories" className="text-primary font-semibold hover:underline">
                Panda Express Bowl Calories Guide
              </Link>{" "}
              before ordering.
            </p>
          </div>
        </div>

        {/* Section 7: FAQs */}
        <GuideHomeStyleFaq items={faqs} />

        {/* Section 8: Nutrition Sources and Serving Size Notes */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <h2 id="nutrition-sources" className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Nutrition Sources and Serving Size Notes
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Nutrition information in this guide references{" "}
              <a
                href="https://www.pandaexpress.com/nutritioninformation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1 font-medium"
              >
                Panda Express&apos;s official nutrition disclosures
                <ExternalLink className="h-3 w-3" />
              </a>
              . Calories and macros are based on listed standard serving sizes, which may differ between individual entrees, full sides, and smaller Cub Meal portions.
            </p>
            <p>
              Actual nutrition can vary due to preparation methods, ingredient differences, portion sizes, and regional menu availability. Extra sauces, drinks, and appetizers also affect meal totals.
            </p>
            <p>
              We recommend checking the latest official information before ordering. Learn more about how we review nutrition information on our{" "}
              <Link href="/data-sources" className="text-primary hover:underline font-medium">
                Data Sources and Methodology
              </Link>{" "}
              page.
            </p>
            <p className="text-xs pt-1 border-t border-border/40 text-muted-foreground/80">
              This is an independent resource and is not affiliated with Panda Express or Panda Restaurant Group, Inc.
            </p>
          </div>
        </div>

        {/* Section 9: Plan Your Next Low Calorie Panda Express Meal */}
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-6 md:p-8 space-y-4">
          <h2 id="plan-next-meal" className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
            Plan Your Next Low Calorie Panda Express Meal
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Eating fewer calories at Panda Express doesn&apos;t mean you have to give up your favorite dishes. Start with a lighter entree, choose your side carefully, and account for sauces and drinks. Comparing portion sizes and nutrition facts can help you find a meal that fits your calorie goals.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Before ordering, use our free{" "}
            <Link href="/" className="text-primary font-bold hover:underline">
              Panda Express Nutrition Calculator
            </Link>{" "}
            to build your meal and check calories, protein, carbs, and fat.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition shadow-sm"
            >
              Open Nutrition Calculator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Section 10: Related Panda Express Nutrition Guides */}
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
          <h2 id="related-guides" className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Related Panda Express Nutrition Guides
          </h2>
          <p className="text-sm text-muted-foreground">
            Want to explore more menu options? These resources can help you make informed choices:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <Link
              href="/panda-express-menu"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                Panda Express Menu and Calories
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Browse menu items and compare their nutrition information.
              </span>
            </Link>
            <Link
              href="/panda-express-allergen-menu"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                Panda Express Allergen Menu
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Check listed allergens and ingredient-related information before ordering.
              </span>
            </Link>
            <Link
              href="/guides/panda-express-bowl-calories"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                Panda Express Bowl Calories Guide
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Explore every bowl, plate, and bigger plate combination compared.
              </span>
            </Link>
            <Link
              href="/guides/panda-express-high-protein-meals"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                High Protein Panda Express Meals
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Find the highest protein entrees and muscle-building combos.
              </span>
            </Link>
            <Link
              href="/guides/healthy-ordering-guide"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                Healthy Ordering Guide
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Tips and strategies for balanced eating at Panda Express.
              </span>
            </Link>
            <Link
              href="/guides/panda-express-keto-options"
              className="p-3.5 rounded-xl border border-border/60 hover:border-primary/50 hover:bg-muted/30 transition group flex flex-col"
            >
              <span className="font-semibold text-primary group-hover:underline text-sm">
                Panda Express Keto Options
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Lowest carbohydrate choices and keto-friendly meal builds.
              </span>
            </Link>
          </div>
        </div>

        <PopularLinks links={LINK_SETS.lowCalGuide} />
      </GuidePageShell>
    </>
  );
}