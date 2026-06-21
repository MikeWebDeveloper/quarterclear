import type { Metadata } from "next";
import Link from "next/link";
import MtdChecker from "@/components/MtdChecker";
import { BUILD_TODAY } from "@/lib/site";
import { SOURCES } from "@/data/mtd";
import { faqJsonLd, checkerJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import { InfoIcon } from "@/components/icons";
import VerifiedNote from "@/components/VerifiedNote";
import AuthorLine from "@/components/AuthorLine";

export const metadata: Metadata = {
  title: "Do I need MTD for Income Tax? Free checker",
  description:
    "Enter your gross self-employment and property income to see if and when you must use Making Tax Digital for Income Tax — with your quarterly deadlines. Sourced to GOV.UK. Not tax advice.",
  alternates: { canonical: "/check" },
};

const FAQ = [
  {
    q: "How do I know my qualifying income?",
    a: "Add your gross income (turnover before expenses) from self-employment and from property for the tax year. HMRC compares the total to the threshold.",
  },
  {
    q: "I am just over £50,000 — do I have to comply?",
    a: "If your qualifying income is over £50,000 you are within the first phase from 6 April 2026. HMRC tests this against your 2024 to 2025 Self Assessment return. The checker shows your start date.",
  },
];

export default function CheckPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(checkerJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQ)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Check", url: "/check" },
            ]),
          ),
        }}
      />

      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Check
      </p>
      <section className="hero">
        <span className="kicker">Eligibility checker</span>
        <h1>Do I need to use MTD for Income Tax?</h1>
        <p className="lead">
          Enter your income to get a clear yes / no / when, plus your quarterly
          update deadlines.
        </p>
      </section>

      <div className="notice">
        <InfoIcon />
        <span>
          General information, <strong>not tax advice</strong>. Confirm on
          GOV.UK or with a qualified adviser.
        </span>
      </div>

      <section className="section">
        <MtdChecker today={BUILD_TODAY} />
        <VerifiedNote />
      </section>

      <section className="section">
        <h2>Common questions</h2>
        <div className="faq">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <AuthorLine />

      <p className="source">
        Source:{" "}
        <a href={SOURCES.eligibility} rel="nofollow">
          GOV.UK — check if you need MTD for Income Tax
        </a>
        .
      </p>
    </>
  );
}
