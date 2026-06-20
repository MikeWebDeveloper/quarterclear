export const SITE = {
  name: "QuarterClear",
  tagline: "Making Tax Digital for Income Tax, made clear",
  description:
    "Free, honest tool for UK Making Tax Digital (MTD) for Income Tax: check if and when you must comply, and get your quarterly update deadline schedule. Sourced to GOV.UK. Not tax advice.",
  // Placeholder origin. Mike to confirm the real domain before launch.
  url: "https://quarterclear.example",
} as const;

/** A fixed reference "today" for static generation so the server-rendered
 * example answers are stable and reproducible at build time. The interactive
 * checker uses the real today in the browser. */
export const BUILD_TODAY = "2026-06-20";

/** Tax years we render schedules for statically (the live mandation window). */
export const SCHEDULE_TAX_YEARS = [2026, 2027, 2028] as const;
