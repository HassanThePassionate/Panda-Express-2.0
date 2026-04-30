import type { PortableTextBlock, Post } from "@/lib/types";

export type BlogCategoryParam =
  | "all"
  | "calories"
  | "protein"
  | "allergens"
  | "healthy-eating";

export const BLOG_CATEGORY_OPTIONS: {
  id: BlogCategoryParam;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "calories", label: "Calories" },
  { id: "protein", label: "Protein" },
  { id: "allergens", label: "Allergens" },
  { id: "healthy-eating", label: "Healthy Eating" },
];

export function normalizeBlogCategoryParam(
  raw: string | string[] | null | undefined
): BlogCategoryParam {
  const v = Array.isArray(raw) ? raw[0] : raw ?? undefined;
  if (
    v === "calories" ||
    v === "protein" ||
    v === "allergens" ||
    v === "healthy-eating"
  ) {
    return v;
  }
  return "all";
}

type PortableSpan = { text?: string };

function portableTextPlain(blocks: PortableTextBlock[] | undefined): string {
  if (!blocks?.length) return "";
  const parts: string[] = [];
  for (const block of blocks) {
    if (block._type !== "block") continue;
    const children = (block as unknown as { children?: PortableSpan[] })
      .children;
    if (!Array.isArray(children)) continue;
    for (const child of children) {
      if (typeof child?.text === "string") parts.push(child.text);
    }
  }
  return parts.join(" ");
}

/** ~200 wpm; minimum 1 minute. */
export function estimateReadingMinutes(post: Post): number {
  const fromBody = portableTextPlain(post.body);
  const bodyWords = fromBody.split(/\s+/).filter(Boolean).length;
  if (bodyWords > 0) {
    return Math.max(1, Math.round(bodyWords / 200));
  }
  const fallback = [
    post.title,
    post.metaDescription,
    post.shortDescription,
  ]
    .filter(Boolean)
    .join(" ");
  const w = fallback.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(w / 200));
}

/** Prefer SEO meta description, then short description. */
export function postSnippet(post: Post, maxLen = 160): string {
  const raw =
    post.metaDescription?.trim() ||
    post.shortDescription?.trim() ||
    "";
  if (!raw) return "";
  if (raw.length <= maxLen) return raw;
  return `${raw.slice(0, maxLen - 1).trimEnd()}…`;
}

function haystack(post: Post): string {
  return [
    post.title,
    post.shortDescription,
    post.metaDescription,
    post.author,
    ...(post.categories?.map((c) => c.title) ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function postMatchesCategory(
  post: Post,
  category: BlogCategoryParam
): boolean {
  if (category === "all") return true;
  const h = haystack(post);
  switch (category) {
    case "calories":
      return /\bcalorie|\bcalories|kcal|macro/i.test(h);
    case "protein":
      return /\bprotein\b/i.test(h);
    case "allergens":
      return /\ballergen|gluten|soy|sesame|wheat|dairy|peanut|shellfish|egg\b/i.test(
        h
      );
    case "healthy-eating":
      return /\bhealthy|wellness|eating|diet|nutrition|low.?cal|weight|tip/i.test(
        h
      );
    default:
      return true;
  }
}

export function postMatchesQuery(post: Post, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return haystack(post).includes(needle);
}

export function filterBlogPosts(
  posts: Post[],
  q: string,
  category: BlogCategoryParam
): Post[] {
  return posts.filter(
    (p) => postMatchesQuery(p, q) && postMatchesCategory(p, category)
  );
}
