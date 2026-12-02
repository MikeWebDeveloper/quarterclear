/** Canonical origin for the site (no trailing slash). Configurable via
 * `QC_SITE_URL`; defaults to the planned production domain (NOT yet registered,
 * so the default is only ever used for canonical/sitemap strings).
 * Deliberately NOT read from NEXT_PUBLIC_SITE_URL: the Vercel project still has
 * that pointing at a *.vercel.app host, which would make canonicals point at a
 * preview. */
export const SITE_URL = (process.env.QC_SITE_URL || "https://quarterclear.co.uk").replace(
  /\/+$/,
  "",
);

/** Only a real Vercel PRODUCTION build is indexable. Previews, local builds and
 * anything else are noindex (meta robots, X-Robots-Tag and robots.txt Disallow).
 * `QC_INDEXABLE=1` is the explicit override for a non-Vercel production host. */
export const INDEXABLE =
  process.env.VERCEL_ENV === "production" || process.env.QC_INDEXABLE === "1";

/** Build an absolute URL on the canonical origin from a path (e.g. "/check"). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

export const SITE = {
  name: "QuarterClear",
  tagline: "Making Tax Digital for Income Tax, made clear",
  description:
    "Free, honest tool for UK Making Tax Digital (MTD) for Income Tax: check if and when you must comply, and get your quarterly update deadline schedule. Sourced to GOV.UK. Not tax advice.",
  // Canonical origin, env-driven (NEXT_PUBLIC_SITE_URL) with a placeholder
  // fallback. Mike to confirm the real domain before launch.
  url: SITE_URL,
} as const;

/** The named, real person behind QuarterClear. Factual only — no invented
 * credentials. Used by the /about page, the per-tool author line, and the
 * Person/Organization JSON-LD so the site is a resolvable, accountable entity
 * for readers and answer engines. */
export const FOUNDER = {
  name: "Mike",
  /** Public contact for corrections / questions about the sourced facts. */
  email: "michal.latal@googlemail.com",
  photo: "/images/mike.webp",
  bio:
    "Mike is a developer and the founder of QuarterClear. He built it to make " +
    "the UK's Making Tax Digital rules and quarterly deadlines clear and " +
    "current — every threshold and date is taken from the official GOV.UK " +
    "rules and date-stamped.",
} as const;

/** A fixed reference "today" for static generation so the server-rendered
 * example answers are stable and reproducible at build time. The interactive
 * checker uses the real today in the browser. */
export const BUILD_TODAY = "2026-12-02";

/** Tax years we render schedules for statically (the live mandation window). */
export const SCHEDULE_TAX_YEARS = [2026, 2027, 2028] as const;
