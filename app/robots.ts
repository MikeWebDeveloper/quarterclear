import type { MetadataRoute } from "next";
import { absoluteUrl, INDEXABLE } from "@/lib/site";

// Production (Vercel production build only): allow all, point at the sitemap on
// the canonical origin. Everything else (previews, local builds): disallow all.
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
