// Structured-data helpers. HONESTY RULE: we only emit facts that appear on the
// page and come from data/mtd.ts. No invented ratings/reviews; FAQ/HowTo nodes
// restate the same sourced copy shown to the reader. Answer-engine friendly,
// never fabricated.

import { SITE, FOUNDER, absoluteUrl } from "./site";
import { VERIFIED_AT } from "@/data/mtd";

/**
 * Person node for the named, accountable founder. Factual only — name + the
 * role on this project. No invented job titles, awards or affiliations. Makes
 * QuarterClear a site with a real, resolvable author behind it (an E-E-A-T /
 * AEO signal) rather than a faceless page.
 */
export function founderJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: FOUNDER.name,
    description: FOUNDER.bio,
    image: absoluteUrl(FOUNDER.photo),
    email: `mailto:${FOUNDER.email}`,
    url: absoluteUrl("/about"),
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

/**
 * Organization entity node. Top AEO lever: makes QuarterClear a resolvable,
 * named entity for answer engines. `sameAs` profiles are placeholders until the
 * owner confirms The Company's real public entity URLs (LinkedIn/Crunchbase/
 * Wikidata) — see app/layout.tsx. No fabricated facts.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    // The named, accountable person behind the project (factual; see FOUNDER).
    founder: { "@type": "Person", name: FOUNDER.name, url: absoluteUrl("/about") },
    // sameAs: profile URLs are OWNER-GATED placeholders. Fill with The
    // Company's real public profiles before launch; an empty list ships none.
    sameAs: [] as string[],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  };
}

/**
 * WebApplication node for the free checker tool. `dateModified` is anchored to
 * the real GOV.UK verify-date (data/mtd.ts VERIFIED_AT), never the build clock,
 * so the freshness signal can't drift.
 */
export function checkerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MTD for Income Tax checker",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    description:
      "Check whether and when you must use Making Tax Digital for Income Tax, based on your qualifying income.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    dateModified: VERIFIED_AT,
  };
}

export function faqJsonLd(qa: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: VERIFIED_AT,
    mainEntity: qa.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** HowTo node — restating the on-page steps to find your quarterly deadlines. */
export function howToJsonLd(steps: { name: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to find your MTD for Income Tax quarterly update deadlines",
    dateModified: VERIFIED_AT,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.url}`,
    })),
  };
}

/** Render JSON-LD safely as a string for a <script> tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
