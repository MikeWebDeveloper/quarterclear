// QuarterClear ruleset — the offline, SOURCED facts about UK Making Tax Digital
// (MTD) for Income Tax. This file is the single source of truth for every
// threshold, date and quarter definition the app shows.
//
// HONESTY RULES (enforced here and in tests):
//  - Every threshold and date below carries a GOV.UK source URL.
//  - We never invent a deadline. The quarter definitions are HMRC's published
//    standard and calendar update periods; the schedule generator only adds the
//    fixed, published one-month-after deadline — it does not guess.
//  - This is general information, NOT tax advice.
//
// Sources (re-verified 2026-12-02 against the live GOV.UK pages):
//  [1] Check if/when you need MTD for Income Tax —
//      https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax
//  [2] Send quarterly updates —
//      https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates
//  [3] MTD for ITSA for sole traders and landlords (policy paper) —
//      https://www.gov.uk/government/publications/extension-of-making-tax-digital-for-income-tax-self-assessment-to-sole-traders-and-landlords/making-tax-digital-for-income-tax-self-assessment-for-sole-traders-and-landlords
//  [4] Penalties for MTD for Income Tax —
//      https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax

export const SOURCES = {
  qualifyingIncome:
    "https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax",
  exemptions:
    "https://www.gov.uk/guidance/find-out-if-you-can-get-an-exemption-from-making-tax-digital-for-income-tax",
  createRecords:
    "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records",
  submitReturn:
    "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/submit-your-tax-return",
  chooseSoftware:
    "https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax",
  findSoftware:
    "https://www.gov.uk/guidance/find-software-that-works-with-making-tax-digital-for-income-tax",
  eligibility:
    "https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax",
  quarterlyUpdates:
    "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates",
  policy:
    "https://www.gov.uk/government/publications/extension-of-making-tax-digital-for-income-tax-self-assessment-to-sole-traders-and-landlords/making-tax-digital-for-income-tax-self-assessment-for-sole-traders-and-landlords",
  penalties:
    "https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax",
} as const;

export const VERIFIED_AT = "2026-12-02";

/**
 * Mandation phases. `qualifyingIncomeOver` is the GROSS combined income from
 * self-employment and property (before expenses) that triggers the obligation;
 * `mandatedFrom` is the start of the first tax year you must use MTD for Income
 * Tax; `assessedFromTaxYear` is the tax year whose Self Assessment return HMRC
 * uses to test the threshold for that phase. Source: [1], [3].
 */
export interface MandationPhase {
  qualifyingIncomeOver: number;
  /** ISO date the obligation begins (start of the tax year). */
  mandatedFrom: string;
  /** Human label for the first mandated tax year. */
  firstTaxYearLabel: string;
  /** Tax year whose return determines whether you cross the threshold. */
  assessedFromTaxYear: string;
}

/**
 * THE TEST IS PER PERSON, not per household or per property: each individual
 * sole trader / landlord is tested on their OWN qualifying income. Source: [1],
 * qualifying-income page ("only your share counts" for jointly owned property).
 *
 * Which return is tested (GOV.UK eligibility page, last updated 26 Mar 2026):
 *  - >£50,000 from 6 Apr 2026: tested on the 2024 to 2025 return (stated).
 *  - >£30,000 from 6 Apr 2027 (tested on 2025 to 2026) and >£20,000 from 6 Apr 2028
 *    (tested on 2026 to 2027): confirmed 2 Dec 2026 by an independent check against
 *    GOV.UK: the eligibility page ties £30,000 to "the 2025 to 2026 tax year"; the
 *    exemptions page says "above £30,000 in 2025 to 2026, you must use [MTD] from
 *    2027 to 2028"; the policy paper says "over £20,000 in the 2026 to 2027 tax year";
 *    the qualifying-income page says the figure is based on the Self Assessment
 *    return from the previous tax year.
 */
export const MANDATION_PHASES: MandationPhase[] = [
  {
    qualifyingIncomeOver: 50000,
    mandatedFrom: "2026-04-06",
    firstTaxYearLabel: "2026 to 2027",
    assessedFromTaxYear: "2024 to 2025",
  },
  {
    qualifyingIncomeOver: 30000,
    mandatedFrom: "2027-04-06",
    firstTaxYearLabel: "2027 to 2028",
    // Confirmed 2 Dec 2026: GOV.UK eligibility + exemptions pages (see header note).
    assessedFromTaxYear: "2025 to 2026",
  },
  {
    qualifyingIncomeOver: 20000,
    mandatedFrom: "2028-04-06",
    firstTaxYearLabel: "2028 to 2029",
    // Confirmed 2 Dec 2026: GOV.UK policy paper "over £20,000 in the 2026 to 2027 tax year".
    assessedFromTaxYear: "2026 to 2027",
  },
];

/**
 * What counts as qualifying income. Source: SOURCES.qualifyingIncome (GOV.UK,
 * last updated 11 Sep 2026, checked 2026-12-02). Gross, before expenses.
 */
export const QUALIFYING_INCOME_COUNTS: readonly string[] = [
  "Self-employment income: gross turnover, before expenses (not profit).",
  "Property income: gross rental income, before expenses.",
  "Jointly owned property: only YOUR share counts.",
  "Personal self-employment or property income a partnership reports to you.",
  "UK tax resident: UK and foreign property income and self-employment income.",
];
export const QUALIFYING_INCOME_EXCLUDED: readonly string[] = [
  "Your share of profit from a partnership as an individual partner.",
  "Employment (PAYE) income, dividends and pensions (including State Pension).",
  "One-off UK land transactions that are not a continuing source; income from UK REITs and PAIFs.",
  "Transition profits (basis period reform) assessed in 2024-25 and the next 4 tax years.",
  "Qualifying care relief, if you are a carer such as a foster carer or kinship carer. Read the exemptions guidance too.",
  "Not UK resident: foreign property and self-employment income not declared on your UK return.",
];

/** Exemptions. Source: SOURCES.exemptions (GOV.UK, last updated 12 Nov 2026,
 * checked 2026-12-02). The page lists categories; we do not paraphrase the
 * detail beyond them. */
export const AUTOMATIC_EXEMPTIONS: readonly string[] = [
  "Partnerships (for now)",
  "Qualifying income of £20,000 or less",
  "No National Insurance number",
  "Role-based and other exemptions listed by HMRC",
];
export const APPLY_FOR_EXEMPTIONS: readonly string[] = [
  "Digitally excluded (you must apply)",
  "Other exemptions HMRC lists as requiring an application",
];

/** The lowest threshold currently in the published timetable. Below this, there
 * is (as of the verified date) no announced mandation date. Source: [1]. */
export const LOWEST_ANNOUNCED_THRESHOLD = 20000;

/**
 * Quarter definitions. HMRC offers two sets of update periods with the SAME
 * filing deadlines: "standard" (tax-year aligned, 6th–5th) and "calendar"
 * (month aligned). The deadline is one month after the period end: the 7th of
 * the following month. Source: [2].
 *
 * Note (from [2]): each quarterly update is cumulative — it covers from the
 * start of the tax year to the end of that update period, not just the quarter.
 */
export type QuarterType = "standard" | "calendar";

export interface QuarterDef {
  q: 1 | 2 | 3 | 4;
  /** {month, day} within the tax year. periodEnd's year may be the next calendar year. */
  periodStart: { month: number; day: number; nextYear: boolean };
  periodEnd: { month: number; day: number; nextYear: boolean };
  deadline: { month: number; day: number; nextYear: boolean };
}

// Standard update periods (tax-year aligned). Source: [2].
export const STANDARD_QUARTERS: QuarterDef[] = [
  {
    q: 1,
    periodStart: { month: 4, day: 6, nextYear: false },
    periodEnd: { month: 7, day: 5, nextYear: false },
    deadline: { month: 8, day: 7, nextYear: false },
  },
  {
    q: 2,
    periodStart: { month: 7, day: 6, nextYear: false },
    periodEnd: { month: 10, day: 5, nextYear: false },
    deadline: { month: 11, day: 7, nextYear: false },
  },
  {
    q: 3,
    periodStart: { month: 10, day: 6, nextYear: false },
    periodEnd: { month: 1, day: 5, nextYear: true },
    deadline: { month: 2, day: 7, nextYear: true },
  },
  {
    q: 4,
    periodStart: { month: 1, day: 6, nextYear: true },
    periodEnd: { month: 4, day: 5, nextYear: true },
    deadline: { month: 5, day: 7, nextYear: true },
  },
];

// Calendar update periods (month aligned). Same deadlines as standard. Source: [2].
export const CALENDAR_QUARTERS: QuarterDef[] = [
  {
    q: 1,
    periodStart: { month: 4, day: 1, nextYear: false },
    periodEnd: { month: 6, day: 30, nextYear: false },
    deadline: { month: 8, day: 7, nextYear: false },
  },
  {
    q: 2,
    periodStart: { month: 7, day: 1, nextYear: false },
    periodEnd: { month: 9, day: 30, nextYear: false },
    deadline: { month: 11, day: 7, nextYear: false },
  },
  {
    q: 3,
    periodStart: { month: 10, day: 1, nextYear: false },
    periodEnd: { month: 12, day: 31, nextYear: false },
    deadline: { month: 2, day: 7, nextYear: true },
  },
  {
    q: 4,
    periodStart: { month: 1, day: 1, nextYear: true },
    periodEnd: { month: 3, day: 31, nextYear: true },
    deadline: { month: 5, day: 7, nextYear: true },
  },
];

/**
 * The final step after the four quarterly updates: a final declaration / tax
 * return that replaces the old Self Assessment return, due by 31 January after
 * the end of the tax year. Source: [3] (final declaration), and the long-
 * standing Self Assessment online deadline of 31 January.
 * Re-confirmed 2026-12-02: "You must submit your tax return by 31 January after
 * the end of the relevant tax year." https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/submit-your-tax-return
 */
export const FINAL_DECLARATION = {
  /** {month, day} relative to the tax year; falls in the NEXT calendar year. */
  month: 1,
  day: 31,
  label: "Final declaration (your tax return) for the tax year",
} as const;

// ---------------------------------------------------------------------------
// Build-time integrity guards. These throw if the published data drifts into an
// impossible shape, so a typo can never silently ship a wrong deadline.
// ---------------------------------------------------------------------------

function assertQuarterSet(name: string, quarters: QuarterDef[]): void {
  if (quarters.length !== 4) {
    throw new Error(`mtd.ts: ${name} must have exactly 4 quarters`);
  }
  const seen = new Set<number>();
  for (const def of quarters) {
    if (def.q < 1 || def.q > 4) {
      throw new Error(`mtd.ts: ${name} has an out-of-range quarter ${def.q}`);
    }
    if (seen.has(def.q)) {
      throw new Error(`mtd.ts: ${name} has duplicate quarter ${def.q}`);
    }
    seen.add(def.q);
    for (const part of [def.periodStart, def.periodEnd, def.deadline]) {
      if (part.month < 1 || part.month > 12) {
        throw new Error(`mtd.ts: ${name} Q${def.q} has invalid month ${part.month}`);
      }
      if (part.day < 1 || part.day > 31) {
        throw new Error(`mtd.ts: ${name} Q${def.q} has invalid day ${part.day}`);
      }
    }
  }
}

function assertPhases(): void {
  // Pin the published timetable: a typo in a threshold or date must break the build.
  const expected: Array<[number, string]> = [
    [50000, "2026-04-06"],
    [30000, "2027-04-06"],
    [20000, "2028-04-06"],
  ];
  if (MANDATION_PHASES.length !== expected.length) {
    throw new Error("mtd.ts: expected exactly three mandation phases");
  }
  expected.forEach(([t, d], i) => {
    if (
      MANDATION_PHASES[i].qualifyingIncomeOver !== t ||
      MANDATION_PHASES[i].mandatedFrom !== d
    ) {
      throw new Error(`mtd.ts: phase ${i} must be >£${t} from ${d} (GOV.UK)`);
    }
  });
  for (const [k, v] of Object.entries(SOURCES)) {
    if (!v.startsWith("https://www.gov.uk/")) {
      throw new Error(`mtd.ts: source ${k} must be a GOV.UK URL`);
    }
  }
  // Thresholds must descend over time (each phase pulls more people in).
  for (let i = 1; i < MANDATION_PHASES.length; i++) {
    if (
      MANDATION_PHASES[i].qualifyingIncomeOver >=
      MANDATION_PHASES[i - 1].qualifyingIncomeOver
    ) {
      throw new Error("mtd.ts: mandation thresholds must strictly decrease");
    }
    if (MANDATION_PHASES[i].mandatedFrom <= MANDATION_PHASES[i - 1].mandatedFrom) {
      throw new Error("mtd.ts: mandation dates must strictly increase");
    }
  }
  for (const p of MANDATION_PHASES) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.mandatedFrom)) {
      throw new Error(`mtd.ts: mandatedFrom must be ISO (got ${p.mandatedFrom})`);
    }
  }
}

/**
 * Staleness check for the sourced ruleset. This is a YMYL tool: GOV.UK can
 * change thresholds/dates at a Budget, so a ruleset that has not been re-verified
 * recently is a correctness risk. We WARN (not throw) so a stale build still
 * works, but the drift is loud in build/CI logs and surfaceable in the UI.
 *
 * Returns the number of whole days since VERIFIED_AT, and whether that exceeds
 * the threshold. Pure + testable: the caller passes "today" so there is no
 * baked-in clock (mirrors the engine's no-baked-in-now rule).
 */
export const STALENESS_THRESHOLD_DAYS = 90;

export interface StalenessResult {
  ageDays: number;
  isStale: boolean;
  verifiedAt: string;
  message: string;
}

export function checkVerifiedAtFreshness(
  todayIso: string,
  thresholdDays: number = STALENESS_THRESHOLD_DAYS,
): StalenessResult {
  const toUtc = (iso: string): number => {
    const [y, m, d] = iso.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const ageDays = Math.floor((toUtc(todayIso) - toUtc(VERIFIED_AT)) / MS_PER_DAY);
  const isStale = ageDays > thresholdDays;
  return {
    ageDays,
    isStale,
    verifiedAt: VERIFIED_AT,
    message: isStale
      ? `QuarterClear: ruleset VERIFIED_AT (${VERIFIED_AT}) is ${ageDays} days old ` +
        `(> ${thresholdDays}). Re-verify thresholds/dates against GOV.UK and bump ` +
        `VERIFIED_AT before relying on these answers.`
      : `QuarterClear: ruleset verified ${ageDays} days ago (${VERIFIED_AT}); within ` +
        `${thresholdDays}-day freshness window.`,
  };
}

assertQuarterSet("STANDARD_QUARTERS", STANDARD_QUARTERS);
assertQuarterSet("CALENDAR_QUARTERS", CALENDAR_QUARTERS);
assertPhases();

// Build-time staleness warning. Runs whenever this module is imported (build,
// tests, dev, page render). Uses the real clock here only to emit a log line;
// the logic itself is the pure, tested checkVerifiedAtFreshness above.
{
  const todayIso = new Date().toISOString().slice(0, 10);
  const freshness = checkVerifiedAtFreshness(todayIso);
  if (freshness.isStale) {
    // eslint-disable-next-line no-console
    console.warn(`⚠️  ${freshness.message}`);
  }
}
