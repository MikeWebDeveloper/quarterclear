import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MTD_TOOLS,
  resolveToolUrl,
  anyAffiliateActive,
} from "../lib/affiliate.ts";

// The whole point of these tests: prove the affiliate layer FAILS CLOSED.
// Until a real affiliate URL is set, every visitor gets the plain product URL
// with ZERO tracking params. This is the ASA-compliance + neutrality guarantee.

test("there are exactly the four researched MTD tools, in fit order", () => {
  assert.deepEqual(
    MTD_TOOLS.map((t) => t.id),
    ["xero", "quickbooks", "anna", "freshbooks"],
  );
});

test("every plain product URL is https with NO query/tracking params", () => {
  for (const t of MTD_TOOLS) {
    assert.match(t.plainUrl, /^https:\/\//, `${t.id} must be https`);
    assert.ok(
      !t.plainUrl.includes("?"),
      `${t.id} plain URL must carry no tracking params: ${t.plainUrl}`,
    );
  }
});

test("env UNSET → plain URL (fail-closed default)", () => {
  for (const t of MTD_TOOLS) {
    assert.equal(resolveToolUrl(t, {}), t.plainUrl);
  }
});

test("env BLANK or whitespace → plain URL (no half-built links)", () => {
  for (const t of MTD_TOOLS) {
    assert.equal(resolveToolUrl(t, { [t.env]: "" }), t.plainUrl);
    assert.equal(resolveToolUrl(t, { [t.env]: "   " }), t.plainUrl);
  }
});

test("env JUNK (not an http URL) → plain URL (never trust junk)", () => {
  const t = MTD_TOOLS[0];
  assert.equal(resolveToolUrl(t, { [t.env]: "not-a-url" }), t.plainUrl);
  assert.equal(resolveToolUrl(t, { [t.env]: "ftp://x" }), t.plainUrl);
  assert.equal(resolveToolUrl(t, { [t.env]: "javascript:alert(1)" }), t.plainUrl);
});

test("env SET to a real affiliate URL → that URL is used", () => {
  const t = MTD_TOOLS[0];
  const aff = "https://track.example/xero?aff=quarterclear";
  assert.equal(resolveToolUrl(t, { [t.env]: aff }), aff);
  assert.equal(resolveToolUrl(t, { [t.env]: `  ${aff}  ` }), aff); // trimmed
});

test("anyAffiliateActive is false with no env, true once one is set", () => {
  assert.equal(anyAffiliateActive({}), false);
  assert.equal(
    anyAffiliateActive({ [MTD_TOOLS[2].env]: "https://anna.money/?aff=qc" }),
    true,
  );
});
