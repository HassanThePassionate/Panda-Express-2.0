import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default {
  ...defineCloudflareConfig({
    // Serve prerendered/ISR pages from the R2 incremental cache instead of
    // re-rendering in the Worker on every request. Without this the cache
    // is a dummy: every visit pays full render time (x-nextjs-cache: MISS).
    incrementalCache: r2IncrementalCache,
    // Answer cache hits before the Next server even boots.
    enableCacheInterception: true,
  }),
  buildCommand: "next build",
};
