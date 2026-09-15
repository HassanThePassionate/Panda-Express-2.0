/**
 * Central site configuration for trust pages, contact info, and navigation.
 */

/** Affiliate deep link for More Than Matcha. */
export const MATCHA_AWIN_DEEP_LINK = "https://tidd.ly/4fQCDWF";

export const SITE_CONTACT_EMAIL = "contact@pandaexpressnutritioncalcu.com";

export const SITE_RESPONSE_TIME =
  "We typically respond within 24 to 48 hours on business days.";

/** ISO date strings for Last Updated displays */
export const PAGE_LAST_UPDATED = {
  about: "2026-08-14",
  contact: "2026-04-29",
  dataSources: "2026-07-06",
  disclaimer: "2026-07-06",
  privacy: "2026-04-29",
  terms: "2026-04-29",
  guides: "2026-04-29",
  calculator: "2026-04-29",
  proteinCalculator: "2026-09-08",
  macroCalculator: "2026-09-11",
} as const;

export const POPULAR_PAGES = [
  { href: "/", label: "Nutrition Calculator" },
  { href: "/protein-calculator", label: "Protein Calculator" },
  { href: "/macro-calculator", label: "Macro Calculator" },
  { href: "/meal-builder", label: "Meal Builder" },
  { href: "/protein-intake-calculator", label: "Protein Intake Calculator" },
  { href: "/dinner-calendar-planner", label: "Weekly Dinner Planner" },
  { href: "/panda-express-menu", label: "Full Menu Nutrition" },
  { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Items" },
  { href: "/guides/panda-express-high-protein-meals", label: "High Protein Meals" },
  { href: "/guides/panda-express-keto-options", label: "Keto Options Guide" },
  { href: "/panda-express-allergen-menu", label: "Allergen Menu" },
  { href: "/panda-express-hours", label: "Panda Express Hours" },
] as const;

export const TRUST_LINKS = [
  { href: "/about", label: "About" },
  { href: "/data-sources", label: "Data Sources" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact", label: "Contact" },
] as const;

export const RELATED_GUIDES = [
  { href: "/panda-express-hours", label: "Panda Express Hours (2026)" },
  { href: "/protein-intake-calculator", label: "Protein Intake Calculator" },
  { href: "/panda-express-cub-meal-calculator", label: "Cub Meal Calculator" },
  { href: "/guides/healthy-ordering-guide", label: "Healthy Ordering Guide" },
  { href: "/guides/low-calories-options", label: "Low Calorie Options" },
  { href: "/guides/high-proteins-meals", label: "High Protein Meals" },
  { href: "/guides/panda-express-healthy-options", label: "Healthiest Options" },
  { href: "/guides/panda-express-bowl-calories", label: "Bowl & Plate Calories" },
  { href: "/guides/panda-express-keto-options", label: "Keto Options" },
  { href: "/guides/lowest-calorie-panda-express-items", label: "Lowest Calorie Items" },
  { href: "/guides/panda-express-high-protein-meals", label: "Highest Protein Meals" },
] as const;
