import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocationCard } from "@/components/locations/LocationCard";
import { Breadcrumbs } from "@/components/locations/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCitiesByState, getStateBySlug, getStateParams } from "@/lib/queries/locations";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { LOCATIONS_FAQS } from "@/lib/seo/page-faqs";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export const revalidate = 3600;

export async function generateStaticParams() {
  const params = (await getStateParams()) as Array<{ slug: string }>;
  return params.filter((item) => item.slug).map((item) => ({ state: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { state: string };
}): Promise<Metadata> {
  const state = (await getStateBySlug(params.state)) as
    | { name: string; slug: string }
    | undefined;

  if (!state) {
    return {
      title: "State not found",
      description: "The requested state location directory could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${state.name} nutrition calculator locations`,
    description: `Find Panda Express nutrition info locations in ${state.name}. Browse nearby restaurant cities and compare local store details before you visit.`,
    keywords: [`${state.name} Panda Express nutrition`, `Panda Express locations in ${state.name}`, `${state.name} nutrition info`],
    canonicalPath: `/locations/${state.slug}`,
  });
}

export default async function StateLocationsPage({
  params,
}: {
  params: { state: string };
}) {
  const state = (await getStateBySlug(params.state)) as
    | { _id: string; name: string; slug: string; abbreviation?: string }
    | undefined;

  if (!state) {
    notFound();
  }

  const cities = (await getCitiesByState(state._id)) as Array<{
    _id: string;
    name: string;
    slug: string;
    locationCount?: number;
  }>;

  const url = `${BASE_URL}/locations/${state.slug}`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Locations", url: `${BASE_URL}/locations` },
    { name: state.name, url },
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
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations", href: "/locations" }, { label: state.name }]} />

          <div className="mb-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-[#C8102E]/20 bg-[#C8102E]/10 px-4 py-2 text-sm font-semibold text-[#C8102E]">
              Nutrition Locations in {state.name}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Panda Express Nutrition Info  {state.name} Locations
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Browse cities across {state.name} to find a nearby Panda Express location, review service availability, and plan your next visit with nutrition facts in mind.
            </p>
          </div>

          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cities.map((city) => (
              <LocationCard
                key={city._id}
                title={city.name}
                description={`${city.locationCount || 0} location${(city.locationCount || 0) === 1 ? "" : "s"} available in ${city.name}`}
                href={`/locations/${state.slug}/${city.slug}`}
                count={city.locationCount || 0}
                badgeLabel="Cities"
              />
            ))}
          </section>

          {cities.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
              No cities are available for this state yet.
            </div>
          ) : null}

          <div className="mt-12">
            <GuideHomeStyleFaq items={LOCATIONS_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
