import type { Metadata } from "next";
import Link from "next/link";
import MtdChecker from "@/components/MtdChecker";
import ToolsCta from "@/components/ToolsCta";
import { SITE, BUILD_TODAY } from "@/lib/site";
import { SOURCES, MANDATION_PHASES } from "@/data/mtd";
import { faqJsonLd, checkerJsonLd, jsonLdScript } from "@/lib/jsonld";
import { formatLongDate } from "@/lib/mtdEngine";
import { CheckIcon, InfoIcon, ArrowIcon } from "@/components/icons";
import VerifiedNote from "@/components/VerifiedNote";
import AuthorLine from "@/components/AuthorLine";

export const metadata: Metadata = {
  title: "MTD for Income Tax: do you need to comply, and when? — QuarterClear",
  description:
    "Free checker for UK Making Tax Digital for Income Tax. From 6 April 2026, sole traders and landlords with qualifying income over £50,000 must keep digital records and send quarterly updates. Check your dates. Not tax advice.",
  alternates: { canonical: "/" },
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

      <section className="hero">
        <div className="hero-atmos" aria-hidden="true" />
        <div className="hero-cols">
          <div>
            <span className="kicker rise rise-1">
              Making Tax Digital · Income Tax
            </span>
            <h1 className="rise rise-2">
              Am I affected by MTD, and{" "}
              <span className="accent-word">when?</span>
            </h1>
            <p className="lead rise rise-3">
              From <strong>6 April 2026</strong>, many UK sole traders and
              landlords must keep digital records and send HMRC{" "}
              <strong>quarterly updates</strong>. Get a clear answer and your
              exact dates — free, every fact sourced to GOV.UK.
            </p>
            <div className="hero-cta rise rise-4">
              <Link href="/check" className="btn">
                Check my eligibility <ArrowIcon size={17} />
              </Link>
              <Link href="/deadlines" className="btn-secondary">
                See the deadlines
              </Link>
            </div>
            <ul className="trust-strip rise rise-5">
              <li>
                <CheckIcon /> Sourced to GOV.UK
              </li>
              <li>
                <CheckIcon /> Nothing leaves your browser
              </li>
              <li>
                <CheckIcon /> Free · no pitch
              </li>
            </ul>
          </div>

          {/* Instrument panel: at-a-glance mandation timetable */}
          <aside className="hero-plate rise rise-3" aria-label="MTD mandation timetable at a glance">
            <div className="hero-plate-head">
              <span className="hp-title">Mandation timetable</span>
              <span className="hp-live">GOV.UK</span>
            </div>
            <ul className="hp-rows">
              <li>
                <span className="hp-k">Income over £50,000</span>
                <span className="hp-v">
                  <span className="big">6 Apr 2026</span>
                  <span className="sub">First phase · 2026–27</span>
                </span>
              </li>
              <li>
                <span className="hp-k">Income over £30,000</span>
                <span className="hp-v">
                  <span className="big">6 Apr 2027</span>
                  <span className="sub">Second phase · 2027–28</span>
                </span>
              </li>
              <li>
                <span className="hp-k">Income over £20,000</span>
                <span className="hp-v">
                  <span className="big">6 Apr 2028</span>
                  <span className="sub">Third phase · 2028–29</span>
                </span>
              </li>
              <li>
                <span className="hp-k">Each tax year</span>
                <span className="hp-v">
                  <span className="tag">4 updates + final</span>
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <div className="notice">
        <InfoIcon />
        <span>
          General information only — <strong>not tax advice</strong>. Rules and
          dates can change; always confirm on GOV.UK or with a qualified adviser.
        </span>
      </div>

      <section className="section">
        <h2>Do you need MTD for Income Tax?</h2>
        <MtdChecker today={BUILD_TODAY} />
      </section>

      {/* Static, crawlable summary of the rules (works with no JavaScript). */}
      <section className="section">
        <h2>The thresholds and start dates</h2>
        <VerifiedNote />
        <ul className="facts">
          {MANDATION_PHASES.map((p) => (
            <li key={p.qualifyingIncomeOver}>
              <span className="fact-key">
                Over £{p.qualifyingIncomeOver.toLocaleString("en-GB")}
              </span>
              <span>
                joins from <strong>{formatLongDate(p.mandatedFrom)}</strong> (the{" "}
                {p.firstTaxYearLabel} tax year), tested against your{" "}
                {p.assessedFromTaxYear} Self Assessment return.
              </span>
              <a
                href={SOURCES.eligibility}
                rel="nofollow noopener"
                className="gov-badge"
                aria-label="Source: GOV.UK eligibility guidance (opens in new tab)"
                target="_blank"
              >
                GOV.UK ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="muted small">
          Qualifying income is your combined gross income from self-employment
          and property (before expenses). Source:{" "}
          <a href={SOURCES.eligibility} rel="nofollow">
            GOV.UK — check if you need MTD for Income Tax
          </a>
          .
        </p>
      </section>

      <section className="section">
        <h2>What you have to do each year</h2>
        <p>
          Keep digital records, send <strong>four quarterly updates</strong>{" "}
          (cumulative summaries of income and expenses, not separate tax
          returns), then a <strong>final declaration</strong> that replaces the
          old Self Assessment return.
        </p>
        <ul className="cards">
          <li className="card">
            <Link href="/check">Check if it applies to you</Link>
            <p>
              Enter your gross income and get a clear yes / no / when, with your
              exact quarterly deadlines.
            </p>
            <span className="card-arrow" aria-hidden="true">
              <ArrowIcon size={18} />
            </span>
          </li>
          <li className="card">
            <Link href="/deadlines">See the quarterly deadlines</Link>
            <p>
              The four update deadlines and the final declaration, year by year,
              on a clear timeline.
            </p>
            <span className="card-arrow" aria-hidden="true">
              <ArrowIcon size={18} />
            </span>
          </li>
        </ul>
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

      <ToolsCta />

      <AuthorLine />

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
