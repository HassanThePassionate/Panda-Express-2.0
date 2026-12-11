import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { PANDA_EXPRESS_HOURS_FAQS } from "@/lib/seo/hours-and-menu-faqs";
import PandaExpressHours from "@/components/marketing-pages/PandaExpressHours";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Hours Today: Open Now and Closing Times (2026)",
    description:
      "Check typical Panda Express hours today, opening and closing times, Sunday and holiday schedules, and whether most locations are open now. Local hours vary.",
    keywords:
      "panda express hours, panda express hours today, panda express opening times, panda express closing time, panda express holiday hours, panda express drive thru hours, panda express delivery hours, panda express sunday hours, is panda express open now, panda express open now",
    canonicalPath: "/panda-express-hours",
    ogImage: `${BASE_URL}/panda-express-hours-guide.webp`,
  });
}

const breadcrumbSchema = getBreadcrumbSchema([
  { name: "Home", url: `${BASE_URL}/` },
  { name: "Panda Express Hours", url: `${BASE_URL}/panda-express-hours` },
]);

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Panda Express Hours Today: Open Now and Closing Times (2026)",
  description:
    "Check typical Panda Express hours today, opening and closing times, Sunday and holiday schedules, and whether most locations are open now. Local hours vary.",
  url: `${BASE_URL}/panda-express-hours`,
  dateModified: new Date(PAGE_LAST_UPDATED.hours).toISOString(),
  datePublished: "2026-01-01T00:00:00.000Z",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: "Panda Express Nutrition Calculator",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Panda Express Operating Hours",
  },
};

const restaurantHoursSchema = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: "Panda Express",
  url: `${BASE_URL}/panda-express-hours`,
  servesCuisine: ["Chinese", "American Chinese"],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "10:30",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "10:30",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "11:00",
      closes: "21:00",
    },
  ],
  specialOpeningHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      validFrom: "2026-11-26",
      validThrough: "2026-11-26",
      opens: "00:00",
      closes: "00:00",
      description: "Thanksgiving Day - Closed",
    },
    {
      "@type": "OpeningHoursSpecification",
      validFrom: "2026-12-24",
      validThrough: "2026-12-24",
      opens: "10:30",
      closes: "18:00",
      description: "Christmas Eve - Reduced Hours",
    },
    {
      "@type": "OpeningHoursSpecification",
      validFrom: "2026-12-25",
      validThrough: "2026-12-25",
      opens: "00:00",
      closes: "00:00",
      description: "Christmas Day - Closed",
    },
    {
      "@type": "OpeningHoursSpecification",
      validFrom: "2026-01-01",
      validThrough: "2026-01-01",
      opens: "10:30",
      closes: "21:30",
      description: "New Year's Day - Regular Hours",
    },
  ],
};

const faqSchema = getFaqPageSchema(PANDA_EXPRESS_HOURS_FAQS);

export default function PandaExpressHoursPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantHoursSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PandaExpressHours />
    </>
  );
}
