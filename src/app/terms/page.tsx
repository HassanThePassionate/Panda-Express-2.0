import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import Terms from "@/components/marketing-pages/Terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Terms of Service — PandaExpressNutritionCalcu.com",
  description: "Terms and conditions for using the Panda Express Nutrition Calculator.",
    keywords: "terms and conditions, user agreement, terms of service",
    canonicalPath: "/terms",
    noindex: true
  });
}

export default function TermsPage() {
  return <Terms />;
}
