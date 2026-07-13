import { sanityFetch } from "@/lib/sanity.client";

export const LOCATION_QUERIES = {
  states: `*[_type == "state"] | order(name asc){
    _id,
    name,
    "slug": slug.current,
    abbreviation,
    "locationCount": count(*[_type == "location" && state._ref == ^._id])
  }`,
  stateBySlug: `*[_type == "state" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    abbreviation
  }`,
  citiesByState: `*[_type == "city" && state._ref == $stateId] | order(name asc){
    _id,
    name,
    "slug": slug.current,
    "locationCount": count(*[_type == "location" && city._ref == ^._id])
  }`,
  cityBySlug: `*[_type == "city" && slug.current == $citySlug && state->slug.current == $stateSlug][0]{
    _id,
    name,
    "slug": slug.current,
    state->{_id, name, "slug": slug.current, abbreviation}
  }`,
  locationsByCity: `*[_type == "location" && city._ref == $cityId] | order(name asc){
    _id,
    name,
    "slug": slug.current,
    locationId,
    address,
    zipCode,
    phone,
    latitude,
    longitude,
    services,
    status,
    hours,
    city->{_id, name, "slug": slug.current},
    state->{_id, name, "slug": slug.current, abbreviation}
  }`,
  locationByLocationId: `*[_type == "location" && locationId == $locationId][0]{
    _id,
    name,
    "slug": slug.current,
    locationId,
    address,
    zipCode,
    phone,
    latitude,
    longitude,
    services,
    status,
    hours,
    city->{_id, name, "slug": slug.current},
    state->{_id, name, "slug": slug.current, abbreviation}
  }`,
  stateParams: `*[_type == "state"]{ "slug": slug.current }`,
  cityParams: `*[_type == "city"]{ "stateSlug": state->slug.current, "citySlug": slug.current }`,
  locationParams: `*[_type == "location"]{ "stateSlug": state->slug.current, "citySlug": city->slug.current, "locationSlug": slug.current, "locationId": locationId }`,
};

export async function getLocationStates() {
  return sanityFetch(LOCATION_QUERIES.states);
}

export async function getStateBySlug(slug: string) {
  return sanityFetch(LOCATION_QUERIES.stateBySlug, { slug });
}

export async function getCitiesByState(stateId: string) {
  return sanityFetch(LOCATION_QUERIES.citiesByState, { stateId });
}

export async function getCityBySlug(stateSlug: string, citySlug: string) {
  return sanityFetch(LOCATION_QUERIES.cityBySlug, { stateSlug, citySlug });
}

export async function getLocationsByCity(cityId: string) {
  return sanityFetch(LOCATION_QUERIES.locationsByCity, { cityId });
}

export async function getLocationByLocationId(locationId: string) {
  return sanityFetch(LOCATION_QUERIES.locationByLocationId, { locationId });
}

export async function getLocationParams() {
  return sanityFetch(LOCATION_QUERIES.locationParams);
}

export async function getStateParams() {
  return sanityFetch(LOCATION_QUERIES.stateParams);
}

export async function getCityParams() {
  return sanityFetch(LOCATION_QUERIES.cityParams);
}
