import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/locations/Breadcrumbs";
import { HoursTable } from "@/components/locations/HoursTable";
import { MapEmbed } from "@/components/locations/MapEmbed";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getLocationByLocationId, getLocationParams } from "@/lib/queries/locations";
import { getBreadcrumbSchema, getFaqPageSchema } from "@/lib/seo/schemas";
import { BASE_URL } from "@/lib/seo/canonical";
import { LOCATIONS_FAQS } from "@/lib/seo/page-faqs";
import { getLocationOpenStatus } from "@/lib/locations/openStatus";
import { geocodeAddress } from "@/lib/locations/geocode";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";

export const revalidate = 3600;

export async function generateStaticParams() {
  const params = (await getLocationParams()) as Array<{
    stateSlug: string;
    citySlug: string;
    locationSlug: string;
    locationId: string;
  }>;

  return params
    .filter((item) => item.stateSlug && item.citySlug && item.locationId)
    .map((item) => ({
      state: item.stateSlug,
      city: item.citySlug,
      locationId: item.locationId,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: { state: string; city: string; locationId: string };
}): Promise<Metadata> {
  const location = (await getLocationByLocationId(params.locationId)) as
    | {
        name?: string;
        address?: string;
        city?: { name?: string };
        state?: { name?: string };
      }
    | undefined;

  if (!location) {
    return {
      title: "Location not found",
      description: "The requested Panda Express location could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const title = `${location.name || "Location"} ${location.address || ""} nutrition facts`;
  return buildPageMetadata({
    title,
    description: `Find nutrition-focused details for ${location.name || "this location"} in ${location.city?.name || "your area"}, ${location.state?.name || ""}. View address, hours, services, and directions.`,
    keywords: [
      `${location.name || "Panda Express"} nutrition facts`,
      `${location.address || "Panda Express"} nutrition info`,
      `${location.city?.name || "local"} Panda Express nutrition`,
    ],
    canonicalPath: `/locations/${params.state}/${params.city}/${params.locationId}`,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: { state: string; city: string; locationId: string };
}) {
  const location = (await getLocationByLocationId(params.locationId)) as
    | {
        _id: string;
        name: string;
        slug: string;
        locationId: string;
        address?: string;
        zipCode?: string;
        phone?: string;
        latitude?: number;
        longitude?: number;
        services?: string[];
        status?: string;
        hours?: Array<{ day: string; openTime?: string; closeTime?: string; isClosed?: boolean }>;
        city?: { _id: string; name: string; slug: string };
        state?: { _id: string; name: string; slug: string; abbreviation?: string };
      }
    | undefined;

  if (!location) {
    notFound();
  }

  const now = new Date();
  const today = now.toLocaleDateString("en-US", { weekday: "long" });
  const todayHours = location.hours?.find((entry) => entry.day === today);
  const isOpen = getLocationOpenStatus(location.hours, location.status, now);
  const resolvedCoordinates =
    typeof location.latitude === "number" && typeof location.longitude === "number"
      ? { latitude: location.latitude, longitude: location.longitude }
      : await geocodeAddress(location.address, location.city?.name, location.state?.name, location.zipCode);
  const directionsUrl = resolvedCoordinates
    ? `https://www.google.com/maps/dir/?api=1&destination=${resolvedCoordinates.latitude},${resolvedCoordinates.longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.address || ""} ${location.city?.name || ""} ${location.state?.name || ""}`)}`;
  const canonicalUrl = `${BASE_URL}/locations/${params.state}/${params.city}/${params.locationId}`;

  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Locations", url: `${BASE_URL}/locations` },
    { name: location.state?.name || "State", url: `${BASE_URL}/locations/${params.state}` },
    { name: location.city?.name || "City", url: `${BASE_URL}/locations/${params.state}/${params.city}` },
    { name: location.name, url: canonicalUrl },
  ]);

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: location.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: location.city?.name,
      addressRegion: location.state?.name,
      postalCode: location.zipCode,
      addressCountry: "US",
    },
    telephone: location.phone,
    geo: location.latitude && location.longitude
      ? {
          "@type": "GeoCoordinates",
          latitude: location.latitude,
          longitude: location.longitude,
        }
      : undefined,
    url: canonicalUrl,
    description: `Panda Express nutrition info location in ${location.city?.name}, ${location.state?.name}.`,
  };
  const faqLd = getFaqPageSchema(LOCATIONS_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(200,16,46,0.08),_transparent_44%)] bg-background">
        <Navbar />
        <main className="mx-auto flex w-full max-w-7xl flex-col px-4 py-12 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations" },
              { label: location.state?.name || "State", href: `/locations/${params.state}` },
              { label: location.city?.name || "City", href: `/locations/${params.state}/${params.city}` },
              { label: location.name },
            ]}
          />

          <div className="mb-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="mb-4 inline-flex items-center rounded-full border border-[#C8102E]/20 bg-[#C8102E]/10 px-4 py-2 text-sm font-semibold text-[#C8102E]">
                  Nutrition Info Location
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{location.name}</h1>
                <p className="mt-4 text-lg leading-8 text-slate-600">{location.address}</p>
                <p className="mt-2 text-base text-slate-500">{location.city?.name}, {location.state?.name} {location.zipCode}</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700">
                {isOpen ? "Open now" : "Closed"}
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#C8102E] px-4 py-2 text-sm font-semibold text-white">Today&apos;s Hours</span>
                  <span className="text-sm font-medium text-slate-700">
                    {todayHours?.isClosed ? "Closed today" : todayHours ? `${todayHours.openTime || "--"} – ${todayHours.closeTime || "--"}` : "Hours not listed"}
                  </span>
                </div>
                <div className="mt-6">
                  <HoursTable hours={location.hours} />
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-slate-900">Contact & Directions</h2>
                  <div className="mt-4 space-y-3 text-sm text-slate-600">
                    {location.phone ? (
                      <a href={`tel:${location.phone}`} className="block rounded-2xl bg-slate-50 p-3 font-medium text-[#C8102E] hover:bg-slate-100">
                        Call {location.phone}
                      </a>
                    ) : null}
                    <a href={directionsUrl} target="_blank" rel="noreferrer" className="block rounded-2xl bg-[#C8102E] p-3 text-center font-semibold text-white transition hover:bg-[#a10d23]">
                      Get Directions
                    </a>
                    <Link href="/" className="block rounded-2xl border border-slate-300 p-3 text-center font-semibold text-slate-700 transition hover:border-[#C8102E] hover:text-[#C8102E]">
                      Check Nutrition Info
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-slate-900">Services</h2>
                  {location.services && location.services.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {location.services.map((service) => (
                        <span key={service} className="rounded-full border border-[#C8102E]/20 bg-[#C8102E]/10 px-3 py-2 text-sm font-semibold text-[#C8102E]">
                          {service}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-slate-600">No service details listed for this location.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <MapEmbed latitude={resolvedCoordinates?.latitude} longitude={resolvedCoordinates?.longitude} title={location.name} />
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">Why this page helps</h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  This location page combines address details, hours, service badges, and directions in one place so visitors can quickly confirm what matters before they stop by.
                </p>
              </div>
            </div>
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
