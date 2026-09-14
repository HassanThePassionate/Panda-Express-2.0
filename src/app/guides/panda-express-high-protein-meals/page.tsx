import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Highest Protein Panda Express Meals 2026 Best Protein Options",
    description:
      "The highest protein Panda Express entree is Grilled Teriyaki Chicken with 36g protein at 275 calories. Complete ranked list of every high protein Panda Express meal, entree, and combo. Updated 2026.",
    keywords:
      "panda express high protein, panda express protein content, panda express gym food, panda express muscle building, highest protein panda express, panda express macros protein 2026",
    canonicalPath: "/guides/panda-express-high-protein-meals",
    ogImage: `${BASE_URL}/panda-express-high-protein-meals-2026-guide.png`,
  });
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
    { "@type": "ListItem", position: 3, name: "High Protein Panda Express Meals", item: `${BASE_URL}/guides/panda-express-high-protein-meals` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the highest protein item at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The highest protein entree at Panda Express is Grilled Teriyaki Chicken with 36g of protein per serving at only 275 calories. It has the best protein to calorie ratio on the entire Panda Express menu.",
      },
    },
    {
      "@type": "Question",
      name: "How much protein does Panda Express Orange Chicken have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express Orange Chicken contains 25g of protein per serving (490 calories). While it is high in protein, it is also high in calories and carbs (51g), so it may not be the best choice for strict macro tracking.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express good for bulking?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express can work for bulking if you choose high protein entrees like Grilled Teriyaki Chicken (36g protein), Orange Chicken (25g protein), or Kung Pao Chicken (16g protein), paired with Fried Rice or Chow Mein for extra carbohydrates and calories.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best Panda Express meal for muscle building?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The best Panda Express meal for muscle building is Grilled Teriyaki Chicken (36g protein, 275 cal) paired with Steamed White Rice (7g protein, 380 cal) for a total of 43g protein and 655 calories an excellent post workout muscle building meal.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express have a high protein bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A high protein Panda Express bowl would be: Grilled Teriyaki Chicken + Super Greens, giving you 42g protein at around 365 calories. Adding Fried Rice boosts it to 60g protein at approximately 985 calories total.",
      },
    },
    {
      "@type": "Question",
      name: "What Panda Express items have over 20g protein?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express entrees with over 20g protein include: Grilled Teriyaki Chicken (36g), Orange Chicken (25g), Honey Walnut Shrimp (23g), Beijing Beef (26g), and String Bean Chicken Breast (14g). Fried Rice (18g) is also a high protein side option.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express protein good quality?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express uses real chicken, beef, and shrimp as protein sources. Grilled Teriyaki Chicken is the cleanest protein option as it is not battered or fried, making it a complete protein source with all essential amino acids.",
      },
    },
  ],
};

const proteinItems = [
  { name: "Grilled Teriyaki Chicken", calories: 275, protein: 36, carbs: 8, fat: 13, ratio: "13.1g/100cal", id: "grilled-teriyaki-chicken" },
  { name: "Beijing Beef", calories: 690, protein: 26, carbs: 57, fat: 40, ratio: "3.8g/100cal", id: "beijing-beef" },
  { name: "Orange Chicken", calories: 490, protein: 25, carbs: 51, fat: 23, ratio: "5.1g/100cal", id: "orange-chicken" },
  { name: "Honey Walnut Shrimp", calories: 510, protein: 23, carbs: 35, fat: 34, ratio: "4.5g/100cal", id: "honey-walnut-shrimp" },
  { name: "Kung Pao Chicken", calories: 290, protein: 16, carbs: 21, fat: 19, ratio: "5.5g/100cal", id: "kung-pao-chicken" },
  { name: "String Bean Chicken Breast", calories: 190, protein: 14, carbs: 13, fat: 9, ratio: "7.4g/100cal", id: "string-bean-chicken-breast" },
  { name: "Mushroom Chicken", calories: 220, protein: 13, carbs: 10, fat: 13, ratio: "5.9g/100cal", id: "mushroom-chicken" },
  { name: "Broccoli Beef", calories: 150, protein: 9, carbs: 13, fat: 7, ratio: "6.0g/100cal", id: "broccoli-beef" },
];

export default function HighProteinPandaExpressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="high-protein"
        heroBadgeLabel="High Protein Guide"
        title="Highest Protein Panda Express Meals (2026 Complete Guide)"
        subtitle="Protein ranked entrees, efficiency ratios, and combo builds for training and muscle goals."
        heroImageSrc="/panda-express-high-protein-meals-2026-guide.png"
        heroImageAlt="High-protein grilled meal with vegetables Panda Express protein guide"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              The highest protein Panda Express entree is{" "}
              <strong>Grilled Teriyaki Chicken with 36g protein</strong> at 275 calories the best protein to calorie
              ratio on the menu. Other high protein options include Orange Chicken (25g), Honey Walnut Shrimp (23g), and
              Beijing Beef (26g). If you are building custom diet plans or calculating whole food staples, use our{" "}
              <Link href="/protein-calculator" className="text-primary font-bold hover:underline">
                food protein calculator
              </Link>{" "}
              to track macros across all your meals. Updated April 2026.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Panda Express entrees ranked by protein
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Protein/100cal</th>
                </tr>
              </thead>
              <tbody>
                {[...proteinItems].sort((a, b) => b.protein - a.protein).map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center font-bold text-green-600">{item.protein}g</td>
                    <td className="p-3 text-center">{item.calories}</td>
                    <td className="p-3 text-center">{item.carbs}g</td>
                    <td className="p-3 text-center text-xs">{item.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Protein/100cal = protein efficiency ratio. Higher is better for lean gains.
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Best high protein meal combos
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Lean Gains Meal", combo: "Grilled Teriyaki Chicken + Super Greens", calories: 365, protein: "42g", note: "Best protein-to-calorie ratio" },
              { title: "Post-Workout Meal", combo: "Grilled Teriyaki Chicken + Steamed Rice", calories: 655, protein: "43g", note: "High protein + carb replenishment" },
              { title: "Bulk Meal", combo: "Orange Chicken + Fried Rice", calories: 1110, protein: "43g", note: "High calorie surplus for bulking" },
              { title: "Balanced Macro Meal", combo: "String Bean Chicken + Brown Rice", calories: 610, protein: "23g", note: "Clean eating macro balance" },
            ].map((combo) => (
              <div key={combo.title} className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-primary">{combo.title}</h3>
                <p className="text-sm font-medium mt-1">{combo.combo}</p>
                <div className="flex gap-4 mt-2">
                  <div>
                    <p className="text-xl font-bold">{combo.protein}</p>
                    <p className="text-xs text-muted-foreground">protein</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold">{combo.calories}</p>
                    <p className="text-xs text-muted-foreground">calories</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{combo.note}</p>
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
              { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Panda Express Items" },
              { href: "/guides/panda-express-keto-options", label: "Panda Express Keto Options" },
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Panda Express Options" },
              { href: "/guides/panda-express-bowl-calories", label: "Panda Express Bowl Calories" },
              { href: "/panda-express-allergen-menu", label: "Allergen Information" },
              { href: "/", label: "Nutrition Calculator" },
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