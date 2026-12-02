import type { Metadata } from "next";
import Link from "next/link";
import ScheduleExplorer from "@/components/ScheduleExplorer";
import { SCHEDULE_TAX_YEARS } from "@/lib/site";
import { SOURCES } from "@/data/mtd";
import { generateSchedule, formatLongDate } from "@/lib/mtdEngine";
import {
  faqJsonLd,
  howToJsonLd,
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/jsonld";
import QuarterTimeline from "@/components/QuarterTimeline";
import { InfoIcon } from "@/components/icons";
import VerifiedNote from "@/components/VerifiedNote";
import AuthorLine from "@/components/AuthorLine";

export const metadata: Metadata = {
  title: "MTD for Income Tax quarterly update deadlines",
  description:
    "Every Making Tax Digital for Income Tax quarterly update deadline: standard quarters end 5 July, 5 October, 5 January, 5 April; updates due 7 August, 7 November, 7 February, 7 May. Plus the 31 January final declaration. Not tax advice.",
  alternates: { canonical: "/deadlines" },
};

const FAQ = [
  {
    q: "When are the MTD for Income Tax quarterly updates due?",
    a: "For standard tax-year quarters, updates are due by 7 August, 7 November, 7 February and 7 May — one month after each period end (5 July, 5 October, 5 January, 5 April).",
  },
  {
    q: "What is the difference between standard and calendar quarters?",
    a: "Standard quarters follow the tax year (6th to 5th). Calendar quarters are month-aligned (e.g. 1 April to 30 June). You can elect calendar periods, but the filing deadlines are the same either way.",
  },
  {
    q: "Is the quarterly update a tax return?",
    a: "No. Each quarterly update is a cumulative summary of income and expenses for the tax year so far. Your tax is worked out at the final declaration, due by 31 January after the tax year ends.",
  },
];

const HOWTO = [
  {
    name: "Check you are in scope",
    text: "Confirm your qualifying income is over the threshold for the year using the checker.",
  },
  {
    name: "Pick your tax year and period type",
    text: "Choose the tax year and whether you use standard or calendar update periods.",
  },
  {
    name: "Note the four deadlines",
    text: "Record the 7 August, 7 November, 7 February and 7 May deadlines, then the 31 January final declaration.",
  },
];

export default function DeadlinesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQ)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(howToJsonLd(HOWTO)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Deadlines", url: "/deadlines" },
            ]),
          ),
        }}
      />

      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Deadlines
      </p>
      <section className="hero">
        <span className="kicker">Quarterly update deadlines</span>
        <h1>MTD for Income Tax quarterly deadlines</h1>
        <p className="lead">
          Four cumulative quarterly updates a year, each due one month after the
          period ends, then a final declaration by 31 January. Pick a year
          below, or read the full schedule.
        </p>
      </section>

      <div className="notice">
        <InfoIcon />
        <span>
          General information, <strong>not tax advice</strong>. GOV.UK
          says there are no penalty points for late quarterly updates in your
          first tax year (2026&nbsp;to&nbsp;2027 or 2027&nbsp;to&nbsp;2028), but the deadlines still apply — see{" "}
          <a href={SOURCES.penalties} rel="nofollow">
            GOV.UK penalties guidance
          </a>
          .
        </span>
      </div>

      <section className="section">
        <p>
          <a className="btn" href="/deadlines/ics" download="mtd-deadlines.ics">Download all deadlines (.ics)</a>{" "}
          <span className="muted small">Standard update periods, 2026 to 2027 through 2028 to 2029. Nothing is stored or sent.</span>
        </p>
        <ScheduleExplorer taxYears={SCHEDULE_TAX_YEARS} />
        <VerifiedNote source={SOURCES.quarterlyUpdates} />
      </section>

      {/* Static, fully crawlable schedules for every covered tax year. */}
      <section className="section">
        <h2>Full schedule (standard quarters)</h2>
        {SCHEDULE_TAX_YEARS.map((year) => {
          const s = generateSchedule(year, "standard");
          return (
            <div key={year} className="section">
              <h3>Tax year {s.taxYearLabel}</h3>
              <QuarterTimeline schedule={s} />
              <div className="table-wrap">
                <table className="sched">
                  <thead>
                    <tr>
                      <th>Quarter</th>
                      <th>Period covered</th>
                      <th>Update deadline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.quarters.map((q) => (
                      <tr key={q.q}>
                        <td>Q{q.q}</td>
                        <td>
                          {formatLongDate(q.periodStart)} –{" "}
                          {formatLongDate(q.periodEnd)}
                        </td>
                        <td className="deadline-cell">
                          {formatLongDate(q.deadline)}
                        </td>
                      </tr>
                    ))}
                    <tr className="final-row">
                      <td>Final</td>
                      <td>{s.finalDeclaration.label}</td>
                      <td className="deadline-cell">
                        {formatLongDate(s.finalDeclaration.deadline)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </section>

      <section className="section">
        <h2>How to find your deadlines</h2>
        <ol className="steps">
          {HOWTO.map((s) => (
            <li key={s.name}>
              <strong>{s.name}.</strong> {s.text}
            </li>
          ))}
        </ol>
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
        <a href={SOURCES.quarterlyUpdates} rel="nofollow">
          GOV.UK — send quarterly updates
        </a>
        . Quarter period ends and deadlines as published by HMRC.
      </p>
    </>
  );
}
