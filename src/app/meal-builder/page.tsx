import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import MealBuilderClient from "@/components/meal-builder/MealBuilderClient";
import {
  MealBuilderBelow,
  MEAL_BUILDER_FAQS,
  HOW_TO_STEPS,
} from "@/components/meal-builder/MealBuilderBelow";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getHowToSchema, getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { UtensilsCrossed } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Meal Builder — Build Your Tray & See Full Nutrition",
    description:
      "Combine multiple sides and entrées to see the full nutritional breakdown for your whole Panda Express tray. Bowl, plate, bigger plate, family tray & custom options. Free, no sign-up.",
    keywords:
      "panda express meal builder, panda express tray nutrition, panda express plate calories, combine sides and entrees, panda express full meal nutrition, tray calorie calculator",
    canonicalPath: "/meal-builder",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,
  });
}

const breadcrumbSchema = getBreadcrumbSchema([
  { name: "Home", url: `${BASE_URL}/` },
  { name: "Meal Builder", url: `${BASE_URL}/meal-builder` },
]);

const faqSchema = getFaqPageSchema(MEAL_BUILDER_FAQS);

const howToSchema = getHowToSchema(
  "How to Use the Panda Express Meal Builder",
  "Build a Bowl, Plate, Bigger Plate, Family Tray, or custom combo and review the full nutrition totals before you order.",
  HOW_TO_STEPS.map((step) => ({
    name: step.title,
    text: step.text,
    image: `${BASE_URL}${step.image.src}`,
  })),
);

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Panda Express Meal Builder",
  url: `${BASE_URL}/meal-builder`,
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Combine sides and entrées to see the full nutritional breakdown for your whole Panda Express tray. Bowl, plate, bigger plate, family tray & custom options. Free, no sign-up.",
  featureList: [
    "Panda Express interactive meal and tray builder",
    "Bowl, Plate, and Bigger Plate combo calculator",
    "Live nutrition calculation: calories, protein, carbs, fat, and sodium",
    "Custom side and entrée portion adjustments",
    "Printable meal summary export",
  ],
};

export default function MealBuilderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <section
            id="builder"
            className="py-8 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background pb-20 md:pb-16 scroll-mt-20"
          >
            <div className="container px-3 md:px-4 lg:px-6">
              <div className="mb-6">
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Meal Builder" },
                  ]}
                />
              </div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden />
                  Meal Builder
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                  Build Your Tray & See Full Nutrition
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto calculator-font">
                Add multiple sides and entrées to create your ideal Panda Express meal and see the complete nutrition breakdown in one place. Choose a Bowl, Plate, Bigger Plate, Family Tray, or create a custom combination. Your total calories, protein, carbohydrates, fat, sugar, and sodium update as you build your meal, making it easy to compare different combinations before you order.
                </p>
              </div>

              <MealBuilderClient />
            </div>
          </section>

          <MealBuilderBelow />
        </main>
        <Footer />
      </div>
    </>
  );
}
