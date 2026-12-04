import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components (and Partial Prefetching, which needs it) stay off: every
  // page is static, and the Cloudflare adapter doesn't fully support them yet
  // (https://github.com/opennextjs/opennextjs-cloudflare/pull/1318).
  // app/icon.svg is the favicon; this keeps crawlers and tools that ask for
  // /favicon.ico by hand (RSS readers, link previews) from getting a 404.
  rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
  // The pattern tool used to live at /generator; keep old links working.
  redirects() {
    return [{ source: "/generator", destination: "/playtime", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (see wrangler.jsonc).
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
