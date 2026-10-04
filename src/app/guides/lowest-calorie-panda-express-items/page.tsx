import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Lowest Calorie Panda Express Items 2026: Meals Under 400 Cal",
    description:
      "Every low calorie Panda Express item ranked, plus how to build a full meal under 400 calories. Based on official Panda Express nutrition data.",
    keywords:
      "lowest calorie panda express, panda express low calorie options, panda express under 300 calories, panda express meals under 400 calories, panda express diet food, panda express healthy choices 2026, panda express weight loss",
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
    { "@type": "ListItem", position: 3, name: "Lowest Calorie Panda Express Items", item: `${BASE_URL}/guides/lowest-calorie-panda-express-items` },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Lowest Calorie Panda Express Items 2026: Meals Under 400 Cal",
  description:
    "Every low calorie Panda Express item ranked, plus how to build a full meal under 400 calories. Based on official Panda Express nutrition data.",
  url: `${BASE_URL}/guides/lowest-calorie-panda-express-items`,
  dateModified: new Date().toISOString(),
  datePublished: "2024-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: "Panda Express Nutrition Calculator", url: BASE_URL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the lowest calorie item at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest calorie item at Panda Express is Mixed Vegetables at just 70 calories per serving. Among entrees, Broccoli Beef is the lowest at 150 calories per serving, making it the best choice for calorie-conscious diners.",
      },
    },
    {
      "@type": "Question",
      name: "What Panda Express items are under 200 calories?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express items under 200 calories include: Mixed Vegetables (70 cal), Super Greens (90 cal), Broccoli Beef (150 cal), and String Bean Chicken Breast (190 cal). These are the best options for staying under a 200-calorie limit at Panda Express.",
      },
    },
    {
      "@type": "Question",
      name: "What is the healthiest entree at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The healthiest entrees at Panda Express are Broccoli Beef (150 cal, 9g protein), String Bean Chicken Breast (190 cal, 14g protein), and Mushroom Chicken (220 cal, 13g protein). These offer the best balance of low calories and adequate protein.",
      },
    },
    {
      "@type": "Question",
      name: "Can you eat Panda Express on a diet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, you can eat Panda Express on a diet by choosing low-calorie entrees like Broccoli Beef or String Bean Chicken Breast, pairing them with Super Greens or Mixed Vegetables instead of fried rice or chow mein, and avoiding high calorie items like Beijing Beef or Honey Walnut Shrimp.",
      },
    },
    {
      "@type": "Question",
      name: "What is the lowest calorie Panda Express bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest calorie Panda Express bowl combination is: Super Greens side (90 cal) + Broccoli Beef entree (150 cal) = approximately 240 calories total. This is significantly lower than a standard bowl with fried rice which can exceed 1,000 calories.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express Broccoli Beef low calorie?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Panda Express Broccoli Beef is one of the lowest calorie entrees at 150 calories per serving. It also contains 9g of protein and only 9g of fat, making it one of the best choices for anyone watching their calorie intake.",
      },
    },
    {
      "@type": "Question",
      name: "What sides at Panda Express are lowest in calories?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest calorie sides at Panda Express are Mixed Vegetables (70 cal), Super Greens (90 cal), and Steamed White Rice (380 cal per full serving). Chow Mein (510 cal) and Fried Rice (620 cal) are the highest calorie side options.",
      },
    },
  ],
};

const entrees = [
  { name: "Broccoli Beef", calories: 150, protein: 9, carbs: 13, fat: 7, id: "broccoli-beef" },
  { name: "String Bean Chicken Breast", calories: 190, protein: 14, carbs: 13, fat: 9, id: "string-bean-chicken-breast" },
  { name: "Mushroom Chicken", calories: 220, protein: 13, carbs: 10, fat: 13, id: "mushroom-chicken" },
  { name: "Black Pepper Chicken", calories: 280, protein: 14, carbs: 16, fat: 19, id: "black-pepper-chicken" },
  { name: "Kung Pao Chicken", calories: 290, protein: 16, carbs: 21, fat: 19, id: "kung-pao-chicken" },
  { name: "Grilled Teriyaki Chicken", calories: 275, protein: 36, carbs: 8, fat: 13, id: "grilled-teriyaki-chicken" },
  { name: "Black Pepper Angus Steak", calories: 300, protein: 19, carbs: 12, fat: 19, id: "black-pepper-angus-steak" },
  { name: "Orange Chicken", calories: 490, protein: 25, carbs: 51, fat: 23, id: "orange-chicken" },
  { name: "Beijing Beef", calories: 690, protein: 26, carbs: 57, fat: 40, id: "beijing-beef" },
];

const sides = [
  { name: "Mixed Vegetables", calories: 70, protein: 3, carbs: 13, fat: 0 },
  { name: "Super Greens", calories: 90, protein: 6, carbs: 11, fat: 2 },
  { name: "Steamed White Rice", calories: 380, protein: 7, carbs: 86, fat: 0 },
  { name: "Brown Steamed Rice", calories: 420, protein: 9, carbs: 86, fat: 4 },
  { name: "Chow Mein", calories: 510, protein: 13, carbs: 80, fat: 13 },
  { name: "Fried Rice", calories: 620, protein: 18, carbs: 85, fat: 23 },
];

function calorieRating(calories: number): string {
  if (calories < 200) return "Excellent";
  if (calories < 300) return "Good";
  if (calories < 450) return "Moderate";
  return "High";
}

export default function LowestCaloriePandaExpressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="lowest-calorie"
        heroBadgeLabel="Low Calorie Guide"
        title="Lowest Calorie Panda Express Items (2026 Complete Guide)"
        subtitle="Ranked entrees and sides, light meal combos, and FAQs for staying under your calorie budget."
        heroImageSrc="/lowest-calorie-panda-express-items-2026-guide.png"
        heroImageAlt="Light low-calorie meal with vegetables and lean protein — Panda Express calorie guide"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              The lowest calorie Panda Express entree is <strong>Broccoli Beef at 150 calories</strong> per serving.
              Other low calorie options include String Bean Chicken Breast (190 cal), Mushroom Chicken (220 cal), and
              Grilled Teriyaki Chicken (275 cal). For sides, Mixed Vegetables (70 cal) and Super Greens (90 cal) are the
              lowest calorie choices. Last updated April 2026.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 calculator-font">
            Lowest calorie Panda Express entrees ranked
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            All entrees ranked from lowest to highest calorie count. Click any item to see its full nutrition breakdown.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Fat</th>
                  <th className="text-center p-3 font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody>
                {entrees.map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center font-bold">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}g</td>
                    <td className="p-3 text-center">{item.carbs}g</td>
                    <td className="p-3 text-center">{item.fat}g</td>
                    <td className="p-3 text-center text-muted-foreground">{calorieRating(item.calories)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Lowest calorie Panda Express sides ranked
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Side</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Fat</th>
                </tr>
              </thead>
              <tbody>
                {sides.map((item, i) => (
                  <tr key={item.name} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-center font-bold">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}g</td>
                    <td className="p-3 text-center">{item.carbs}g</td>
                    <td className="p-3 text-center">{item.fat}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Best low calorie meal combinations
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Under 250 Cal Meal", combo: "Super Greens + Broccoli Beef", calories: 240, note: "Best for strict calorie deficit" },
              { title: "Under 400 Cal Meal", combo: "Mixed Vegetables + String Bean Chicken", calories: 260, note: "Great for weight loss" },
              { title: "High Protein Low Cal", combo: "Super Greens + Grilled Teriyaki Chicken", calories: 365, note: "36g protein best macro ratio" },
              { title: "Balanced Diet Meal", combo: "Steamed Rice + String Bean Chicken", calories: 570, note: "Good carb + protein balance" },
            ].map((combo) => (
              <div key={combo.title} className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-primary">{combo.title}</h3>
                <p className="text-sm font-medium mt-1">{combo.combo}</p>
                <p className="text-2xl font-bold mt-2">
                  {combo.calories}{" "}
                  <span className="text-sm font-normal text-muted-foreground">calories</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{combo.note}</p>
              </div>
            ))}
          </div>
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
              { href: "/guides/panda-express-high-protein-meals", label: "High Protein Panda Express Meals" },
              { href: "/guides/panda-express-keto-options", label: "Panda Express Keto Options" },
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Panda Express Options" },
              { href: "/guides/panda-express-bowl-calories", label: "Panda Express Bowl Calories Guide" },
              { href: "/panda-express-allergen-menu", label: "Panda Express Allergen Menu" },
              { href: "/panda-express-menu", label: "Full Panda Express Menu & Calories" },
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

        <PopularLinks links={LINK_SETS.lowCalGuide} />
      </GuidePageShell>
    </>
  );
}