import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import Contact from "@/components/site-pages/Contact";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Contact Us | Panda Express Nutrition Calculator",
    description:
      "Have questions or feedback? Contact the Panda Express Nutrition Calculator team for support, suggestions, or inquiries.",
    keywords:
      "contact panda express calculator, nutrition calculator support, feedback form",
    canonicalPath: "/contact",
  });
}

export default function ContactPage() {
  return <Contact />;
}
