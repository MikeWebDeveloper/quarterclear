// Structured-data helpers. HONESTY RULE: we only emit facts that appear on the
// page and come from data/mtd.ts. No invented ratings/reviews; FAQ/HowTo nodes
// restate the same sourced copy shown to the reader. Answer-engine friendly,
// never fabricated.

import { SITE } from "./site";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  };
}

/** WebApplication node for the free checker tool. */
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
  };
}

export function faqJsonLd(qa: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
