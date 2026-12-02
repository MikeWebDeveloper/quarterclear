import { test } from "node:test";
import assert from "node:assert/strict";
import { scopeFor, qualifyingIncomeFor } from "../lib/scope.ts";

const base = { selfEmploymentTurnover: 0, soleProperty: 0 };
const flags = (r: ReturnType<typeof scopeFor>) => r.phases.map((p) => p.inScope);

test("£36k rent split 50/50 -> £18k each: not in scope in any phase (£18k <= £20k)", () => {
  const r = scopeFor({ ...base, jointProperties: [{ grossRent: 36000, sharePercent: 50 }] });
  assert.equal(r.qualifyingIncome, 18000);
  assert.deepEqual(flags(r), [false, false, false]);
});

test("£44k rent 50/50 -> £22k each: in scope from April 2028 only", () => {
  const r = scopeFor({ ...base, jointProperties: [{ grossRent: 44000, sharePercent: 50 }] });
  assert.equal(r.qualifyingIncome, 22000);
  assert.deepEqual(flags(r), [false, false, true]);
});

test("£100k rent 60/40: the 60% owner is over £50k, the 40% owner is over £30k not £50k", () => {
  const a = scopeFor({ ...base, jointProperties: [{ grossRent: 100000, sharePercent: 60 }] });
  const b = scopeFor({ ...base, jointProperties: [{ grossRent: 100000, sharePercent: 40 }] });
  assert.deepEqual(flags(a), [true, true, true]);
  assert.deepEqual(flags(b), [false, true, true]);
});

test("boundaries are strict: exactly £30,000 is not over £30,000", () => {
  const r = scopeFor({ ...base, jointProperties: [{ grossRent: 60000, sharePercent: 50 }] });
  assert.equal(r.qualifyingIncome, 30000);
  assert.deepEqual(flags(r), [false, false, true]);
  const r2 = scopeFor({ ...base, selfEmploymentTurnover: 30000.01, jointProperties: [] });
  assert.deepEqual(flags(r2), [false, true, true]);
});

test("own turnover + sole property + joint share are added (gross)", () => {
  const r = scopeFor({
    selfEmploymentTurnover: 12000,
    soleProperty: 5000,
    jointProperties: [{ grossRent: 20000, sharePercent: 25 }],
  });
  assert.equal(r.jointShare, 5000);
  assert.equal(r.qualifyingIncome, 22000);
});

test("invalid input is rejected", () => {
  assert.throws(() => qualifyingIncomeFor({ ...base, selfEmploymentTurnover: -1, jointProperties: [] }));
  assert.throws(() => qualifyingIncomeFor({ ...base, jointProperties: [{ grossRent: 1, sharePercent: 101 }] }));
  assert.throws(() => qualifyingIncomeFor({ ...base, jointProperties: [{ grossRent: NaN, sharePercent: 50 }] }));
});
