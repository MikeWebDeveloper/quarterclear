import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { QUALIFYING_INCOME_EXCLUDED } from "../data/mtd.ts";

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|md)$/.test(p) ? [p] : [];
  });

test("footer links to /privacy and /affiliate-disclosure", () => {
  const layout = readFileSync("app/layout.tsx", "utf8");
  assert.match(layout, /href="\/privacy"/);
  assert.match(layout, /href="\/affiliate-disclosure"/);
});

test("no source file claims a product is HMRC-recognised", () => {
  const files = [...walk("app"), ...walk("components"), ...walk("data"), ...walk("lib")];
  const hits = files.filter((f) => /HMRC[- ]recogni[sz]ed/i.test(readFileSync(f, "utf8")));
  assert.deepEqual(hits, []);
});

test("qualifying-income exclusions include transition profits and qualifying care relief", () => {
  const t = QUALIFYING_INCOME_EXCLUDED.join(" ");
  assert.match(t, /transition profits/i);
  assert.match(t, /qualifying care relief/i);
});

test("privacy page does not claim cookies or analytics that the app does not load", () => {
  const p = readFileSync("app/privacy/page.tsx", "utf8");
  assert.match(p, /no cookies/i);
  assert.doesNotMatch(p, /google analytics|facebook pixel/i);
});
