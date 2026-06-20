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

export const metadata: Metadata = {
  title: "MTD for Income Tax quarterly update deadlines",
  description:
    "Every Making Tax Digital for Income Tax quarterly update deadline: standard quarters end 5 July, 5 October, 5 January, 5 April; updates due 7 August, 7 November, 7 February, 7 May. Plus the 31 January final declaration. Not tax advice.",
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
        <Link href="/">Home</Link> › Deadlines
      </p>
      <h1>MTD for Income Tax quarterly deadlines</h1>
      <p className="lead">
        Four cumulative quarterly updates a year, each due one month after the
        period ends, then a final declaration by 31 January. Pick a year below,
        or read the full schedule.
      </p>

      <div className="notice">
        General information, <strong>not tax advice</strong>. There are no late-
        submission penalty points for quarterly updates in the first
        (2026&nbsp;to&nbsp;2027) tax year, but the deadlines still apply — see{" "}
        <a href={SOURCES.penalties} rel="nofollow">
          GOV.UK penalties guidance
        </a>
        .
      </div>

      <ScheduleExplorer taxYears={SCHEDULE_TAX_YEARS} />

      {/* Static, fully crawlable schedules for every covered tax year. */}
      <h2>Full schedule (standard quarters)</h2>
      {SCHEDULE_TAX_YEARS.map((year) => {
        const s = generateSchedule(year, "standard");
        return (
          <div key={year}>
            <h3>Tax year {s.taxYearLabel}</h3>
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
                    <td>{formatLongDate(q.deadline)}</td>
                  </tr>
                ))}
                <tr className="final-row">
                  <td>Final</td>
                  <td>{s.finalDeclaration.label}</td>
                  <td>{formatLongDate(s.finalDeclaration.deadline)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      })}

      <h2>How to find your deadlines</h2>
      <ol>
        {HOWTO.map((s) => (
          <li key={s.name}>
            <strong>{s.name}.</strong> {s.text}
          </li>
        ))}
      </ol>

      <h2>Common questions</h2>
      <dl>
        {FAQ.map((f) => (
          <div key={f.q} style={{ marginBottom: "0.75rem" }}>
            <dt style={{ fontWeight: 600 }}>{f.q}</dt>
            <dd style={{ margin: "0.2rem 0 0", color: "var(--muted)" }}>{f.a}</dd>
          </div>
        ))}
      </dl>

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
