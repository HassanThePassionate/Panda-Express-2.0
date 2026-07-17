import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import MealBuilderClient from "@/components/meal-builder/MealBuilderClient";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Meal Builder",
      item: `${BASE_URL}/meal-builder`,
    },
  ],
};

export default function MealBuilderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <section className="py-8 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background pb-20 md:pb-16">
            <div className="container px-3 md:px-4 lg:px-6">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden />
                  Meal Builder
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
                  Build Your Tray & See Full Nutrition
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto calculator-font">
                  Add multiple sides and entrées together to see the complete
                  nutritional breakdown for your whole tray — not just individual
                  items. Choose a bowl, plate, bigger plate, family tray, or
                  build a custom combo.
                </p>
              </div>

              <MealBuilderClient />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
