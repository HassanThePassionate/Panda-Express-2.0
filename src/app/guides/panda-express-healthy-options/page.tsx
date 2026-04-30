import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Healthiest Panda Express Options 2026 — Nutritionist Approved Picks",
    description:
      "The healthiest Panda Express options are String Bean Chicken Breast (190 cal, 14g protein), Broccoli Beef (150 cal), and Grilled Teriyaki Chicken (275 cal, 36g protein). Complete healthy eating guide for Panda Express. Updated 2026.",
    keywords:
      "healthiest panda express, panda express healthy options, panda express nutritious food, panda express clean eating, is panda express healthy 2026, panda express low sodium, panda express weight loss options",
    canonicalPath: "/guides/panda-express-healthy-options",
    ogImage: `${BASE_URL}/panda-express-healthy-options-2026-guide.png`,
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
      name: "Healthiest Panda Express Options",
      item: `${BASE_URL}/guides/panda-express-healthy-options`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Healthiest Panda Express Options 2026",
  description:
    "Complete guide to the healthiest Panda Express menu items including low-calorie entrees, low-sodium options, and best meal combinations for weight loss and clean eating.",
  url: `${BASE_URL}/guides/panda-express-healthy-options`,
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
      name: "Is Panda Express healthy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express can be healthy when you make smart choices. Healthier options include Broccoli Beef (150 cal), String Bean Chicken Breast (190 cal), and Grilled Teriyaki Chicken (275 cal, 36g protein). The biggest health concerns at Panda Express are high sodium levels and deep-fried entrees like Orange Chicken and Beijing Beef.",
      },
    },
    {
      "@type": "Question",
      name: "What is the healthiest thing to eat at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The healthiest meal at Panda Express is Grilled Teriyaki Chicken (275 cal, 36g protein, 8g carbs) paired with Super Greens (90 cal, 6g protein, 11g carbs). This combination provides 42g of protein at only 365 calories with minimal fat and carbohydrates.",
      },
    },
    {
      "@type": "Question",
      name: "What Panda Express items are low in sodium?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The lowest sodium Panda Express items are Mixed Vegetables (340mg), Super Greens (370mg), and Broccoli Beef (520mg). High-sodium items to avoid include Orange Chicken (820mg) and Beijing Beef (1,470mg). Most Panda Express entrees contain between 500-1,500mg of sodium per serving.",
      },
    },
    {
      "@type": "Question",
      name: "Can you eat Panda Express and lose weight?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, you can eat Panda Express and lose weight by choosing low-calorie options. A bowl of Broccoli Beef (150 cal) with Super Greens (90 cal) is only 240 calories — significantly less than the typical 900-1,100 calorie bowl most people order. Avoid fried rice, chow mein, and battered entrees.",
      },
    },
    {
      "@type": "Question",
      name: "What should I avoid at Panda Express for health?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For healthier choices, avoid these high-calorie, high-sodium Panda Express items: Beijing Beef (690 cal, 1,470mg sodium), Honey Walnut Shrimp (510 cal), Fried Rice (620 cal), and Chow Mein (510 cal). Also avoid adding extra sauces, which significantly increase sugar and sodium content.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express healthier than McDonald's?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express can be healthier than McDonald's depending on your choices. Panda Express offers more vegetable-based entrees and fresher ingredients. However, sodium levels at Panda Express are often higher. Choosing grilled options like Teriyaki Chicken at Panda Express vs fried options at McDonald's makes Panda Express the healthier choice.",
      },
    },
    {
      "@type": "Question",
      name: "What is the healthiest Panda Express side dish?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The healthiest Panda Express side dish is Super Greens at 90 calories with 6g protein, 11g carbs, and 2g fat. It contains a blend of kale, broccoli, and cabbage. Mixed Vegetables (70 cal) is the lowest calorie side. Both are significantly healthier than Fried Rice (620 cal) or Chow Mein (510 cal).",
      },
    },
    {
      "@type": "Question",
      name: "How much sodium is too much at Panda Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FDA recommends less than 2,300mg of sodium per day. A typical Panda Express plate with Orange Chicken and Fried Rice can contain over 1,500mg of sodium — more than 65% of your daily limit in a single meal. To stay within healthy sodium limits at Panda Express, choose low-sodium entrees and sides.",
      },
    },
  ],
};

const healthyEntrees = [
  { name: "Broccoli Beef", calories: 150, protein: 9, carbs: 13, fat: 7, sodium: 520, score: 95, id: "broccoli-beef", note: "Highest fiber, lowest calorie" },
  { name: "String Bean Chicken Breast", calories: 190, protein: 14, carbs: 13, fat: 9, sodium: 490, score: 93, id: "string-bean-chicken-breast", note: "Lowest sodium entree" },
  { name: "Grilled Teriyaki Chicken", calories: 275, protein: 36, carbs: 8, fat: 13, sodium: 530, score: 91, id: "grilled-teriyaki-chicken", note: "Best protein source, not fried" },
  { name: "Mushroom Chicken", calories: 220, protein: 13, carbs: 10, fat: 13, sodium: 760, score: 82, id: "mushroom-chicken", note: "Good low-carb option" },
  { name: "Black Pepper Chicken", calories: 280, protein: 14, carbs: 16, fat: 19, sodium: 860, score: 74, id: "black-pepper-chicken", note: "Moderate choice" },
  { name: "Kung Pao Chicken", calories: 290, protein: 16, carbs: 21, fat: 19, sodium: 900, score: 70, id: "kung-pao-chicken", note: "Higher sodium" },
  { name: "Orange Chicken", calories: 490, protein: 25, carbs: 51, fat: 23, sodium: 820, score: 45, id: "orange-chicken", note: "High sugar, battered & fried" },
  { name: "Beijing Beef", calories: 690, protein: 26, carbs: 57, fat: 40, sodium: 1470, score: 20, id: "beijing-beef", note: "Highest calorie & sodium" },
];

const healthySides = [
  { name: "Mixed Vegetables", calories: 70, protein: 3, carbs: 13, fat: 0, sodium: 340, healthy: true },
  { name: "Super Greens", calories: 90, protein: 6, carbs: 11, fat: 2, sodium: 370, healthy: true },
  { name: "Steamed White Rice", calories: 380, protein: 7, carbs: 86, fat: 0, sodium: 0, healthy: false },
  { name: "Brown Steamed Rice", calories: 420, protein: 9, carbs: 86, fat: 4, sodium: 15, healthy: false },
  { name: "Chow Mein", calories: 510, protein: 13, carbs: 80, fat: 13, sodium: 980, healthy: false },
  { name: "Fried Rice", calories: 620, protein: 18, carbs: 85, fat: 23, sodium: 850, healthy: false },
];

export default function PandaExpressHealthyOptionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GuidePageShell
        variant="healthy"
        heroBadgeLabel="Healthy eating guide"
        title="Healthiest Panda Express Options 2026 — Complete Nutrition Guide"
        subtitle="Health scores, sodium-smart sides, meal combos, and FAQs for clean plates at Panda Express."
        heroImageSrc="/panda-express-healthy-options-2026-guide.png"
        heroImageAlt="Panda Express healthy options 2026 — infographic with Super Greens, grilled chicken, and lighter bowls"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              The healthiest Panda Express entrees are{" "}
              <strong>String Bean Chicken Breast (190 cal, 14g protein, lowest sodium)</strong>,{" "}
              <strong>Broccoli Beef (150 cal, highest fiber)</strong>, and{" "}
              <strong>Grilled Teriyaki Chicken (275 cal, 36g protein — not fried)</strong>. Pair with Super Greens (90
              cal) for the healthiest possible meal at Panda Express. Avoid Beijing Beef (690 cal, 1,470mg sodium) and
              Fried Rice (620 cal). Updated April 2026.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 calculator-font">
            Panda Express entrees ranked by healthiness
          </h2>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            Health score based on calories, protein density, sodium, fat content, and cooking method.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Entree</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Sodium</th>
                  <th className="text-center p-3 font-semibold">Health Score</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                {healthyEntrees.map((item, i) => (
                  <tr key={item.id} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3">
                      <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-3 text-center">{item.calories}</td>
                    <td className="p-3 text-center font-medium">{item.protein}g</td>
                    <td className="p-3 text-center">{item.sodium}mg</td>
                    <td className="p-3 text-center">
                      <span className={`font-bold ${item.score >= 85 ? "text-green-600" : item.score >= 65 ? "text-yellow-600" : "text-red-500"}`}>
                        {item.score}/100
                      </span>
                    </td>
                    <td className="p-3 text-xs text-muted-foreground">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">Healthiest Panda Express sides</h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Side</th>
                  <th className="text-center p-3 font-semibold">Calories</th>
                  <th className="text-center p-3 font-semibold">Protein</th>
                  <th className="text-center p-3 font-semibold">Sodium</th>
                  <th className="text-center p-3 font-semibold">Healthy?</th>
                </tr>
              </thead>
              <tbody>
                {healthySides.map((item, i) => (
                  <tr key={item.name} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-center">{item.calories}</td>
                    <td className="p-3 text-center">{item.protein}g</td>
                    <td className="p-3 text-center">{item.sodium}mg</td>
                    <td className="p-3 text-center">{item.healthy ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            5 tips for eating healthy at Panda Express
          </h2>
          <div className="space-y-3">
            {[
              { tip: "Choose Super Greens or Mixed Vegetables as your side", detail: "Saves 430-530 calories compared to Fried Rice or Chow Mein." },
              { tip: "Order Grilled Teriyaki Chicken instead of Orange Chicken", detail: "Saves 215 calories and 43g of carbs in a single swap." },
              { tip: "Ask for sauce on the side", detail: "Sauces contain hidden sugars and sodium. Controlling the amount cuts sodium by up to 40%." },
              { tip: "Avoid double entrees when possible", detail: "A 3-entree plate can easily exceed 1,500 calories. Stick to 1-2 entrees maximum." },
              { tip: "Drink water instead of soda", detail: "A large soda at Panda Express adds 300+ empty calories to your meal." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-border/60 bg-muted/20 p-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center flex-shrink-0 text-sm">
                  {i + 1}
                </div>
                <div>
                  <p className="font-semibold">{item.tip}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">Best healthy meal combos</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Cleanest Meal", combo: "Grilled Teriyaki Chicken + Super Greens", calories: 365, protein: "42g", sodium: "900mg", note: "Best overall health profile" },
              { title: "Lowest Calorie", combo: "Broccoli Beef + Mixed Vegetables", calories: 220, protein: "12g", sodium: "860mg", note: "Best for weight loss" },
              { title: "Lowest Sodium", combo: "String Bean Chicken + Mixed Vegetables", calories: 260, protein: "17g", sodium: "830mg", note: "Best for heart health" },
              { title: "Highest Fiber", combo: "Broccoli Beef + Super Greens", calories: 240, protein: "15g", sodium: "890mg", note: "Best for digestion & satiety" },
            ].map((combo) => (
              <div key={combo.title} className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-semibold text-primary">{combo.title}</h3>
                <p className="text-sm font-medium mt-1">{combo.combo}</p>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div>
                    <p className="text-lg font-bold">{combo.calories}</p>
                    <p className="text-xs text-muted-foreground">calories</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-600">{combo.protein}</p>
                    <p className="text-xs text-muted-foreground">protein</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-orange-500">{combo.sodium}</p>
                    <p className="text-xs text-muted-foreground">sodium</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 border-t pt-2">{combo.note}</p>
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
              { href: "/guides/panda-express-high-protein-meals", label: "High Protein Panda Express Meals" },
              { href: "/guides/panda-express-keto-options", label: "Panda Express Keto Options" },
              { href: "/guides/panda-express-bowl-calories", label: "Panda Express Bowl Calories" },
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