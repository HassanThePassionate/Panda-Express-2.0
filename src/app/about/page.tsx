import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import About from "@/components/site-pages/About";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "About Panda Express Nutrition Calculator Our Mission & Data Sources",
  description: "Learn how the Panda Express Nutrition Calculator works, where our data comes from, and why we built the most accurate free calorie tracker for Panda Express fans.",
    keywords:
      "about panda express calculator, nutrition calculator mission, healthy eating tools",
    canonicalPath: "/about",
  });
}

export default function AboutPage() {
  return <About />;
}
