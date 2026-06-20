import type { Metadata } from "next";
import Link from "next/link";
import MtdChecker from "@/components/MtdChecker";
import WaitlistCta from "@/components/WaitlistCta";
import { SITE, BUILD_TODAY } from "@/lib/site";
import { SOURCES, MANDATION_PHASES } from "@/data/mtd";
import { faqJsonLd, checkerJsonLd, jsonLdScript } from "@/lib/jsonld";
import { formatLongDate } from "@/lib/mtdEngine";

export const metadata: Metadata = {
  title: "MTD for Income Tax: do you need to comply, and when? — QuarterClear",
  description:
    "Free checker for UK Making Tax Digital for Income Tax. From 6 April 2026, sole traders and landlords with qualifying income over £50,000 must keep digital records and send quarterly updates. Check your dates. Not tax advice.",
};

const FAQ = [
  {
    q: "What is Making Tax Digital (MTD) for Income Tax?",
    a: "It is HMRC's requirement for sole traders and landlords to keep digital records and send quarterly summaries of income and expenses using compatible software, then a final declaration after the tax year. It replaces the way many people currently do Self Assessment.",
  },
  {
    q: "When does MTD for Income Tax start?",
    a: "From 6 April 2026 for those with qualifying income over £50,000; from 6 April 2027 for over £30,000; and from 6 April 2028 for over £20,000.",
  },
  {
    q: "What counts as qualifying income?",
    a: "Your combined gross income (turnover before expenses) from self-employment and property. HMRC tests it against a previous tax year's Self Assessment return.",
  },
  {
    q: "What are the quarterly update deadlines?",
    a: "For the standard tax-year quarters ending 5 July, 5 October, 5 January and 5 April, updates are due by 7 August, 7 November, 7 February and 7 May. Each update is cumulative for the tax year, not just that quarter.",
  },
  {
    q: "Is this tax advice?",
    a: "No. QuarterClear gives general information based on published GOV.UK guidance. It is not tax, legal or financial advice. Check GOV.UK or a qualified adviser for your situation.",
  },
];

export default function HomePage() {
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

      <h1>Making Tax Digital for Income Tax, made clear</h1>
      <p className="lead">
        From <strong>6 April 2026</strong>, many UK sole traders and landlords
        must keep digital records and send HMRC{" "}
        <strong>quarterly updates</strong>. Check whether it applies to you, and
        when — free, and with every fact sourced to GOV.UK.
      </p>

      <div className="notice">
        This is general information, <strong>not tax advice</strong>. Rules and
        dates can change — always confirm on GOV.UK or with a qualified adviser.
      </div>

      <h2>Do you need MTD for Income Tax?</h2>
      <MtdChecker today={BUILD_TODAY} />

      {/* Static, crawlable summary of the rules (works with no JavaScript). */}
      <h2>The thresholds and start dates</h2>
      <ul className="facts">
        {MANDATION_PHASES.map((p) => (
          <li key={p.qualifyingIncomeOver}>
            <strong>Over £{p.qualifyingIncomeOver.toLocaleString("en-GB")}</strong>
            joins from <strong>{formatLongDate(p.mandatedFrom)}</strong> (the{" "}
            {p.firstTaxYearLabel} tax year), tested against your{" "}
            {p.assessedFromTaxYear} Self Assessment return.
          </li>
        ))}
      </ul>
      <p className="muted small">
        Qualifying income is your combined gross income from self-employment and
        property (before expenses). Source:{" "}
        <a href={SOURCES.eligibility} rel="nofollow">
          GOV.UK — check if you need MTD for Income Tax
        </a>
        .
      </p>

      <h2>What you have to do each year</h2>
      <p>
        Keep digital records, send <strong>four quarterly updates</strong>{" "}
        (cumulative summaries of income and expenses, not separate tax returns),
        then a <strong>final declaration</strong> that replaces the old Self
        Assessment return.{" "}
        <Link href="/deadlines">See the exact quarterly deadlines →</Link>
      </p>

      <h2>Common questions</h2>
      <dl>
        {FAQ.map((f) => (
          <div key={f.q} style={{ marginBottom: "0.75rem" }}>
            <dt style={{ fontWeight: 600 }}>{f.q}</dt>
            <dd style={{ margin: "0.2rem 0 0", color: "var(--muted)" }}>{f.a}</dd>
          </div>
        ))}
      </dl>

      <WaitlistCta />

      <p className="source">
        Sources:{" "}
        <a href={SOURCES.eligibility} rel="nofollow">
          eligibility &amp; thresholds
        </a>
        ,{" "}
        <a href={SOURCES.quarterlyUpdates} rel="nofollow">
          quarterly updates
        </a>
        ,{" "}
        <a href={SOURCES.policy} rel="nofollow">
          policy paper
        </a>{" "}
        (all GOV.UK). {SITE.name} restates these; it is not affiliated with HMRC.
      </p>
    </>
  );
}
