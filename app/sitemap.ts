import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Static sitemap over the three stable, indexed routes (CLAUDE.md §7).
// URLs are built on the canonical origin (NEXT_PUBLIC_SITE_URL, with a
// placeholder fallback) so they become correct the moment Mike sets the domain.
// lastModified is a build-time stamp; changeFrequency/priority reflect how
// often each page's sourced facts actually move.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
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
  ];
}
