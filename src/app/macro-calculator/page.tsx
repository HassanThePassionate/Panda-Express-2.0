import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MacroCalculatorClient } from "@/components/macro-calculator/MacroCalculatorClient";
import { MethodologySection } from "@/components/macro-calculator/MethodologySection";
import { MacroContentSection } from "@/components/macro-calculator/MacroContentSection";
import { FaqSection, MACRO_CALCULATOR_FAQS } from "@/components/macro-calculator/FaqSection";
import { InternalLinksSection } from "@/components/macro-calculator/InternalLinksSection";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getBreadcrumbSchema,
  getFaqPageSchema,
  getWebPageSchema,
  getHowToSchema,
} from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { ShieldCheck } from "lucide-react";

const canonicalPath = "/macro-calculator";
const pageTitle = "Macro Calculator: Calculate Your Protein, Carbs & Fat";
const pageDescription =
  "Calculate your daily protein, carbs, and fat with our macro calculator. Get personalized macro targets for weight loss, muscle gain, and healthy nutrition goals.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "macro calculator",
      "calculate your protein carbs & fat",
      "macronutrient calculator",
      "daily macro calculator",
      "macro calculator for weight loss",
      "macro calculator for muscle gain",
      "tdee macro calculator",
      "protein carbs fat targets",
    ],
    canonicalPath,
  });
}

export default function MacroCalculatorPage() {
  const currentUrl = `${BASE_URL}${canonicalPath}`;

  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl, PAGE_LAST_UPDATED.macroCalculator);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Macro Calculator", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(MACRO_CALCULATOR_FAQS);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Interactive Macro Calculator",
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
      "Mifflin St Jeor BMR energy expenditure calculation",
      "Total Daily Energy Expenditure (TDEE) activity multipliers",
      "Goal adjustments: weight loss calorie deficit, muscle gain surplus, maintenance",
      "Personalized protein, carbohydrates, and healthy fats targets in grams and calories",
      "Balanced, High Protein, Low Carb, Keto, and custom macro presets",
      "Visual macronutrient split chart and per-meal distributions",
      "Side-by-side diet style comparison and real food equivalents",
    ],
  };

  const howToSchema = getHowToSchema(
    "How to Calculate Your Ideal Protein, Carbs & Fat Intake",
    "A step-by-step scientific method for calculating your ideal protein, carbohydrate, and fat targets based on your metabolic expenditure and fitness goals.",
    [
      {
        name: "Step 1: Enter Your Personal Information",
        text: "Provide your age, body weight, height, biological sex, and activity level to create an accurate estimate of your daily energy needs.",
      },
      {
        name: "Step 2: Select Your Fitness Goal",
        text: "Choose weight loss (calorie deficit), weight maintenance, or muscle gain (calorie surplus) to adjust daily energy targets.",
      },
      {
        name: "Step 3: Calculate Your Daily Calories",
        text: "Estimate your Basal Metabolic Rate (BMR) with the Mifflin St Jeor equation and multiply by your activity factor to find your Total Daily Energy Expenditure (TDEE).",
      },
      {
        name: "Step 4: Calculate Your Protein, Carbs, and Fat Targets",
        text: "Divide calories into protein for muscle repair, carbohydrates for daily energy and training, and healthy fats for hormone production and cell health.",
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
        {/* Header + Above-the-fold Intro */}
        <header className="py-10 md:py-14 bg-gradient-to-br from-background via-muted/30 to-background border-b border-border/40">
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Macro Calculator" },
                ]}
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 calculator-font">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              Evidence-Based Metabolic Formulation
            </div>

            {/* H1: Exact required title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground calculator-font tracking-tight mb-5 leading-[1.15]">
              Macro Calculator: Calculate Your Ideal Protein, Carbs &amp; Fat Intake
            </h1>

            {/* Intro paragraphs (exact copy from user request) */}
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed calculator-font max-w-4xl">
              <p>
                A macro calculator helps you find your daily protein, carbohydrates, and fat requirements based on your body information, activity level, and fitness goals. Instead of using general nutrition recommendations, this tool creates personalized macro targets that match your calorie needs and lifestyle.
              </p>
              <p>
                Our macronutrient calculator uses details such as age, weight, height, activity level, and fitness goals to estimate your daily calorie requirements. It then divides your calories into the right balance of protein, carbohydrates, and fats to support goals like weight loss, muscle growth, improved performance, or maintaining your current physique.
              </p>
            </div>
          </div>
        </header>

        {/* The Calculator Tool */}
        <section
          id="macro-calculator-tool"
          className="py-8 md:py-12 bg-gradient-to-br from-background via-muted/20 to-background scroll-mt-20"
        >
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <Suspense
              fallback={
                <div className="h-96 rounded-2xl bg-muted/40 animate-pulse flex items-center justify-center text-sm font-semibold text-muted-foreground">
                  Loading Macro Calculator...
                </div>
              }
            >
              <MacroCalculatorClient />
            </Suspense>
          </div>
        </section>

        {/* Content Sections */}
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl pb-16 space-y-10">
          {/* Understanding Macros & Editorial Content */}
          <MacroContentSection />

          {/* How This Is Calculated & Formula / Methodology */}
          <MethodologySection />

          {/* Frequently Asked Questions */}
          <FaqSection />

          {/* Related Nutrition Tools & Internal Links */}
          <InternalLinksSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
