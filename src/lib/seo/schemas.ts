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
  contactEmail: "contact@pandaexpressnutritioncalcu.com",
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
        urlTemplate: `${cfg.siteUrl}/?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
};

/**
 * WebApplication — nutrition calculator on the homepage
 */
export const getWebApplicationSchema = (config: SchemaConfig = {}) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: cfg.siteName,
    url: cfg.siteUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Calculate calories, protein, carbs, and fat for Panda Express menu items and build healthier meals.",
  };
};

/**
 * Organization Schema
 */
export const getOrganizationSchema = (config: SchemaConfig = {}) => {
  const cfg = { ...defaultConfig, ...config };
  const schema: any = {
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
  // For now, we'll omit it if empty to keep schema clean
  // If you have social media profiles, add them here:
  // const sameAs = ["https://www.facebook.com/...", "https://twitter.com/..."];
  // if (sameAs.length > 0) {
  //   schema.sameAs = sameAs;
  // }

  return schema;
};

/**
 * WebPage Schema - Generic page
 */
export const getWebPageSchema = (
  title: string,
  description: string,
  url: string,
  config: SchemaConfig = {}
) => {
  const cfg = { ...defaultConfig, ...config };
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description,
    url: url,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: cfg.siteName,
      url: cfg.siteUrl,
    },
    about: {
      "@type": "Thing",
      name: "Panda Express Nutrition Information",
    },
  };
};

/**
 * BreadcrumbList Schema
 */
export const getBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => {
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
export const getFAQSchema = (faqs: Array<{ question: string; answer: string }>) => {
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
};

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
  config: SchemaConfig = {}
) => {
  const cfg = { ...defaultConfig, ...config };
  
  const nutritionSchema: any = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description || `${item.name} nutrition information from Panda Express`,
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
  steps: Array<{ name: string; text: string; image?: string }>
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
  image?: string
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

