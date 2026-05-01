import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";

/**
 * Sanity GROQ webhook → on-demand ISR.
 * Configure in Sanity: same secret as SANITY_REVALIDATE_SECRET.
 * Suggested projection: `{ "slug": slug.current }` with filter `_type == "post"`.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 },
    );
  }

  const bodyText = await req.text();
  const signature = req.headers.get(SIGNATURE_HEADER_NAME);

  if (
    !signature ||
    !(await isValidSignature(bodyText, signature, secret))
  ) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = bodyText ? JSON.parse(bodyText) : null;
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");

  const slugs = collectSlugs(payload);
  for (const slug of slugs) {
    revalidatePath(`/blog/${slug}`);
  }

  return NextResponse.json({
    revalidated: true,
    paths: ["/blog", "/sitemap.xml", ...slugs.map((s) => `/blog/${s}`)],
  });
}

function collectSlugs(payload: unknown): string[] {
  const out = new Set<string>();

  const walk = (node: unknown) => {
    if (node === null || node === undefined) return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    if (typeof node !== "object") return;

    const o = node as Record<string, unknown>;
    const slug = o.slug;
    if (typeof slug === "string" && slug.length > 0) {
      out.add(slug);
    } else if (
      slug &&
      typeof slug === "object" &&
      typeof (slug as { current?: unknown }).current === "string"
    ) {
      const s = (slug as { current: string }).current;
      if (s) out.add(s);
    }

    for (const key of ["after", "before", "result", "document", "data"]) {
      if (key in o) walk(o[key]);
    }
  };

  walk(payload);
  return [...out];
}
