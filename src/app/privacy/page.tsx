import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import Privacy from "@/components/site-pages/Privacy";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Privacy Policy | Panda Express Nutrition Calculator",
    description:
      "Read our privacy policy to understand how we collect, use, and protect your information while using our nutrition calculator.",
    keywords: "privacy policy, data protection, user privacy",
    canonicalPath: "/privacy",
  });
}

export default function PrivacyPage() {
  return <Privacy />;
}
