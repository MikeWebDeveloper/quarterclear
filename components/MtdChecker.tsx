"use client";

import { useState } from "react";
import {
  checkObligation,
  generateSchedule,
  formatLongDate,
  type BusinessType,
  type CheckResult,
} from "@/lib/mtdEngine";
import { SOURCES } from "@/data/mtd";
import {
  CheckBadgeIcon,
  ClockIcon,
  MinusBadgeIcon,
} from "@/components/icons";
import QuarterTimeline from "@/components/QuarterTimeline";
import Link from "next/link";

/** Interactive "do I need MTD for Income Tax?" checker. Runs entirely in the
 *  browser over the offline ruleset — no network call, no data leaves the page.
 *  `today` is injected so the static render and the client agree at first paint. */
export default function MtdChecker({ today }: { today: string }) {
  const [income, setIncome] = useState("");
  const [type, setType] = useState<BusinessType>("both");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [touched, setTouched] = useState(false);

  function onCheck() {
    setTouched(true);
    const parsed = Number(income.replace(/[, £]/g, ""));
    if (!Number.isFinite(parsed) || parsed < 0) {
      setResult(null);
      return;
    }
    setResult(checkObligation({ qualifyingIncome: parsed, type }, today));
  }

  const schedule =
    result && result.phase
      ? generateSchedule(
          Number(result.phase.mandatedFrom.slice(0, 4)),
          "standard",
        )
      : null;

  const statusClass = result
    ? result.status === "mandated"
      ? "is-mandated"
      : result.status === "upcoming"
        ? "is-upcoming"
        : "is-not-required"
    : "";

  const StatusIcon =
    result?.status === "mandated"
      ? CheckBadgeIcon
      : result?.status === "upcoming"
        ? ClockIcon
        : MinusBadgeIcon;

  return (
    <div className="calc" aria-live="polite">
      <div className="calc-grid">
        <div className="field">
          <label className="calc-label" htmlFor="income">
            Combined gross income from self-employment and property
          </label>
          <div className="input-row">
            <span className="prefix">£</span>
            <input
              id="income"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              placeholder="e.g. 55,000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              aria-describedby="income-help"
            />
          </div>
          <p id="income-help" className="muted small">
            Gross income (turnover before expenses), per year — not profit. The test is per person: for jointly owned property enter only your share.
          </p>
        </div>

        <div className="field">
          <label className="calc-label" htmlFor="type">
            Type of income
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as BusinessType)}
          >
            <option value="both">Both self-employment and property</option>
            <option value="self-employment">Self-employment only</option>
            <option value="property">Property (landlord) only</option>
          </select>
        </div>
      </div>

      <div className="btn-row">
        <button type="button" className="btn" onClick={onCheck}>
          Check my dates
        </button>
      </div>

      {touched && !result && (
        <p className="calc-warn">
          Enter a valid income amount (a number, £0 or more).
        </p>
      )}

      {result && (
        <div className={"calc-answer " + statusClass} role="status">
          <div className="result-head">
            <span className="result-badge" aria-hidden="true">
              <StatusIcon />
            </span>
            <div className="result-text">
              <p className="calc-headline">{result.headline}</p>
              <p className="calc-detail">{result.detail}</p>
            </div>
          </div>

          {result.phase && (
            <div className="result-meta">
              <span className="chip">
                Start <span className="num">{formatLongDate(result.phase.mandatedFrom)}</span>
              </span>
              <span className="chip">4 quarterly updates / year</span>
              <span className="chip">Then a final declaration</span>
            </div>
          )}

          {schedule && (
            <>
              <h3 className="mini-h">
                Your standard quarterly deadlines ({schedule.taxYearLabel})
              </h3>
              <QuarterTimeline schedule={schedule} />
              <div className="table-wrap">
                <table className="sched">
                  <thead>
                    <tr>
                      <th>Quarter</th>
                      <th>Period</th>
                      <th>Update deadline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedule.quarters.map((q) => (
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
                      <td>{schedule.finalDeclaration.label}</td>
                      <td className="deadline-cell">
                        {formatLongDate(schedule.finalDeclaration.deadline)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="muted small">
                Quarterly updates are cumulative summaries (tax-year-to-date),
                not separate tax returns.
              </p>
            </>
          )}

          {/* Max-intent moment: only when there's a real obligation (mandated
              or upcoming). The "not required" path shows neither block. */}
          {result.phase && (
            <p className="muted">
              <a href="/deadlines/ics" download="mtd-deadlines.ics">Download these deadlines as a calendar file</a>
              {" · "}
              <Link href="/software">Which MTD software fits you?</Link>
              {" · "}
              <Link href="/joint-property-calculator">Own property jointly?</Link>
            </p>
          )}
        </div>
      )}

      <p className="source small">
        Thresholds, dates and quarter rules from GOV.UK:{" "}
        <a href={SOURCES.eligibility} rel="nofollow">
          eligibility
        </a>{" "}
        and{" "}
        <a href={SOURCES.quarterlyUpdates} rel="nofollow">
          quarterly updates
        </a>
        . This is general information, not tax advice.
      </p>
    </div>
  );
}
