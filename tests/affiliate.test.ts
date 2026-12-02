import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MTD_TOOLS,
  resolveToolUrl,
  anyAffiliateActive,
  isAffiliateLink,
  trackingEnabled,
} from "../lib/affiliate.ts";

// The affiliate layer FAILS CLOSED: plain vendor URL, zero tracking, until the
// single switch is "on" AND a tool has its own real affiliate URL.

test("every plain product URL is https with NO query/tracking params", () => {
  for (const t of MTD_TOOLS) {
    assert.match(t.plainUrl, /^https:\/\//);
    assert.ok(!t.plainUrl.includes("?"), `${t.id}: ${t.plainUrl}`);
  }
});

test("switch unset -> plain URL even if an affiliate env is set", () => {
  for (const t of MTD_TOOLS) {
    assert.equal(resolveToolUrl(t, { [t.env]: "https://track.example/x?a=1" }), t.plainUrl);
  }
  assert.equal(trackingEnabled({}), false);
  assert.equal(anyAffiliateActive({}), false);
});

test("switch must be exactly 'on' (junk values keep tracking OFF)", () => {
  const t = MTD_TOOLS[0];
  for (const v of ["", "1", "true", "yes", "off"]) {
    assert.equal(resolveToolUrl(t, { NEXT_PUBLIC_AFFILIATE_TRACKING: v, [t.env]: "https://track.example/x" }), t.plainUrl);
  }
});

test("switch on + real URL -> tracked link and Ad label flag", () => {
  const t = MTD_TOOLS[0];
  const env = { NEXT_PUBLIC_AFFILIATE_TRACKING: "on", [t.env]: "  https://track.example/x?aff=qc  " };
  assert.equal(resolveToolUrl(t, env), "https://track.example/x?aff=qc");
  assert.equal(isAffiliateLink(t, env), true);
  assert.equal(anyAffiliateActive(env), true);
  assert.equal(isAffiliateLink(MTD_TOOLS[1], env), false);
});

test("switch on + blank/junk env -> plain URL (no half-built links)", () => {
  const t = MTD_TOOLS[0];
  for (const v of ["", "   ", "not-a-url", "ftp://x", "javascript:alert(1)"]) {
    assert.equal(resolveToolUrl(t, { NEXT_PUBLIC_AFFILIATE_TRACKING: "on", [t.env]: v }), t.plainUrl);
  }
});
