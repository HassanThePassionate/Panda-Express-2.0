import type { Metadata } from "next";

const MAX_TITLE = 60;

export type Item = {
  slug: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  canonicalSlug?: string; // sirf size-variants ke liye
};

function buildTitle({ name, calories }: Item) {
  const full = `Panda Express ${name} Calories & Macros (${calories} Cal)`;
  return full.length <= MAX_TITLE
    ? full
    : `Panda Express ${name} Calories (${calories} Cal)`;
}

function buildDescription(item: Item) {
  const { name, calories, protein, carbs, fat } = item;
  return `${name} at Panda Express: ${calories} calories, ${protein}g protein, ${carbs}g carbs, ${fat}g fat. See allergens, sodium and how it fits your meal.`;
}

export function buildItemMetadata(item: Item): Metadata {
  return {
    title: buildTitle(item),
    description: buildDescription(item),
    alternates: { canonical: `/item/${item.canonicalSlug ?? item.slug}` },
  };
}
