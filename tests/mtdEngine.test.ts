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
