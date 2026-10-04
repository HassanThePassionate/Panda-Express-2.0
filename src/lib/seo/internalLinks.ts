export type InternalLink = { href: string; label: string };

export const LINKS = {
  home: { href: "/", label: "Panda Express nutrition" },
  homeFacts: { href: "/", label: "Panda Express nutrition facts" },
  menu: { href: "/panda-express-menu", label: "Panda Express menu with calories" },
  allergen: { href: "/panda-express-allergen-menu", label: "Panda Express allergen menu" },
  glutenFree: {
    href: "/blog/panda-express-gluten-free-guide-2026-what-you-can-and-cannot-eat",
    label: "Panda Express gluten-free guide",
  },
  vegan: {
    href: "/blog/panda-express-vegan-and-vegetarian-options-2026-the-complete-guide",
    label: "Panda Express vegan options",
  },
  bowl: { href: "/guides/panda-express-bowl-calories", label: "Panda Express bowl calories" },
  keto: { href: "/guides/panda-express-keto-options", label: "Panda Express keto options" },
  lowCal: { href: "/guides/lowest-calorie-panda-express-items", label: "lowest calorie Panda Express items" },
  highProtein: { href: "/guides/panda-express-high-protein-meals", label: "high protein Panda Express meals" },
} as const satisfies Record<string, InternalLink>;

export const LINK_SETS = {
  homepage: [LINKS.lowCal, LINKS.highProtein, LINKS.bowl, LINKS.glutenFree, LINKS.vegan, LINKS.allergen],
  lowCalGuide: [LINKS.home, LINKS.bowl, LINKS.highProtein, LINKS.menu],
  menuPage: [LINKS.homeFacts, LINKS.allergen, LINKS.bowl, LINKS.lowCal],
  blogIndex: [LINKS.home, LINKS.glutenFree, LINKS.vegan, LINKS.keto],
  allergenPage: [LINKS.glutenFree, LINKS.vegan, LINKS.homeFacts, LINKS.menu],
  dietGuides: [LINKS.allergen, LINKS.home, LINKS.menu],
  itemPage: [LINKS.homeFacts, LINKS.menu, LINKS.allergen, LINKS.glutenFree],
} as const satisfies Record<string, readonly InternalLink[]>;
