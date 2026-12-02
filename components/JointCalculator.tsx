"use client";

import { useState } from "react";
import { scopeFor } from "@/lib/scope";
import { formatLongDate } from "@/lib/mtdEngine";
import { SOURCES } from "@/data/mtd";

const num = (s: string): number => {
  const n = Number(s.replace(/[, £]/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : NaN;
};
const gbp = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`;

/** Client-side joint-property scope calculator. Stores nothing, sends nothing:
 *  there is no fetch, no storage and no analytics event in this component. */
export default function JointCalculator() {
  const [rent, setRent] = useState("");
  const [share, setShare] = useState("50");
  const [sole, setSole] = useState("");
  const [se, setSe] = useState("");
  const [shown, setShown] = useState(false);

  const vals = { rent: num(rent || "0"), share: num(share || "0"), sole: num(sole || "0"), se: num(se || "0") };
  const valid = [vals.rent, vals.share, vals.sole, vals.se].every(Number.isFinite) && vals.share <= 100;
  const result = valid
    ? scopeFor({
        selfEmploymentTurnover: vals.se,
        soleProperty: vals.sole,
        jointProperties: [{ grossRent: vals.rent, sharePercent: vals.share }],
      })
    : null;

  return (
    <form className="calc" onSubmit={(e) => { e.preventDefault(); setShown(true); }} aria-live="polite">
      <div className="calc-grid">
        <div className="field">
          <label className="calc-label" htmlFor="j-rent">Total yearly rent for the jointly owned property (all owners)</label>
          <div className="input-row"><span className="prefix">£</span>
            <input id="j-rent" inputMode="decimal" autoComplete="off" placeholder="e.g. 36,000" value={rent} onChange={(e) => setRent(e.target.value)} aria-describedby="j-help" /></div>
          <p id="j-help" className="muted small">Gross rent before any expenses.</p>
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="j-share">Your ownership share (%)</label>
          <input id="j-share" inputMode="decimal" autoComplete="off" value={share} onChange={(e) => setShare(e.target.value)} />
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="j-sole">Yearly rent from property only you own (optional)</label>
          <div className="input-row"><span className="prefix">£</span>
            <input id="j-sole" inputMode="decimal" autoComplete="off" value={sole} onChange={(e) => setSole(e.target.value)} /></div>
        </div>
        <div className="field">
          <label className="calc-label" htmlFor="j-se">Your yearly self-employment turnover (optional)</label>
          <div className="input-row"><span className="prefix">£</span>
            <input id="j-se" inputMode="decimal" autoComplete="off" value={se} onChange={(e) => setSe(e.target.value)} aria-describedby="j-se-help" /></div>
          <p id="j-se-help" className="muted small">Turnover before expenses, not profit.</p>
        </div>
      </div>
      <div className="btn-row"><button type="submit" className="btn">Check my scope</button></div>

      {shown && !result && <p className="calc-warn" role="alert">Enter numbers of £0 or more, and a share between 0 and 100.</p>}

      {shown && result && (
        <div className="calc-answer is-upcoming" role="status">
          <p className="calc-headline">Indicative qualifying income: {gbp(result.qualifyingIncome)}</p>
          <p className="calc-detail">
            Your share of the joint rent is {gbp(result.jointShare)}. Adding your other gross income gives {gbp(result.qualifyingIncome)}.
            Each person is tested on their own figure.
          </p>
          <div className="table-wrap">
            <table className="sched">
              <thead><tr><th>Threshold</th><th>Starts</th><th>Your figure is over it?</th></tr></thead>
              <tbody>
                {result.phases.map((p) => (
                  <tr key={p.phase.mandatedFrom}>
                    <td>Over {gbp(p.phase.qualifyingIncomeOver)}</td>
                    <td>{formatLongDate(p.phase.mandatedFrom)}</td>
                    <td className="deadline-cell">{p.inScope ? "Yes: likely in scope" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted small">
            Indicative only. HMRC tests each threshold against a past year&rsquo;s Self Assessment return, so your real
            result depends on those years&rsquo; figures; this page assumes the same figure every year. Source:{" "}
            <a href={SOURCES.qualifyingIncome} rel="nofollow noopener">GOV.UK qualifying income</a> and{" "}
            <a href={SOURCES.eligibility} rel="nofollow noopener">GOV.UK eligibility</a>. HMRC writes to people it believes are in scope, but you must check yourself.
            Nothing you type here is stored or sent anywhere.
          </p>
        </div>
      )}
    </form>
  );
}
