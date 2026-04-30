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
import {
  getWebSiteSchema,
  getWebApplicationSchema,
  getFAQSchema,          // ✅ ADD: FAQ schema for rich snippets
} from "@/lib/seo/schemas";

// ❌ REMOVE: export const dynamic = "force-dynamic";
// ✅ Homepage should be statically generated — no dynamic export needed

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title:
      "Panda Express Nutrition Calculator 2026 — Calories, Protein & Allergens",
    description:
      "Track calories, protein, carbs, fat & allergens for every Panda Express dish. Free nutrition calculator — no sign-up, works on mobile, updated 2026.",
    keywords:
      "Panda Express nutrition calculator, Panda Express calories, Orange Chicken calories, Panda Express macros, Panda Express allergens, Panda Express menu nutrition facts",
    canonicalPath: "/",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,

    // ✅ ADD: These if buildPageMetadata supports them
    // If not, add them directly in layout.tsx defaultMetadata
  });
}

export default function HomePage() {
  const websiteLd = getWebSiteSchema();
  const appLd = getWebApplicationSchema();
  const faqLd = getFAQSchema();  // ✅ ADD this

  return (
    <>
      {/* ✅ Schema scripts — keep these exactly like this */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      {/* ✅ ADD: FAQ schema — Google shows this as rich snippet in search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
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