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
        name: "How do I calculate the calories in my Panda Express order?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Add the sides, entrées, drinks, sauces, and extras in your order to the calculator. The meal summary automatically combines the listed calorie values for your selections and shows the total for your complete meal.",
        },
      },
      {
        "@type": "Question",
        name: "How many calories are in a Panda Express Plate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Panda Express Plate includes one side and two entrées, so the total calories depend on the specific items you choose. Select your exact side and entrées in the calculator to see the combined calorie and nutrition totals.",
        },
      },
      {
        "@type": "Question",
        name: "How many calories are in a Panda Express Bowl?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Panda Express Bowl usually combines one side with one entrée. Because each menu item has different nutrition values, the total calories vary by combination. Use the calculator above to check your exact order.",
        },
      },
      {
        "@type": "Question",
        name: "How many calories are in a Panda Express Bigger Plate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Bigger Plate includes one side and three entrées. The total calorie count depends on the items selected, so there is no single calorie number for every Bigger Plate. Add your exact selections to the calculator for the combined total.",
        },
      },
      {
        "@type": "Question",
        name: "Does the Panda Express nutrition calculator show macros?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The calculator can show available protein, carbohydrates, and fat values for individual menu items and combine them for your selected meal.",
        },
      },
      {
        "@type": "Question",
        name: "Does the calculator include sodium and sugar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Where available in the nutrition data, the calculator displays sodium and sugar along with calories, protein, carbohydrates, and fat.",
        },
      },
      {
        "@type": "Question",
        name: "Where does the nutrition information come from?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The calculator is based on published Panda Express nutrition information. We organize the data into a searchable format so users can compare items and calculate nutrition totals for complete meals.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use the calculator for a Bowl, Plate, or Bigger Plate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can combine the sides and entrées in your order to calculate the nutrition for a Bowl, Plate, Bigger Plate, Cub Meal, or custom meal.",
        },
      },
      {
        "@type": "Question",
        name: "Does the calculator include allergen information?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The calculator displays listed allergen information for available menu items. Because restaurant food may be prepared using shared equipment, allergen information should not be treated as a guarantee that an item is completely free from a specific allergen.",
        },
      },
      {
        "@type": "Question",
        name: "Is this an official Panda Express website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. This is an independent nutrition calculator and informational website. It is not affiliated with, sponsored by, or endorsed by Panda Express or Panda Restaurant Group.",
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
