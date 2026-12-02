import { buildDeadlinesIcs } from "@/lib/ics";
import { SCHEDULE_TAX_YEARS } from "@/lib/site";
import { VERIFIED_AT } from "@/data/mtd";

// Static .ics download: generated at build time, no input, no personal data.
export const dynamic = "force-static";

export function GET() {
  const body = buildDeadlinesIcs(SCHEDULE_TAX_YEARS, VERIFIED_AT);
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mtd-deadlines.ics"',
    },
  });
}
