import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import About from "@/components/site-pages/About";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "About Panda Express Nutrition Calculator | Our Mission",
    description:
      "Welcome to PandaExpressNutritionCalcu.com your complete resource for Panda Express calories macros allergen information and nutrition guides. We help you make smarter meal decisions before you order.",
    keywords:
      "about panda express calculator, nutrition calculator mission, healthy eating tools",
    canonicalPath: "/about",
  });
}

export default function AboutPage() {
  return <About />;
}
