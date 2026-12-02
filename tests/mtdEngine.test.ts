import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checkObligation,
  generateSchedule,
  formatLongDate,
} from "../lib/mtdEngine.ts";
import {
  STANDARD_QUARTERS,
  CALENDAR_QUARTERS,
  MANDATION_PHASES,
  checkVerifiedAtFreshness,
  STALENESS_THRESHOLD_DAYS,
  VERIFIED_AT,
} from "../data/mtd.ts";

// --- data integrity (the build-time guards already ran on import) ----------

test("ruleset loads three mandation phases in descending threshold order", () => {
  assert.equal(MANDATION_PHASES.length, 3);
  assert.equal(MANDATION_PHASES[0].qualifyingIncomeOver, 50000);
  assert.equal(MANDATION_PHASES[1].qualifyingIncomeOver, 30000);
  assert.equal(MANDATION_PHASES[2].qualifyingIncomeOver, 20000);
});

// --- checkObligation: thresholds and timing --------------------------------

test("income over £50k is mandated once the 2026 start date has passed", () => {
  const r = checkObligation(
    { qualifyingIncome: 60000, type: "both" },
    "2026-06-20",
  );
  assert.equal(r.status, "mandated");
  assert.equal(r.phase?.qualifyingIncomeOver, 50000);
  assert.equal(r.phase?.mandatedFrom, "2026-04-06");
});

test("income over £50k is 'upcoming' before the 2026 start date", () => {
  const r = checkObligation(
    { qualifyingIncome: 60000, type: "both" },
    "2025-12-01",
  );
  assert.equal(r.status, "upcoming");
  assert.equal(r.phase?.qualifyingIncomeOver, 50000);
});

test("income between £30k and £50k maps to the April 2027 phase", () => {
  const r = checkObligation(
    { qualifyingIncome: 40000, type: "property" },
    "2026-06-20",
  );
  assert.equal(r.phase?.qualifyingIncomeOver, 30000);
  assert.equal(r.phase?.mandatedFrom, "2027-04-06");
  // In June 2026 the 2027 phase has not started yet.
  assert.equal(r.status, "upcoming");
});

test("income between £20k and £30k maps to the April 2028 phase", () => {
  const r = checkObligation(
    { qualifyingIncome: 25000, type: "self-employment" },
    "2026-06-20",
  );
  assert.equal(r.phase?.qualifyingIncomeOver, 20000);
  assert.equal(r.phase?.mandatedFrom, "2028-04-06");
});

test("income at or below £20k is not required (no announced date)", () => {
  const at = checkObligation({ qualifyingIncome: 20000, type: "both" }, "2026-06-20");
  assert.equal(at.status, "not-required");
  assert.equal(at.phase, null);

  const below = checkObligation({ qualifyingIncome: 5000, type: "both" }, "2026-06-20");
  assert.equal(below.status, "not-required");
});

test("threshold is strict: exactly £50,000 does NOT cross the £50k phase", () => {
  // GOV.UK wording is income "over" / "more than" the threshold.
  const r = checkObligation({ qualifyingIncome: 50000, type: "both" }, "2026-06-20");
  assert.equal(r.phase?.qualifyingIncomeOver, 30000);
});

// --- BOUNDARY tests: exactly on each threshold, £1 under, £1 over ----------
// The rule is strict ("income OVER the threshold"): exactly-on does NOT cross.
// We pin todayIso to 2030-01-01 so all three phases are already mandated; that
// isolates the income/threshold dimension from the date/timing dimension.
const AFTER_ALL_PHASES = "2030-01-01";

test("£50k boundary: exactly £50,000 falls to the £30k phase, not £50k", () => {
  const r = checkObligation({ qualifyingIncome: 50000, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 30000, "exactly £50k is NOT over £50k");
  assert.equal(r.status, "mandated");
});

test("£50k boundary: £1 under (£49,999) falls to the £30k phase", () => {
  const r = checkObligation({ qualifyingIncome: 49999, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 30000);
});

test("£50k boundary: £1 over (£50,001) crosses into the £50k phase", () => {
  const r = checkObligation({ qualifyingIncome: 50001, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 50000);
  assert.equal(r.phase?.mandatedFrom, "2026-04-06");
});

test("£30k boundary: exactly £30,000 falls to the £20k phase, not £30k", () => {
  const r = checkObligation({ qualifyingIncome: 30000, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 20000, "exactly £30k is NOT over £30k");
});

test("£30k boundary: £1 under (£29,999) falls to the £20k phase", () => {
  const r = checkObligation({ qualifyingIncome: 29999, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 20000);
});

test("£30k boundary: £1 over (£30,001) crosses into the £30k phase", () => {
  const r = checkObligation({ qualifyingIncome: 30001, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 30000);
  assert.equal(r.phase?.mandatedFrom, "2027-04-06");
});

test("£20k boundary: exactly £20,000 is NOT required (no announced date)", () => {
  const r = checkObligation({ qualifyingIncome: 20000, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.status, "not-required", "exactly £20k is NOT over £20k → not required");
  assert.equal(r.phase, null);
});

test("£20k boundary: £1 under (£19,999) is NOT required", () => {
  const r = checkObligation({ qualifyingIncome: 19999, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.status, "not-required");
  assert.equal(r.phase, null);
});

test("£20k boundary: £1 over (£20,001) crosses into the £20k phase", () => {
  const r = checkObligation({ qualifyingIncome: 20001, type: "both" }, AFTER_ALL_PHASES);
  assert.equal(r.phase?.qualifyingIncomeOver, 20000);
  assert.equal(r.phase?.mandatedFrom, "2028-04-06");
  assert.equal(r.status, "mandated");
});

// --- DATE-ROLLOVER tests: status flips upcoming → mandated on mandatedFrom ---
// The rule is `todayIso >= phase.mandatedFrom`: ON the start date you are
// mandated; the day before you are upcoming. We use an income that is firmly
// inside each phase (over that phase's threshold but under the next one up).

test("£50k phase rolls over on 2026-04-06: day before is upcoming, the day itself is mandated", () => {
  const income = { qualifyingIncome: 60000, type: "both" as const };
  assert.equal(checkObligation(income, "2026-04-05").status, "upcoming", "day before start");
  assert.equal(checkObligation(income, "2026-04-06").status, "mandated", "exact start date");
  assert.equal(checkObligation(income, "2026-04-07").status, "mandated", "day after start");
});

test("£30k phase rolls over on 2027-04-06", () => {
  // £40k is over £30k but under £50k, so it maps to the 2027 phase.
  const income = { qualifyingIncome: 40000, type: "property" as const };
  assert.equal(checkObligation(income, "2027-04-05").status, "upcoming");
  assert.equal(checkObligation(income, "2027-04-06").status, "mandated");
  assert.equal(checkObligation(income, "2027-04-07").status, "mandated");
});

test("£20k phase rolls over on 2028-04-06", () => {
  // £25k is over £20k but under £30k, so it maps to the 2028 phase.
  const income = { qualifyingIncome: 25000, type: "self-employment" as const };
  assert.equal(checkObligation(income, "2028-04-05").status, "upcoming");
  assert.equal(checkObligation(income, "2028-04-06").status, "mandated");
  assert.equal(checkObligation(income, "2028-04-07").status, "mandated");
});

test("checkObligation rejects negative or non-finite income", () => {
  assert.throws(() => checkObligation({ qualifyingIncome: -1, type: "both" }, "2026-06-20"));
  assert.throws(() =>
    checkObligation({ qualifyingIncome: Number.NaN, type: "both" }, "2026-06-20"),
  );
});

// --- generateSchedule: standard quarters -----------------------------------

test("standard schedule for 2026/27 has the exact published period ends and deadlines", () => {
  const s = generateSchedule(2026, "standard");
  assert.equal(s.taxYearLabel, "2026 to 2027");
  assert.equal(s.quarters.length, 4);

  const [q1, q2, q3, q4] = s.quarters;

  assert.equal(q1.periodStart, "2026-04-06");
  assert.equal(q1.periodEnd, "2026-07-05");
  assert.equal(q1.deadline, "2026-08-07");

  assert.equal(q2.periodEnd, "2026-10-05");
  assert.equal(q2.deadline, "2026-11-07");

  // Q3 and Q4 period ends/deadlines roll into the next calendar year.
  assert.equal(q3.periodEnd, "2027-01-05");
  assert.equal(q3.deadline, "2027-02-07");

  assert.equal(q4.periodStart, "2027-01-06");
  assert.equal(q4.periodEnd, "2027-04-05");
  assert.equal(q4.deadline, "2027-05-07");
});

test("final declaration is 31 January after the tax year ends", () => {
  const s = generateSchedule(2026, "standard");
  assert.equal(s.finalDeclaration.deadline, "2028-01-31");
});

test("calendar schedule uses month-aligned periods but the same deadlines", () => {
  const s = generateSchedule(2026, "calendar");
  const [q1, , q3] = s.quarters;
  assert.equal(q1.periodStart, "2026-04-01");
  assert.equal(q1.periodEnd, "2026-06-30");
  assert.equal(q1.deadline, "2026-08-07"); // same deadline as standard Q1
  assert.equal(q3.periodEnd, "2026-12-31");
  assert.equal(q3.deadline, "2027-02-07");
});

test("schedule defaults to standard quarters", () => {
  assert.equal(generateSchedule(2027).type, "standard");
});

test("deadlines are always one month after the period end (the 7th)", () => {
  for (const def of STANDARD_QUARTERS) {
    assert.equal(def.deadline.day, 7, `Q${def.q} deadline day is the 7th`);
  }
  for (const def of CALENDAR_QUARTERS) {
    assert.equal(def.deadline.day, 7, `calendar Q${def.q} deadline day is the 7th`);
  }
});

// --- formatLongDate --------------------------------------------------------

test("formatLongDate renders en-GB long form without timezone drift", () => {
  assert.equal(formatLongDate("2026-04-06"), "6 April 2026");
  assert.equal(formatLongDate("2028-01-31"), "31 January 2028");
});

/** ISO date `n` days after VERIFIED_AT (so these tests never rot). */
function plus(n: number): string {
  const [y, m, d] = VERIFIED_AT.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

// --- VERIFIED_AT staleness guard -------------------------------------------
// The ruleset is YMYL: it must be re-verified against GOV.UK regularly. The
// freshness checker is pure (caller passes "today"), so we test the boundary
// at exactly the threshold and one day either side.

test("freshness: same-day verification is fresh (0 days old)", () => {
  const r = checkVerifiedAtFreshness(VERIFIED_AT);
  assert.equal(r.ageDays, 0);
  assert.equal(r.isStale, false);
});

test("freshness: exactly 90 days old is NOT stale (boundary is strictly >90)", () => {
  // +90 days after VERIFIED_AT.
  const r = checkVerifiedAtFreshness(plus(90));
  assert.equal(r.ageDays, STALENESS_THRESHOLD_DAYS);
  assert.equal(r.isStale, false, "exactly at the threshold is still fresh");
});

test("freshness: 91 days old IS stale and the message explains why", () => {
  const r = checkVerifiedAtFreshness(plus(91)); // 91 days after VERIFIED_AT
  assert.equal(r.ageDays, STALENESS_THRESHOLD_DAYS + 1);
  assert.equal(r.isStale, true);
  assert.match(r.message, /Re-verify/);
  assert.match(r.message, new RegExp(VERIFIED_AT));
});

test("freshness: far future (1 year) is stale", () => {
  const r = checkVerifiedAtFreshness(plus(365));
  assert.equal(r.isStale, true);
  assert.ok(r.ageDays >= 365);
});

test("freshness: custom threshold is honoured", () => {
  // 10 days old with a 5-day threshold → stale; with a 30-day threshold → fresh.
  assert.equal(checkVerifiedAtFreshness(plus(10), 5).isStale, true);
  assert.equal(checkVerifiedAtFreshness(plus(10), 30).isStale, false);
});

// --- relaunch 2027: pinned timetable + sourcing guards ----------------------
import { SOURCES, MANDATION_PHASES as PHASES } from "../data/mtd.ts";

test("timetable is pinned: >£50k Apr 2026, >£30k Apr 2027, >£20k Apr 2028", () => {
  assert.deepEqual(
    PHASES.map((p) => [p.qualifyingIncomeOver, p.mandatedFrom]),
    [[50000, "2026-04-06"], [30000, "2027-04-06"], [20000, "2028-04-06"]],
  );
});

test("every source is a GOV.UK https URL and the ruleset was re-verified for the relaunch", () => {
  for (const v of Object.values(SOURCES)) assert.match(v, /^https:\/\/www\.gov\.uk\//);
  assert.ok(VERIFIED_AT >= "2026-12-02");
});
