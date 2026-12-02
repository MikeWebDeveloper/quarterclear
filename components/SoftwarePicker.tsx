"use client";

import { useMemo, useState } from "react";
import {
  rankVendors,
  FACTS_CHECKED,
  type PickerAnswers,
  type Needs,
  type PropertyCount,
  type Bank,
  type Budget,
  type Style,
} from "@/lib/picker";

export type LinkMap = Record<string, { href: string; ad: boolean }>;

/** 5-question MTD software picker. Runs in the browser; nothing is stored or
 *  sent. Ordering = fit (lib/picker.ts); links + "Ad" flags are resolved on the
 *  server and passed in (env vars are not readable dynamically on the client). */
export default function SoftwarePicker({ links }: { links: LinkMap }) {
  const [a, setA] = useState<PickerAnswers>({
    needs: "both",
    properties: "one",
    bank: "other",
    budget: "low",
    style: "simple",
  });
  const ranked = useMemo(() => rankVendors(a), [a]);
  const set = <K extends keyof PickerAnswers>(k: K, v: PickerAnswers[K]) => setA((p) => ({ ...p, [k]: v }));
  const showProps = a.needs !== "self-employment";

  return (
    <div className="calc" aria-live="polite">
      <div className="calc-grid">
        <div className="field">
          <label className="calc-label" htmlFor="q-needs">1. What income do you need to report?</label>
          <select id="q-needs" value={a.needs} onChange={(e) => set("needs", e.target.value as Needs)}>
            <option value="both">Self-employment and property</option>
            <option value="self-employment">Self-employment only (including CIS subcontracting)</option>
            <option value="property">Property (landlord) only</option>
          </select>
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="q-props">2. How many properties do you let?</label>
          <select id="q-props" value={a.properties} onChange={(e) => set("properties", e.target.value as PropertyCount)} disabled={!showProps}>
            <option value="none">None</option>
            <option value="one">One</option>
            <option value="few">2 to 4</option>
            <option value="many">5 or more</option>
          </select>
          {!showProps && <p className="muted small">Not needed for self-employment only.</p>}
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="q-bank">3. Who do you bank your business with?</label>
          <select id="q-bank" value={a.bank} onChange={(e) => set("bank", e.target.value as Bank)}>
            <option value="other">Another bank or not sure</option>
            <option value="natwest-group">NatWest, RBS, Ulster Bank or Mettle</option>
          </select>
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="q-budget">4. What is your budget?</label>
          <select id="q-budget" value={a.budget} onChange={(e) => set("budget", e.target.value as Budget)}>
            <option value="free">Free only</option>
            <option value="low">Low: about £10 a month or less</option>
            <option value="any">Happy to pay more for features</option>
          </select>
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="q-style">5. How do you like to keep your books?</label>
          <select id="q-style" value={a.style} onChange={(e) => set("style", e.target.value as Style)}>
            <option value="simple">Simple records, just what MTD needs</option>
            <option value="spreadsheet">I use a spreadsheet</option>
            <option value="full">Full accounting with invoices and reports</option>
          </select>
        </div>
      </div>

      {a.bank === "natwest-group" && (
        <p className="calc-detail">
          NatWest Group banks bundle FreeAgent for business customers (verified on FreeAgent&rsquo;s site, 2 December 2026).
          Ask your bank to confirm your account qualifies before you rely on it.
        </p>
      )}

      <h3 className="mini-h">
        {ranked.length} option{ranked.length === 1 ? "" : "s"} that fit, best fit first
      </h3>
      <p className="muted small">Facts checked {FACTS_CHECKED}. Prices and plans change: confirm on the vendor&rsquo;s site.</p>

      <ul className="soft-cards">
        {ranked.map((r, i) => {
          const l = links[r.vendor.id];
          return (
            <li key={r.vendor.id} className="soft-card">
              <div className="soft-card-head">
                <span className="soft-name">{r.unverified ? "" : `${i + 1}. `}{r.vendor.name}</span>
                {l?.ad && <span className="ad-tag">Ad</span>}
              </div>
              {r.reasons.length > 0 && (
                <ul className="muted small">{r.reasons.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              {r.vendor.notes.length > 0 && (
                <ul className="small">{r.vendor.notes.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              {r.cautions.length > 0 && (
                <ul className="small calc-warn-list">{r.cautions.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              {r.unverified && <p className="muted small"><strong>Not ranked:</strong> we could not verify this product&rsquo;s facts.</p>}
              <p className="muted small">
                Source: <a href={r.vendor.source} rel="nofollow noopener" target="_blank">vendor page</a>
              </p>
              <a className="soft-visit" href={l?.href} target="_blank" rel={l?.ad ? "sponsored nofollow noopener" : "nofollow noopener"}>
                Visit {r.vendor.name}{l?.ad ? " (Ad)" : ""}
              </a>
            </li>
          );
        })}
      </ul>
      {ranked.length === 0 && <p className="calc-warn">Nothing we have verified matches those answers. Try a different budget, or use HMRC&rsquo;s finder.</p>}
    </div>
  );
}
