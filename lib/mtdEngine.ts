// QuarterClear engine — PURE, framework-free, no I/O, no baked-in "now"
// (callers pass any reference data). It can back a page, a CLI, or an API
// unchanged. Every fact it returns comes from data/mtd.ts, which is sourced.
//
// It NEVER invents a deadline: the eligibility checker returns a clear
// yes/no/when from the published phases, and the schedule generator only
// materialises HMRC's published quarter definitions for a chosen tax year.

import {
  MANDATION_PHASES,
  STANDARD_QUARTERS,
  CALENDAR_QUARTERS,
  FINAL_DECLARATION,
  LOWEST_ANNOUNCED_THRESHOLD,
  type MandationPhase,
  type QuarterType,
  type QuarterDef,
} from "@/data/mtd";

export type BusinessType = "self-employment" | "property" | "both";

export interface CheckInput {
  /** Combined GROSS annual income from self-employment and property, in £. */
  qualifyingIncome: number;
  /** Kind of income. MTD for Income Tax applies to self-employment and/or
   *  property income; we record the type so copy can be specific. */
  type: BusinessType;
}

export type CheckStatus =
  | "mandated" // crosses a threshold that already has a start date in the past/now
  | "upcoming" // crosses a threshold whose start date is in the future
  | "not-required"; // below the lowest announced threshold

export interface CheckResult {
  status: CheckStatus;
  /** The phase whose threshold the income crosses (the highest applicable). */
  phase: MandationPhase | null;
  /** Plain-English one-liner suitable as a headline. */
  headline: string;
  /** Supporting detail, still plain English. */
  detail: string;
}

/**
 * Decide whether (and when) someone must use MTD for Income Tax, given their
 * qualifying income and a reference "today" (ISO date) so the result is
 * deterministic and testable. We pick the HIGHEST threshold the income clears
 * (e.g. £60k clears the £50k phase, which starts first).
 */
export function checkObligation(input: CheckInput, todayIso: string): CheckResult {
  if (!Number.isFinite(input.qualifyingIncome) || input.qualifyingIncome < 0) {
    throw new Error("checkObligation: qualifyingIncome must be a non-negative number");
  }

  // Phases are ordered highest-threshold-first in the data; the highest
  // threshold the income exceeds is the earliest one that applies to them.
  const phase =
    MANDATION_PHASES.find((p) => input.qualifyingIncome > p.qualifyingIncomeOver) ??
    null;

  const incomeLabel = `£${input.qualifyingIncome.toLocaleString("en-GB")}`;

  if (!phase) {
    return {
      status: "not-required",
      phase: null,
      headline: "You do not need to use MTD for Income Tax based on this income.",
      detail:
        `Your qualifying income (${incomeLabel}) is at or below the lowest ` +
        `announced threshold of £${LOWEST_ANNOUNCED_THRESHOLD.toLocaleString("en-GB")}. ` +
        `Mandation below that has not been given a date. You still file Self ` +
        `Assessment as normal unless HMRC tells you otherwise.`,
    };
  }

  const mandatedNow = todayIso >= phase.mandatedFrom;
  const status: CheckStatus = mandatedNow ? "mandated" : "upcoming";
  const thresholdLabel = `£${phase.qualifyingIncomeOver.toLocaleString("en-GB")}`;
  const startLabel = formatLongDate(phase.mandatedFrom);

  return {
    status,
    phase,
    headline: mandatedNow
      ? `You are within MTD for Income Tax (qualifying income over ${thresholdLabel}).`
      : `You will need MTD for Income Tax from ${startLabel}.`,
    detail:
      `Your qualifying income (${incomeLabel}) is over the ${thresholdLabel} ` +
      `threshold. That phase starts on ${startLabel} (the ${phase.firstTaxYearLabel} ` +
      `tax year), tested against your ${phase.assessedFromTaxYear} Self Assessment ` +
      `return. From then you must keep digital records and send quarterly updates.`,
  };
}

export interface ScheduledItem {
  q: 1 | 2 | 3 | 4;
  label: string;
  periodStart: string; // ISO
  periodEnd: string; // ISO
  deadline: string; // ISO
}

export interface Schedule {
  taxYearLabel: string; // e.g. "2026 to 2027"
  taxYearStart: number; // calendar year the tax year begins, e.g. 2026
  type: QuarterType;
  quarters: ScheduledItem[];
  finalDeclaration: { label: string; deadline: string };
}

/**
 * Materialise the four quarterly update periods + deadlines for a given tax
 * year (identified by the calendar year it starts, e.g. 2026 → 2026/27) and
 * quarter type. Pure: it only resolves data/mtd.ts's published definitions to
 * concrete ISO dates; it adds no new rule.
 */
export function generateSchedule(
  taxYearStart: number,
  type: QuarterType = "standard",
): Schedule {
  if (!Number.isInteger(taxYearStart)) {
    throw new Error("generateSchedule: taxYearStart must be an integer year");
  }
  const defs: QuarterDef[] =
    type === "calendar" ? CALENDAR_QUARTERS : STANDARD_QUARTERS;

  const quarters: ScheduledItem[] = defs.map((d) => ({
    q: d.q,
    label: `Quarter ${d.q}`,
    periodStart: resolveDate(d.periodStart, taxYearStart),
    periodEnd: resolveDate(d.periodEnd, taxYearStart),
    deadline: resolveDate(d.deadline, taxYearStart),
  }));

  return {
    taxYearLabel: `${taxYearStart} to ${taxYearStart + 1}`,
    taxYearStart,
    type,
    quarters,
    finalDeclaration: {
      label: FINAL_DECLARATION.label,
      // Final declaration is 31 January after the tax year ends — always the
      // next-next calendar year relative to a tax year starting in April.
      deadline: isoDate(taxYearStart + 2, FINAL_DECLARATION.month, FINAL_DECLARATION.day),
    },
  };
}

// --- date helpers (string-based, no Date-timezone pitfalls) ----------------

function resolveDate(
  part: { month: number; day: number; nextYear: boolean },
  taxYearStart: number,
): string {
  const year = part.nextYear ? taxYearStart + 1 : taxYearStart;
  return isoDate(year, part.month, part.day);
}

function isoDate(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

/** Format an ISO date as e.g. "6 April 2026" (en-GB, UTC, deterministic). */
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}
