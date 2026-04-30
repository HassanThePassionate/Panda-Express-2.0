import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/lib/seo/canonical";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GuidePageShell } from "@/components/guides/GuidePageShell";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express vs Chipotle Nutrition 2026 — Which is Healthier?",
    description:
      "Panda Express entrees average 350 calories vs Chipotle burrito bowls at 700-900 calories. Full side-by-side nutrition comparison of Panda Express vs Chipotle including calories, protein, sodium, and value. Updated 2026.",
    keywords:
      "panda express vs chipotle, panda express or chipotle healthier, panda express chipotle calories, chipotle vs panda express nutrition 2026, fast food nutrition comparison, panda express chipotle protein",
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
      name: "Panda Express vs Chipotle Nutrition",
      item: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Panda Express vs Chipotle Nutrition 2026 — Which is Healthier?",
  description:
    "A complete side-by-side nutrition comparison of Panda Express and Chipotle, covering calories, protein, sodium, carbs, cost, and diet compatibility.",
  url: `${BASE_URL}/guides/panda-express-vs-chipotle-nutrition`,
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
      name: "Is Panda Express healthier than Chipotle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your health goals. Panda Express individual entrees are lower in calories (150-490 cal) than a Chipotle burrito bowl (700-1,100 cal). However, Chipotle uses fresher ingredients, more fiber-rich foods, and fewer processed sauces. For calorie control, Panda Express wins. For ingredient quality and fiber, Chipotle wins.",
      },
    },
    {
      "@type": "Question",
      name: "Which has more calories — Panda Express or Chipotle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A full Chipotle burrito bowl averages 700-1,100 calories, while a Panda Express bowl averages 500-1,100 calories. Per item, Panda Express entrees (150-490 cal each) are lower than Chipotle's full meal. However, both restaurants can reach similar calorie totals for a complete meal.",
      },
    },
    {
      "@type": "Question",
      name: "Which has more protein — Panda Express or Chipotle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chipotle typically has more protein per meal. A Chipotle chicken bowl provides 40-55g of protein, while a Panda Express bowl with Grilled Teriyaki Chicken provides 36-43g of protein. Both are excellent protein sources, but Chipotle's larger portion sizes result in higher overall protein content.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express or Chipotle better for weight loss?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For weight loss, Panda Express can be better because individual entrees are lower in calories, making portion control easier. A Panda Express bowl with low-calorie items can be as low as 240 calories. A Chipotle bowl rarely falls below 500-600 calories even with careful choices. However, Chipotle's higher fiber content may help you feel fuller longer.",
      },
    },
    {
      "@type": "Question",
      name: "Which is cheaper — Panda Express or Chipotle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express is generally cheaper than Chipotle. A Panda Express plate (2 entrees + 1 side) costs approximately $10-$13, while a Chipotle burrito bowl costs approximately $10-$14. Panda Express also offers larger portions through bigger plate options, making it better value per calorie.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express or Chipotle better for keto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chipotle is generally better for keto than Panda Express. Chipotle offers a keto bowl with salad base, meat, cheese, guacamole, and salsa for under 15g carbs. At Panda Express, the most keto-friendly meal is Grilled Teriyaki Chicken with Super Greens for 19g carbs. Both can work for keto with careful selection.",
      },
    },
    {
      "@type": "Question",
      name: "Which has less sodium — Panda Express or Chipotle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chipotle generally has less sodium than Panda Express. Panda Express entrees range from 490-1,470mg sodium per serving, while Chipotle bowls typically contain 500-1,100mg for the whole meal. If sodium is a concern, Chipotle is the healthier choice, or choose low-sodium Panda Express options like String Bean Chicken (490mg).",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express use real chicken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Panda Express uses real chicken in all its entrees. Grilled Teriyaki Chicken uses whole chicken breast. Other entrees like Orange Chicken and Kung Pao Chicken use chicken that is battered and fried. Chipotle also uses real, responsibly sourced chicken that is marinated and grilled.",
      },
    },
  ],
};

const comparisonData = [
  {
    category: "Average Meal Calories",
    pandaExpress: "500-1,100 cal",
    chipotle: "700-1,100 cal",
    winner: "panda",
    note: "Per complete bowl",
  },
  {
    category: "Lowest Calorie Option",
    pandaExpress: "240 cal (Super Greens + Broccoli Beef)",
    chipotle: "~500 cal (Salad bowl, no rice)",
    winner: "panda",
    note: "Panda wins on minimum calories",
  },
  {
    category: "Protein per Meal",
    pandaExpress: "36-43g",
    chipotle: "40-55g",
    winner: "chipotle",
    note: "Chipotle's larger portions = more protein",
  },
  {
    category: "Sodium per Meal",
    pandaExpress: "800-1,800mg",
    chipotle: "500-1,100mg",
    winner: "chipotle",
    note: "Chipotle significantly lower sodium",
  },
  {
    category: "Fiber Content",
    pandaExpress: "2-5g",
    chipotle: "8-15g",
    winner: "chipotle",
    note: "Beans & brown rice boost fiber",
  },
  {
    category: "Ingredient Quality",
    pandaExpress: "Moderate",
    chipotle: "Higher (non-GMO, responsibly sourced)",
    winner: "chipotle",
    note: "Chipotle uses fresher ingredients",
  },
  {
    category: "Keto Friendliness",
    pandaExpress: "Possible (19g carbs min)",
    chipotle: "Better (~10-15g carbs min)",
    winner: "chipotle",
    note: "Chipotle easier for strict keto",
  },
  {
    category: "Average Price",
    pandaExpress: "$10-$13 (plate)",
    chipotle: "$10-$14 (bowl)",
    winner: "panda",
    note: "Panda slightly more affordable",
  },
  {
    category: "Calorie Control",
    pandaExpress: "Easier (separate items)",
    chipotle: "Harder (built in portions)",
    winner: "panda",
    note: "Panda's modular menu is easier to control",
  },
  {
    category: "Gluten-Free Options",
    pandaExpress: "Very limited",
    chipotle: "More options available",
    winner: "chipotle",
    note: "Most Panda items contain soy/wheat",
  },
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
        title="Panda Express vs Chipotle Nutrition 2026 — Which is Healthier?"
        subtitle="Calories, protein, sodium, fiber, and diet goals side by side — plus the best picks at each chain."
        heroImageSrc="/panda-express-vs-chipotle-nutrition-2026-guide.png"
        heroImageAlt="Panda Express plates vs Chipotle bowl — nutrition comparison infographic"
      >
        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-5">
            <p className="text-base font-medium leading-relaxed text-foreground">
              <strong>For calorie control: Panda Express wins — </strong>
              individual entrees start at 150 calories, and a full bowl can be as low as 240 calories.{" "}
              <strong>For ingredient quality and sodium: Chipotle wins — </strong>
              fresher ingredients, more fiber, and significantly less sodium per meal. The better choice depends on your
              specific diet goals. Updated April 2026.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="border-2 border-primary rounded-xl p-5 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Choose Panda Express if you want</p>
            <ul className="text-sm space-y-1 text-left mt-3">
              {["Lower calorie individual items", "Easier portion control", "More affordable price", "Variety of protein options", "Lower calorie minimums"].map((i) => (
                <li key={i} className="flex items-center gap-2"><span className="text-green-500">✓</span>{i}</li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-muted rounded-xl p-5 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Choose Chipotle if you want</p>
            <ul className="text-sm space-y-1 text-left mt-3">
              {["Higher quality ingredients", "More fiber per meal", "Lower sodium overall", "Better gluten-free options", "Better keto compatibility"].map((i) => (
                <li key={i} className="flex items-center gap-2"><span className="text-blue-500">✓</span>{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Complete nutrition comparison table
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Category</th>
                  <th className="text-center p-3 font-semibold">🐼 Panda Express</th>
                  <th className="text-center p-3 font-semibold">🌯 Chipotle</th>
                  <th className="text-center p-3 font-semibold">Winner</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={row.category} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-3 font-medium">{row.category}</td>
                    <td className={`p-3 text-center text-sm ${row.winner === "panda" ? "font-bold text-primary" : "text-muted-foreground"}`}>
                      {row.pandaExpress}
                    </td>
                    <td className={`p-3 text-center text-sm ${row.winner === "chipotle" ? "font-bold text-blue-600" : "text-muted-foreground"}`}>
                      {row.chipotle}
                    </td>
                    <td className="p-3 text-center">
                      {row.winner === "panda" ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">🐼 Panda</span>
                      ) : (
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">🌯 Chipotle</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Which is better for your diet goal?
          </h2>
          <div className="space-y-3">
            {[
              { goal: "Weight Loss", verdict: "Panda Express", reason: "Lower calorie options available. A 240-cal Panda bowl beats any Chipotle option for calorie deficit." },
              { goal: "Muscle Building", verdict: "Chipotle", reason: "Higher protein per meal (40-55g) with cleaner, unprocessed sources. Better for lean muscle gains." },
              { goal: "Keto Diet", verdict: "Chipotle", reason: "Easier to build a truly low carb meal. Panda Express sauces add hidden carbs." },
              { goal: "Heart Health", verdict: "Chipotle", reason: "Significantly lower sodium. Panda Express sodium levels are high, which is a concern for blood pressure." },
              { goal: "Budget Eating", verdict: "Panda Express", reason: "Generally cheaper per meal, especially with a bigger plate (3 entrees + side)." },
              { goal: "Gluten-Free", verdict: "Chipotle", reason: "Chipotle has clearly labeled gluten free options. Almost all Panda Express items contain wheat or soy." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 border rounded-xl p-4 items-start">
                <div className="min-w-[120px]">
                  <p className="text-xs text-muted-foreground">Goal</p>
                  <p className="font-semibold text-sm">{item.goal}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Better Choice</p>
                  <p className={`font-bold text-sm ${item.verdict === "Panda Express" ? "text-primary" : "text-blue-600"}`}>
                    {item.verdict === "Panda Express" ? "🐼" : "🌯"} {item.verdict}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 calculator-font">
            Best healthy picks from each restaurant
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-5">
              <h3 className="font-bold text-lg mb-3">🐼 Best Panda Express Picks</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { name: "Broccoli Beef", detail: "150 cal lowest calorie entree", id: "broccoli-beef" },
                  { name: "Grilled Teriyaki Chicken", detail: "36g protein best protein source", id: "grilled-teriyaki-chicken" },
                  { name: "String Bean Chicken", detail: "190 cal, lowest sodium entree", id: "string-bean-chicken-breast" },
                  { name: "Super Greens side", detail: "Only 90 cal, 6g protein", id: null },
                ].map((item) => (
                  <li key={item.name} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <div>
                      {item.id ? (
                        <Link href={`/item/${item.id}`} className="font-medium text-primary hover:underline">
                          {item.name}
                        </Link>
                      ) : (
                        <span className="font-medium">{item.name}</span>
                      )}
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-5">
              <h3 className="font-bold text-lg mb-3">🌯 Best Chipotle Picks</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { name: "Chicken Bowl (no rice)", detail: "~500 cal, 40g protein" },
                  { name: "Sofritas Bowl", detail: "~400 cal, good fiber, plant-based" },
                  { name: "Steak Salad Bowl", detail: "~500 cal, high protein, low carb" },
                  { name: "Barbacoa Bowl", detail: "~500 cal, lean protein option" },
                ].map((item) => (
                  <li key={item.name} className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">✓</span>
                    <div>
                      <span className="font-medium">{item.name}</span>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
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
              { href: "/guides/panda-express-healthy-options", label: "Healthiest Panda Express Options" },
              { href: "/guides/panda-express-bowl-calories", label: "Panda Express Bowl Calories" },
              { href: "/panda-express-allergen-menu", label: "Panda Express Allergen Guide" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-primary hover:underline">
                → {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center px-2">
          Panda Express data sourced from official Panda Express nutrition disclosures. Chipotle data sourced from
          Chipotle&apos;s official nutrition information. Updated April 2026. Not affiliated with Panda Restaurant Group,
          Inc. or Chipotle Mexican Grill, Inc.
        </p>
      </GuidePageShell>
    </>
  );
}