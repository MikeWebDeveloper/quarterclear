// Static .ics generator for the MTD for Income Tax deadlines (PURE).
// All-day events, no alarms, no personal data. Dates come from generateSchedule
// (which reads the GOV.UK-sourced data/mtd.ts) - nothing is invented here.
import { generateSchedule, formatLongDate } from "@/lib/mtdEngine";

function ymd(iso: string): string {
  return iso.replace(/-/g, "");
}
function nextDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  return dt.toISOString().slice(0, 10).replace(/-/g, "");
}
function esc(t: string): string {
  return t.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}
/** RFC 5545 line folding at 75 octets (ASCII content only). */
function fold(line: string): string {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 75) {
    out.push(rest.slice(0, 75));
    rest = " " + rest.slice(75);
  }
  out.push(rest);
  return out.join("\r\n");
}

export function buildDeadlinesIcs(taxYearStarts: readonly number[], stampIso: string): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//QuarterClear//MTD deadlines//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:MTD for Income Tax deadlines (QuarterClear)",
  ];
  const stamp = ymd(stampIso) + "T000000Z";
  const events: Array<{ date: string; summary: string; uid: string }> = [];
  for (const y of taxYearStarts) {
    const s = generateSchedule(y, "standard");
    for (const q of s.quarters) {
      events.push({
        date: q.deadline,
        summary: `MTD quarterly update ${q.q} due (tax year ${s.taxYearLabel})`,
        uid: `mtd-${y}-q${q.q}@quarterclear`,
      });
    }
    events.push({
      date: s.finalDeclaration.deadline,
      summary: `MTD final declaration / tax return due (tax year ${s.taxYearLabel})`,
      uid: `mtd-${y}-final@quarterclear`,
    });
  }
  events.sort((a, b) => a.date.localeCompare(b.date));
  for (const e of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${e.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(e.date)}`,
      `DTEND;VALUE=DATE:${nextDay(e.date)}`,
      `SUMMARY:${esc(e.summary)}`,
      `DESCRIPTION:${esc(
        `Deadline ${formatLongDate(e.date)}. Standard update periods. General information, not tax advice. Check GOV.UK: https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates`,
      )}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
