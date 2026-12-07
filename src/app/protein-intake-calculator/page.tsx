import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProteinCalculatorClient } from "@/components/protein-calculator/ProteinCalculatorClient";
import { ProteinGuideContent, DisclaimerSection } from "@/components/protein-calculator/ProteinGuideContent";
import { FaqSection, PROTEIN_CALCULATOR_FAQS } from "@/components/protein-calculator/FaqSection";
import { InternalLinksSection } from "@/components/protein-calculator/InternalLinksSection";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema, getWebPageSchema, getHowToSchema } from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { ShieldCheck } from "lucide-react";

const canonicalPath = "/protein-intake-calculator";
const pageTitle = "Protein Intake Calculator: Find Your Daily Protein Needs";
const pageDescription =
  "Calculate your daily protein needs with our protein intake calculator. Find your ideal protein target for muscle gain, weight loss, and better health.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "protein intake calculator",
      "how much protein do I need",
      "daily protein calculator",
      "protein calculator for muscle gain",
      "protein calculator for fat loss",
      "protein per kg bodyweight",
      "protein requirements",
      "protein macro calculator",
    ],
    canonicalPath,
  });
}

export default function ProteinIntakeCalculatorPage() {
  const currentUrl = `${BASE_URL}${canonicalPath}`;

  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl, PAGE_LAST_UPDATED.proteinIntakeCalculator);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Protein Intake Calculator", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(PROTEIN_CALCULATOR_FAQS);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Protein Intake Calculator",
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
      "Personalized daily protein range calculation (g/kg)",
      "Goal-based multipliers for muscle building, fat loss, active lifestyle, and health",
      "Per-meal protein breakdown for balanced nutrition",
      "Interactive food equivalents & daily protein tracker",
      "Shareable URL result encoding",
    ],
  };

  const howToSchema = getHowToSchema(
    "How to Calculate Your Daily Protein Intake",
    "Step-by-step guide to calculating your recommended daily protein intake based on your body weight, activity level, and fitness goals.",
    [
      {
        name: "Convert Body Weight Into Kilograms",
        text: "Divide your weight in pounds by 2.2046 or multiply by 0.4536 to convert your body weight into kilograms (kg).",
      },
      {
        name: "Select Your Activity Level and Goal",
        text: "Determine your protein target range: 0.8–1.0 g/kg for general health, 1.2–1.6 g/kg for active lifestyle, 1.6–2.2 g/kg for muscle building, or 1.8–2.4 g/kg for fat loss.",
      },
      {
        name: "Calculate Your Daily Protein Target",
        text: "Multiply your body weight in kilograms by your recommended protein target in grams per kilogram to get your daily protein requirement in grams.",
      },
      {
        name: "Divide Protein Across Meals",
        text: "Divide your total daily protein goal across 3 to 4 meals throughout the day (approximately 25–45g per meal) to optimize absorption and muscle protein synthesis.",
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
                  { label: "Protein Intake Calculator" },
                ]}
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 calculator-font">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              Evidence-Based Nutrition Tool
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground calculator-font tracking-tight mb-5 leading-[1.15]">
              Protein Intake Calculator
            </h1>

            {/* Intro Content */}
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed calculator-font max-w-4xl">
              <p>
                A protein intake calculator is a tool that estimates how much protein your body needs each day based on factors such as body weight, activity level, age, and fitness goals. Instead of using the same recommendation for everyone, a protein calculator adjusts your target according to your individual needs.
              </p>
              <p>
                Your daily protein requirement can change depending on what you are trying to achieve. Someone focused on general health may need a different amount of protein compared with an athlete training for muscle growth or a person trying to lose fat while maintaining lean muscle.
              </p>
              <p>
                Most protein calculators use body weight measured in kilograms and apply a recommended protein range in grams per kilogram (g/kg). This approach helps create a more accurate estimate than relying on a fixed daily number.
              </p>
              <p>
                Using a calculator can make it easier to understand your recommended daily protein intake, plan balanced meals, and track whether you are getting enough protein to support your health and fitness goals. Once you know your target, use our{" "}
                <Link
                  href="/protein-calculator"
                  className="text-primary font-semibold hover:underline"
                >
                  meal protein calculator
                </Link>{" "}
                to check real-world foods and calculate protein from food for every meal.
              </p>
            </div>
          </div>
        </header>

        {/* Section 2: The Calculator Tool */}
        <section
          id="calculator-tool"
          className="py-8 md:py-12 bg-gradient-to-br from-background via-muted/20 to-background scroll-mt-20"
        >
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <Suspense
              fallback={
                <div className="h-96 rounded-2xl bg-muted/40 animate-pulse flex items-center justify-center text-sm font-semibold text-muted-foreground">
                  Loading Protein Intake Calculator...
                </div>
              }
            >
              <ProteinCalculatorClient />
            </Suspense>
          </div>
        </section>

        {/* Server-Rendered Editorial Sections */}
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl pb-16 space-y-10">
          {/* Guide Sections (H2s: Daily needs, How it works, Muscle building, Weight loss, Activity level, High-protein foods, Tracking, Per meal, Too much protein, Methodology) */}
          <ProteinGuideContent />

          {/* H2: Frequently Asked Questions About Protein Intake */}
          <FaqSection />

          {/* H2: Related Nutrition Tools & Guides */}
          <InternalLinksSection />

          {/* H2: Disclaimer & Important Information */}
          <DisclaimerSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
