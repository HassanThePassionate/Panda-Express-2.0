import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import Allergens from "@/components/marketing-pages/Allergens";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    // ✅ CHANGE — question-style title AI engines match against
    title:
      "Panda Express Allergen Menu 2026 — What Allergens Are in Panda Express Food?",
    // ✅ CHANGE — 50-word direct answer rule, leads with the answer
    description:
      "Panda Express menu items contain common allergens including wheat, soy, eggs, milk, shellfish, fish, peanuts, and tree nuts. Use this complete 2026 allergen guide to identify safe menu choices for gluten intolerance, nut allergies, dairy-free diets, and more.",
    // ✅ CHANGE — long-tail question keywords that match AI queries
    keywords:
      "panda express allergen menu 2026, panda express gluten free options, panda express peanut allergy, panda express dairy free, panda express soy allergy, panda express wheat allergens, panda express egg allergy, does panda express have gluten free food, panda express allergen chart",
    canonicalPath: "/panda-express-allergen-menu",
    ogImage: `${BASE_URL}/panda-express-allergen-menu.webp`,
  });
}

// ✅ ADD — all schema constants (keeps page file clean)
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Panda Express Allergen Menu",
      item: `${BASE_URL}/panda-express-allergen-menu`,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Panda Express Allergen Menu 2026 — Complete Allergen Guide",
  description:
    "Complete allergen information for all Panda Express menu items including gluten, dairy, soy, peanuts, tree nuts, shellfish, eggs, and fish.",
  url: `${BASE_URL}/panda-express-allergen-menu`,
  dateModified: new Date().toISOString(),
  datePublished: "2024-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Panda Express Food Allergens",
  },
};

// ✅ ADD — this is what gets you cited when someone asks
// "Does Panda Express have gluten free options?" in ChatGPT/Perplexity
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Panda Express have gluten-free options?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express does not have a dedicated gluten-free menu. Many items contain wheat or soy sauce (which contains wheat). However, some items may be lower in gluten — customers with celiac disease or gluten intolerance should check the full allergen chart and speak with staff before ordering.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express have peanuts or tree nuts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some Panda Express menu items contain peanuts or tree nuts, and cross-contamination is possible in restaurant kitchens. Customers with nut allergies should review the full allergen menu and inform staff before ordering.",
      },
    },
    {
      "@type": "Question",
      name: "Is Panda Express safe for dairy-free diets?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many Panda Express entrees do not contain milk as a primary ingredient, but cross-contact with dairy is possible. Customers following a dairy-free diet should review the allergen chart for each specific menu item.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express use soy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, soy is a common allergen in Panda Express food. Many entrees and sauces contain soy or soy sauce. Customers with soy allergies should carefully review the allergen information for each menu item.",
      },
    },
    {
      "@type": "Question",
      name: "Does Panda Express Orange Chicken contain allergens?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express Orange Chicken contains wheat and soy allergens. It is not suitable for people with gluten intolerance or soy allergies. Always check the current allergen guide as recipes may change.",
      },
    },
    {
      "@type": "Question",
      name: "What are the top 9 allergens found in Panda Express food?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Panda Express menu items may contain the following major allergens: wheat (gluten), soy, eggs, milk (dairy), fish, shellfish, peanuts, tree nuts, and sesame. Always review the allergen menu for each specific item before ordering.",
      },
    },
    {
      "@type": "Question",
      name: "Can I eat at Panda Express if I have a shellfish allergy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some Panda Express items contain shellfish or are prepared in environments where cross-contamination with shellfish is possible. Customers with shellfish allergies should review the allergen guide carefully and notify restaurant staff.",
      },
    },
  ],
};

// ✅ ADD — SpecialAnnouncement/Dataset helps AI understand this is
// structured reference data, not just a regular article
const datasetSchema = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Panda Express Allergen Information 2026",
  description:
    "A structured dataset of allergen information for Panda Express menu items, including the presence of wheat, soy, eggs, dairy, shellfish, fish, peanuts, tree nuts, and sesame.",
  url: `${BASE_URL}/panda-express-allergen-menu`,
  creator: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
  dateModified: new Date().toISOString(),
  keywords:
    "panda express allergens, gluten, soy, peanuts, dairy, shellfish, tree nuts",
  license: "https://creativecommons.org/licenses/by/4.0/",
};

export default function PandaExpressAllergenMenuPage() {
  return (
    <>
      {/* ✅ ADD — inject all schemas as JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <Allergens />
    </>
  );
}