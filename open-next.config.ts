import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import incrementalCache from "./incremental-cache";

export default {
  ...defineCloudflareConfig({
    // Bucket-free cache: prerendered pages from Workers static assets,
    // runtime ISR writes in the Cloudflare Cache API. No R2 bucket,
    // no KV namespace, no keys to configure.
    incrementalCache: incrementalCache as never,
    // Answer cache hits before the Next server even boots.
    enableCacheInterception: true,
  }),
  buildCommand: "next build",
};
