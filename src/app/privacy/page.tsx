import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import Privacy from "@/components/site-pages/Privacy";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Privacy Policy — PandaExpressNutritionCalcu.com",
    description: "Read our privacy policy to understand how PandaExpressNutritionCalcu.com collects, uses, and protects your information.",
    keywords: "privacy policy, data protection, user privacy",
    canonicalPath: "/privacy",
    noindex: true,
  });
}

export default function PrivacyPage() {
  return <Privacy />;
}
