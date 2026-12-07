import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HomePageClient from "@/components/home/HomePageClient";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema, getWebPageSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { menuItems } from "@/data/menuData";

const canonicalPath = "/panda-express-cub-meal-calculator";
const pageTitle = "Panda Express Cub Meal Calories, Nutrition & Healthy Options";
const pageDescription =
  "Learn about Panda Express Cub Meal calories, nutrition, ingredients, meal options, allergens, customization, and healthy choices for kids.";

const cubMeals = menuItems.filter(
  (item) =>
    item.category === "Cub Meals" ||
    item.id.includes("-cub-meal") ||
    item.name.includes("Cub Meal"),
);
const cubMealFaqs = [
  {
    question: "What comes in a Panda Express Cub Meal?",
    answer:
      "A Cub Meal is a kid-focused meal format with a junior entree, junior side, fruit option, and beverage. Availability and substitutions can vary by restaurant.",
  },
  {
    question: "How many calories are in a Panda Express Cub Meal?",
    answer:
      "Calories depend on the entree, side, fruit, and beverage selected. Use the calculator above to add the exact items and see combined calories and available nutrition values.",
  },
  {
    question: "Can I customize a Cub Meal?",
    answer:
      "Panda Express may allow substitutions for entrees, sides, and beverages depending on location and availability. Confirm the choices with your local restaurant.",
  },
  {
    question: "What is the lowest calorie Cub Meal entree?",
    answer:
      "Among the Cub Meal entree listings in this calculator, Super Greens Entree is the lowest in calories. Compare it with the other options and choose a complete combination that fits your preferences.",
  },
  {
    question: "Is the Cub Meal a healthy choice for kids?",
    answer:
      "A Cub Meal can be part of a balanced meal, but the overall nutrition depends on the entree, side, fruit, and beverage selected. Check the complete combination instead of judging the meal by its name alone.",
  },
  {
    question: "How large are Cub Meal portions?",
    answer:
      "Cub Meals use smaller, kid-focused portions compared with standard adult servings. The exact serving size depends on the entree and side selected.",
  },
  {
    question: "Can my child get Orange Chicken with Chow Mein?",
    answer:
      "Cub Meal options and substitutions can vary by location. Ask your local restaurant whether Orange Chicken and Chow Mein can be prepared together as a Cub Meal.",
  },
  {
    question: "What if my child has a food allergy?",
    answer:
      "Review the current allergen information for every item and tell restaurant staff about the allergy. Shared preparation areas can create a risk of cross-contact.",
  },
  {
    question: "Does a Cub Meal come with a toy?",
    answer:
      "A toy is not a standard part of the Cub Meal. Promotional items and meal components can change, so check with your local restaurant.",
  },
  {
    question: "Are Cub Meals available at every Panda Express location?",
    answer:
      "Availability can vary by restaurant, region, and current menu. Check the local menu or contact the restaurant before ordering.",
  },
];

type SectionImageProps = {
  src: string;
  alt: string;
};

function SectionImage({ src, alt }: SectionImageProps) {
  return (
    <figure className="mt-5 overflow-hidden rounded-xl border border-border/60 bg-muted/20">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        sizes="(max-width: 768px) 100vw, 960px"
        className="h-auto max-h-[380px] w-full object-cover"
      />
    </figure>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords:
      "Panda Express Cub Meal calculator, Cub Meal calories, Cub Meal nutrition, Panda Express kids meal, Cub Meal entrees",
    canonicalPath,
  });
}

export default function PandaExpressCubMealCalculatorPage() {
  const currentUrl = `${BASE_URL}${canonicalPath}`;
  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl, PAGE_LAST_UPDATED.cubMealCalculator);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Cub Meal Calculator", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(cubMealFaqs);
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Panda Express Cub Meal entree nutrition",
    url: currentUrl,
    numberOfItems: cubMeals.length,
    itemListElement: cubMeals.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${BASE_URL}/item/${item.id}`,
    })),
  };

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Panda Express Cub Meal Calculator",
    url: currentUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: pageDescription,
    featureList: [
      "Panda Express kids meal and Cub Meal calorie calculator",
      "Junior entrée, side, fruit, and drink nutrition tracking",
      "Allergen and ingredient breakdown for kids meals",
      "Healthy dining choices for children at Panda Express",
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Navbar />
      <main className="flex-1">
        <header className="py-12 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container px-3 md:px-4 lg:px-6 max-w-5xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary calculator-font mb-3">
              Panda Express Kids Meal Nutrition
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground calculator-font mb-4">
              Panda Express Cub Meal Calculator
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl calculator-font">
              Plan a Panda Express Cub Meal with an easy nutrition calculator. Select Cub Meal entrees and sides to compare calories, protein, carbohydrates, fat, sugar, and allergens before ordering.
            </p>
            <SectionImage
              src="/panda-express-cub-meal.png"
              alt="Complete Panda Express Cub Meal with an entree, side, fruit, and drink"
            />
          </div>
        </header>

        <section id="calculator" className="py-8 md:py-12 bg-gradient-to-br from-background via-muted/30 to-background scroll-mt-20">
          <div className="container px-3 md:px-4 lg:px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">Build Your Cub Meal</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto calculator-font">Choose from the Cub Meal listings below, add items to your summary, and compare the combined nutrition for your order.</p>
            </div>
            <HomePageClient initialCategory="Cub Meals" />
          </div>
        </section>

        <article className="container px-3 md:px-4 lg:px-6 max-w-5xl pb-16 space-y-8">
          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">What Exactly Is a Cub Meal?</h2>
            <p className="text-muted-foreground leading-relaxed">The Panda Express Cub Meal is the restaurant&apos;s kids&apos; meal option, created with smaller portions that are suitable for younger diners. It combines a junior-sized entree and side with a fruit option and a drink, giving families several choices when putting together a meal.</p>
            <p className="text-muted-foreground leading-relaxed mt-4">The exact nutritional value depends on the specific entree, side, fruit, and beverage selected. Use the calculator above to compare the complete combination rather than relying on one fixed calorie number.</p>
            <SectionImage
              src="/kids-asian-meal-rice-chicken-vegetables.webp"
              alt="Kids Asian meal with rice, chicken, and vegetables"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Three Official Cub Meal Options</h2>
            <p className="text-muted-foreground leading-relaxed">Popular combinations include Orange Chicken with rice or vegetables, Grilled Teriyaki Chicken with a vegetable-based side, and Broccoli Beef with rice and Super Greens. The exact nutrition total changes with the side and beverage you select.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-foreground calculator-font">Orange Chicken Cub Meal</h3>
                <p className="mt-2 text-sm text-muted-foreground">Orange Chicken, half Super Greens and half White Steamed Rice, Apple Crisps, and water or kids&apos; juice.</p>
                <Link href="/item/orange-chicken-cub-meal" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">View Orange Chicken nutrition</Link>
              </div>
              <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-foreground calculator-font">Grilled Teriyaki Chicken Cub Meal</h3>
                <p className="mt-2 text-sm text-muted-foreground">Grilled Teriyaki Chicken, half Super Greens and half Chow Mein, Apple Crisps, and water or kids&apos; juice.</p>
                <Link href="/item/grilled-teriyaki-chicken-cub-meal" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">View Teriyaki Chicken nutrition</Link>
              </div>
              <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-foreground calculator-font">Broccoli Beef Cub Meal</h3>
                <p className="mt-2 text-sm text-muted-foreground">Broccoli Beef, half Super Greens and half White Steamed Rice, Apple Crisps, and water or kids&apos; juice.</p>
                <Link href="/item/broccoli-beef-cub-meal" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">View Broccoli Beef nutrition</Link>
              </div>
            </div>
            <SectionImage
              src="/panda-express-kids-meal-chicken-rice.webp"
              alt="Panda Express kids meal with chicken and rice"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Can You Customize Your Cub Meal?</h2>
            <p className="text-muted-foreground leading-relaxed">Cub Meal choices can include different entrees, rice, noodles, and vegetables when available. Because menu availability and substitution policies vary by location, confirm your preferred combination when ordering.</p>
            <div className="mt-5 grid gap-5 md:grid-cols-3 text-sm text-muted-foreground">
              <div><h3 className="font-semibold text-foreground calculator-font mb-2">Entrees</h3><p>Orange Chicken, Grilled Teriyaki Chicken, Broccoli Beef, String Bean Chicken, SweetFire Chicken, and Black Pepper Chicken may be available.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font mb-2">Sides</h3><p>Common choices include Chow Mein, Fried Rice, White Steamed Rice, Brown Steamed Rice, Super Greens, and half-and-half combinations.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font mb-2">Drinks</h3><p>Honest Kids juice and bottled water are common options. Beverage choices and flavors can vary by location.</p></div>
            </div>
            <SectionImage
              src="/asian-food-rice-chicken-vegetables-meal.webp"
              alt="Asian-style meal with rice, chicken, and vegetables"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">How Much Does a Cub Meal Cost?</h2>
            <p className="text-muted-foreground leading-relaxed">The price varies by location, selected items, and customization. A typical Cub Meal may cost around $7–$8, although prices can be lower or higher at different restaurants.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">For comparison, kids&apos; meals at other restaurants may fall in a similar range: a McDonald&apos;s Happy Meal around $4–$5, a Chick-fil-A Kids Meal around $5–$6, and a Chipotle Kids Meal around $6–$7. These are general examples, not fixed prices.</p>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Nutritional Information Breakdown</h2>
            <p className="text-muted-foreground leading-relaxed">A complete Cub Meal can vary in calories, protein, carbohydrates, fat, sugar, and allergens. Add the exact entree and side above to see the combined values for your comparison.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">A Cub Meal can contain approximately 300–740 calories, with many combinations around 450–550 calories. Chicken and beef entrees generally provide protein, while Super Greens and vegetable-based entrees can contribute vegetables and fiber. Ingredients and formulations can change, so current restaurant information should take priority.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-border/60">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="bg-muted"><tr><th className="p-3 text-left font-semibold">Junior portion</th><th className="p-3 text-center font-semibold">Calories</th><th className="p-3 text-center font-semibold">Protein</th><th className="p-3 text-center font-semibold">Carbs</th><th className="p-3 text-center font-semibold">Fat</th></tr></thead>
                <tbody>
                  {[
                    ["Orange Chicken", "240", "15g", "18g", "13g"],
                    ["Grilled Teriyaki Chicken", "180", "20g", "15g", "7g"],
                    ["Broccoli Beef", "120", "12g", "10g", "5g"],
                    ["Chow Mein", "270", "5g", "36g", "12g"],
                    ["Fried Rice", "260", "5g", "44g", "8g"],
                    ["White Steamed Rice", "190", "4g", "43g", "0g"],
                    ["Super Greens", "65", "5g", "8g", "2g"],
                  ].map(([name, calories, protein, carbs, fat], index) => (
                    <tr key={name} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}><td className="p-3 font-medium">{name}</td><td className="p-3 text-center">{calories}</td><td className="p-3 text-center">{protein}</td><td className="p-3 text-center">{carbs}</td><td className="p-3 text-center">{fat}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Tree Top Apple Crisps contain about 35 calories. Honest Kids juice is approximately 35–40 calories, while bottled water contributes 0 calories. Add the fruit and beverage to the entree and side when calculating the complete meal.</p>
            <SectionImage
              src="/healthy-kids-meal-nutrition.webp"
              alt="Nutrition information for a healthy kids meal"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Why The Cub Meal Is Actually Healthy</h2>
            <p className="text-muted-foreground leading-relaxed">There is no single best combination for every child, but a Cub Meal can include protein, carbohydrates, vegetables, fruit, and a beverage. Choosing a vegetable side and water can change the overall nutrition of the meal.</p>
            <ol className="mt-5 grid gap-3 text-sm text-muted-foreground md:grid-cols-2 list-decimal list-inside">
              <li>Smaller, kid-focused portions can be easier to match to a child&apos;s appetite.</li>
              <li>Different entrees and sides let families choose familiar flavors or vegetables.</li>
              <li>The fruit option adds another component alongside the savory food.</li>
              <li>Published nutrition and allergen information helps parents compare combinations.</li>
              <li>Super Greens and vegetable-based entrees can add vegetables to the meal.</li>
              <li>Water can avoid the extra calories and sugar from a sweetened beverage.</li>
            </ol>
            <SectionImage
              src="/healthy-balanced-kids-meal-vegetables-chicken.webp"
              alt="Balanced kids meal with vegetables and chicken"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">What Makes the Fruit Side Special?</h2>
            <p className="text-muted-foreground leading-relaxed">Tree Top Apple Crisps add a packaged fruit option to applicable Cub Meal offerings. Check the current product packaging and restaurant nutrition information because ingredients and serving details can change.</p>
            <SectionImage
              src="/dried-apple-slices-apple-chips.webp"
              alt="Dried apple slices and apple chips fruit side"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Cub Meal vs Other Kids Meals</h2>
            <p className="text-muted-foreground leading-relaxed">When comparing kids&apos; meals, look at the complete combination: portion size, calories, protein, carbohydrates, fat, sugar, beverage, fruit or vegetable options, and price. Restaurant availability and pricing vary by location.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3 text-sm text-muted-foreground">
              <div className="rounded-xl bg-muted/30 p-4"><h3 className="font-semibold text-foreground calculator-font">McDonald&apos;s Happy Meal</h3><p className="mt-2">Often includes a toy or promotion and may cost less, but the menu and portion format are different.</p></div>
              <div className="rounded-xl bg-muted/30 p-4"><h3 className="font-semibold text-foreground calculator-font">Chick-fil-A Kids&apos; Meal</h3><p className="mt-2">Offers chicken-focused choices, grilled chicken options, and several side and beverage choices.</p></div>
              <div className="rounded-xl bg-muted/30 p-4"><h3 className="font-semibold text-foreground calculator-font">Chipotle Kids&apos; Meal</h3><p className="mt-2">May suit families who want to customize ingredients, protein, sides, and toppings individually.</p></div>
            </div>
            <p className="mt-4 text-muted-foreground leading-relaxed">There is no single kids&apos; meal that is automatically best for every child. Compare the actual items and portions at the local restaurant.</p>
            <SectionImage
              src="/kids-meals-fast-food-comparison.webp"
              alt="Comparison of kids meal options from fast-food restaurants"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">DIY Cub Meal At Home</h2>
            <p className="text-muted-foreground leading-relaxed">A Cub Meal-inspired combination at home can use a small portion of orange chicken, steamed rice, broccoli, and apple slices. Preparing it yourself gives you more control over ingredients, cooking methods, and serving sizes.</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2 text-sm text-muted-foreground">
              <div><h3 className="font-semibold text-foreground calculator-font mb-2">Homemade Orange Chicken</h3><p>Use 4 oz chicken breast, orange juice, soy sauce, honey, cornstarch, and a small amount of oil. Cook the chicken thoroughly, prepare the sauce, and toss the chicken in the sauce before serving with broccoli and rice.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font mb-2">Homemade Apple Crisps</h3><p>Thinly slice two apples, arrange them in one layer, and bake at a low temperature until the moisture evaporates. Cool before serving; cinnamon is optional.</p></div>
            </div>
            <SectionImage
              src="/homemade-orange-chicken-rice-broccoli.webp"
              alt="Homemade orange chicken with rice and broccoli"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Cub Meal Entrees and Nutrition</h2>
            <p className="text-muted-foreground leading-relaxed mb-5">These individual Cub Meal listings link to their full nutrition and allergen pages. Select any entree in the calculator to add it to your comparison.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cubMeals.map((item) => (
                <Link key={item.id} href={`/item/${item.id}`} className="rounded-xl border border-border/60 bg-muted/20 p-4 hover:border-primary/50 hover:bg-primary/5 transition-colors">
                  <span className="font-semibold text-foreground calculator-font">{item.name.replace(" - Cub Meal", "")}</span>
                  <span className="block text-sm text-muted-foreground mt-1">{item.calories} calories · {item.protein}g protein</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Tips for Ordering a Cub Meal</h2>
            <ol className="space-y-3 text-muted-foreground leading-relaxed list-decimal list-inside">
              <li>Check what is available at your local restaurant.</li>
              <li>Consider a vegetable-based side such as Super Greens when available.</li>
              <li>Try a half-and-half side if the location offers that combination.</li>
              <li>Review the beverage because juice can add calories and sugar.</li>
              <li>Check the complete meal, including the fruit and drink, not just the entree.</li>
              <li>Ask about substitutions when you want to customize the meal.</li>
              <li>Review current nutrition information before ordering.</li>
              <li>Tell staff about food allergies and review the current allergen information.</li>
            </ol>
            <p className="mt-4 text-muted-foreground leading-relaxed">Panda Express prepares food in shared kitchen environments, so avoiding an ingredient does not necessarily eliminate cross-contact risk.</p>
            <p className="text-muted-foreground leading-relaxed mt-4">For more comparisons, see the <Link href="/guides/healthy-ordering-guide" className="text-primary hover:underline font-semibold">healthy ordering guide</Link>, the <Link href="/panda-express-allergen-menu" className="text-primary hover:underline font-semibold">Panda Express allergen menu</Link>, and the <Link href="/meal-builder" className="text-primary hover:underline font-semibold">full meal builder</Link>.</p>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Best Cub Meal Combinations</h2>
            <div className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
              <div><h3 className="font-semibold text-foreground calculator-font">Higher Protein</h3><p className="mt-1">Grilled Teriyaki Chicken with Super Greens, Apple Crisps, and water.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font">Familiar Flavors</h3><p className="mt-1">Orange Chicken with Fried Rice, Apple Crisps, and juice.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font">Protein, Vegetables, and Carbohydrates</h3><p className="mt-1">Broccoli Beef with half Super Greens and half White Steamed Rice, Apple Crisps, and water.</p></div>
              <div><h3 className="font-semibold text-foreground calculator-font">More Filling</h3><p className="mt-1">Orange Chicken with Chow Mein, Apple Crisps, and juice.</p></div>
            </div>
            <p className="mt-5 text-muted-foreground leading-relaxed">The best way to compare these choices is to review total calories, protein, carbohydrates, and fat rather than label one meal universally healthy.</p>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Cub Meal Allergen Information</h2>
            <p className="text-muted-foreground leading-relaxed">Allergens can vary by menu item, recipe, and preparation method. Check the latest official information for every component before ordering for a child with an allergy.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground">
              <p><strong className="text-foreground">Orange Chicken:</strong> check wheat, soy, and other listed allergens.</p>
              <p><strong className="text-foreground">Grilled Teriyaki Chicken:</strong> review soy and other listed ingredients.</p>
              <p><strong className="text-foreground">Broccoli Beef:</strong> check soy, wheat, and other listed allergens.</p>
              <p><strong className="text-foreground">Chow Mein:</strong> contains wheat and may include other listed allergens.</p>
              <p><strong className="text-foreground">Fried Rice:</strong> review egg, soy, and other current allergen listings.</p>
              <p><strong className="text-foreground">Steamed Rice:</strong> still confirm current information for serious allergies.</p>
              <p><strong className="text-foreground">Super Greens:</strong> seasonings and preparation ingredients affect the listing.</p>
              <p><strong className="text-foreground">Apple Crisps:</strong> check the current package and ingredient information.</p>
            </div>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">The Story Behind Cub Meals</h2>
            <p className="text-muted-foreground leading-relaxed">Panda Express developed the Cub Meal as a kids-focused menu option, giving families a smaller portion format with choices across entrees, sides, fruit, and beverages. The goal is flexibility for parents while providing nutrition information that can be reviewed before ordering.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">As the menu changes, specific combinations, ingredients, and nutrition values can change as well. Current Panda Express information should take priority over older descriptions.</p>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Is the Cub Meal Worth It?</h2>
            <p className="text-muted-foreground leading-relaxed">Value depends on your budget, your child&apos;s preferences, and the combination you choose. The Cub Meal offers a smaller portion format with several entree, side, fruit, and beverage choices, but local prices can be higher or lower than other kids&apos; meals.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">Children who enjoy Orange Chicken, rice, noodles, vegetables, or grilled chicken may find several combinations appealing. For selective eaters, a familiar entree or side may make the meal easier to enjoy.</p>
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 calculator-font">Final Thoughts</h2>
            <p className="text-muted-foreground leading-relaxed">The best Cub Meal depends on your child&apos;s preferences, the choices available at your location, and the nutrition values you want to compare. Use the calculator to review the complete combination before ordering.</p>
            <SectionImage
              src="/chinese-chicken-rice-vegetables-meal.webp"
              alt="Chinese-style chicken, rice, and vegetables meal"
            />
          </section>

          <section className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-5 calculator-font">Common Questions</h2>
            <div className="space-y-5">
              {cubMealFaqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-foreground calculator-font">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed mt-1">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
