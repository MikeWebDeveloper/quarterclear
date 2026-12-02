import type { MetadataRoute } from "next";
import { absoluteUrl, INDEXABLE } from "@/lib/site";
import { VERIFIED_AT } from "@/data/mtd";

// Static sitemap over the three stable, indexed routes (CLAUDE.md §7).
// URLs are built on the canonical origin (NEXT_PUBLIC_SITE_URL, with a
// placeholder fallback) so they become correct the moment Mike sets the domain.
// lastModified is anchored to the REAL GOV.UK verify-date (data/mtd.ts
// VERIFIED_AT), never the build clock — so it only moves when the sourced facts
// are actually re-verified, and matches the dateModified in the JSON-LD.
// (Inaccurate lastmod makes Google distrust the whole sitemap.)
export default function sitemap(): MetadataRoute.Sitemap {
  // Previews must not advertise URLs to crawlers.
  if (!INDEXABLE) return [];
  const lastModified = VERIFIED_AT;
  const extra = [
    ["/mtd-april-2027", 0.9],
    ["/mtd-for-landlords", 0.9],
    ["/joint-property-calculator", 0.8],
    ["/software", 0.8],
    ["/mtd-for-cis-subcontractors", 0.7],
    ["/privacy", 0.3],
    ["/affiliate-disclosure", 0.3],
  ] as const;
  return [
    ...extra.map(([path, priority]) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/check"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/deadlines"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/methodology"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
