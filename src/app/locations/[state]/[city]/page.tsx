import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocationCard } from "@/components/locations/LocationCard";
import { Breadcrumbs } from "@/components/locations/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getCityBySlug,
  getLocationParams,
  getLocationsByCity,
} from "@/lib/queries/locations";
import { getLocationOpenStatus } from "@/lib/locations/openStatus";
import { BASE_URL } from "@/lib/seo/canonical";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { LOCATIONS_FAQS } from "@/lib/seo/page-faqs";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export const revalidate = 3600;

export async function generateStaticParams() {
  const params = (await getLocationParams()) as Array<{
    stateSlug: string;
    citySlug: string;
  }>;

  return params
    .filter((item) => item.stateSlug && item.citySlug)
    .map((item) => ({ state: item.stateSlug, city: item.citySlug }));
}

export async function generateMetadata({
  params,
}: {
  params: { state: string; city: string };
}): Promise<Metadata> {
  const city = (await getCityBySlug(params.state, params.city)) as
    | { name: string; slug: string; state?: { name: string; slug: string } }
    | undefined;

  if (!city) {
    return {
      title: "City not found",
      description: "The requested city location directory could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${city.name} ${city.state?.name || ""} panda express nutrition`,
    description: `Explore Panda Express nutrition info locations in ${city.name}, ${city.state?.name || ""}. Find addresses, hours, and service details for nearby restaurants.`,
    keywords: [`${city.name} Panda Express nutrition`, `${city.name} ${city.state?.name || ""} Panda Express`, `Panda Express locations in ${city.name}`],
    canonicalPath: `/locations/${params.state}/${params.city}`,
  });
}

export default async function CityLocationsPage({
  params,
}: {
  params: { state: string; city: string };
}) {
  const city = (await getCityBySlug(params.state, params.city)) as
    | {
        _id: string;
        name: string;
        slug: string;
        state?: { _id: string; name: string; slug: string; abbreviation?: string };
      }
    | undefined;

  if (!city) {
    notFound();
  }

  const locations = (await getLocationsByCity(city._id)) as Array<{
    _id: string;
    name: string;
    slug: string;
    locationId: string;
    address?: string;
    phone?: string;
    status?: string;
    hours?: Array<{ day: string; openTime?: string; closeTime?: string; isClosed?: boolean }>;
    city?: { name: string; slug: string };
    state?: { name: string; slug: string; abbreviation?: string };
  }>;

  const singleLocation = locations.length === 1 ? locations[0] : null;
  const now = new Date();
  const isSingleLocationOpen = singleLocation
    ? getLocationOpenStatus(singleLocation.hours, singleLocation.status, now)
    : false;

  const url = `${BASE_URL}/locations/${params.state}/${params.city}`;
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Locations", url: `${BASE_URL}/locations` },
    { name: city.state?.name || "State", url: `${BASE_URL}/locations/${params.state}` },
    { name: city.name, url },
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
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations" },
              { label: city.state?.name || "State", href: `/locations/${params.state}` },
              { label: city.name },
            ]}
          />

          <div className="mb-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-[#C8102E]/20 bg-[#C8102E]/10 px-4 py-2 text-sm font-semibold text-[#C8102E]">
              City Locations
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Panda Express Nutrition Info  {city.name}, {city.state?.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Find detailed restaurant information for {city.name}, including hours, service options, and address details for the local Panda Express location{locations.length === 1 ? "" : "s"}.
            </p>
          </div>

          {singleLocation ? (
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">{singleLocation.name}</h2>
                    <p className="mt-2 text-slate-600">{singleLocation.address}</p>
                  </div>
                  <span className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${isSingleLocationOpen ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                    {isSingleLocationOpen ? "Open" : "Closed"}
                  </span>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Today&apos;s hours</p>
                    <p className="mt-2 text-base font-medium text-slate-900">
                      {singleLocation.hours?.find((entry) => entry.day === new Date().toLocaleDateString("en-US", { weekday: "long" }))?.openTime || "Hours not listed"}
                      {singleLocation.hours?.find((entry) => entry.day === new Date().toLocaleDateString("en-US", { weekday: "long" }))?.closeTime ? ` – ${singleLocation.hours?.find((entry) => entry.day === new Date().toLocaleDateString("en-US", { weekday: "long" }))?.closeTime}` : ""}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Phone</p>
                    <p className="mt-2 text-base font-medium text-slate-900">{singleLocation.phone || "Not listed"}</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`/locations/${params.state}/${params.city}/${singleLocation.locationId}`}
                    className="inline-flex items-center rounded-full bg-[#C8102E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a10d23]"
                  >
                    View Details
                  </a>
                  <a href="/" className="inline-flex items-center rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#C8102E] hover:text-[#C8102E]">
                    Check Nutrition Info
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">Why this location matters</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Use this page to quickly confirm whether the location is open, what services it offers, and whether it is the right stop for your next nutrition-focused visit.
                </p>
              </div>
            </div>
          ) : (
            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {locations.map((location) => (
                <LocationCard
                  key={location._id}
                  title={location.name}
                  subtitle={location.address}
                  description={`Status: ${location.status === "closed" ? "Closed" : "Open"}`}
                  href={`/locations/${params.state}/${params.city}/${location.locationId}`}
                  badgeLabel="Location"
                />
              ))}
            </section>
          )}

          <div className="mt-12">
            <GuideHomeStyleFaq items={LOCATIONS_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
