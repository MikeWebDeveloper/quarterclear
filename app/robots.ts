import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Allow all crawlers (nothing private here — fully static, no user data) and
// point them at the sitemap on the canonical origin (NEXT_PUBLIC_SITE_URL).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
