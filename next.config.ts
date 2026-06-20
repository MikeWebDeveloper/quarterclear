import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Everything is statically generated from the offline, sourced ruleset
  // (data/mtd.ts). No runtime data source, no external API, no email backend.
  reactStrictMode: true,
};

export default nextConfig;
