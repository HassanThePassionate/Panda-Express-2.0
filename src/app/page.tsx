import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeAboveCalculator } from "@/components/home/HomeAboveCalculator";
import { HomeCalculatorSection } from "@/components/home/HomeCalculatorSection";
import HomePageClient from "@/components/home/HomePageClient";
import { HomeBelowCalculator } from "@/components/home/HomeBelowCalculator";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getFAQSchema, getWebApplicationSchema } from "@/lib/seo/schemas";

// ❌ REMOVE: export const dynamic = "force-dynamic";
// ✅ Homepage should be statically generated — no dynamic export needed

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Calorie & Nutrition Calculator (2026)",
    description:
      "Build your Panda Express meal and check calories, protein, carbs, fat, sugar, sodium, and macros for Bowls, Plates, Bigger Plates, and custom orders.",
    keywords:
      "Panda Express calorie calculator, Panda Express nutrition calculator, Panda Express calories, Orange Chicken calories, Panda Express macros, Panda Express allergens, Panda Express menu nutrition facts",
    canonicalPath: "/",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,

    // ✅ ADD: These if buildPageMetadata supports them
    // If not, add them directly in layout.tsx defaultMetadata
  });
}

export default function HomePage() {
  const faqLd = getFAQSchema();
  const applicationLd = getWebApplicationSchema({
    siteName: "Panda Express Nutrition Calculator",
    siteUrl: BASE_URL,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationLd) }}
      />

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <HomeAboveCalculator />
          <HomeCalculatorSection>
            <HomePageClient />
          </HomeCalculatorSection>
          <HomeBelowCalculator />
        </main>
        <Footer />
      </div>
    </>
  );
}