import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeAboveCalculator } from "@/components/home/HomeAboveCalculator";
import { HomeCalculatorSection } from "@/components/home/HomeCalculatorSection";
import HomePageClient from "@/components/home/HomePageClient";
import { HomeBelowCalculator } from "@/components/home/HomeBelowCalculator";
import { ProofLoomWall } from "@/components/home/ProofLoomWall";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getFAQSchema } from "@/lib/seo/schemas";
import { AEOAnswerBlock } from "@/components/AEOAnswerBlock";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

// ❌ REMOVE: export const dynamic = "force-dynamic";
// ✅ Homepage should be statically generated — no dynamic export needed

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Nutrition Calculator: Calories, Macros & Allergens",
    description:
      "Panda Express nutrition facts for every menu item: calories, protein, carbs, fat, sodium and allergens. Most entrees list 150 to 470 calories. Build your Bowl or Plate and see your exact meal totals. Free, no sign-up.",
    keywords:
      "Panda Express nutrition, Panda Express calories, Panda Express calorie calculator, Panda Express nutrition calculator, Orange Chicken calories, Panda Express macros, Panda Express allergens, Panda Express menu nutrition facts",
    canonicalPath: "/",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,
  });
}

export default function HomePage() {
  const faqLd = getFAQSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AEOAnswerBlock
            question="What is the nutrition of a Panda Express meal?"
            answer="Panda Express nutrition varies by dish. Most entrees list 150 to 470 calories per serving, with 8g to 41g of protein. A Bowl (one side plus one entree) can total 230 to 990 calories depending on your picks, while a Plate runs higher. Use the calculator below to see exact calories, protein, carbs, fat, sodium and allergens for your meal."
          />
          <HomeAboveCalculator />
          <HomeCalculatorSection>
            <HomePageClient />
          </HomeCalculatorSection>
          <HomeBelowCalculator />
          <div className="container max-w-5xl mx-auto px-4 pb-8">
            <PopularLinks links={LINK_SETS.homepage} />
          </div>
          <ProofLoomWall />
        </main>
        <Footer />
      </div>
    </>
  );
}
