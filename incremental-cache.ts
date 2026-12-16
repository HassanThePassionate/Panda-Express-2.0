import staticAssetsCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Bucket-free incremental cache.
 *
 * Prerendered pages are served from Workers static assets (the ASSETS
 * binding that already exists), and runtime ISR writes go to the
 * Cloudflare Cache API. No R2 bucket, no KV namespace and no keys.
 *
 * A delete writes a tombstone into the runtime cache so a revalidated
 * page is re-rendered instead of falling back to the stale prerendered
 * copy in static assets.
 */

const TOMBSTONE = "__deleted__";

function runtimeCache(): Cache | null {
  try {
    return typeof caches !== "undefined"
      ? (caches as unknown as { default: Cache }).default
      : null;
  } catch {
    return null;
  }
}

function cacheRequest(key: string, cacheType?: string): Request {
  const path = `${cacheType ?? "cache"}/${key}`
    .split("/")
    .map(encodeURIComponent)
    .join("/");
  return new Request(`https://incremental-cache.local/${path}`);
}

const incrementalCache = {
  // Must match the static-assets cache name so OpenNext populates the
  // prerendered cache into Workers static assets at deploy time.
  name: "cf-static-assets-incremental-cache",

  async get(key: string, cacheType?: string) {
    const runtime = runtimeCache();
    if (runtime) {
      try {
        const hit = await runtime.match(cacheRequest(key, cacheType));
        if (hit) {
          const text = await hit.text();
          if (text === TOMBSTONE) return null;
          return {
            value: JSON.parse(text),
            lastModified: Number(hit.headers.get("x-last-modified")) || Date.now(),
          };
        }
      } catch {
        // Fall through to static assets.
      }
    }
    return staticAssetsCache.get(key, cacheType as never);
  },

  async set(key: string, value: unknown, cacheType?: string) {
    const runtime = runtimeCache();
    if (!runtime) return;
    try {
      await runtime.put(
        cacheRequest(key, cacheType),
        new Response(JSON.stringify(value), {
          headers: {
            "content-type": "application/json",
            "cache-control": "public, max-age=31536000",
            "x-last-modified": String(Date.now()),
          },
        }),
      );
    } catch {
      // Cache writes are best effort; the page still renders.
    }
  },

  async delete(key: string) {
    const runtime = runtimeCache();
    if (!runtime) return;
    try {
      await runtime.put(
        cacheRequest(key),
        new Response(TOMBSTONE, {
          headers: { "cache-control": "public, max-age=31536000" },
        }),
      );
    } catch {
      // Best effort.
    }
  },
};

export default incrementalCache;
