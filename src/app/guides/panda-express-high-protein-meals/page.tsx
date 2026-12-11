import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

const canonicalPath = "/guides/panda-express-high-protein-meals";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express High Protein Meals: 46g Protein for 460 Calories (2026)",
    description:
      "Get 46g protein for 460 calories at Panda Express. Compare every high protein entree, starting with Grilled Teriyaki Chicken at 38g protein and 280 calories.",
    keywords:
      "Panda Express high protein meals, highest protein Panda Express entree, high protein low calorie Panda Express, Panda Express protein and calories, Panda Express meal combinations",
    canonicalPath,
    ogImage: `${BASE_URL}/panda-express-high-protein-meals-2026-guide.png`,
  });
}

const proteinItems = [
  { name: "Grilled Teriyaki Chicken", serving: "6.1 oz", protein: 38, calories: 280, ratio: "13.6" },
  { name: "Kung Pao Chicken", serving: "6.7 oz", protein: 20, calories: 270, ratio: "7.4" },
  { name: "Orange Chicken", serving: "6.2 oz", protein: 19, calories: 560, ratio: "3.4" },
  { name: "Broccoli Beef", serving: "6.3 oz", protein: 17, calories: 190, ratio: "8.9" },
  { name: "Black Pepper Sirloin Steak", serving: "5.9 oz", protein: 17, calories: 200, ratio: "8.5" },
  { name: "Honey Sesame Chicken Breast", serving: "6.2 oz", protein: 16, calories: 420, ratio: "3.8" },
  { name: "String Bean Chicken Breast", serving: "5.6 oz", protein: 15, calories: 210, ratio: "7.1" },
  { name: "Beijing Beef", serving: "5.6 oz", protein: 14, calories: 480, ratio: "2.9" },
  { name: "Mushroom Chicken", serving: "5.7 oz", protein: 13, calories: 180, ratio: "7.2" },
  { name: "Honey Walnut Shrimp", serving: "4.4 oz", protein: 13, calories: 340, ratio: "3.8" },
] as const;

const mealCombinations = [
  { meal: "Grilled Teriyaki Chicken + Super Greens", protein: "46g", calories: "460", carbs: "30g" },
  { meal: "Double Grilled Teriyaki Chicken + Super Greens", protein: "84g", calories: "740", carbs: "43g" },
  { meal: "Grilled Teriyaki Chicken + White Steamed Rice", protein: "49g", calories: "850", carbs: "142g" },
  { meal: "Grilled Teriyaki Chicken + Broccoli Beef + Super Greens", protein: "63g", calories: "650", carbs: "44g" },
] as const;

const faqs = [
  {
    question: "What Is the Highest Protein Entrée at Panda Express?",
    answer:
      "Grilled Teriyaki Chicken has the most protein among the entrées in Panda Express’s published nutrition table, with 38g protein and 280 calories per 6.1 oz serving. These figures exclude sides and additional sauces.",
  },
  {
    question: "Can I Order a Panda Express Meal With Over 40g Protein?",
    answer:
      "Yes. One listed serving of Grilled Teriyaki Chicken with a full Super Greens side provides approximately 46g protein and 460 calories. Actual totals depend on the portions served.",
  },
  {
    question: "How Much Protein Does Panda Express Orange Chicken Have?",
    answer:
      "Original Orange Chicken contains 19g protein and 560 calories per listed 6.2 oz serving. It provides less protein and more calories than Grilled Teriyaki Chicken.",
  },
  {
    question: "Should I Order Double Chicken for Muscle Building?",
    answer:
      "Double chicken increases the meal’s protein, but whether you need it depends on your overall food intake and training needs. Choose a portion that fits your daily plan rather than assuming the largest order is necessary.",
  },
  {
    question: "Is a High Protein Panda Express Meal Automatically Healthy?",
    answer:
      "No. Protein is one part of a meal’s nutrition. Also consider calories, sodium, saturated fat, fiber, and portion size. Our healthy ordering guide explains how to compare those factors.",
  },
] as const;

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
    {
      "@type": "ListItem",
      position: 3,
      name: "High Protein Panda Express Meals",
      item: `${BASE_URL}${canonicalPath}`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function HighProteinPandaExpressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="high-protein"
        heroBadgeLabel="High Protein Guide"
        title="Panda Express High Protein Meals: 46g Protein for 460 Calories (2026)"
        subtitle="One Bowl can deliver 46g protein for 460 calories. Compare the entrees and meal combinations before you order."
        heroImageSrc="/panda-express-high-protein-meals-2026-guide.png"
        heroImageAlt="High-protein meal options at Panda Express"
        currentPath={canonicalPath}
        lastUpdated="2026-12-11"
      >
        <p className="text-muted-foreground leading-relaxed">
          Choosing a protein-rich meal at Panda Express starts with the entrée, but your side and extra sauces also
          affect the final nutrition totals. This guide compares protein per serving, calories, and practical meal
          combinations to help you choose an order that fits your preferences. For a customized combination, use our{" "}
          <Link href="/meal-builder" className="font-semibold text-primary hover:underline">
            Panda Express meal builder
          </Link>{" "}
          to compare entrées and sides before ordering. For the full nutrition breakdown, read our{" "}
          <Link href="/blog/grilled-teriyaki-chicken-panda-express-calories-protein-and-complete-guide-2026" className="font-semibold text-primary hover:underline">
            Grilled Teriyaki Chicken guide
          </Link>{" "}
          and compare starting prices in our{" "}
          <Link href="/blog/panda-express-menu-with-prices-2026" className="font-semibold text-primary hover:underline">
            Panda Express menu with prices guide
          </Link>
          .
        </p>

        <div className="rounded-xl border border-border/60 bg-primary/5 p-5">
          <p className="leading-relaxed">
            Grilled Teriyaki Chicken has the most protein among the entrées listed in Panda Express’s official
            nutrition table: <strong>38g protein and 280 calories per 6.1 oz serving</strong>. It is a useful starting
            point for high protein, low calorie meals. Those numbers cover the chicken serving alone; sides and
            additional sauces increase your meal totals.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Nutrition figures reflect{" "}
            <a
              href="https://www.pandaexpress.com/nutritioninformation"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Panda Express’s published information
            </a>
            , checked October 7, 2026. Actual portions and preparation can vary.
          </p>
        </div>

        <section aria-labelledby="protein-ranking">
          <h2 id="protein-ranking" className="text-2xl font-bold">
            Panda Express Entrées Ranked by Protein
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Grilled Teriyaki Chicken leads this comparison with 38g protein per listed serving. Kung Pao Chicken comes
            next at 20g, followed by Orange Chicken at 19g. Protein totals alone do not show how many calories come
            with each option.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full min-w-[620px] text-sm">
              <caption className="sr-only">Panda Express entrées ranked by protein per serving</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="p-3 text-left font-semibold">Entrée</th>
                  <th scope="col" className="p-3 text-center font-semibold">Serving</th>
                  <th scope="col" className="p-3 text-center font-semibold">Protein</th>
                  <th scope="col" className="p-3 text-center font-semibold">Calories</th>
                  <th scope="col" className="p-3 text-center font-semibold">Protein per 100 calories</th>
                </tr>
              </thead>
              <tbody>
                {proteinItems.map((item, index) => (
                  <tr key={item.name} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <th scope="row" className="p-3 text-left font-medium">{item.name}</th>
                    <td className="p-3 text-center">{item.serving}</td>
                    <td className="p-3 text-center font-semibold">{item.protein}g</td>
                    <td className="p-3 text-center">{item.calories}</td>
                    <td className="p-3 text-center">{item.ratio}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Figures cover one listed entrée serving, excluding sides, drinks, and additional sauces. Availability and
            actual portions may vary.
          </p>
        </section>

        <section aria-labelledby="protein-efficiency">
          <h2 id="protein-efficiency" className="text-2xl font-bold">
            Which Entrées Offer More Protein for Fewer Calories?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Grilled Teriyaki Chicken provides approximately 13.6g protein per 100 calories—the highest ratio in this
            comparison. Broccoli Beef and Black Pepper Sirloin Steak also offer more protein per calorie than Orange
            Chicken or Beijing Beef.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This ratio is calculated by dividing protein grams by calories and multiplying by 100. It helps compare
            protein efficiency, but it does not account for sodium, fiber, saturated fat, or the overall balance of
            your meal. If keeping calories lower is your priority, compare your entrée with the sides in our{" "}
            <Link href="/guides/lowest-calorie-panda-express-items" className="font-semibold text-primary hover:underline">
              lowest-calorie Panda Express guide
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="high-protein-meal-combinations">
          <h2 id="high-protein-meal-combinations" className="text-2xl font-bold">
            Best High Protein Panda Express Meal Combinations
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Your side can change a meal’s calories considerably. These combinations use the standard serving sizes in
            Panda Express’s published nutrition table, with no drinks or additional sauce servings included.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full min-w-[560px] text-sm">
              <caption className="sr-only">Estimated nutrition for high-protein Panda Express meal combinations</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="p-3 text-left font-semibold">Meal combination</th>
                  <th scope="col" className="p-3 text-center font-semibold">Protein</th>
                  <th scope="col" className="p-3 text-center font-semibold">Calories</th>
                  <th scope="col" className="p-3 text-center font-semibold">Carbs</th>
                </tr>
              </thead>
              <tbody>
                {mealCombinations.map((meal, index) => (
                  <tr key={meal.meal} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <th scope="row" className="p-3 text-left font-medium">{meal.meal}</th>
                    <td className="p-3 text-center">{meal.protein}</td>
                    <td className="p-3 text-center">{meal.calories}</td>
                    <td className="p-3 text-center">{meal.carbs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Each chicken portion is 6.1 oz, Broccoli Beef is 6.3 oz, Super Greens is a 10 oz side, and White Steamed
            Rice is a 12 oz side. Totals are calculated estimates; restaurant portions may differ.
          </p>
        </section>

        <section aria-labelledby="meal-under-500">
          <h2 id="meal-under-500" className="text-2xl font-bold">
            A High Protein Meal Under 500 Calories
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Grilled Teriyaki Chicken with{" "}
            <Link href="/item/super-greens" className="font-semibold text-primary hover:underline">
              Super Greens
            </Link>{" "}
            provides an estimated 46g protein at 460 calories. The vegetable side also contributes 8g fiber.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This combination offers the most protein per calorie among the four meals above. However, its estimated
            1,270mg sodium is worth considering alongside the rest of your day’s food.
          </p>
        </section>

        <section aria-labelledby="larger-order">
          <h2 id="larger-order" className="text-2xl font-bold">
            A Larger Order With More Protein
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Double Grilled Teriyaki Chicken with Super Greens provides approximately 84g protein at 740 calories. It
            suits someone looking for a larger order, although you do not need to choose the highest-protein meal
            every time.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Use our{" "}
            <Link href="/protein-intake-calculator" className="font-semibold text-primary hover:underline">
              protein intake calculator
            </Link>{" "}
            for an estimated daily target, then choose a portion that fits your appetite and other meals.
          </p>
        </section>

        <section aria-labelledby="higher-carb-option">
          <h2 id="higher-carb-option" className="text-2xl font-bold">
            A Higher-Carbohydrate Option
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Grilled Teriyaki Chicken with White Steamed Rice provides approximately 49g protein and 142g
            carbohydrates. At 850 calories, it is a substantially larger calorie commitment than the vegetable-side
            combination.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you prefer some rice without a full rice side, explore a split side in the{" "}
            <Link href="/meal-builder" className="font-semibold text-primary hover:underline">
              meal builder
            </Link>
            . Check the selected portions before comparing totals.
          </p>
        </section>

        <section aria-labelledby="two-entree-meal">
          <h2 id="two-entree-meal" className="text-2xl font-bold">
            A Two-Entrée Meal With Variety
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Grilled Teriyaki Chicken, Broccoli Beef, and Super Greens provide an estimated 63g protein at 650 calories.
            This combination gives you two different entrées while keeping calories below the chicken-and-full-rice
            meal.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            It also contains approximately 1,870mg sodium. More protein does not automatically make an order the best
            choice for every dietary need.
          </p>
        </section>

        <section aria-labelledby="high-protein-low-carb">
          <h2 id="high-protein-low-carb" className="text-2xl font-bold">
            How to Build High Protein Low Carb Meals at Panda Express
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start with a protein-rich entrée, then compare its carbohydrates and those of your side. Grilled Teriyaki
            Chicken contains 38g protein and 13g carbohydrates per listed serving. Pairing it with a full Super Greens
            side brings the estimated total to 46g protein, 30g carbohydrates, and 460 calories.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            That combination has considerably fewer carbohydrates than the same chicken with a full White Steamed
            Rice side, which totals approximately 142g carbohydrates. Whether 30g fits your plan depends on your daily
            target.
          </p>
          <h3 className="mt-6 text-xl font-semibold">Count Additional Sauces Separately</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Panda Express lists a separate 1.8 oz serving of Teriyaki Sauce at 70 calories and 16g carbohydrates,
            including 14g sugar. Adding that full serving to the chicken-and-greens combination would bring the
            estimated meal to 530 calories and 46g carbohydrates.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The chicken itself already has carbohydrates in its published nutrition values. Do not treat it as
            carbohydrate-free or subtract sauce calories without a verified nutrition figure for that preparation.
            For a stricter carbohydrate target, check our{" "}
            <Link href="/guides/panda-express-keto-options" className="font-semibold text-primary hover:underline">
              Panda Express keto options guide
            </Link>{" "}
            and confirm your complete order’s portions and sauces before deciding.
          </p>
        </section>

        <section aria-labelledby="vegetarian-protein">
          <h2 id="vegetarian-protein" className="text-2xl font-bold">
            Does Panda Express Offer High Protein Vegetarian Meals?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Panda Express has some meatless options, but they provide less protein per serving than Grilled Teriyaki
            Chicken. Eggplant Tofu contains 8g protein and 310 calories per listed 6.1 oz serving. A full 10 oz Super
            Greens side adds another 8g protein and 180 calories.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Together, those portions provide approximately 16g protein at 490 calories. Despite containing tofu, this
            combination is not a particularly protein-dense alternative to the chicken meals above.
          </p>
          <h3 className="mt-6 text-xl font-semibold">Check Availability and Dietary Suitability</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Eggplant Tofu is not available at every location. Confirm that your restaurant serves it before planning
            your order around it.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you need vegetarian or vegan food, verify the current ingredients and preparation practices directly
            with Panda Express. A dish’s name or vegetable content alone does not confirm that it meets your
            requirements. Panda Express also uses shared cooking equipment, so allergen cross-contact is possible.
            See our{" "}
            <Link
              href="/blog/panda-express-vegan-and-vegetarian-options-2026-the-complete-guide"
              className="font-semibold text-primary hover:underline"
            >
              Panda Express vegetarian and vegan options guide
            </Link>{" "}
            for further ordering considerations. Compare the actual protein grams rather than assuming every tofu dish
            supplies a large amount.
          </p>
        </section>

        <section aria-labelledby="meal-prep-plan">
          <h2 id="meal-prep-plan" className="text-2xl font-bold">
            Fit Panda Express Into Your High Protein Meal Prep Plan
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A planned takeout meal can be useful on days when cooking is inconvenient. Choose your order in advance,
            record the full meal, and leave room for the other foods you expect to eat that day.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start with the entrée, then select a side based on your appetite and calorie needs. Teriyaki Chicken with
            Super Greens keeps calories lower than the same chicken with a full rice side. Rice may still suit your
            plan when you want a larger, higher-carbohydrate meal.
          </p>
          <h3 className="mt-6 text-xl font-semibold">Track the Complete Order</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Include extra sauces, appetizers, and drinks when calculating your meal. Recording only the chicken can
            substantially understate the total. Use our{" "}
            <Link href="/macro-calculator" className="font-semibold text-primary hover:underline">
              daily macro calculator
            </Link>{" "}
            to estimate your broader needs, then organize planned meals with the{" "}
            <Link href="/dinner-calendar-planner" className="font-semibold text-primary hover:underline">
              weekly dinner planner
            </Link>
            . For more practical ordering ideas, read our{" "}
            <Link
              href="/blog/panda-express-meal-prep-how-to-eat-out-without-ruining-your-diet"
              className="font-semibold text-primary hover:underline"
            >
              Panda Express meal prep guide
            </Link>
            . Treat restaurant nutrition figures as estimates, especially when the portion served differs from the
            published size.
          </p>
        </section>

        <section aria-labelledby="faqs">
          <h2 id="faqs" className="sr-only">Frequently Asked Questions</h2>
          <GuideHomeStyleFaq items={faqs} />
        </section>

        <section aria-labelledby="compare-before-ordering" className="rounded-xl border border-border/60 bg-card p-6">
          <h2 id="compare-before-ordering" className="text-2xl font-bold">
            Compare Your Meal Before You Order
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start with Grilled Teriyaki Chicken if protein is your priority, then choose a side that fits your appetite
            and calorie goals. Include additional sauces, drinks, and appetizers when comparing complete orders.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Use our free{" "}
            <Link href="/" className="font-semibold text-primary hover:underline">
              Panda Express Nutrition Calculator
            </Link>{" "}
            to check estimated calories, protein, carbohydrates, fat, and sodium for your selected combination.
          </p>
        </section>

        <section aria-labelledby="sources" className="border-t border-border/60 pt-6">
          <h2 id="sources" className="text-xl font-semibold">Sources and Calculation Method</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Nutrition values in this guide were checked against{" "}
            <a
              href="https://www.pandaexpress.com/nutritioninformation"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Panda Express’s official nutrition information
            </a>{" "}
            on October 7, 2026. Meal totals were calculated by adding the published values for the serving sizes
            specified. Protein per 100 calories was calculated as protein grams divided by calories, then multiplied
            by 100. Actual portions, recipes, and availability may vary. Learn more about our approach on the{" "}
            <Link href="/data-sources" className="font-semibold text-primary hover:underline">
              data sources page
            </Link>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            This guide provides general nutrition information, not personalized dietary advice. This website is
            independent and is not affiliated with Panda Express or Panda Restaurant Group, Inc.
          </p>
        </section>
      </GuidePageShell>
    </>
  );
}
