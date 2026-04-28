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
  "2025-10-30";
const token =
  process.env.NEXT_PUBLIC_SANITY_TOKEN || process.env.VITE_SANITY_TOKEN;

if (!projectId) {
  console.warn(
    "NEXT_PUBLIC_SANITY_PROJECT_ID (or VITE_SANITY_PROJECT_ID) is not set in environment variables",
  );
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Disable CDN to avoid CORS issues with apicdn
  token: token || undefined,
  ignoreBrowserTokenWarning: true,
});
