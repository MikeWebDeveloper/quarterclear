"use client";

import { useState } from "react";
import { generateSchedule, formatLongDate } from "@/lib/mtdEngine";
import type { QuarterType } from "@/data/mtd";
import QuarterTimeline from "@/components/QuarterTimeline";

/** Interactive schedule explorer: pick a tax year and standard vs calendar
 *  quarters, see the period ends and filing deadlines. Pure client compute over
 *  the offline ruleset. The /deadlines page also renders every schedule
 *  statically below, so crawlers and no-JS users still get the full data. */
export default function ScheduleExplorer({
  taxYears,
}: {
  taxYears: readonly number[];
}) {
  const [year, setYear] = useState(taxYears[0]);
  const [type, setType] = useState<QuarterType>("standard");
  const schedule = generateSchedule(year, type);

  return (
    <div className="calc">
      <div className="field">
        <label className="calc-label" htmlFor="year">
          Tax year
        </label>
        <select
          id="year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {taxYears.map((y) => (
            <option key={y} value={y}>
              {y} to {y + 1}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="calc-label" htmlFor="qtype">
          Update periods
        </label>
        <select
          id="qtype"
          value={type}
          onChange={(e) => setType(e.target.value as QuarterType)}
        >
          <option value="standard">Standard (tax-year quarters, 6th–5th)</option>
          <option value="calendar">Calendar (month-aligned)</option>
        </select>
        <p className="muted small">
          Both options have the same filing deadlines.
        </p>
      </div>

      <QuarterTimeline schedule={schedule} />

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
            {schedule.quarters.map((q) => (
              <tr key={q.q}>
                <td>Q{q.q}</td>
                <td>
                  {formatLongDate(q.periodStart)} – {formatLongDate(q.periodEnd)}
                </td>
                <td className="deadline-cell">{formatLongDate(q.deadline)}</td>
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
    </div>
  );
}
