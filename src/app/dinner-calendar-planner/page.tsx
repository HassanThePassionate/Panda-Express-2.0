import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WeeklyPlannerGrid } from "@/components/dinner-calendar/WeeklyPlannerGrid";
import { DinnerCalendarContent } from "@/components/dinner-calendar/DinnerCalendarContent";
import { FaqSection } from "@/components/dinner-calendar/FaqSection";
import { HOW_TO_STEPS, DINNER_CALENDAR_FAQS } from "@/data/dinner-calendar-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getHowToSchema, getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CalendarDays } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Free Weekly Dinner Calendar & Planner | Panda Express Nutrition Calculator",
    description:
      "Interactive weekly dinner calendar & planner tool. Drag-and-drop 7-day meal planning, automatic grocery list generator, macro tracking, and free PDF/PNG export.",
    keywords:
      "dinner calendar, weekly dinner planner, meal planning tool, weekly meal calendar, printable dinner planner, dinner macro calculator, grocery list generator",
    canonicalPath: "/dinner-calendar-planner",
    ogImage: `${BASE_URL}/panda-express-nutrition-calculator.webp`,
  });
}

const breadcrumbSchema = getBreadcrumbSchema([
  { name: "Home", url: `${BASE_URL}/` },
  { name: "Dinner Calendar Planner", url: `${BASE_URL}/dinner-calendar-planner` },
]);

const faqSchema = getFaqPageSchema(DINNER_CALENDAR_FAQS);

const howToSchema = getHowToSchema(
  "How to Use the Weekly Dinner Calendar & Planner",
  "Organize your 7-day dinner menu, calculate weekly calories and protein, generate an aisle-by-aisle grocery checklist, and export printables.",
  HOW_TO_STEPS.map((step) => ({
    name: step.title,
    text: step.text,
  }))
);

// SoftwareApplication Schema for Google Rich Tool Results
const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Weekly Dinner Calendar & Planner Tool",
  url: `${BASE_URL}/dinner-calendar-planner`,
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free interactive weekly dinner calendar and planner tool featuring drag-and-drop 7-day meal grid, live macro calculation, auto-generated grocery shopping list, and 1-click PDF/PNG export.",
  featureList: [
    "7-Day interactive dinner calendar grid",
    "Drag-and-drop meal reordering with touch support",
    "Nutrition database dish autocomplete search",
    "Live weekly total calorie and protein tracker",
    "Auto-built categorized grocery shopping checklist",
    "Printable layout, PDF export, and PNG Pinterest snapshot",
  ],
};

export default function DinnerCalendarPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <section
            id="planner-tool"
            className="py-8 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background pb-20 md:pb-16 scroll-mt-20"
          >
            <div className="container px-3 md:px-4 lg:px-6">
              <div className="mb-6">
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Dinner Calendar Planner" },
                  ]}
                />
              </div>

              {/* H1 and SEO Intro Paragraph (100–150 words) */}
              <div className="text-center mb-8 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  Interactive Dinner Planner
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 calculator-font tracking-tight">
                  Free Weekly Dinner Calendar & Planner
                </h1>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed calculator-font">
                  Plan your dinners for the week with our free interactive dinner calendar and weekly dinner planner. Organize seven days of meals, track calories and protein, and build a grocery list based on your weekly plan. You can move meals between days, adjust portions, filter meals by dietary goals such as high protein or low carb, and export your completed plan as a printable PDF or PNG. Make dinner planning simpler, stay organized, and spend less time deciding what to cook each evening.
                </p>
              </div>

              {/* Client Interactive Tool Grid */}
              <Suspense fallback={<div className="h-96 rounded-2xl bg-muted/40 animate-pulse" />}>
                <WeeklyPlannerGrid />
              </Suspense>
            </div>
          </section>

          {/* Server-Rendered SEO Content Sections & FAQs */}
          <div className="container px-3 md:px-4 lg:px-6">
            <DinnerCalendarContent />
            <FaqSection />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
