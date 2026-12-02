import type { NextConfig } from "next";

// Only a Vercel production build is indexable (mirrors lib/site.ts INDEXABLE).
const indexable =
  process.env.VERCEL_ENV === "production" || process.env.QC_INDEXABLE === "1";

const nextConfig: NextConfig = {
  // Everything is statically generated from the offline, sourced ruleset
  // (data/mtd.ts). No runtime data source, no external API, no data capture.
  reactStrictMode: true,
  async headers() {
    return indexable
      ? []
      : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
