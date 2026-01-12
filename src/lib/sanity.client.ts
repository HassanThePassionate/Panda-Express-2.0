import { createClient } from "@sanity/client";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || "";
const dataset = import.meta.env.VITE_SANITY_DATASET || "production";
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || "2025-10-30";
const token = import.meta.env.VITE_SANITY_TOKEN;

if (!projectId) {
  console.warn("VITE_SANITY_PROJECT_ID is not set in environment variables");
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Disable CDN to avoid CORS issues with apicdn
  token: token || undefined,
  ignoreBrowserTokenWarning: true,
});
