import type { MenuItem } from "@/data/menuData";
import {
  entreesRankedByProteinDesc,
  itemsUnder300CaloriesAsc,
  menuItems,
} from "@/data/menuData";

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
};

export type MenuItemArticle = {
  sections: MenuItemArticleSection[];
  faqs: MenuItemFaq[];
  pairings: MenuItemPairing[];
  pairingsHeading: string;
};

const SIDE_CATEGORIES = new Set(["Sides"]);
const ENTREE_CATEGORIES = new Set([
  "Chicken",
  "Chicken Breast",
  "Beef",
  "Seafood",
  "Specialty",
  "Vegetables",
]);
const LOW_CAL_SIDE_IDS = ["super-greens", "broccoli-beef", "super-greens-entree"];

function isLowCalorie(item: MenuItem): boolean {
  return item.calories < 300;
}

function isHighProtein(item: MenuItem): boolean {
  return item.protein >= 20;
}

function isHighCarb(item: MenuItem): boolean {
  return item.carbohydrates >= 40;
}

function isKetoFriendly(item: MenuItem): boolean {
  return item.carbohydrates < 15;
}

function hasWheat(item: MenuItem): boolean {
  return item.allergens.some(
    (a) => a.toLowerCase().includes("wheat") || a.toLowerCase().includes("gluten"),
  );
}

function categoryLabel(category: MenuItem["category"]): string {
  if (SIDE_CATEGORIES.has(category)) return "side dish";
  if (ENTREE_CATEGORIES.has(category)) return "entrée";
  if (category === "Appetizers") return "appetizer";
  if (category === "Beverages") return "beverage";
  if (category === "Soup") return "soup";
  if (category === "Cub Meals") return "Cub Meal";
  return "menu item";
}

function healthyChoiceParagraphs(item: MenuItem): string[] {
  const serving = `${item.servingOz} oz`;
  const type = categoryLabel(item.category);

  const intro = `${item.name} is a popular ${type} at Panda Express. A single ${serving} serving contains **${item.calories} calories**, **${item.protein}g of protein**, **${item.carbohydrates}g of carbohydrates**, and **${item.totalFat}g of fat**.`;

  const paragraphs = [intro];

  if (SIDE_CATEGORIES.has(item.category)) {
    const greens = menuItems.find((m) => m.id === "super-greens");
    if (greens && item.calories > greens.calories) {
      paragraphs.push(
        `Because it provides more energy and carbohydrates than lighter sides such as Super Greens (${greens.calories} calories per serving), portion size matters when you are watching total meal calories.`,
      );
    } else if (isLowCalorie(item)) {
      paragraphs.push(
        `Compared with many other Panda Express sides, ${item.name} is on the lighter end of the calorie range, which can make it easier to fit into a balanced plate.`,
      );
    }
    paragraphs.push(
      `If you are trying to reduce your calorie intake, consider pairing a smaller portion of ${item.name} with a lean entrée instead of combining it with multiple high calorie dishes.`,
    );
  } else if (ENTREE_CATEGORIES.has(item.category)) {
    if (isHighProtein(item)) {
      paragraphs.push(
        `With ${item.protein}g of protein per serving, ${item.name} can help increase satiety and support muscle maintenance when paired with sensible sides.`,
      );
    }
    if (item.calories >= 400) {
      paragraphs.push(
        `This entrée is higher in calories than many grilled options on the menu. Choosing Super Greens or Mixed Vegetables as a side can help balance your overall meal.`,
      );
    } else if (isLowCalorie(item)) {
      paragraphs.push(
        `${item.name} is one of the lower calorie entrée options at Panda Express, making it a practical choice when you want flavor without a very heavy calorie load.`,
      );
    }
  } else if (item.category === "Appetizers") {
    paragraphs.push(
      `Appetizers are often enjoyed before or alongside a main entrée, so it helps to account for their calories when planning your full meal.`,
    );
  } else if (item.category === "Beverages") {
    paragraphs.push(
      `Liquid calories can add up quickly across a full meal. Checking the serving size and sugar content helps you stay aligned with your daily goals.`,
    );
  } else if (item.category === "Cub Meals") {
    paragraphs.push(
      `Cub Meals combine multiple menu components into one serving, so the listed nutrition reflects the full combo rather than a single entrée alone.`,
    );
  }

  return paragraphs;
}

function macroParagraphs(item: MenuItem): string[] {
  const paragraphs: string[] = [];

  if (item.carbohydrates >= item.protein && item.carbohydrates >= item.totalFat) {
    paragraphs.push(
      `Most of the calories in ${item.name} come from carbohydrates, making it a substantial source of energy. This can be useful for active days or when you want a more filling side or entrée.`,
    );
  } else if (item.protein >= item.carbohydrates && item.protein >= item.totalFat) {
    paragraphs.push(
      `Protein contributes a large share of the nutrition profile for ${item.name}, which may help you feel satisfied longer when this item is part of a balanced meal.`,
    );
  } else if (item.totalFat >= item.protein && item.totalFat >= item.carbohydrates) {
    paragraphs.push(
      `A meaningful portion of the calories in ${item.name} comes from fat, which adds richness and flavor typical of stir fried or sauced Panda Express recipes.`,
    );
  } else {
    paragraphs.push(
      `${item.name} provides a mix of protein (${item.protein}g), carbohydrates (${item.carbohydrates}g), and fat (${item.totalFat}g) per ${item.servingOz} oz serving.`,
    );
  }

  if (isHighProtein(item) && ENTREE_CATEGORIES.has(item.category)) {
    paragraphs.push(
      `The protein content can pair well with lighter vegetable sides when you want a meal that feels substantial without stacking multiple heavy starches.`,
    );
  } else if (isHighCarb(item)) {
    paragraphs.push(
      `The moderate to higher carbohydrate level can support energy needs, especially when combined with a protein rich entrée such as Grilled Teriyaki Chicken.`,
    );
  }

  if (item.totalFat >= 15) {
    paragraphs.push(
      `Cooking oil and sauce ingredients contribute to the fat content and the familiar Panda Express flavor profile.`,
    );
  }

  return paragraphs;
}

function weightLossBullets(item: MenuItem): string[] {
  const bullets: string[] = [];

  if (SIDE_CATEGORIES.has(item.category) || isHighCarb(item)) {
    bullets.push("Pair it with Super Greens instead of Fried Rice when you want fewer carbohydrates.");
  }
  if (ENTREE_CATEGORIES.has(item.category)) {
    bullets.push("Choose grilled chicken or vegetable forward entrées when you want leaner protein.");
  } else {
    bullets.push("Choose grilled chicken instead of breaded entrées when building your plate.");
  }
  bullets.push("Skip extra sugary sauces to reduce additional calories.");
  bullets.push("Keep your total meal under your daily calorie target using our nutrition calculator.");

  if (item.calories >= 500) {
    bullets.unshift(
      `Consider a smaller portion of ${item.name} or balance it with a very light side.`,
    );
  }

  return bullets;
}

function getPairings(item: MenuItem): { pairings: MenuItemPairing[]; heading: string } {
  if (SIDE_CATEGORIES.has(item.category)) {
    const pairings = entreesRankedByProteinDesc
      .filter((m) => !m.name.includes("Cub Meal"))
      .slice(0, 4)
      .map((m) => ({ id: m.id, name: m.name }));
    return {
      pairings,
      heading: `Best Entrées to Pair with ${item.name}`,
    };
  }

  if (ENTREE_CATEGORIES.has(item.category)) {
    const pairings = LOW_CAL_SIDE_IDS.map((id) => menuItems.find((m) => m.id === id))
      .filter((m): m is MenuItem => Boolean(m))
      .slice(0, 4)
      .map((m) => ({ id: m.id, name: m.name }));
    return {
      pairings,
      heading: `Best Sides to Pair with ${item.name}`,
    };
  }

  if (item.category === "Appetizers") {
    const pairings = entreesRankedByProteinDesc
      .filter((m) => m.calories < 350 && !m.name.includes("Cub Meal"))
      .slice(0, 4)
      .map((m) => ({ id: m.id, name: m.name }));
    return {
      pairings,
      heading: `Entrées That Pair Well with ${item.name}`,
    };
  }

  const pairings = itemsUnder300CaloriesAsc
    .filter((m) => m.id !== item.id && !m.name.includes("Cub Meal"))
    .slice(0, 4)
    .map((m) => ({ id: m.id, name: m.name }));

  return {
    pairings,
    heading: `Related Lower Calorie Options`,
  };
}

function buildFaqs(item: MenuItem): MenuItemFaq[] {
  const faqs: MenuItemFaq[] = [
    {
      question: `How many calories are in Panda Express ${item.name}?`,
      answer: `One ${item.servingOz} oz serving of ${item.name} contains ${item.calories} calories, with ${item.protein}g of protein, ${item.carbohydrates}g of carbohydrates, and ${item.totalFat}g of fat according to official Panda Express nutrition data.`,
    },
    {
      question: `Does ${item.name} contain a lot of carbohydrates?`,
      answer: isHighCarb(item)
        ? `Yes. One serving contains ${item.carbohydrates}g of carbohydrates, which is relatively high compared with lighter sides such as Super Greens.`
        : `One serving contains ${item.carbohydrates}g of carbohydrates. This is moderate compared with noodle and rice sides on the menu.`,
    },
    {
      question: `Can I include ${item.name} in a balanced diet?`,
      answer: `Yes. It can fit into a balanced diet when paired with appropriate portions and complementary menu items based on your calorie and nutrition goals.`,
    },
  ];

  if (hasWheat(item)) {
    faqs.splice(2, 0, {
      question: `Is ${item.name} gluten free?`,
      answer: `No. ${item.name} contains wheat and is generally not considered gluten free. Always verify allergen information with Panda Express before ordering.`,
    });
  } else {
    faqs.splice(2, 0, {
      question: `Is ${item.name} gluten free?`,
      answer: `Based on listed allergens, ${item.name} does not list wheat. Cross contact is still possible in restaurant kitchens, so confirm with staff if you have celiac disease or gluten sensitivity.`,
    });
  }

  if (isKetoFriendly(item)) {
    faqs.push({
      question: `Is ${item.name} keto friendly?`,
      answer: `With ${item.carbohydrates}g of carbohydrates per serving, ${item.name} may fit into a keto style meal plan more easily than higher carb rice or noodle sides, depending on your daily carb limit.`,
    });
  } else if (item.carbohydrates >= 25) {
    faqs.push({
      question: `Is ${item.name} keto friendly?`,
      answer: `With ${item.carbohydrates}g of carbohydrates per serving, ${item.name} is generally not ideal for a strict keto diet. Consider Super Greens or grilled protein options instead.`,
    });
  }

  if (ENTREE_CATEGORIES.has(item.category) && isHighProtein(item)) {
    faqs.push({
      question: `Is ${item.name} high in protein?`,
      answer: `Yes. ${item.name} provides ${item.protein}g of protein per serving, which is among the stronger protein options on the Panda Express menu.`,
    });
  }

  if (item.allergens.length === 0) {
    faqs.push({
      question: `What allergens are in ${item.name}?`,
      answer: `According to published Panda Express allergen information, ${item.name} does not list major allergens. Shared cooking equipment may still cause cross contact.`,
    });
  }

  return faqs;
}

function allergyParagraphs(item: MenuItem): string[] {
  if (item.allergens.length === 0) {
    return [
      `According to official Panda Express allergen information, ${item.name} does not list major allergens on the published chart.`,
      `Because Panda Express prepares food using shared cooking equipment, cross contact with other allergens may still occur. Customers with severe food allergies should always verify ingredients and preparation methods directly with their local restaurant before ordering.`,
    ];
  }

  const list = item.allergens.join(", ");
  return [
    `According to official Panda Express allergen information, ${item.name} contains **${list}**.`,
    `Because Panda Express prepares food using shared cooking equipment, cross contact with other allergens may occur. Customers with severe food allergies should always verify ingredients and preparation methods directly with their local restaurant before ordering.`,
  ];
}

export function generateMenuItemArticle(item: MenuItem): MenuItemArticle {
  const { pairings, heading: pairingsHeading } = getPairings(item);

  const sections: MenuItemArticleSection[] = [
    {
      id: "healthy-choice",
      title: `Is ${item.name} a Healthy Choice?`,
      paragraphs: healthyChoiceParagraphs(item),
    },
    {
      id: "macro-breakdown",
      title: "Protein, Carbs, and Fat Breakdown",
      paragraphs: macroParagraphs(item),
    },
    {
      id: "weight-loss",
      title: `Is ${item.name} Good for Weight Loss?`,
      paragraphs: [
        `Whether ${item.name} fits into a weight loss plan depends on your overall calorie intake and how it fits within the rest of your meal.`,
        `If you are aiming to lose weight, you may want to:`,
      ],
      bullets: weightLossBullets(item),
    },
    {
      id: "pairings",
      title: pairingsHeading,
      paragraphs: pairings.length
        ? [
            SIDE_CATEGORIES.has(item.category)
              ? `Many customers combine ${item.name} with protein rich entrées to create a more balanced meal. Popular combinations include:`
              : ENTREE_CATEGORIES.has(item.category)
                ? `Pairing ${item.name} with lighter sides can help keep your full plate within your calorie goals. Common pairings include:`
                : `These menu items are often considered alongside ${item.name}:`,
          ]
        : [`Browse our full menu to find items that complement ${item.name} based on your goals.`],
    },
    {
      id: "allergy-info",
      title: "Allergy Information",
      paragraphs: allergyParagraphs(item),
    },
    {
      id: "final-thoughts",
      title: "Final Thoughts",
      paragraphs: [
        `${item.name} remains a popular Panda Express ${categoryLabel(item.category)} for customers who want familiar flavors and straightforward nutrition information. While every item has a different calorie and macro profile, it can still be part of a balanced meal when paired thoughtfully and consumed in portions that match your goals.`,
        `Use our Panda Express Nutrition Calculator to compare ${item.name} with other menu items and build a meal that matches your calorie and nutrition goals.`,
      ],
    },
  ];

  return {
    sections,
    faqs: buildFaqs(item),
    pairings,
    pairingsHeading,
  };
}
