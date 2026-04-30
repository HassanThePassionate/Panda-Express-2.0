import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import ThankYou from "@/components/marketing-pages/ThankYou";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Thank You — Message Received | PandaExpressNutritionCalcu.com",
    description: "Thank you for contacting us! We'll get back to you soon.",
    canonicalPath: "/thank-you",
    noindex: true,
    nofollow: true
  });
}

export default function ThankYouPage() {
  return <ThankYou />;
}
