import type { Metadata } from "next";
import { BASE_URL } from "@/lib/seo/canonical";

export const OPEN_GRAPH_SITE_NAME = "PandaExpressNutritionCalcu";

/** Site-wide defaults for `layout.tsx` and as a base for page-level metadata. */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  robots: { index: true, follow: true },
  openGraph: {
    siteName: OPEN_GRAPH_SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export type PageSeoInput = {
  title: string;
  description: string;
  keywords?: string | string[];
  canonicalPath: string;
  /** Absolute canonical URL from the CMS (takes precedence over canonicalPath). */
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  nofollow?: boolean;
  twitterCard?: "summary" | "summary_large_image";
  twitterSite?: string;
  twitterCreator?: string;
};

const defaultOgImage = `${BASE_URL}/panda-express-menu.webp`;

function fullTitle(title: string): string {
  return title.includes("Panda Express")
    ? title
    : `${title} | Panda Express Nutrition Calculator`;
}

function robotsValue(input: PageSeoInput): Metadata["robots"] {
  if (input.noindex || input.nofollow) {
    return {
      index: !input.noindex,
      follow: !input.nofollow,
    };
  }
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const title = fullTitle(input.title);
  const canonical =
    typeof input.canonicalUrl === "string" &&
    input.canonicalUrl.startsWith("http")
      ? input.canonicalUrl
      : `${BASE_URL}${input.canonicalPath.startsWith("/") ? input.canonicalPath : `/${input.canonicalPath}`}`;
  const ogImage =
    typeof input.ogImage === "string" && input.ogImage.length > 0
      ? input.ogImage
      : defaultOgImage;
  return {
    title: { absolute: title },
    description: input.description,
    ...(input.keywords && (Array.isArray(input.keywords) ? input.keywords.length > 0 : input.keywords.length > 0)
      ? { keywords: input.keywords }
      : {}),
    alternates: { canonical },
    robots: robotsValue(input),
    openGraph: {
      type: input.ogType ?? "website",
      url: canonical,
      title,
      description: input.description,
      siteName: OPEN_GRAPH_SITE_NAME,
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: input.twitterCard ?? "summary_large_image",
      title,
      description: input.description,
      images: [ogImage],
      ...(input.twitterSite ? { site: input.twitterSite } : {}),
      ...(input.twitterCreator ? { creator: input.twitterCreator } : {}),
    },
    authors: [{ name: "Panda Express Nutrition Calculator" }],
  };
}
