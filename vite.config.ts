import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import Sitemap from "vite-plugin-sitemap";
import dynamicRoutes from "./src/lib/seo/dynmaic-routes";
export default defineConfig({
  plugins: [
    react(),

    Sitemap({
      hostname: "https://pandaexpressnutritioncalcu.com",

      dynamicRoutes,

      changefreq: {
        "*": "monthly",
        "/": "weekly",
        "/panda-express-menu": "weekly",
      },

      priority: {
        "*": 0.7,
        "/": 1.0,
        "/panda-express-menu": 0.9,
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
});
