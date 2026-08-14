"use client";

import { useEffect, useState } from "react";

/**
 * Loads the Product Hunt badge after idle so it is not in the critical path
 * and does not block back/forward cache on first paint.
 */
export function ProductHuntBadge() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 2500);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <a
      href="https://www.producthunt.com/products/panda-express-nutrition-calculator?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-panda-express-nutrition-calculator"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Featured on Product Hunt"
      className="fixed top-[4.75rem] right-3 z-40 w-[140px] sm:right-4 sm:w-[180px] md:w-[200px] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <img
        alt="Panda Express Nutrition Calculator - Featured on Product Hunt"
        width={250}
        height={54}
        src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1195099&theme=light&t=1785007094210"
        className="h-auto w-full rounded-md shadow-lg shadow-black/15"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </a>
  );
}
