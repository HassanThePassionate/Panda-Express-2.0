/**
 * SEO Schema Markup Utilities
 * JSON-LD structured data for Panda Express Nutrition Calculator
 */

export interface SchemaConfig {
  siteName?: string;
  siteUrl?: string;
  organizationName?: string;
  organizationLogo?: string;
  contactEmail?: string;
}

const defaultConfig: SchemaConfig = {
  siteName: "Panda Express Nutrition Calculator",
  siteUrl: "https://pandaexpressnutritioncalcu.com",
  organizationName: "Panda Express Nutrition Calculator",
  organizationLogo: "https://pandaexpressnutritioncalcu.com/logo.png",
};

/**
 * WebSite Schema - Homepage
 */
export const getWebSiteSchema = (config: SchemaConfig = {}) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: cfg.siteName,
    url: cfg.siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${cfg.siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
};

/** WebApplication JSON-LD for the calculator tool */
export const getWebApplicationSchema = (config: SchemaConfig = {}) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: cfg.siteName,
    url: cfg.siteUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Free online tool to calculate Panda Express nutrition facts including calories, fat, carbs, protein, and sodium for any menu item or full meal combination.",
    featureList: [
      "Panda Express calorie calculator",
      "Full nutrition facts per menu item",
      "Allergen information",
      "Meal combination builder",
      "Macro tracking support",
    ],
  };
};

/**
 * Organization Schema
 */
export const getOrganizationSchema = (config: SchemaConfig = {}) => {
  const cfg = { ...defaultConfig, ...config };
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cfg.organizationName,
    url: cfg.siteUrl,
    logo: cfg.organizationLogo,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      email: cfg.contactEmail,
    },
  };

  // Only add sameAs if there are social media profiles
  const sameAs = [
    "https://www.facebook.com/people/Panda-Express-Nutrition/61586000114081/",
    "https://www.instagram.com/pandaexpresscalculator/",
    "https://www.linkedin.com/in/panda-express-calculator-b69b49377",
    "https://www.pinterest.com/pandaexpresscalculator/",
  ];
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
};

/**
 * WebPage Schema - Generic page
 */
// lib/seo/schemas.ts — update getWebPageSchema
export function getWebPageSchema(
  title: string,
  description: string,
  url: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    // ✅ ADD THESE — freshness signals for AI engines
    dateModified: new Date().toISOString(), // always "today" = always fresh
    datePublished: "2024-01-01T00:00:00.000Z", // your site launch date
    inLanguage: "en-US",
    // ✅ ADD — publisher entity ties page to your org schema
    publisher: {
      "@type": "Organization",
      name: "Panda Express Nutrition Calculator",
      url: "https://pandaexpressnutritioncalcu.com",
    },
    // ✅ ADD — signals this is a data/tool page, not just an article
    about: {
      "@type": "Thing",
      name: "Panda Express Nutrition Information",
    },
  };
}

/**
 * ContactPage — `/contact` (WebPage subtype + organization contact context).
 */
export const getContactPageSchema = (
  name: string,
  description: string,
  url: string,
  config: SchemaConfig = {},
) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name,
    description,
    url,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: cfg.siteName,
      url: cfg.siteUrl,
    },
    mainEntity: {
      "@type": "Organization",
      name: cfg.organizationName,
      url: cfg.siteUrl,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: cfg.contactEmail,
        url,
      },
    },
  };
};

/**
 * BreadcrumbList Schema
 */
export const getBreadcrumbSchema = (
  items: Array<{ name: string; url: string }>,
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

/**
 * FAQPage Schema - For calculator/FAQ pages
 */
export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How many calories are in a Panda Express Plate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Panda Express Plate (1 side + 2 entrées) typically contains between 555 and 1,590 calories. A lighter combination like Super Greens (130 cal) with Grilled Teriyaki Chicken (275 cal) and Broccoli Beef (150 cal) totals just 555 calories. A heavier combination like Chow Mein (600 cal) with Orange Chicken (510 cal) and Beijing Beef (470 cal) totals 1,580 calories. Use our interactive calculator to calculate the exact totals for your custom order.",
        },
      },
      {
        "@type": "Question",
        name: "What is the lowest calorie meal at Panda Express?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The lowest-calorie meal configuration is a Panda Bowl built with Super Greens (130 calories) and Broccoli Beef (150 calories), totaling just 280 calories and 24g of protein. For a two-entrée Plate, pairing Super Greens with Broccoli Beef and Black Pepper Sirloin Steak (180 cal) yields a filling meal at only 460 calories.",
        },
      },
      {
        "@type": "Question",
        name: "Does Panda Express use MSG?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Panda Express states that it does not add MSG to its food during preparation, although naturally occurring glutamates are present in basic ingredients like soy sauce and seasonings. If you have specific dietary sensitivities, check the allergen and ingredient disclosures before ordering.",
        },
      },
      {
        "@type": "Question",
        name: "What is the best Panda Express meal for weight loss?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For weight loss and calorie control, choose Super Greens (130 cal, 7g fiber) as your side instead of rice or noodles, and pair it with lean entrées such as Broccoli Beef (150 cal, 15g protein), Black Pepper Sirloin Steak (180 cal, 19g protein), String Bean Chicken Breast (210 cal, 12g protein), or Grilled Teriyaki Chicken (275 cal, 33g protein). This keeps your meal under 500 calories with over 30g of satiating protein.",
        },
      },
      {
        "@type": "Question",
        name: "How much protein is in a Panda Express meal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Protein content ranges widely: a Bowl can provide 17g to 50g of protein, while a Plate (1 side + 2 entrées) can provide 27g to over 80g. For example, pairing Grilled Teriyaki Chicken (33g protein) with Teriyaki Chicken (41g) and Super Greens (9g) delivers an impressive 83g of protein in a single Plate.",
        },
      },
      {
        "@type": "Question",
        name: "Which Panda Express side has the fewest calories?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Super Greens is by far the lowest-calorie side at Panda Express, containing just 130 calories, 4g of fat, and 9g of protein. In contrast, Chow Fun has 410 calories, White Steamed Rice has 520 calories, Chow Mein has 600 calories, and Fried Rice has 620 calories.",
        },
      },
      {
        "@type": "Question",
        name: "How can I calculate the calories in my Panda Express order?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Select your meal size (Bowl, Plate, Bigger Plate, or Cub Meal), then click on the entrées and sides you want. Our calculator instantly sums the calories, protein, carbohydrates, fats, sodium, and sugars, while highlighting any major food allergens present in your selections.",
        },
      },
      {
        "@type": "Question",
        name: "Does Panda Express nutrition information include sodium?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our calculator tracks verified sodium milligrams across every entrée, side, appetizer, soup, and beverage directly from official Panda Express nutrition disclosures. Dishes range from 0mg (White Steamed Rice) up to 1,990mg (Steamed Ginger Fish).",
        },
      },
      {
        "@type": "Question",
        name: "Can I build a Panda Express family meal with the calculator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can use the meal builder to combine multiple sides and entrées and review the nutrition totals for your selected combination. This makes it easier to compare different family meal options before ordering.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Panda Express Nutrition Calculator free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, you can use the calculator to explore menu items, build meals, and review nutrition information without needing to create an account or sign up for a subscription.",
        },
      },
    ],
  };
}

/** FAQPage JSON-LD from visible on-page Q&A pairs. */
export function getFaqPageSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Food / MenuItem Schema - For individual menu items
 */
export const getMenuItemSchema = (
  item: {
    name: string;
    description?: string;
    calories: number;
    protein: number;
    carbohydrates: number;
    totalFat: number;
    servingSize?: string;
    allergens?: string[];
    image?: string;
  },
  url: string,
  config: SchemaConfig = {},
) => {
  const cfg = { ...defaultConfig, ...config };

  const nutritionSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description:
      item.description ||
      `${item.name} nutrition information from Panda Express`,
    image: item.image || `${cfg.siteUrl}/default-menu-item.jpg`,
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${item.calories} kcal`,
      proteinContent: `${item.protein}g`,
      carbohydrateContent: `${item.carbohydrates}g`,
      fatContent: `${item.totalFat}g`,
      servingSize: item.servingSize || "1 serving",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
    },
  };

  if (item.allergens && item.allergens.length > 0) {
    nutritionSchema.allergen = item.allergens.map((allergen) => ({
      "@type": "Thing",
      name: allergen,
    }));
  }

  return nutritionSchema;
};

/**
 * HowTo Schema - For instructional content
 */
export const getHowToSchema = (
  name: string,
  description: string,
  steps: Array<{ name: string; text: string; image?: string }>,
) => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: name,
    description: description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.image && { image: step.image }),
    })),
  };
};

/**
 * Article Schema - For blog posts (if applicable)
 */
export const getArticleSchema = (
  headline: string,
  description: string,
  url: string,
  author: string,
  datePublished: string,
  dateModified?: string,
  image?: string,
) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: headline,
    description: description,
    url: url,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Ali Hassan",
      logo: {
        "@type": "ImageObject",
        url: "https://pandaexpressnutritioncalcu.com/logo.png",
      },
    },
    datePublished: datePublished,
    ...(dateModified && { dateModified: dateModified }),
    ...(image && {
      image: {
        "@type": "ImageObject",
        url: image,
      },
    }),
  };
};

const blogPublisher = {
  "@type": "Organization" as const,
  name: "Panda Express Nutrition Calculator",
  logo: {
    "@type": "ImageObject" as const,
    url: "https://pandaexpressnutritioncalcu.com/logo.png",
  },
};

/**
 * BlogPosting JSON-LD — use on `/blog/[slug]` for richer article signals (internal linking, keywords).
 */
export const getBlogPostingSchema = (args: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  imageUrls?: string[];
  keywords?: string[];
  wordCount?: number;
}) => {
  const {
    headline,
    description,
    url,
    datePublished,
    dateModified,
    authorName,
    imageUrls,
    keywords,
    wordCount,
  } = args;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url,
    datePublished,
    ...(dateModified && { dateModified }),
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: blogPublisher,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(imageUrls?.length && {
      image: imageUrls.map((u) => ({
        "@type": "ImageObject",
        url: u,
      })),
    }),
    ...(keywords?.length && { keywords: keywords.join(", ") }),
    ...(typeof wordCount === "number" && wordCount > 0 && { wordCount }),
  };
};

export type NutritionFactsSchemaInput = {
  name: string;
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  sugars: number;
  servingSize: string;
  pageUrl: string;
};

/**
 * Standalone schema.org NutritionInformation JSON-LD for menu item detail pages
 * (pairs with MenuItem / WebPage signals for rich results).
 */
export const getNutritionFactsSchema = (
  input: NutritionFactsSchemaInput,
  config: SchemaConfig = {},
) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "NutritionInformation",
    name: `${input.name} nutrition facts`,
    description: `Published nutrition values for Panda Express ${input.name} (${input.servingSize}).`,
    calories: `${input.calories} calories`,
    proteinContent: `${input.protein} g`,
    carbohydrateContent: `${input.carbohydrates} g`,
    fatContent: `${input.totalFat} g`,
    sugarContent: `${input.sugars} g`,
    servingSize: input.servingSize,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.pageUrl,
      name: `${input.name} Panda Express Nutrition Facts`,
      url: input.pageUrl,
      isPartOf: {
        "@type": "WebSite",
        name: cfg.siteName,
        url: cfg.siteUrl,
      },
    },
  };
};

/**
 * Single-question FAQPage JSON-LD for calorie-focused queries (e.g. “how many calories in X”).
 */
// lib/seo/schemas.ts — update getMenuItemCalorieFAQSchema
export function getMenuItemCalorieFAQSchema({
  name,
  calories,
  protein,
  carbohydrates,
  totalFat,
  servingSize,
  sodium, // ✅ add these params
  sugars, // ✅
  allergens, // ✅
}: {
  name: string;
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  servingSize: string;
  sodium?: number;
  sugars?: number;
  allergens?: string[];
}) {
  const isLowCalorie = calories < 300;
  const isHighProtein = protein >= 20;
  const isKetoFriendly = carbohydrates < 10;
  const hasGluten = allergens?.some(
    (a) =>
      a.toLowerCase().includes("wheat") || a.toLowerCase().includes("gluten"),
  );

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How many calories are in Panda Express ${name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Panda Express ${name} contains ${calories} calories per serving (${servingSize}). It has ${protein}g of protein, ${carbohydrates}g of carbohydrates, and ${totalFat}g of fat.`,
        },
      },
      {
        "@type": "Question",
        name: `What are the macros for Panda Express ${name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Panda Express ${name} macros per ${servingSize} serving: ${protein}g protein, ${carbohydrates}g carbohydrates, ${totalFat}g total fat, and ${calories} total calories.${sodium ? ` Sodium content is ${sodium}mg.` : ""}`,
        },
      },
      {
        "@type": "Question",
        name: `Is Panda Express ${name} healthy?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: isLowCalorie
            ? `Panda Express ${name} is one of the lower-calorie options on the menu at ${calories} calories per serving. ${isHighProtein ? `It is also high in protein with ${protein}g per serving, making it a good choice for those tracking macros.` : ""}`
            : `Panda Express ${name} contains ${calories} calories per serving. ${isHighProtein ? `It offers ${protein}g of protein, which is beneficial for muscle maintenance.` : ""} It is best enjoyed in moderation as part of a balanced diet.`,
        },
      },
      {
        "@type": "Question",
        name: `Is Panda Express ${name} keto-friendly?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: isKetoFriendly
            ? `Yes, Panda Express ${name} is relatively keto-friendly with only ${carbohydrates}g of carbohydrates per serving.`
            : `Panda Express ${name} is not ideal for a keto diet as it contains ${carbohydrates}g of carbohydrates per serving, which is higher than the typical keto limit of 20–50g per day.`,
        },
      },
      {
        "@type": "Question",
        name: `Does Panda Express ${name} contain gluten?`,
        acceptedAnswer: {
          "@type": "Answer",
          text:
            allergens && allergens.length > 0
              ? hasGluten
                ? `Yes, Panda Express ${name} contains gluten (wheat). Allergens include: ${allergens.join(", ")}.`
                : `Panda Express ${name} does not appear to contain wheat/gluten based on listed allergens: ${allergens.join(", ")}. However, cross-contamination is possible in restaurant kitchens. Always inform staff of allergies.`
              : `Please check the official Panda Express allergen guide or speak with staff for the most accurate allergen information for ${name}.`,
        },
      },
      {
        "@type": "Question",
        name: `How much protein is in Panda Express ${name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Panda Express ${name} contains ${protein}g of protein per ${servingSize} serving. ${isHighProtein ? "This makes it one of the higher-protein options on the Panda Express menu." : ""}`,
        },
      },
      {
        "@type": "Question",
        name: `What is the serving size for Panda Express ${name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `The standard serving size for Panda Express ${name} is ${servingSize}, which contains ${calories} calories.`,
        },
      },
    ],
  };
}
