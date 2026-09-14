import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FoodProteinCalculatorClient } from "@/components/food-protein-calculator/FoodProteinCalculatorClient";
import { AccuracySection } from "@/components/food-protein-calculator/AccuracySection";
import { HighProteinContentSection } from "@/components/food-protein-calculator/HighProteinContentSection";
import { FoodProteinFaqSection, FOOD_PROTEIN_FAQS } from "@/components/food-protein-calculator/FoodProteinFaqSection";
import { FoodProteinInternalLinks } from "@/components/food-protein-calculator/FoodProteinInternalLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema, getWebPageSchema, getHowToSchema } from "@/lib/seo/schemas";
import { Search, Sparkles, ShieldCheck } from "lucide-react";

const canonicalPath = "/protein-calculator";
const pageTitle = "Protein Calculator — Find Protein in Any Food";
const pageDescription =
  "Find the exact protein and macronutrient content of any food. Search whole foods and Panda Express items, customize portion sizes, build meals with running totals, and compare protein density.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "protein calculator",
      "find protein in food",
      "protein in chicken breast",
      "food protein search",
      "protein content calculator",
      "calculate protein in meal",
      "protein per 100g",
      "panda express protein calculator",
      "highest protein foods",
    ],
    canonicalPath,
  });
}

export default function ProteinCalculatorPage() {
  const currentUrl = `${BASE_URL}${canonicalPath}`;

  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Protein Calculator", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(FOOD_PROTEIN_FAQS);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Food Protein Calculator & Meal Macro Tracker",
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
      "Instant autocomplete food search across 90+ whole foods and restaurant menu items",
      "Dynamic serving unit selector for grams, ounces, cups, and pieces",
      "Common portion quick-buttons (e.g. 100g, 1 breast, 1 cup)",
      "Primary protein focal display with secondary calories, carbohydrates, and fat breakdown",
      "Multi-food meal builder with real-time running protein totals",
      "Side-by-side food comparison mode at standardized weights",
      "Top 20 protein-dense foods ranking grid",
      "Daily protein goal progress bar with localStorage synchronization",
      "Shareable meal list via URL query parameters",
    ],
  };

  const howToSchema = getHowToSchema(
    "How to Find Protein Content in Any Food",
    "A simple step-by-step guide to finding the protein content and macronutrients for any food or full meal.",
    [
      {
        name: "Search for Any Food or Menu Item",
        text: "Type any food name (e.g., chicken breast, white rice, whole eggs, or Panda Express Grilled Teriyaki Chicken) in the search bar and select your match.",
      },
      {
        name: "Choose Serving Size and Unit",
        text: "Select your preferred measurement unit (grams, ounces, cups, or pieces) and enter your quantity, or tap a quick serving preset like 100g or 1 cup.",
      },
      {
        name: "View Instant Protein and Macro Breakdown",
        text: "Inspect the bold protein output card along with secondary calorie, carbohydrate, and fat metrics and energy distribution percentages.",
      },
      {
        name: "Build a Full Meal or Compare Foods",
        text: "Click 'Add to Meal' to build a running total for multiple items, compare foods side-by-side, or track your progress against your daily target.",
      },
    ]
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Structured Data Schemas for SEO & Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Header Section: H1 + Above-the-fold Intro */}
        <header className="py-10 md:py-14 bg-gradient-to-br from-background via-muted/30 to-background border-b border-border/40">
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Protein Calculator" },
                ]}
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 calculator-font">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Interactive Food Nutrition Database
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground calculator-font tracking-tight mb-5 leading-[1.15]">
              Protein Calculator — Find Protein in Any Food
            </h1>

            {/* Intro Paragraph */}
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed calculator-font max-w-4xl">
              <p>
                Knowing the exact protein content in your meals is essential whether you are building lean muscle, managing weight loss, or ensuring balanced daily nutrition. This interactive <strong>Protein Calculator</strong> allows you to search any food—from whole food staples like chicken breast, salmon, eggs, and lentils, to official Panda Express entrees—and instantly calculate accurate protein, calories, and macronutrient values.
              </p>
              <p>
                Customize your portion sizes using practical units like grams, ounces, cups, or pieces, assemble running meal lists to view total meal protein, compare foods side-by-side at equal weights, and track your intake against your daily protein target in real time.
              </p>
            </div>
          </div>
        </header>

        {/* Section 2: The Interactive Tool */}
        <section
          id="calculator-tool"
          className="py-8 md:py-12 bg-gradient-to-br from-background via-muted/20 to-background scroll-mt-20"
        >
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <Suspense
              fallback={
                <div className="h-96 rounded-2xl bg-muted/40 animate-pulse flex items-center justify-center text-sm font-semibold text-muted-foreground">
                  Loading Protein Calculator & Database...
                </div>
              }
            >
              <FoodProteinCalculatorClient />
            </Suspense>
          </div>
        </section>

        {/* Server-Rendered Editorial Sections */}
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl pb-16 space-y-10">
          {/* Section 3: How Accurate Is This Data (E-E-A-T) */}
          <AccuracySection />

          {/* Section 4: High-Protein Foods to Add to Your Diet */}
          <HighProteinContentSection />

          {/* Section 5: Frequently Asked Questions */}
          <FoodProteinFaqSection />

          {/* Section 6: Internal Links */}
          <FoodProteinInternalLinks />
        </div>
      </main>

      <Footer />
    </div>
  );
}
