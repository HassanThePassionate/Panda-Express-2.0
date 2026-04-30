import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Keto Options 2026 — Low Carb Menu Guide",
    description:
      "The best keto options at Panda Express are Grilled Teriyaki Chicken (8g carbs), String Bean Chicken Breast (13g carbs), and Broccoli Beef (13g carbs). Full low-carb guide with keto-friendly combos. Updated 2026.",
    keywords:
      "panda express keto, panda express low carb, panda express keto friendly, panda express keto options 2026, keto panda express order, panda express carbs",
    canonicalPath: "/guides/panda-express-keto-options",
    ogImage: `${BASE_URL}/panda-express-keto-options-2026-guide.png`,
  });
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
    { "@type": "ListItem", position: 3, name: "Panda Express Keto Options", item: `${BASE_URL}/guides/panda-express-keto-options` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Panda Express keto-friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express can be keto-friendly if you order carefully. Choose entrees like Grilled Teriyaki Chicken (8g carbs) or String Bean Chicken Breast (13g carbs), and replace high carb sides like Fried Rice (85g carbs) or Chow Mein (80g carbs) with Super Greens (11g carbs) or Mixed Vegetables (13g carbs).",
      },
    },
    {
      "@type": "Question",
      name: "What is the lowest carb option at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest carb Panda Express item is Mixed Vegetables with only 13g of carbohydrates. Among entrees, Grilled Teriyaki Chicken has the fewest carbs at 8g per serving, making it the best keto entree choice.",
      },
    },
    {
      "@type": "Question",
      name: "Can you eat Panda Express on keto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, you can eat Panda Express on keto by ordering: Grilled Teriyaki Chicken (8g carbs) or String Bean Chicken Breast (13g carbs) with Super Greens (11g carbs) or Mixed Vegetables (13g carbs). Avoid all rice, noodle sides, and battered entrees like Orange Chicken which have 50g+ carbs.",
      },
    },
    {
      "@type": "Question",
      name: "How many carbs are in Panda Express Orange Chicken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express Orange Chicken contains 51g of carbohydrates per serving. This is too high for a standard ketogenic diet which limits daily carb intake to 20-50g total. Orange Chicken is not suitable for keto.",
      },
    },
    {
      "@type": "Question",
      name: "What sides at Panda Express are keto-friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The only keto-friendly sides at Panda Express are Super Greens (11g carbs, 90 cal) and Mixed Vegetables (13g carbs, 70 cal). All other sides Steamed Rice (86g carbs), Brown Rice (86g carbs), Chow Mein (80g carbs), and Fried Rice (85g carbs) are too high in carbs for keto.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best keto order at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The best keto order at Panda Express is: Grilled Teriyaki Chicken (8g carbs, 275 cal, 36g protein) + Super Greens (11g carbs, 90 cal) = 19g total carbs and 42g protein at 365 calories. This fits within keto macros and provides excellent protein.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express have hidden carbs in sauces?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, many Panda Express sauces contain added sugars and hidden carbohydrates. Sauces like the orange sauce in Orange Chicken and the sweet and sour sauce are high in sugar. Grilled Teriyaki Chicken's teriyaki glaze is the lowest sugar sauce option available.",
      },
    },
  ],
};

const ketoItems = [
  { name: "Grilled Teriyaki Chicken", calories: 275, protein: 36, carbs: 8, fat: 13, keto: true, id: "grilled-teriyaki-chicken" },
  { name: "String Bean Chicken Breast", calories: 190, protein: 14, carbs: 13, fat: 9, keto: true, id: "string-bean-chicken-breast" },
  { name: "Broccoli Beef", calories: 150, protein: 9, carbs: 13, fat: 7, keto: true, id: "broccoli-beef" },
  { name: "Mushroom Chicken", calories: 220, protein: 13, carbs: 10, fat: 13, keto: true, id: "mushroom-chicken" },
  { name: "Black Pepper Chicken", calories: 280, protein: 14, carbs: 16, fat: 19, keto: false, id: "black-pepper-chicken" },
  { name: "Kung Pao Chicken", calories: 290, protein: 16, carbs: 21, fat: 19, keto: false, id: "kung-pao-chicken" },
  { name: "Orange Chicken", calories: 490, protein: 25, carbs: 51, fat: 23, keto: false, id: "orange-chicken" },
  { name: "Beijing Beef", calories: 690, protein: 26, carbs: 57, fat: 40, keto: false, id: "beijing-beef" },
];

export default function PandaExpressKetoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="keto"
        heroBadgeLabel="Keto & Low Carb Guide"
        title="Panda Express Keto Options 2026 Complete Low Carb Guide"
        subtitle="Carb ranked entrees, keto-safe sides, and meal combos so you can order with confidence."
        heroImageSrc="/panda-express-keto-options-2026-guide.png"
        heroImageAlt="Low-carb keto style meal with grilled protein and vegetables Panda Express keto guide"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              The most keto friendly Panda Express entree is{" "}
              <strong>Grilled Teriyaki Chicken with only 8g of carbs</strong>. Other low carb options include Mushroom
              Chicken (10g carbs), String Bean Chicken Breast (13g carbs), and Broccoli Beef (13g carbs). For sides, only
              Super Greens (11g) and Mixed Vegetables (13g) are keto compatible. All rice and noodle sides exceed 80g of
              carbs. Updated April 2026.
            </p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl p-4 text-sm text-amber-950 dark:text-amber-100">
            <strong>Important:</strong> Most Panda Express sauces contain added sugar. Even keto friendly entrees may
            have more carbs than listed if extra sauce is added. Always ask for sauce on the side.
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Panda Express entrees ranked by carbs (low to high)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Carbs</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Keto?</th>
                </tr>
              </thead>
              <tbody>
                {[...ketoItems].sort((a, b) => a.carbs - b.carbs).map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center font-bold">{item.carbs}g</td>
                    <td className="p-3 text-center">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}g</td>
                    <td className="p-3 text-center">{item.keto ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Best keto meal combos at Panda Express
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Strictest Keto Meal", combo: "Grilled Teriyaki Chicken + Super Greens", totalCarbs: "19g", calories: 365, protein: "42g" },
              { title: "Low Carb High Protein", combo: "String Bean Chicken + Mixed Vegetables", totalCarbs: "26g", calories: 260, protein: "17g" },
              { title: "Keto Comfort Meal", combo: "Mushroom Chicken + Mixed Vegetables", totalCarbs: "23g", calories: 290, protein: "16g" },
              { title: "Best Keto Value", combo: "Broccoli Beef + Super Greens", totalCarbs: "24g", calories: 240, protein: "15g" },
            ].map((combo) => (
              <div key={combo.title} className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-primary">{combo.title}</h3>
                <p className="text-sm font-medium mt-1">{combo.combo}</p>
                <div className="flex gap-4 mt-2">
                  <div>
                    <p className="text-xl font-bold text-orange-600">{combo.totalCarbs}</p>
                    <p className="text-xs text-muted-foreground">total carbs</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold">{combo.calories}</p>
                    <p className="text-xs text-muted-foreground">calories</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-green-600">{combo.protein}</p>
                    <p className="text-xs text-muted-foreground">protein</p>
                  </div>
                </div>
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
              { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Items" },
              { href: "/guides/panda-express-high-protein-meals", label: "High Protein Meals" },
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Options" },
              { href: "/guides/panda-express-bowl-calories", label: "Bowl Calories Guide" },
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