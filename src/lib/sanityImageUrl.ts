/**
 * Build a Sanity CDN URL from an asset reference — safe for client components
 * (no @sanity/client import required).
 */
export function sanityAssetRefToUrl(ref: string | undefined): string | null {
  if (!ref) return null;

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  if (!projectId) return null;

  const match = ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/i);
  if (!match) return null;

  const [, assetId, dimensions, format] = match;
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${assetId}-${dimensions}.${format}`;
}

export type SanityPortableImageValue = {
  alt?: string;
  caption?: string;
  asset?: {
    url?: string;
    _ref?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
      };
    };
  };
};

export function getSanityPortableImageUrl(
  value: SanityPortableImageValue | undefined,
): string | null {
  if (!value?.asset) return null;

  if (typeof value.asset.url === "string" && value.asset.url) {
    return value.asset.url;
  }

  return sanityAssetRefToUrl(value.asset._ref);
}

export function getSanityPortableImageDimensions(
  value: SanityPortableImageValue | undefined,
) {
  const width = value?.asset?.metadata?.dimensions?.width ?? 1200;
  const height = value?.asset?.metadata?.dimensions?.height ?? 675;
  return { width, height };
}
