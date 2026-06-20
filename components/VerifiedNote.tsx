// Visible freshness signal for the date-sensitive tax content. The date is the
// REAL GOV.UK verify-date from data/mtd.ts (VERIFIED_AT) — never the build
// clock — so it matches the dateModified emitted in the JSON-LD and can't drift.
// Honesty posture: states only that the facts were last checked against GOV.UK
// on that date; gives no advice and does not imply HMRC endorsement.

import { VERIFIED_AT, SOURCES } from "@/data/mtd";
import { formatLongDate } from "@/lib/mtdEngine";
import { CheckBadgeIcon } from "@/components/icons";

export default function VerifiedNote({
  source = SOURCES.eligibility,
}: {
  /** GOV.UK page this content was checked against. */
  source?: string;
}) {
  return (
    <p className="verified-note">
      <CheckBadgeIcon size={16} />
      <span>
        Verified against GOV.UK on{" "}
        <time dateTime={VERIFIED_AT}>{formatLongDate(VERIFIED_AT)}</time>. Rules
        and dates can change — confirm on{" "}
        <a href={source} rel="nofollow noopener">
          GOV.UK
        </a>{" "}
        for your situation.
      </span>
    </p>
  );
}
