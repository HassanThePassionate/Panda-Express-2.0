import type { PortableTextBlock, Post } from "@/lib/types";

export function getPostExcerpt(post: Post): string {
  const raw =
    (post.metaDescription || post.shortDescription || "").trim() ||
    `Learn about ${post.title} at Panda Express.`;
  return raw.length > 220 ? `${raw.slice(0, 217)}…` : raw;
}

export function getPostPublishedIso(post: Post): string {
  return post.publishedAt || post._createdAt;
}

function portablePlainText(blocks: PortableTextBlock[] | undefined): string {
  if (!blocks?.length) return "";
  const parts: string[] = [];
  for (const block of blocks) {
    if (block._type !== "block") continue;
    const children = (block as unknown as { children?: { text?: string }[] })
      .children;
    if (!Array.isArray(children)) continue;
    for (const c of children) {
      if (typeof c?.text === "string") parts.push(c.text);
    }
  }
  return parts.join(" ");
}

export function estimateWordCountFromBody(post: Post): number {
  const fromBody = portablePlainText(post.body).split(/\s+/).filter(Boolean).length;
  return Math.max(fromBody, 1);
}
