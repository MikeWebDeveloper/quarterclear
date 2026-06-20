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

  return (
    <div className="calc" aria-live="polite">
      <div className="field">
        <label className="calc-label" htmlFor="income">
          Combined gross income from self-employment and property (per year)
        </label>
        <div className="input-row">
          <span className="prefix">£</span>
          <input
            id="income"
            inputMode="numeric"
            placeholder="e.g. 55000"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            aria-describedby="income-help"
          />
        </div>
        <p id="income-help" className="muted small">
          Use gross income (turnover before expenses), not profit.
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

      <button type="button" className="btn" onClick={onCheck}>
        Check
      </button>

      {touched && !result && (
        <p className="calc-answer calc-warn">
          Enter a valid income amount (a number, £0 or more).
        </p>
      )}

      {result && (
        <div
          className={
            "calc-answer " +
            (result.status === "not-required" ? "" : "calc-answer-active")
          }
        >
          <p className="calc-headline">{result.headline}</p>
          <p className="calc-detail">{result.detail}</p>

          {schedule && (
            <>
              <h3 className="mini-h">
                Your standard quarterly deadlines ({schedule.taxYearLabel})
              </h3>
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
                      <td>{formatLongDate(q.deadline)}</td>
                    </tr>
                  ))}
                  <tr className="final-row">
                    <td>Final</td>
                    <td>{schedule.finalDeclaration.label}</td>
                    <td>{formatLongDate(schedule.finalDeclaration.deadline)}</td>
                  </tr>
                </tbody>
              </table>
              <p className="muted small">
                Quarterly updates are cumulative summaries (tax-year-to-date),
                not separate tax returns.
              </p>
            </>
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
