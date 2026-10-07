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
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

// ❌ REMOVE: export const dynamic = "force-dynamic";
// ✅ Homepage should be statically generated — no dynamic export needed

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
   title: "Panda Express Nutrition Calculator: Calories & Allergens",
    description:
      "Build your Panda Express meal and see total calories, protein, carbs, fat and allergens. Covers Bowls, Plates, Bigger Plates and Cub Meals. Free, no sign-up.",
    keywords:
      "Panda Express calorie calculator, Panda Express nutrition calculator, Panda Express calories, Orange Chicken calories, Panda Express macros, Panda Express allergens, Panda Express menu nutrition facts",
    canonicalPath: "/",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,
  });
}

export default function HomePage() {
  const faqLd = getFAQSchema();
  const applicationLd = getWebApplicationSchema({
    siteName: "Panda Express Nutrition Facts & Calorie Calculator (2026)",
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
          <div className="container max-w-5xl mx-auto px-4 pb-8">
            <PopularLinks links={LINK_SETS.homepage} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
