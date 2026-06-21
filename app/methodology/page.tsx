import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import {
  SOURCES,
  VERIFIED_AT,
  MANDATION_PHASES,
  STANDARD_QUARTERS,
  STALENESS_THRESHOLD_DAYS,
} from "@/data/mtd";
import { formatLongDate } from "@/lib/mtdEngine";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import { InfoIcon } from "@/components/icons";
import VerifiedNote from "@/components/VerifiedNote";

export const metadata: Metadata = {
  title: "Methodology — how QuarterClear sources & calculates",
  description:
    "Exactly where every QuarterClear figure comes from on GOV.UK, how the quarterly deadline schedule is calculated, when it was last verified, and the limits of what this tool can tell you. Information, not tax advice. Not affiliated with HMRC.",
  alternates: { canonical: "/methodology" },
};

const dayMonth = (m: number, d: number) =>
  formatLongDate(`2000-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`).replace(
    /\s+2000$/,
    "",
  );

export default function MethodologyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Methodology", url: "/methodology" },
            ]),
          ),
        }}
      />

      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Methodology
      </p>

      <section className="hero">
        <span className="kicker">Methodology</span>
        <h1>How we source and calculate</h1>
        <p className="lead">
          Every threshold, date and deadline QuarterClear shows is taken from
          official GOV.UK rules and date-stamped. Here is exactly where each
          figure comes from and how the schedule is built.
        </p>
      </section>

      <div className="notice">
        <InfoIcon />
        <span>
          This is <strong>information, not tax advice</strong>. {SITE.name} is{" "}
          <strong>not affiliated with HMRC</strong> or GOV.UK. Rules and dates
          can change — always verify your own situation on GOV.UK or with a
          qualified adviser.
        </span>
      </div>

      <section className="section">
        <h2>When this was last verified</h2>
        <VerifiedNote />
        <p>
          Each figure carries a <code>VERIFIED_AT</code> date — the last time we
          re-checked it against the primary GOV.UK source (currently{" "}
          <time dateTime={VERIFIED_AT}>{formatLongDate(VERIFIED_AT)}</time>). Our
          build also raises an alarm if the ruleset goes more than{" "}
          {STALENESS_THRESHOLD_DAYS} days without re-verification, so a stale
          figure can&apos;t quietly ship. GOV.UK can change thresholds or dates
          at a Budget — when that happens we re-verify against the primary source
          and bump the date.
        </p>
      </section>

      <section className="section">
        <h2>Where the thresholds &amp; start dates come from</h2>
        <p>
          The mandation thresholds (qualifying income) and the tax year each
          phase starts are published by HMRC. Qualifying income is your combined
          gross income (turnover before expenses) from self-employment and
          property.
        </p>
        <div className="table-wrap">
          <table className="sched">
            <thead>
              <tr>
                <th>Qualifying income over</th>
                <th>Mandated from</th>
                <th>Tested against</th>
              </tr>
            </thead>
            <tbody>
              {MANDATION_PHASES.map((p) => (
                <tr key={p.qualifyingIncomeOver}>
                  <td>£{p.qualifyingIncomeOver.toLocaleString("en-GB")}</td>
                  <td className="deadline-cell">{formatLongDate(p.mandatedFrom)}</td>
                  <td>{p.assessedFromTaxYear} return</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">
          Source:{" "}
          <a href={SOURCES.eligibility} rel="nofollow noopener">
            GOV.UK — check if you&apos;re eligible for MTD for Income Tax
          </a>{" "}
          and the{" "}
          <a href={SOURCES.policy} rel="nofollow noopener">
            policy paper
          </a>
          . Below £
          {MANDATION_PHASES[MANDATION_PHASES.length - 1].qualifyingIncomeOver.toLocaleString(
            "en-GB",
          )}{" "}
          there is no announced mandation date — the checker says so rather than
          guessing a future date.
        </p>
      </section>

      <section className="section">
        <h2>How we calculate the quarterly deadlines</h2>
        <p>
          We do not invent deadlines. HMRC publishes the standard (tax-year
          aligned) update periods; the filing deadline is the fixed, published
          one month after each period ends — i.e. the 7th of the following month.
          Our engine only applies that published rule to the published period
          ends; it never guesses.
        </p>
        <div className="table-wrap">
          <table className="sched">
            <thead>
              <tr>
                <th>Quarter</th>
                <th>Period ends</th>
                <th>Update due</th>
              </tr>
            </thead>
            <tbody>
              {STANDARD_QUARTERS.map((q) => (
                <tr key={q.q}>
                  <td>Q{q.q}</td>
                  <td>{dayMonth(q.periodEnd.month, q.periodEnd.day)}</td>
                  <td className="deadline-cell">
                    {dayMonth(q.deadline.month, q.deadline.day)}
                  </td>
                </tr>
              ))}
              <tr className="final-row">
                <td>Final</td>
                <td>End of the tax year (5 April)</td>
                <td className="deadline-cell">31 January following</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted small">
          Each quarterly update is <strong>cumulative</strong> — from the start
          of the tax year to the end of that period, not just the quarter. HMRC
          also offers calendar (month-aligned) periods with the{" "}
          <em>same</em> filing deadlines. Source:{" "}
          <a href={SOURCES.quarterlyUpdates} rel="nofollow noopener">
            GOV.UK — send quarterly updates
          </a>
          .
        </p>
      </section>

      <section className="section">
        <h2>What this tool can&apos;t tell you</h2>
        <ul className="facts plain">
          <li>
            <span>
              It can&apos;t confirm <em>your</em> qualifying income — that depends
              on your records and which Self Assessment year HMRC tests.
            </span>
          </li>
          <li>
            <span>
              It doesn&apos;t cover every exemption, deferral or special case
              (e.g. some agents, partnerships or specific circumstances).
            </span>
          </li>
          <li>
            <span>
              It is not a filing tool and does not submit anything to HMRC.
            </span>
          </li>
        </ul>
      </section>

      <section className="section review-status">
        <h2>Review status</h2>
        <p>
          The figures are sourced and date-stamped against the primary GOV.UK
          pages and covered by automated correctness tests. A formal review by a
          qualified UK tax professional is <strong>pending</strong> — we will not
          claim one until it has happened, and we name no reviewer we don&apos;t
          have. Until then, treat QuarterClear as a clear restatement of public
          GOV.UK guidance, and verify your own situation.
        </p>
      </section>

      <p className="source">
        Sources:{" "}
        <a href={SOURCES.eligibility} rel="nofollow noopener">
          eligibility &amp; thresholds
        </a>
        ,{" "}
        <a href={SOURCES.quarterlyUpdates} rel="nofollow noopener">
          quarterly updates
        </a>
        ,{" "}
        <a href={SOURCES.policy} rel="nofollow noopener">
          policy paper
        </a>
        ,{" "}
        <a href={SOURCES.penalties} rel="nofollow noopener">
          penalties
        </a>{" "}
        (all GOV.UK). {SITE.name} restates these; it is not affiliated with HMRC.
      </p>
    </>
  );
}
