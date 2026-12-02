import { test } from "node:test";
import assert from "node:assert/strict";
import { rankVendors, VENDORS, type PickerAnswers } from "../lib/picker.ts";
import { readFileSync } from "node:fs";

const A: PickerAnswers = { needs: "property", properties: "one", bank: "other", budget: "free", style: "simple" };
const names = (a: PickerAnswers) => rankVendors(a).map((r) => r.vendor.id);

test("free-only landlord with one property: Clear Books is the verified match", () => {
  const ids = names(A);
  assert.equal(ids[0], "clearbooks");
  assert.ok(!ids.includes("xero") && !ids.includes("landlordvision"));
});

test("landlord-only product is excluded for self-employed needs", () => {
  assert.ok(!names({ ...A, needs: "self-employment", budget: "any" }).includes("landlordvision"));
});

test("three properties, low budget: Landlord Vision ranks above Xero", () => {
  const ids = names({ ...A, properties: "few", budget: "low" });
  assert.ok(ids.indexOf("landlordvision") < ids.indexOf("xero"));
});

test("unverified vendors are never scored: shown last with a caveat", () => {
  const r = rankVendors({ ...A, budget: "any", style: "full" });
  const last = r.slice(-2);
  assert.ok(last.every((x) => x.unverified && x.cautions.length > 0));
  assert.ok(r.slice(0, -2).every((x) => !x.unverified));
});

test("ordering is deterministic and independent of the affiliate module", () => {
  assert.deepEqual(names(A), names(A));
  const src = readFileSync(new URL("../lib/picker.ts", import.meta.url), "utf8");
  assert.ok(!/from\s+["']@\/lib\/affiliate|from\s+["']\.\/affiliate/.test(src), "picker must not import affiliate");
});

test("every verified vendor carries a https source URL", () => {
  for (const v of VENDORS) assert.match(v.source, /^https:\/\//);
});
