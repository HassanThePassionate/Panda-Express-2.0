import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { setCanonicalUrl } from "@/lib/seo/canonical";

/**
 * SEO Hook
 * Automatically sets canonical URL and meta tags based on route
 */
export const useSEO = (
  title: string,
  description: string,
  options?: {
    noindex?: boolean;
    ogImage?: string;
  }
) => {
  const location = useLocation();

  useEffect(() => {
    // Set canonical URL
    setCanonicalUrl(location.pathname);

    // Update title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", description);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", `https://pandaexpressnutritioncalcu.com${location.pathname}`);
    }

    // Handle robots meta tag
    let metaRobots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.name = "robots";
      document.head.appendChild(metaRobots);
    }
    
    if (options?.noindex) {
      metaRobots.content = "noindex, nofollow";
    } else {
      // Default: index, follow with enhanced preview options
      metaRobots.content = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
    }
  }, [location.pathname, title, description, options]);
};

