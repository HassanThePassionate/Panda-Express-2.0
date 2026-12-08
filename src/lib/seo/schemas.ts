/**
 * SEO Schema Markup Utilities
 * JSON-LD structured data for Panda Express Nutrition Calculator
 */

export interface SchemaConfig {
  siteName?: string;
  siteUrl?: string;
  organizationName?: string;
  contactEmail?: string;
}

const defaultConfig: SchemaConfig = {
  siteName: "Panda Express Nutrition Calculator",
  siteUrl: "https://pandaexpressnutritioncalcu.com",
  organizationName: "Panda Express Nutrition Calculator",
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
 * WebPage Schema - Generic page.
 * `dateModified` must be the page's real last-updated date (ISO string),
 * never "today": a fake freshness date misleads search engines.
 */
export function getWebPageSchema(
  title: string,
  description: string,
  url: string,
  dateModified: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    dateModified: new Date(dateModified).toISOString(),
    datePublished: "2024-01-01T00:00:00.000Z",
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: "Panda Express Nutrition Calculator",
      url: "https://pandaexpressnutritioncalcu.com",
    },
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
    menuSection?: string;
  },
  url: string,
  config: SchemaConfig = {},
) => {
  const cfg = { ...defaultConfig, ...config };

  const nutritionSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    "@id": url,
    name: item.name,
    description:
      item.description ||
      `${item.name} nutrition information from Panda Express`,
    // Only include an image when a real one is provided. There is no
    // default item photo, so a fallback URL would be a broken link.
    ...(item.image ? { image: item.image } : {}),
    ...(item.menuSection
      ? {
          isPartOf: {
            "@type": "Menu",
            name: "Panda Express Full Menu",
            url: `${cfg.siteUrl}/panda-express-menu`,
            hasMenuSection: {
              "@type": "MenuSection",
              name: item.menuSection,
            },
          },
        }
      : {}),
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

const blogPublisher = {
  "@type": "Organization" as const,
  name: "Panda Express Nutrition Calculator",
  url: "https://pandaexpressnutritioncalcu.com",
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
    // The author is the site team, not a person, so it is an Organization.
    author: {
      "@type": "Organization",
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
