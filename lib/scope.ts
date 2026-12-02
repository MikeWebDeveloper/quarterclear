// Per-person MTD scope calculator (PURE, no I/O). Indicative only.
//
// Rule (GOV.UK, checked 2026-12-02, see data/mtd.ts):
//  - the test is PER PERSON on qualifying income = gross self-employment
//    turnover + gross property income, before expenses;
//  - jointly owned property counts only at the person's OWN share;
//  - your share of partnership profit and employment/dividend/pension income
//    do not count;
//  - a phase applies when qualifying income is strictly OVER its threshold.
import { MANDATION_PHASES, type MandationPhase } from "@/data/mtd";

export interface JointProperty {
  /** Total gross annual rent for the whole property (all owners), in £. */
  grossRent: number;
  /** This person's ownership share, 0-100 (%). */
  sharePercent: number;
}

export interface ScopeInput {
  /** Own gross self-employment turnover (before expenses), £/year. */
  selfEmploymentTurnover: number;
  /** Gross rent from property owned ONLY by this person, £/year. */
  soleProperty: number;
  /** Jointly owned properties. */
  jointProperties: JointProperty[];
}

export interface PhaseScope {
  phase: MandationPhase;
  inScope: boolean;
}

export interface ScopeResult {
  /** Own share of joint rent. */
  jointShare: number;
  qualifyingIncome: number;
  phases: PhaseScope[];
}

function nonNeg(n: number, name: string): number {
  if (!Number.isFinite(n) || n < 0) throw new Error(`scope: ${name} must be a non-negative number`);
  return n;
}

export function qualifyingIncomeFor(input: ScopeInput): { jointShare: number; total: number } {
  nonNeg(input.selfEmploymentTurnover, "selfEmploymentTurnover");
  nonNeg(input.soleProperty, "soleProperty");
  let jointShare = 0;
  for (const j of input.jointProperties) {
    nonNeg(j.grossRent, "grossRent");
    if (!Number.isFinite(j.sharePercent) || j.sharePercent < 0 || j.sharePercent > 100) {
      throw new Error("scope: sharePercent must be between 0 and 100");
    }
    jointShare += (j.grossRent * j.sharePercent) / 100;
  }
  // Round to pence to avoid float noise at the boundary (e.g. 33.3% shares).
  jointShare = Math.round(jointShare * 100) / 100;
  const total =
    Math.round((input.selfEmploymentTurnover + input.soleProperty + jointShare) * 100) / 100;
  return { jointShare, total };
}

/** Compare one qualifying-income figure with every phase (strictly over). */
export function scopeFor(input: ScopeInput): ScopeResult {
  const { jointShare, total } = qualifyingIncomeFor(input);
  return {
    jointShare,
    qualifyingIncome: total,
    phases: MANDATION_PHASES.map((phase) => ({
      phase,
      inScope: total > phase.qualifyingIncomeOver,
    })),
  };
}
