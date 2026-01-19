import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import Sitemap from "vite-plugin-sitemap";
import { getPosts } from "./src/lib/queries/getPosts";

// Function to generate all dynamic routes including blog posts
async function getDynamicRoutes(): Promise<string[]> {
  const staticPages = [
    "/",
    "/panda-express-menu",
    "/panda-express-allergen-menu",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/blog",
  ];

  const items = [
    "chow-mein",
    "fried-rice",
    "white-steamed-rice",
    "super-greens",
    "chow-fun",
    "eggplant-tofu",
    "beyond-orange-chicken",
    "black-pepper-chicken",
    "kung-pao-chicken",
    "grilled-teriyaki-chicken",
    "teriyaki-chicken",
    "mushroom-chicken",
    "orange-chicken",
    "potato-chicken",
    "honey-sesame-chicken-breast",
    "string-bean-chicken-breast",
    "sweetfire-chicken-breast",
    "sweet-sour-chicken-breast",
    "beijing-beef",
    "black-pepper-sirloin-steak",
    "broccoli-beef",
    "chili-crisp-shrimp",
    "honey-walnut-shrimp",
    "wok-fired-shrimp",
    "golden-treasure-shrimp",
    "steamed-ginger-fish",
  ];

  const cubMeals = items.map((item) => `${item}-cub-meal`);
  const combos = [
    "orange-chicken",
    "grilled-teriyaki-chicken",
    "broccoli-beef",
  ].map((item) => `${item}-cub-meal-combo`);

  const extras = [
    "teriyaki-sauce",
    "apple-pie-roll",
    "sweet-sour-sauce",
    "chili-sauce",
    "soy-sauce",
    "potsticker-sauce",
    "hot-mustard",
    "plum-sauce",
    "fortune-cookie",
    "chocolate-chunk-cookie",
    "tree-top-apple-crisps",
    "hot-sour-soup-cup",
    "hot-sour-soup-bowl",
    "barqs-root-beer-large",
    "barqs-root-beer-small",
    "barqs-root-beer-kids",
    "black-tea-large",
    "black-tea-medium",
    "black-tea-small",
    "black-tea-kids",
    "coca-cola-large",
    "coca-cola-medium",
    "coca-cola-small",
    "coca-cola-kids",
    "coca-cola-zero-sugar-large",
    "coca-cola-zero-sugar-medium",
    "coca-cola-zero-sugar-small",
    "coca-cola-zero-sugar-kids",
  ];

  // Fetch blog posts from Sanity
  let blogPostRoutes: string[] = [];
  try {
    const posts = await getPosts();
    blogPostRoutes = posts
      .filter((post) => post.slug?.current)
      .map((post) => `/blog/${post.slug.current}`);
  } catch (error) {
    console.error("Error fetching blog posts for sitemap:", error);
  }

  return [
    ...staticPages,
    ...items.map((item) => `/item/${item}`),
    ...cubMeals.map((item) => `/item/${item}`),
    ...combos.map((item) => `/item/${item}`),
    ...extras.map((item) => `/item/${item}`),
    ...blogPostRoutes,
  ];
}

export default defineConfig(async () => {
  // Get static routes only (without blog posts - those are handled by serverless function)
  const staticPages = [
    "/",
    "/panda-express-menu",
    "/panda-express-allergen-menu",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/blog",
  ];

  const items = [
    "chow-mein",
    "fried-rice",
    "white-steamed-rice",
    "super-greens",
    "chow-fun",
    "eggplant-tofu",
    "beyond-orange-chicken",
    "black-pepper-chicken",
    "kung-pao-chicken",
    "grilled-teriyaki-chicken",
    "teriyaki-chicken",
    "mushroom-chicken",
    "orange-chicken",
    "potato-chicken",
    "honey-sesame-chicken-breast",
    "string-bean-chicken-breast",
    "sweetfire-chicken-breast",
    "sweet-sour-chicken-breast",
    "beijing-beef",
    "black-pepper-sirloin-steak",
    "broccoli-beef",
    "chili-crisp-shrimp",
    "honey-walnut-shrimp",
    "wok-fired-shrimp",
    "golden-treasure-shrimp",
    "steamed-ginger-fish",
  ];

  const cubMeals = items.map((item) => `${item}-cub-meal`);
  const combos = [
    "orange-chicken",
    "grilled-teriyaki-chicken",
    "broccoli-beef",
  ].map((item) => `${item}-cub-meal-combo`);

  const extras = [
    "teriyaki-sauce",
    "apple-pie-roll",
    "sweet-sour-sauce",
    "chili-sauce",
    "soy-sauce",
    "potsticker-sauce",
    "hot-mustard",
    "plum-sauce",
    "fortune-cookie",
    "chocolate-chunk-cookie",
    "tree-top-apple-crisps",
    "hot-sour-soup-cup",
    "hot-sour-soup-bowl",
    "barqs-root-beer-large",
    "barqs-root-beer-small",
    "barqs-root-beer-kids",
    "black-tea-large",
    "black-tea-medium",
    "black-tea-small",
    "black-tea-kids",
    "coca-cola-large",
    "coca-cola-medium",
    "coca-cola-small",
    "coca-cola-kids",
    "coca-cola-zero-sugar-large",
    "coca-cola-zero-sugar-medium",
    "coca-cola-zero-sugar-small",
    "coca-cola-zero-sugar-kids",
  ];

  const staticRoutes = [
    ...staticPages,
    ...items.map((item) => `/item/${item}`),
    ...cubMeals.map((item) => `/item/${item}`),
    ...combos.map((item) => `/item/${item}`),
    ...extras.map((item) => `/item/${item}`),
  ];

  return {
    plugins: [
      react(),
      // Note: Sitemap is now generated dynamically via /api/sitemap.xml serverless function
      // This plugin generates a fallback static sitemap (without blog posts)
      Sitemap({
        hostname: "https://pandaexpressnutritioncalcu.com",
        dynamicRoutes: staticRoutes,
        exclude: [
          "/google*.html",
          "/*.html",
          "/google*",
        ],
        changefreq: {
          "*": "monthly",
          "/": "weekly",
          "/panda-express-menu": "weekly",
          "/blog": "weekly",
        },
        priority: {
          "*": 0.7,
          "/": 1.0,
          "/panda-express-menu": 0.9,
          "/blog": 0.8,
        },
        lastmod: new Date(),
        generateRobotsTxt: true,
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
