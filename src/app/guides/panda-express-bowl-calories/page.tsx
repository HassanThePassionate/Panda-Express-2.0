import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Bowl Calories 2026 — Every Combo Calculated",
    description:
      "A Panda Express bowl ranges from 240 to 1,310 calories depending on your choices. The lowest calorie bowl is Super Greens + Broccoli Beef at 240 calories. Full bowl, plate, and bigger plate calorie guide. Updated 2026.",
    keywords:
      "panda express bowl calories, panda express plate calories, panda express bigger plate calories, how many calories panda express bowl, panda express meal calories 2026, panda express serving size",
    canonicalPath: "/guides/panda-express-bowl-calories",
    ogImage: `${BASE_URL}/panda-express-bowl-calories-2026-guide.png`,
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
      name: "Panda Express Bowl Calories",
      item: `${BASE_URL}/guides/panda-express-bowl-calories`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Panda Express Bowl Calories 2026 — Every Combo Calculated",
  description:
    "Complete calorie guide for every Panda Express bowl, plate, and bigger plate combination. Includes lowest and highest calorie combos. Updated April 2026.",
  url: `${BASE_URL}/guides/panda-express-bowl-calories`,
  dateModified: new Date().toISOString(),
  datePublished: "2024-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many calories are in a Panda Express bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express bowl (1 side + 1 entree) ranges from 240 to 1,310 calories. The most popular bowl — Fried Rice with Orange Chicken — contains approximately 1,110 calories. The lowest calorie bowl is Super Greens with Broccoli Beef at 240 calories.",
      },
    },
    {
      "@type": "Question",
      name: "How many calories are in a Panda Express plate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express plate (1 side + 2 entrees) typically ranges from 400 to 1,800 calories depending on your selections. A typical plate with Fried Rice, Orange Chicken, and Beijing Beef contains approximately 1,800 calories.",
      },
    },
    {
      "@type": "Question",
      name: "How many calories are in a Panda Express bigger plate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express bigger plate (1 side + 3 entrees) typically contains between 600 and 2,500 calories. This is one of the largest single meals available at any fast-casual restaurant chain.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a Panda Express bowl and plate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express bowl includes 1 side dish and 1 entree. A plate includes 1 side dish and 2 entrees. A bigger plate includes 1 side dish and 3 entrees. The bowl is the smallest and lowest-calorie option, while the bigger plate is the largest.",
      },
    },
    {
      "@type": "Question",
      name: "What is the lowest calorie Panda Express bowl combination?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest calorie Panda Express bowl is Super Greens (90 cal) + Broccoli Beef (150 cal) = 240 calories total. The second lowest is Mixed Vegetables (70 cal) + Broccoli Beef (150 cal) = 220 calories. Both are excellent choices for calorie-controlled diets.",
      },
    },
    {
      "@type": "Question",
      name: "How many calories in a Panda Express bowl with Fried Rice and Orange Chicken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express bowl with Fried Rice (620 cal) and Orange Chicken (490 cal) contains approximately 1,110 calories. This is the most popular Panda Express bowl combination and one of the highest-calorie bowl options.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express have a calorie calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, pandaexpressnutritioncalcu.com offers a free Panda Express nutrition calculator where you can build your exact bowl, plate, or bigger plate and see total calories, protein, carbs, fat, and sodium in real time.",
      },
    },
    {
      "@type": "Question",
      name: "How many calories in a Panda Express family meal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Panda Express family meal (party-size portions) typically contains 2,400-4,000 calories total for the entire order, serving approximately 8-12 people. Per person, this averages 300-500 calories when portions are divided equally.",
      },
    },
  ],
};

const sides = [
  { name: "Mixed Vegetables", calories: 70 },
  { name: "Super Greens", calories: 90 },
  { name: "Steamed White Rice", calories: 380 },
  { name: "Brown Steamed Rice", calories: 420 },
  { name: "Chow Mein", calories: 510 },
  { name: "Fried Rice", calories: 620 },
];

const entrees = [
  { name: "Broccoli Beef", calories: 150, id: "broccoli-beef" },
  { name: "String Bean Chicken Breast", calories: 190, id: "string-bean-chicken-breast" },
  { name: "Mushroom Chicken", calories: 220, id: "mushroom-chicken" },
  { name: "Grilled Teriyaki Chicken", calories: 275, id: "grilled-teriyaki-chicken" },
  { name: "Black Pepper Chicken", calories: 280, id: "black-pepper-chicken" },
  { name: "Kung Pao Chicken", calories: 290, id: "kung-pao-chicken" },
  { name: "Orange Chicken", calories: 490, id: "orange-chicken" },
  { name: "Honey Walnut Shrimp", calories: 510, id: "honey-walnut-shrimp" },
  { name: "Beijing Beef", calories: 690, id: "beijing-beef" },
];

const popularCombos = [
  { side: "Fried Rice", entree: "Orange Chicken", calories: 1110, type: "bowl", tag: "Most Popular" },
  { side: "Chow Mein", entree: "Orange Chicken", calories: 1000, type: "bowl", tag: "Classic" },
  { side: "Super Greens", entree: "Grilled Teriyaki Chicken", calories: 365, type: "bowl", tag: "Healthiest" },
  { side: "Super Greens", entree: "Broccoli Beef", calories: 240, type: "bowl", tag: "Lowest Calorie" },
  { side: "Fried Rice", entree: "Beijing Beef", calories: 1310, type: "bowl", tag: "Highest Calorie" },
  { side: "Steamed White Rice", entree: "String Bean Chicken", calories: 570, type: "bowl", tag: "Best Balance" },
];

export default function PandaExpressBowlCaloriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="bowl"
        heroBadgeLabel="Bowl & plate calories"
        title="Panda Express Bowl Calories 2026 — Every Combo Calculated"
        subtitle="Bowl vs plate vs bigger plate ranges, popular combos, and a full side × entree calorie matrix."
        heroImageSrc="/panda-express-bowl-calories-2026-guide.png"
        heroImageAlt="Panda Express bowl calories 2026 — infographic with sample bowls and calorie callouts"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              A <strong>Panda Express bowl (1 side + 1 entree) ranges from 240 to 1,310 calories</strong>. The most
              popular bowl — Fried Rice + Orange Chicken — contains 1,110 calories. The lowest calorie bowl is Super
              Greens + Broccoli Beef at 240 calories. A plate (2 entrees) adds 150–700 more calories on top of the bowl.
              Updated April 2026.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Panda Express meal sizes — calories at a glance
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { size: "Bowl", includes: "1 Side + 1 Entree", range: "240 – 1,310 cal", avg: "~750 cal", color: "border-green-400" },
              { size: "Plate", includes: "1 Side + 2 Entrees", range: "400 – 2,000 cal", avg: "~1,100 cal", color: "border-yellow-400" },
              { size: "Bigger Plate", includes: "1 Side + 3 Entrees", range: "600 – 2,700 cal", avg: "~1,500 cal", color: "border-red-400" },
            ].map((meal) => (
              <div key={meal.size} className={`border-2 ${meal.color} rounded-xl p-5`}>
                <h3 className="text-xl font-bold">{meal.size}</h3>
                <p className="text-sm text-muted-foreground mt-1">{meal.includes}</p>
                <p className="text-2xl font-bold mt-3">{meal.range}</p>
                <p className="text-sm text-muted-foreground">Average: {meal.avg}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Most popular Panda Express bowl combinations
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Side</th>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Total Calories</th>
                  <th className="text-center p-3 font-semibold">Tag</th>
                </tr>
              </thead>
              <tbody>
                {popularCombos.map((combo, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3 font-medium">{combo.side}</td>
                    <td className="p-3">{combo.entree}</td>
                    <td className="p-3 text-center font-bold">{combo.calories}</td>
                    <td className="p-3 text-center">
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {combo.tag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 calculator-font">
            Full bowl calorie calculator matrix
          </h2>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            Every side + entree combination. Find your exact bowl calories instantly.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-xs">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-2 font-semibold min-w-[140px]">Side \ Entree</th>
                  {entrees.map((e) => (
                    <th key={e.id} className="text-center p-2 font-semibold min-w-[80px]">
                      {e.name.split(" ").slice(0, 2).join(" ")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sides.map((side, si) => (
                  <tr key={side.name} className={si % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className="p-2 font-medium">{side.name}</td>
                    {entrees.map((entree) => {
                      const total = side.calories + entree.calories;
                      return (
                        <td key={entree.id} className="p-2 text-center">
                          <Link
                            href={`/item/${entree.id}`}
                            className={`font-medium hover:underline ${
                              total < 400 ? "text-green-600" :
                              total < 700 ? "text-yellow-600" :
                              total < 1000 ? "text-orange-500" :
                              "text-red-500"
                            }`}
                          >
                            {total}
                          </Link>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Green: under 400 cal · Yellow: 400–700 cal · Orange: 700–1000 cal · Red: over 1000 cal
          </p>
        </div>

        <div className="rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 text-center bg-primary/10">
          <h2 className="text-xl font-bold mb-2">Want to Calculate Your Exact Bowl?</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Use our free Panda Express nutrition calculator to build your exact meal and see real-time calories, protein, carbs, fat, and sodium.
          </p>
          <Link
            href="/"
            className="inline-block bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Open Nutrition Calculator →
          </Link>
        </div>

        <GuideHomeStyleFaq
          items={faqSchema.mainEntity.map((faq) => ({
            question: faq.name,
            answer: faq.acceptedAnswer.text,
          }))}
        />

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-4 calculator-font">Related guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Panda Express Items" },
              { href: "/guides/panda-express-high-protein-meals", label: "High Protein Panda Express Meals" },
              { href: "/guides/panda-express-keto-options", label: "Panda Express Keto Options" },
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Panda Express Options" },
              { href: "/guides/panda-express-vs-chipotle-nutrition", label: "Panda Express vs Chipotle" },
              { href: "/panda-express-allergen-menu", label: "Allergen Information" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-primary hover:underline">
                → {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center px-2">
          Data sourced from official Panda Express nutrition disclosures. Updated April 2026. Not affiliated with Panda
          Restaurant Group, Inc.
        </p>
      </GuidePageShell>
    </>
  );
}