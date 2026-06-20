/** Canonical origin for the site (no trailing slash). Reads
 * `NEXT_PUBLIC_SITE_URL` so the real domain is picked up the moment Mike sets
 * the env var (sitemap, robots, canonical, OG all follow). Falls back to a
 * placeholder until then — buying/confirming the domain is an owner decision. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://quarterclear.example"
).replace(/\/+$/, "");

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

/** A fixed reference "today" for static generation so the server-rendered
 * example answers are stable and reproducible at build time. The interactive
 * checker uses the real today in the browser. */
export const BUILD_TODAY = "2026-06-20";

/** Tax years we render schedules for statically (the live mandation window). */
export const SCHEDULE_TAX_YEARS = [2026, 2027, 2028] as const;
