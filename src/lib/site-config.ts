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
  calculator: "2026-10-04",
  proteinCalculator: "2026-09-14",
  macroCalculator: "2026-09-11",
  proteinIntakeCalculator: "2026-09-14",
  mealBuilder: "2026-10-04",
  dinnerCalendarPlanner: "2026-10-04",
  cubMealCalculator: "2026-10-04",
  menu: "2026-10-04",
  menuItems: "2026-09-21",
  allergenMenu: "2026-10-04",
  hours: "2026-12-10",
  blog: "2026-10-04",
  search: "2026-10-04",
  lowestCalorieGuide: "2026-10-04",
  bowlCaloriesGuide: "2026-10-04",
  highProteinGuide: "2026-09-14",
  ketoGuide: "2026-09-21",
  chipotleGuide: "2026-09-21",
  healthyGuide: "2026-08-14",
} as const;

export const PANDA_EXPRESS_NUTRITION_LINKS = [
  { href: "/", label: "Panda Express Nutrition Calculator" },
  { href: "/panda-express-menu", label: "Panda Express Menu Nutrition" },
  { href: "/meal-builder", label: "Panda Express Meal Builder" },
  { href: "/guides/panda-express-bowl-calories", label: "Panda Express Calories" },
  { href: "/guides/panda-express-high-protein-meals", label: "High-Protein Meals" },
  { href: "/guides/lowest-calorie-panda-express-items", label: "Low-Calorie Options" },
  { href: "/panda-express-allergen-menu", label: "Panda Express Allergen Menu" },
] as const;

export const NUTRITION_TOOLS_LINKS = [
  { href: "/macro-calculator", label: "Daily Macro Calculator" },
  { href: "/protein-calculator", label: "Protein Calculator" },
  { href: "/protein-intake-calculator", label: "Protein Intake Calculator" },
  { href: "/dinner-calendar-planner", label: "Weekly Dinner Planner" },
] as const;

export const GUIDES_INFORMATION_LINKS = [
  { href: "/guides/panda-express-keto-options", label: "Keto Options Guide" },
  { href: "/blog", label: "Nutrition Blog" },
  { href: "/guides", label: "All Guides" },
  { href: "/panda-express-hours", label: "Panda Express Hours" },
] as const;

export const POPULAR_PAGES = [
  { href: "/", label: "Panda Express Nutrition Calculator" },
  { href: "/panda-express-menu", label: "Panda Express Menu Nutrition" },
  { href: "/meal-builder", label: "Panda Express Meal Builder" },
  { href: "/guides/panda-express-bowl-calories", label: "Panda Express Calories" },
  { href: "/guides/panda-express-high-protein-meals", label: "High-Protein Meals" },
  { href: "/guides/lowest-calorie-panda-express-items", label: "Low-Calorie Options" },
  { href: "/panda-express-allergen-menu", label: "Panda Express Allergen Menu" },
  { href: "/macro-calculator", label: "Daily Macro Calculator" },
  { href: "/protein-calculator", label: "Protein Calculator" },
  { href: "/protein-intake-calculator", label: "Protein Intake Calculator" },
  { href: "/dinner-calendar-planner", label: "Weekly Dinner Planner" },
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
  { href: "/guides/lowest-calorie-panda-express-items", label: "Low Calorie Options" },
  { href: "/guides/panda-express-high-protein-meals", label: "High Protein Meals" },
  { href: "/guides/panda-express-bowl-calories", label: "Bowl & Plate Calories" },
  { href: "/guides/panda-express-keto-options", label: "Keto Options" },
] as const;
