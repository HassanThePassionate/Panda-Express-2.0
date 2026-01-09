/**
 * Robots Meta Tag Utility
 * Sets robots meta tag for SEO
 */

/**
 * Set robots meta tag
 * @param content - Robots directive (default: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")
 */
export const setRobotsTag = (content: string = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1") => {
  let metaRobots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
  if (!metaRobots) {
    metaRobots = document.createElement("meta");
    metaRobots.name = "robots";
    document.head.appendChild(metaRobots);
  }
  metaRobots.content = content;
};

