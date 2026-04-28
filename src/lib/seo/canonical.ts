/**
 * Canonical URL Utilities
 * Manages canonical tags for SEO
 */

export const BASE_URL = "https://pandaexpressnutritioncalcu.com";

/**
 * Set canonical URL for current page
 */
export const setCanonicalUrl = (path: string = "") => {
  const url = `${BASE_URL}${path}`;
  
  // Remove existing canonical
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  
  if (!canonical) {
    // Create new canonical link
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  
  canonical.href = url;
  return url;
};

/**
 * Get canonical URL for a path
 */
export const getCanonicalUrl = (path: string = ""): string => {
  return `${BASE_URL}${path}`;
};

