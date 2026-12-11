import type { MenuItem } from "@/data/menuData";
import { getItemById, menuItems } from "@/data/menuData";

export type MenuItemFaq = {
  question: string;
  answer: string;
};

export type MenuItemArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type MenuItemPairing = {
  id: string;
  name: string;
  note?: string;
};

export type MenuItemResourceLink = {
  href: string;
  label: string;
};

export type MenuItemArticle = {
  overview: string;
  sections: MenuItemArticleSection[];
  faqs: MenuItemFaq[];
  mealCombos: MenuItemPairing[];
  pairings: MenuItemPairing[];
  pairingsHeading: string;
  mealBuilderCta: string;
  resourceLinks: MenuItemResourceLink[];
};

const ENTREE_CATEGORIES = new Set<MenuItem["category"]>([
  "Chicken",
  "Chicken Breast",
  "Beef",
  "Seafood",
  "Specialty",
  "Vegetables",
]);

const STANDARD_SIDE_IDS = [
  "super-greens",
  "chow-mein",
  "fried-rice",
  "white-steamed-rice",
  "chow-fun",
] as const;

const ENTREE_POOL_IDS = [
  "grilled-teriyaki-chicken",
  "orange-chicken",
  "kung-pao-chicken",
  "broccoli-beef",
  "black-pepper-sirloin-steak",
  "string-bean-chicken-breast",
  "mushroom-chicken",
  "honey-walnut-shrimp",
  "beijing-beef",
] as const;

const FALLBACK_IDS = [
  "grilled-teriyaki-chicken",
  "orange-chicken",
  "super-greens",
  "chow-mein",
  "fried-rice",
  "broccoli-beef",
] as const;

function isCubLine(item: MenuItem): boolean {
  return (
    item.category === "Cub Meals" ||
    item.name.includes("Cub Meal") ||
    item.id.includes("-cub-meal")
  );
}

function isEntree(item: MenuItem): boolean {
  return ENTREE_CATEGORIES.has(item.category);
}

function isSide(item: MenuItem): boolean {
  return item.category === "Sides";
}

function existingById(ids: readonly string[]): MenuItem[] {
  return ids
    .map((id) => getItemById(id))
    .filter((row): row is MenuItem => Boolean(row));
}

function cubCounterpart(item: MenuItem): MenuItem | undefined {
  if (isCubLine(item)) {
    const baseId = item.id.endsWith("-cub-meal-entree")
      ? item.id.replace(/-cub-meal-entree$/, "")
      : item.id.replace(/-cub-meal$/, "");
    if (baseId === item.id) return undefined;
    const match = getItemById(baseId);
    return match && match.id !== item.id ? match : undefined;
  }
  return getItemById(`${item.id}-cub-meal`) || getItemById(`${item.id}-cub-meal-entree`);
}

function categoryPeers(item: MenuItem): MenuItem[] {
  return menuItems.filter(
    (other) =>
      other.id !== item.id &&
      other.category === item.category &&
      isCubLine(other) === isCubLine(item),
  );
}

function comboTotals(...rows: MenuItem[]) {
  return rows.reduce(
    (sum, row) => ({
      calories: sum.calories + row.calories,
      protein: sum.protein + row.protein,
      carbohydrates: sum.carbohydrates + row.carbohydrates,
      totalFat: sum.totalFat + row.totalFat,
    }),
    { calories: 0, protein: 0, carbohydrates: 0, totalFat: 0 },
  );
}

function comboNote(item: MenuItem, partner: MenuItem): string {
  const total = comboTotals(item, partner);
  return `${total.calories} calories and ${total.protein}g protein together`;
}

function rotateById<T>(id: string, items: T[]): T[] {
  if (items.length === 0) return items;
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * (i + 1)) % items.length;
  return [...items.slice(hash), ...items.slice(0, hash)];
}

function joinList(parts: string[]): string {
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
}

function whatIsParagraphs(item: MenuItem): string[] {
  if (isSide(item)) {
    return [
      `${item.name} is a Panda Express side in the published menu data. On a Bowl, Plate, or Bigger Plate it fills the side slot next to one or more entrées.`,
    ];
  }
  if (isEntree(item) && item.category === "Chicken") {
    return [
      `${item.name} is a chicken entrée. It can be ordered as one of the proteins on a Bowl, Plate, or Bigger Plate.`,
    ];
  }
  if (isEntree(item) && item.category === "Chicken Breast") {
    return [`${item.name} is a chicken breast entrée in the published menu data.`];
  }
  if (isEntree(item) && item.category === "Beef") {
    return [
      `${item.name} is a beef entrée. It can be selected as a protein on a Bowl, Plate, or Bigger Plate.`,
    ];
  }
  if (isEntree(item) && item.category === "Seafood") {
    return [`${item.name} is a seafood entrée in the published menu data.`];
  }
  if (isEntree(item) && item.category === "Vegetables") {
    return [
      `${item.name} is listed in the vegetables entrée group and can fill a protein or vegetable slot on a tray.`,
    ];
  }
  if (isEntree(item) && item.category === "Specialty") {
    return [`${item.name} is listed as a specialty entrée.`];
  }
  if (item.category === "Appetizers") {
    return [
      `${item.name} is an appetizer. Its listed values are added on top of any side and entrée already on the tray.`,
    ];
  }
  if (item.category === "Beverages") {
    return [
      `${item.name} is a beverage listing. Drink calories and sugar sit on top of the food items in an order.`,
    ];
  }
  if (item.category === "Soup") {
    return [
      `${item.name} is a soup listing and is counted separately from sides and entrées in the calculator.`,
    ];
  }
  if (item.category === "Cub Meals") {
    return [
      `${item.name} is a Cub Meal combo listing. The published values are for that combo serving, not a single à la carte entrée.`,
    ];
  }
  if (item.category === "More") {
    return [
      `${item.name} is an extra or condiment listing. The calculator adds its published serving when you include it.`,
    ];
  }
  return [`${item.name} is listed in the ${item.category} group on this site.`];
}

function servingParagraphs(item: MenuItem): string[] {
  const cub = cubCounterpart(item);
  const paragraphs: string[] = [
    `The published serving size for ${item.name} is ${item.servingOz} oz. The nutrition table on this page is for that serving, not for an entire Bowl or Plate.`,
  ];

  if (cub && isCubLine(item)) {
    paragraphs.push(
      `The matching standard serving is ${cub.name} at ${cub.servingOz} oz and ${cub.calories} calories, compared with ${item.servingOz} oz and ${item.calories} calories here.`,
    );
  } else if (cub) {
    paragraphs.push(
      `A Cub Meal listing also exists: ${cub.name} is ${cub.servingOz} oz and ${cub.calories} calories, compared with ${item.servingOz} oz and ${item.calories} calories for this serving.`,
    );
  }

  if (isSide(item) || isEntree(item)) {
    paragraphs.push(
      `A Bowl uses one side plus one entrée. A Plate uses one side plus two entrées. A Bigger Plate uses one side plus three entrées. Adding ${item.name} fills one of those slots.`,
    );
  } else if (item.category === "Appetizers" || item.category === "Beverages" || item.category === "Soup" || item.category === "More") {
    paragraphs.push(
      `${item.name} is counted in addition to the side and entrée slots on a Bowl, Plate, or Bigger Plate.`,
    );
  }

  return paragraphs;
}

function nutritionBreakdownParagraphs(item: MenuItem): string[] {
  const fromProtein = item.protein * 4;
  const fromCarbs = item.carbohydrates * 4;
  const fromFat = item.totalFat * 9;
  const estimated = fromProtein + fromCarbs + fromFat;
  const contributions = [
    { label: "carbohydrates", grams: item.carbohydrates, calories: fromCarbs },
    { label: "fat", grams: item.totalFat, calories: fromFat },
    { label: "protein", grams: item.protein, calories: fromProtein },
  ].sort((a, b) => b.calories - a.calories || b.grams - a.grams);

  const top = contributions[0];
  const rankedLine = joinList(
    contributions.map((row) => `${row.label} about ${row.calories} calories from ${row.grams}g`),
  );
  const paragraphs: string[] = [
    `Ranking the listed macros by estimated calories (4 calories per gram of protein or carbohydrate, 9 per gram of fat), ${rankedLine}. ${top.label === "carbohydrates" ? "Carbohydrates are" : `${top.label.charAt(0).toUpperCase()}${top.label.slice(1)} is`} the largest energy source in this serving.`,
  ];

  if (Math.abs(estimated - item.calories) >= 15) {
    paragraphs.push(
      `Those estimated macro calories add up to about ${estimated}, compared with the listed total of ${item.calories}. Gaps like that are usually rounding in the published values.`,
    );
  } else {
    paragraphs.push(
      `Those estimated macro calories add up to about ${estimated}, which is close to the listed total of ${item.calories}.`,
    );
  }

  if (item.sugars > 0 && item.carbohydrates > 0) {
    const share = Math.round((item.sugars / item.carbohydrates) * 100);
    paragraphs.push(
      `Sugar is listed at ${item.sugars}g, which is ${share}% of the ${item.carbohydrates}g of carbohydrates in this serving.`,
    );
  }

  const dv = Math.round((item.calories / 2000) * 100);
  if (dv > 0) {
    paragraphs.push(
      `This serving is ${dv}% of a 2,000 calorie daily reference used on nutrition labels. That reference is a labeling tool, not a personal calorie target.`,
    );
  }

  return paragraphs;
}

function sideComparisonSet(item: MenuItem): MenuItem[] {
  const ids = isCubLine(item)
    ? STANDARD_SIDE_IDS.map((id) => `${id}-cub-meal`)
    : [...STANDARD_SIDE_IDS];
  return existingById(ids).filter((row) => row.id !== item.id);
}

function namedComparisonPeers(item: MenuItem): MenuItem[] {
  if (isSide(item)) return sideComparisonSet(item);
  const peers = categoryPeers(item);
  if (peers.length <= 6) return peers;
  const byCal = [...peers].sort((a, b) => a.calories - b.calories || a.name.localeCompare(b.name));
  const closest = [...peers].sort(
    (a, b) =>
      Math.abs(a.calories - item.calories) - Math.abs(b.calories - item.calories) ||
      a.name.localeCompare(b.name),
  );
  const picked = new Map<string, MenuItem>();
  for (const row of [
    byCal[0],
    byCal[byCal.length - 1],
    byCal[Math.floor(byCal.length / 2)],
    ...closest.slice(0, 3),
  ]) {
    if (row) picked.set(row.id, row);
  }
  return [...picked.values()];
}

function comparisonSection(item: MenuItem, peers: MenuItem[]): MenuItemArticleSection {
  if (peers.length === 0) {
    return {
      id: "compare",
      title: `How ${item.name} compares with similar items`,
      paragraphs: [
        `There are not enough other ${item.category.toLowerCase()} listings in the same group to rank ${item.name} against close peers. Use the related items at the bottom of this page for calorie and protein numbers from other menu listings.`,
      ],
    };
  }

  const ranked = [...peers, item].sort((a, b) => a.calories - b.calories || a.name.localeCompare(b.name));
  const others = ranked.filter((row) => row.id !== item.id);
  const list = joinList(others.map((row) => `${row.name} at ${row.calories} calories`));
  const index = ranked.findIndex((row) => row.id === item.id);
  const ratio = ranked.length === 1 ? 0 : index / (ranked.length - 1);
  const place =
    index === 0
      ? "the lowest calorie listing in this group"
      : index === ranked.length - 1
        ? "the highest calorie listing in this group"
        : ratio >= 0.66
          ? "toward the higher end of the listed calorie range for this group"
          : ratio <= 0.33
            ? "toward the lower end of the listed calorie range for this group"
            : "near the middle of the listed calorie range for this group";

  const proteinBits = others
    .slice(0, 4)
    .map((row) => `${row.name} at ${row.protein}g protein`);

  return {
    id: "compare",
    title: `How ${item.name} compares with similar items`,
    paragraphs: [
      `${list}. That places ${item.name} as ${place}.`,
      proteinBits.length > 0
        ? `${item.name} lists ${item.protein}g of protein. For reference, ${joinList(proteinBits)}.`
        : `${item.name} lists ${item.protein}g of protein in this serving.`,
    ],
  };
}

function proteinComparisonParagraph(item: MenuItem, peers: MenuItem[]): string | undefined {
  if (peers.length < 2) return undefined;
  const ranked = [...peers, item].sort((a, b) => b.protein - a.protein || a.name.localeCompare(b.name));
  const spread = ranked[0].protein - ranked[ranked.length - 1].protein;
  if (spread < 8 && item.protein < 20) return undefined;
  const top = ranked[0];
  const index = ranked.findIndex((row) => row.id === item.id);
  if (top.id === item.id) {
    return `${item.name} has the highest listed protein in this group at ${item.protein}g. ${ranked[1].name} is next at ${ranked[1].protein}g.`;
  }
  if (item.protein >= 20 || index <= 2) {
    return `${item.name} lists ${item.protein}g of protein. ${top.name} is the highest in this group at ${top.protein}g.`;
  }
  return undefined;
}

function calorieShiftParagraph(item: MenuItem, peers: MenuItem[]): string | undefined {
  if (peers.length < 2) return undefined;
  const lowest = [...peers].sort((a, b) => a.calories - b.calories)[0];
  const highest = [...peers].sort((a, b) => b.calories - a.calories)[0];
  if (lowest.calories === highest.calories) return undefined;
  if (item.calories <= lowest.calories) {
    return `Choosing ${item.name} instead of ${highest.name} reduces the published calories for that slot by ${highest.calories - item.calories}.`;
  }
  return `Choosing ${item.name} instead of ${lowest.name} adds ${item.calories - lowest.calories} listed calories to that slot.`;
}

function ensurePartners(item: MenuItem, preferred: MenuItem[], count: number): MenuItem[] {
  const seen = new Set<string>([item.id]);
  const out: MenuItem[] = [];
  for (const row of [...preferred, ...existingById(FALLBACK_IDS), ...categoryPeers(item)]) {
    if (!row || seen.has(row.id)) continue;
    seen.add(row.id);
    out.push(row);
    if (out.length >= count) break;
  }
  return out;
}

function comboPartners(item: MenuItem): MenuItem[] {
  if (isSide(item)) {
    const gtc = getItemById("grilled-teriyaki-chicken");
    const rest = existingById([...ENTREE_POOL_IDS]).filter(
      (row) => !isCubLine(row) && row.id !== "grilled-teriyaki-chicken",
    );
    return ensurePartners(item, [gtc, ...rotateById(item.id, rest)].filter((row): row is MenuItem => Boolean(row)), 3);
  }
  if (isEntree(item)) {
    const sideIds = isCubLine(item)
      ? (["super-greens-cub-meal", "chow-mein-cub-meal", "fried-rice-cub-meal"] as const)
      : (["super-greens", "chow-mein", "fried-rice"] as const);
    return ensurePartners(item, existingById(sideIds), 3);
  }
  if (item.category === "Appetizers") {
    return ensurePartners(
      item,
      rotateById(
        item.id,
        existingById(["grilled-teriyaki-chicken", "broccoli-beef", "orange-chicken", "string-bean-chicken-breast"]),
      ),
      3,
    );
  }
  if (item.category === "Beverages") {
    return ensurePartners(item, existingById(["orange-chicken", "grilled-teriyaki-chicken", "chow-mein"]), 3);
  }
  return ensurePartners(item, existingById(["orange-chicken", "chow-mein", "super-greens"]), 3);
}

function pairingPartners(item: MenuItem, usedIds: Set<string>): MenuItem[] {
  const pool = existingById([
    "honey-walnut-shrimp",
    "black-pepper-sirloin-steak",
    "kung-pao-chicken",
    "white-steamed-rice",
    "chow-fun",
    "mushroom-chicken",
    "string-bean-chicken-breast",
    "beijing-beef",
  ]).filter((row) => row.id !== item.id && !usedIds.has(row.id));
  return ensurePartners(item, rotateById(item.id, pool), 3);
}

function mealIntro(item: MenuItem): string {
  if (isSide(item)) {
    return `Each line is one listed entrée serving plus this ${item.servingOz} oz side. Totals add the published serving values only.`;
  }
  if (isEntree(item)) {
    return `Each line is this entrée plus one listed side serving. A Plate with two entrées would add another entrée on top of these totals.`;
  }
  if (item.category === "Appetizers") {
    return `Each line is this appetizer plus one listed entrée, before a side.`;
  }
  if (item.category === "Beverages") {
    return `Each line is this drink plus one listed food item.`;
  }
  return `Each line adds the published serving of ${item.name} to one other menu item.`;
}

function dietaryParagraphs(item: MenuItem): string[] {
  const paragraphs: string[] = [];
  const fromProtein = item.protein * 4;
  const fromCarbs = item.carbohydrates * 4;
  const fromFat = item.totalFat * 9;

  if (fromCarbs >= fromProtein && fromCarbs >= fromFat) {
    paragraphs.push(
      `Carbohydrates are the largest calorie source in the listed macros for ${item.name}. That is a description of this serving, not a diet recommendation.`,
    );
  } else if (fromFat >= fromProtein && fromFat >= fromCarbs) {
    paragraphs.push(
      `Fat is the largest calorie source in the listed macros for ${item.name}. That is a description of this serving, not a diet recommendation.`,
    );
  } else {
    paragraphs.push(
      `Protein is the largest calorie source in the listed macros for ${item.name}. That is a description of this serving, not a diet recommendation.`,
    );
  }

  if (item.category === "Beverages" && item.sugars > 0) {
    paragraphs.push(
      `Sugar is listed at ${item.sugars}g for this ${item.servingOz} oz serving. That amount is in addition to sugar from food items on the same tray.`,
    );
  } else if (isSide(item) && item.carbohydrates >= 40) {
    const greens = getItemById(isCubLine(item) ? "super-greens-cub-meal" : "super-greens");
    if (greens && greens.id !== item.id) {
      paragraphs.push(
        `${greens.name} lists ${greens.carbohydrates}g of carbohydrates per ${greens.servingOz} oz, which is ${item.carbohydrates - greens.carbohydrates}g lower than this serving.`,
      );
    }
  }

  paragraphs.push(
    `This page uses the published fields for calories, protein, carbohydrates, total fat, sugar, sodium, fiber, serving size, and allergen tags. Ingredients are not published in the dataset used here, so they are not listed.`,
  );

  return paragraphs;
}

function allergenParagraphs(item: MenuItem): string[] {
  if (item.allergens.length > 0) {
    return [
      `Published allergen tags for ${item.name} list ${item.allergens.join(", ")}. Shared cooking surfaces can still cause cross contact. Confirm with Panda Express before ordering.`,
    ];
  }
  return [
    `The allergen tags used on this site do not list a major allergen for ${item.name}. Shared cooking surfaces can still cause cross contact. Confirm with Panda Express before ordering.`,
  ];
}

function buildFaqs(item: MenuItem, partners: MenuItem[], comparePeers: MenuItem[]): MenuItemFaq[] {
  const faqs: MenuItemFaq[] = [
    {
      question: `How many calories are in ${item.name}?`,
      answer: `${item.calories} calories are listed for the ${item.servingOz} oz serving.`,
    },
  ];

  const partner = partners[0];
  if (partner) {
    const total = comboTotals(item, partner);
    faqs.push({
      question: `How many calories are ${item.name} and ${partner.name} together?`,
      answer: `Using the listed servings, the combination is ${total.calories} calories and ${total.protein}g protein.`,
    });
  }

  const lowest = [...comparePeers].sort((a, b) => a.calories - b.calories)[0];
  if (lowest && lowest.id !== item.id) {
    const diff = item.calories - lowest.calories;
    faqs.push({
      question: `How does ${item.name} compare with ${lowest.name}?`,
      answer:
        diff >= 0
          ? `${item.name} is ${item.calories} calories per ${item.servingOz} oz. ${lowest.name} is ${lowest.calories} calories per ${lowest.servingOz} oz, which is ${diff} fewer listed calories.`
          : `${item.name} is ${item.calories} calories per ${item.servingOz} oz. ${lowest.name} is ${lowest.calories} calories per ${lowest.servingOz} oz. ${item.name} is ${Math.abs(diff)} fewer listed calories.`,
    });
  }

  const cub = cubCounterpart(item);
  if (cub) {
    faqs.push({
      question: `How does this serving compare with ${cub.name}?`,
      answer: `This serving is ${item.servingOz} oz and ${item.calories} calories. ${cub.name} is ${cub.servingOz} oz and ${cub.calories} calories.`,
    });
  }

  if (item.allergens.length > 0) {
    faqs.push({
      question: `What allergens are listed for ${item.name}?`,
      answer: `The menu data lists ${item.allergens.join(", ")}. Confirm with Panda Express because of possible cross contact.`,
    });
  }

  if (item.category === "Beverages") {
    faqs.push({
      question: `How much sugar is in ${item.name}?`,
      answer: `${item.sugars}g of sugar is listed for the ${item.servingOz} oz serving.`,
    });
  } else if (isEntree(item) && item.protein >= 15) {
    const top = [...categoryPeers(item), item].sort((a, b) => b.protein - a.protein)[0];
    if (top && top.id !== item.id) {
      faqs.push({
        question: `Does ${item.name} have more protein than ${top.name}?`,
        answer: `No. ${top.name} lists ${top.protein}g of protein. ${item.name} lists ${item.protein}g.`,
      });
    } else if (top && top.id === item.id && categoryPeers(item)[0]) {
      const next = [...categoryPeers(item)].sort((a, b) => b.protein - a.protein)[0];
      faqs.push({
        question: `Does ${item.name} have more protein than ${next.name}?`,
        answer: `Yes, based on the listed values. ${item.name} has ${item.protein}g of protein. ${next.name} has ${next.protein}g.`,
      });
    }
  } else if (isSide(item)) {
    const greens = getItemById(isCubLine(item) ? "super-greens-cub-meal" : "super-greens");
    if (greens && greens.id !== item.id) {
      faqs.push({
        question: `How many carbohydrates are in ${item.name} compared with ${greens.name}?`,
        answer: `${item.name} lists ${item.carbohydrates}g of carbohydrates. ${greens.name} lists ${greens.carbohydrates}g per ${greens.servingOz} oz.`,
      });
    }
  }

  if (faqs.length < 4) {
    faqs.push({
      question: `What is the serving size of ${item.name}?`,
      answer: `The listed serving size is ${item.servingOz} oz.`,
    });
  }

  return faqs.slice(0, 6);
}

function resourceLinks(item: MenuItem): MenuItemResourceLink[] {
  const links: MenuItemResourceLink[] = [
    { href: "/", label: "Nutrition Calculator" },
    { href: "/meal-builder", label: "Meal Builder" },
    { href: "/panda-express-menu", label: "Full Menu Nutrition" },
  ];
  if (item.id === "grilled-teriyaki-chicken") {
    links.push({
      href: "/blog/grilled-teriyaki-chicken-panda-express-calories-protein-and-complete-guide-2026",
      label: "Grilled Teriyaki Chicken Full Guide",
    });
  }
  if (item.allergens.length > 0) {
    links.push({ href: "/panda-express-allergen-menu", label: "Allergen Menu" });
  }
  if (item.protein >= 20 && isEntree(item)) {
    links.push({ href: "/guides/panda-express-high-protein-meals", label: "High Protein Meals Guide" });
  } else if (isSide(item) && item.calories >= 400) {
    links.push({ href: "/guides/lowest-calorie-panda-express-items", label: "Low Calorie Options Guide" });
  }
  links.push({ href: "/data-sources", label: "Data Sources" });
  return links;
}

export function getComparableItems(item: MenuItem, limit = 4): MenuItem[] {
  const peers = categoryPeers(item);
  const pool = peers.length > 0 ? peers : menuItems.filter((other) => other.id !== item.id);
  return pool
    .sort(
      (a, b) =>
        Math.abs(a.calories - item.calories) - Math.abs(b.calories - item.calories) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, limit);
}

export function generateMenuItemArticle(item: MenuItem): MenuItemArticle {
  const comparePeers = namedComparisonPeers(item);
  const mealPartners = comboPartners(item);
  const mealCombos: MenuItemPairing[] = mealPartners.map((partner) => ({
    id: partner.id,
    name: partner.name,
    note: comboNote(item, partner),
  }));
  const pairings: MenuItemPairing[] = pairingPartners(
    item,
    new Set(mealPartners.map((row) => row.id)),
  ).map((partner) => ({
    id: partner.id,
    name: partner.name,
    note: comboNote(item, partner),
  }));

  const sections: MenuItemArticleSection[] = [
    {
      id: "what-is",
      title: `What is ${item.name}?`,
      paragraphs: whatIsParagraphs(item),
    },
    {
      id: "breakdown",
      title: "Nutrition breakdown",
      paragraphs: nutritionBreakdownParagraphs(item),
    },
    {
      id: "serving",
      title: "Serving size and portion context",
      paragraphs: servingParagraphs(item),
    },
    comparisonSection(item, comparePeers),
    {
      id: "meal-combos",
      title: `How ${item.name} changes a complete meal`,
      paragraphs: [mealIntro(item)],
    },
  ];

  const shift = calorieShiftParagraph(item, comparePeers);
  if (shift) {
    sections.push({
      id: "calorie-shift",
      title: "Lower and higher calorie comparisons",
      paragraphs: [shift],
    });
  }

  const proteinText = proteinComparisonParagraph(item, categoryPeers(item));
  if (proteinText) {
    sections.push({
      id: "protein-compare",
      title: "Protein comparison",
      paragraphs: [proteinText],
    });
  }

  sections.push({
    id: "allergens",
    title: "Allergen information",
    paragraphs: allergenParagraphs(item),
  });

  sections.push({
    id: "dietary",
    title: "Dietary considerations",
    paragraphs: dietaryParagraphs(item),
  });

  sections.push({
    id: "pairings",
    title: `Relevant pairings with ${item.name}`,
    paragraphs: [
      `These are other listed menu items added to ${item.name}. Each total uses published serving values.`,
    ],
  });

  return {
    overview: `One ${item.servingOz} oz serving of ${item.name} contains ${item.calories} calories, ${item.protein}g protein, ${item.carbohydrates}g carbohydrates, and ${item.totalFat}g total fat.`,
    sections,
    faqs: buildFaqs(item, mealPartners, comparePeers),
    mealCombos,
    pairings,
    pairingsHeading: `Relevant pairings with ${item.name}`,
    mealBuilderCta: `Add ${item.name} in Meal Builder or the nutrition calculator to see how extra sides, entrées, or a drink change the combined totals.`,
    resourceLinks: resourceLinks(item),
  };
}
