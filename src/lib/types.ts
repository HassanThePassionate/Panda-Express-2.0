export interface Slug {
  current: string;
  _type: "slug";
}

export interface SanityImageAsset {
  url: string;
}

export interface SanityImage {
  asset: SanityImageAsset;
  alt?: string;
}

export interface Category {
  _id: string;
  title: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface PortableTextBlock {
  _type: string;
  _key: string;
  [key: string]: unknown;
}

export interface Post {
  _id: string;
  title: string;
  shortDescription?: string;
  slug: Slug;
  _createdAt: string;
  /** Prefer display / schema when set in Sanity; falls back to _createdAt in queries. */
  publishedAt?: string;
  _updatedAt?: string;
  author?: string;
  mainImage?: SanityImage;
  categories?: Category[];
  canonicalUrl?: string;
  faqs?: FAQ[];
  embeddedVideo?: string;
  isFeatured?: boolean;
  ogImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  table?: PortableTextBlock[];
  body?: PortableTextBlock[];
}

