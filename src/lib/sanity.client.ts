import { createClient } from "@sanity/client";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  process.env.VITE_SANITY_PROJECT_ID ||
  "";
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  process.env.VITE_SANITY_DATASET ||
  "production";
const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ||
  process.env.VITE_SANITY_API_VERSION ||
  "2026-10-30";
const token =
  process.env.NEXT_PUBLIC_SANITY_TOKEN || process.env.VITE_SANITY_TOKEN;

if (!projectId && typeof window === "undefined") {
  console.warn(
    "NEXT_PUBLIC_SANITY_PROJECT_ID (or VITE_SANITY_PROJECT_ID) is not set",
  );
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Published content only (queries exclude drafts), so read through
  // Sanity's CDN edge cache instead of the origin API on every render.
  useCdn: true,
  token: token || undefined,
  ignoreBrowserTokenWarning: true,
});

export async function sanityFetch<T = unknown>(
  query: string,
  params?: Record<string, unknown>,
): Promise<T> {
  return client.fetch<T>(query, params || {});
}
