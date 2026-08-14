import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { LOCATIONS_FAQS } from "@/lib/seo/page-faqs";
import { getLocationStates } from "@/lib/queries/locations";
import { LocationCard } from "@/components/locations/LocationCard";
import { Breadcrumbs } from "@/components/locations/Breadcrumbs";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Panda Express Nutrition Info Locations by State",
    description:
      "Browse Panda Express nutrition info locations across the United States. Find your nearest store and view hours, services, and nutrition-friendly location details.",
    keywords: [
      "Panda Express locations",
      "Panda Express nutrition info locations",
      "nearby Panda Express",
      "Panda Express state locations",
    ],
    canonicalPath: "/locations",
  });
}

export default async function LocationsPage() {
  const states = (await getLocationStates()) as Array<{
    _id: string;
    name: string;
    slug: string;
    abbreviation?: string;
    locationCount?: number;
  }>;

  const url = `${BASE_URL}/locations`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Locations", url },
  ]);
  const faqLd = getFaqPageSchema(LOCATIONS_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(200,16,46,0.08),_transparent_44%)] bg-background">
        <Navbar />
        <main className="mx-auto flex w-full max-w-7xl flex-col px-4 py-12 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />
          <div className="mb-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-[#C8102E]/20 bg-[#C8102E]/10 px-4 py-2 text-sm font-semibold text-[#C8102E]">
              Panda Express Nutrition Info Locations
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Find Panda Express locations by state
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Explore nutrition-focused restaurant locations across the country. Each state page highlights nearby restaurants, hours, and local services so you can quickly find the right place to visit.
            </p>
          </div>

          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {states.map((state) => (
              <LocationCard
                key={state._id}
                title={state.name}
                subtitle={state.abbreviation ? `Abbr. ${state.abbreviation}` : undefined}
                description={`${state.locationCount || 0} location${(state.locationCount || 0) === 1 ? "" : "s"} available in ${state.name}`}
                href={`/locations/${state.slug}`}
                count={state.locationCount || 0}
                badgeLabel="Locations"
                accent
              />
            ))}
          </section>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Looking for nutrition details near you?</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Use our calculator to compare menu options, review nutrition facts, and plan a better meal before you head out. Start with the main calculator to compare calories, protein, and allergens for your favorite Panda Express dishes.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center rounded-full bg-[#C8102E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a10d23]"
            >
              Go to Nutrition Calculator
            </Link>
          </div>

          <div className="mt-12">
            <GuideHomeStyleFaq items={LOCATIONS_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
