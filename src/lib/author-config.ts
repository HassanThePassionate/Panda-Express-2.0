/**
 * Site author profile — used consistently across About, blog posts, and schema.
 *
 * Per the site's standing author rule, articles and guides are credited to
 * the site team, never to a named person.
 */
export const SITE_AUTHOR = {
  name: "Panda Express Nutrition Calculator Team",
  credentials: "Nutrition Research Team",
  bio: "Our team builds Panda Express nutrition guides and keeps calorie data aligned with official restaurant disclosures, written in plain language so you can plan meals without spreadsheets or guesswork.",
} as const;

export const SITE_REVIEWER = {
  name: "Panda Express Nutrition Calculator Team",
  credentials: "Research & Data Verification Team",
  bio: "Our team oversees nutritional data integrity, cross-referencing official restaurant disclosures, allergen audits, and editorial accuracy verification.",
} as const;
