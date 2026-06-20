// Presentational quarter timeline. Pure: it only renders a Schedule already
// produced by the engine (no logic, no dates invented here). Renders the four
// quarterly update deadlines plus the final declaration as a skimmable visual
// timeline; the full table beside it carries the same data for no-JS/AT users.

import { formatLongDate, type Schedule } from "@/lib/mtdEngine";

/** Short "5 Jul" style label for the compact period range under each step. */
function shortDate(iso: string): string {
  const long = formatLongDate(iso); // e.g. "5 July 2026"
  const [day, month] = long.split(" ");
  return `${day} ${month.slice(0, 3)}`;
}

export default function QuarterTimeline({ schedule }: { schedule: Schedule }) {
  return (
    <div className="timeline" aria-hidden="true">
      <ol className="timeline-track">
        {schedule.quarters.map((q) => (
          <li key={q.q} className="tl-step">
            <span className="tl-dot" />
            <span className="tl-q">Quarter {q.q}</span>
            <p className="tl-deadline">{shortDate(q.deadline)}</p>
            <p className="tl-period">
              {shortDate(q.periodStart)} – {shortDate(q.periodEnd)}
            </p>
          </li>
        ))}
        <li className="tl-step is-final">
          <span className="tl-dot" />
          <span className="tl-q">Final</span>
          <p className="tl-deadline">
            {shortDate(schedule.finalDeclaration.deadline)}
          </p>
          <p className="tl-period">Final declaration</p>
        </li>
      </ol>
    </div>
  );
}
