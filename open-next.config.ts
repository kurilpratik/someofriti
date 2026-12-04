import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time and nothing revalidates, so pages
// are served straight from the Worker's static assets: no R2 bucket needed.
// Adding ISR or `revalidate` later means switching to the R2 cache
// (https://opennext.js.org/cloudflare/caching).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
