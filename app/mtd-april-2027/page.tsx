import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, PageFoot } from "@/components/Page";
import { SOURCES, AUTOMATIC_EXEMPTIONS, APPLY_FOR_EXEMPTIONS } from "@/data/mtd";
import { generateSchedule, formatLongDate } from "@/lib/mtdEngine";
import { faqJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Do I need MTD for Income Tax in April 2027? The £30,000 test",
  description:
    "From 6 April 2027 Making Tax Digital for Income Tax applies to sole traders and landlords with qualifying income over £30,000. What counts, exemptions, your first deadlines and penalties. Sourced to GOV.UK. Not tax advice.",
  alternates: { canonical: "/mtd-april-2027" },
};

const FAQ = [
  { q: "Who has to start MTD for Income Tax on 6 April 2027?", a: "Sole traders and landlords registered for Self Assessment whose qualifying income is over £30,000. People over £50,000 started on 6 April 2026, and the threshold falls to £20,000 from 6 April 2028." },
  { q: "Is it £30,000 of profit?", a: "No. It is gross income before expenses: self-employment turnover plus gross property income, and for jointly owned property only your share." },
  { q: "Are there penalty points for late quarterly updates in your first tax year?", a: "GOV.UK says that there are no penalty points for late quarterly updates for your first tax year. Late tax returns still earn a point." },
];

export default function Page() {
  const s = generateSchedule(2027, "standard");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd([{ name: "Home", url: "/" }, { name: "MTD in April 2027", url: "/mtd-april-2027" }])) }} />
      <PageHead
        crumb="MTD in April 2027"
        kicker="The £30,000 test"
        title="Do I need Making Tax Digital in April 2027?"
        lead="If your qualifying income is over £30,000 you start MTD for Income Tax on 6 April 2027. Here is the test, in plain English."
      />
      <section className="section">
        <h2>The short answer</h2>
        <p>
          You need to use MTD for Income Tax from <strong>6 April 2027</strong> if you are a sole trader or landlord registered
          for Self Assessment and your qualifying income is <strong>over £30,000</strong>. HMRC reviews your Self Assessment
          return and writes to you if you are over, but if no letter arrives you are still responsible for checking.{" "}
          <a href={SOURCES.eligibility} rel="nofollow noopener">GOV.UK: eligibility</a>.
        </p>
        <p>
          Which return is tested: GOV.UK says it uses your Self Assessment return from the previous tax year and gives the
          2024 to 2025 return as its worked example for the £50,000 start. For April 2027 that points to your 2025 to 2026
          return. GOV.UK&rsquo;s eligibility page does not state this in so many words, so check your own HMRC letter and account.
        </p>
        <p>Try the <Link href="/check">checker</Link>, or if you co-own property the <Link href="/joint-property-calculator">joint property calculator</Link>.</p>
      </section>
      <section className="section">
        <h2>What counts towards £30,000</h2>
        <ul>
          <li>Self-employment: gross turnover, before expenses.</li>
          <li>Property: gross rent, before expenses; jointly owned property counts at your share only.</li>
          <li>Each person is tested on their own income, not as a couple.</li>
          <li>Not counted: employment (PAYE), dividends, pensions and your share of profit as an individual partner in a partnership.</li>
        </ul>
        <p><a href={SOURCES.qualifyingIncome} rel="nofollow noopener">GOV.UK: qualifying income</a>.</p>
      </section>
      <section className="section">
        <h2>Exemptions</h2>
        <p>GOV.UK lists exemptions that HMRC applies automatically:</p>
        <ul>{AUTOMATIC_EXEMPTIONS.map((t) => <li key={t}>{t}</li>)}</ul>
        <p>and exemptions you must apply for:</p>
        <ul>{APPLY_FOR_EXEMPTIONS.map((t) => <li key={t}>{t}</li>)}</ul>
        <p>Exempt people still report income in a Self Assessment return. <a href={SOURCES.exemptions} rel="nofollow noopener">GOV.UK: exemptions</a>.</p>
      </section>
      <section className="section">
        <h2>Your first year (2027 to 2028)</h2>
        <div className="table-wrap">
          <table className="sched">
            <thead><tr><th>Update</th><th>Period (standard)</th><th>Due by</th></tr></thead>
            <tbody>
              {s.quarters.map((q) => (
                <tr key={q.q}><td>Q{q.q}</td><td>{formatLongDate(q.periodStart)} – {formatLongDate(q.periodEnd)}</td><td className="deadline-cell">{formatLongDate(q.deadline)}</td></tr>
              ))}
              <tr className="final-row"><td>Final</td><td>Tax return for 2027 to 2028</td><td className="deadline-cell">{formatLongDate(s.finalDeclaration.deadline)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="muted small">
          Each update is cumulative for the tax year to date. GOV.UK says there are no penalty points for late quarterly
          updates in your first tax year, but a late tax return still earns a point; the points threshold is 4 and then
          a £200 penalty applies (<a href={SOURCES.penalties} rel="nofollow noopener">GOV.UK: penalties</a>).
          <a href="/deadlines/ics" download="mtd-deadlines.ics"> Download the dates as a calendar file.</a>
        </p>
      </section>
      <section className="section">
        <h2>Software</h2>
        <p>You need compatible software. See our <Link href="/software">picker</Link>, then check the product is on <a href={SOURCES.findSoftware} rel="nofollow noopener">HMRC&rsquo;s software finder on GOV.UK</a>.</p>
      </section>
      <section className="section">
        <h2>Common questions</h2>
        <div className="faq">
          {FAQ.map((f, i) => (<details key={f.q} open={i === 0}><summary>{f.q}</summary><p className="faq-a">{f.a}</p></details>))}
        </div>
      </section>
      <PageFoot sources={[["GOV.UK eligibility", SOURCES.eligibility], ["GOV.UK qualifying income", SOURCES.qualifyingIncome], ["GOV.UK exemptions", SOURCES.exemptions], ["GOV.UK penalties", SOURCES.penalties], ["GOV.UK quarterly updates", SOURCES.quarterlyUpdates]]} />
    </>
  );
}
