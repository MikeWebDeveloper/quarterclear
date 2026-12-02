import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, PageFoot } from "@/components/Page";
import { SOURCES, QUALIFYING_INCOME_EXCLUDED } from "@/data/mtd";
import { faqJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Making Tax Digital for landlords, including joint ownership",
  description:
    "How MTD for Income Tax applies to landlords: gross rent counts, each owner is tested on their own share, quarterly updates for jointly let property, and the 2026, 2027 and 2028 thresholds. Sourced to GOV.UK. Not tax advice.",
  alternates: { canonical: "/mtd-for-landlords" },
};

const FAQ = [
  { q: "Is the MTD threshold tested per property or per person?", a: "Per person. Qualifying income is your gross self-employment and property income before expenses, and for jointly owned property only your share counts." },
  { q: "Do I need to link my records to my co-owner's?", a: "No. GOV.UK says you only need digital records of your own share of income and expenses from jointly let properties, and you do not need to link them to the other landlord's records." },
  { q: "What do I put in a quarterly update for a jointly let property?", a: "GOV.UK says you can choose to include property income and expenses, or property income only. If you leave expenses out, you report them later by resending your fourth quarterly update before you submit your tax return." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd([{ name: "Home", url: "/" }, { name: "MTD for landlords", url: "/mtd-for-landlords" }])) }} />
      <PageHead
        crumb="MTD for landlords"
        kicker="Guide for landlords"
        title="Making Tax Digital for landlords"
        lead="Who is in scope, what counts as rent for the test, and what changes if you own property with someone else."
      />
      <section className="section">
        <h2>Who has to use it, and when</h2>
        <p>
          A landlord registered for Self Assessment must use MTD for Income Tax when their qualifying income is over the
          threshold: <strong>over £50,000 from 6 April 2026</strong>, <strong>over £30,000 from 6 April 2027</strong> and{" "}
          <strong>over £20,000 from 6 April 2028</strong>. HMRC reviews your Self Assessment return each year and writes to
          you if you are over, but you are still responsible for checking.{" "}
          <a href={SOURCES.eligibility} rel="nofollow noopener">GOV.UK: eligibility</a>.
        </p>
        <p>Check your own numbers with the <Link href="/check">eligibility checker</Link>.</p>
      </section>
      <section className="section">
        <h2>What counts as your qualifying income</h2>
        <p>
          For property it is your <strong>gross rental income, before expenses</strong>. Profit is not the test. It is
          worked out for each person separately.{" "}
          <a href={SOURCES.qualifyingIncome} rel="nofollow noopener">GOV.UK: qualifying income</a>.
        </p>
        <p>These do not count:</p>
        <ul>{QUALIFYING_INCOME_EXCLUDED.map((t) => <li key={t}>{t}</li>)}</ul>
        <p>If you are UK tax resident, UK and foreign property income both count towards the test (same GOV.UK page).</p>
      </section>
      <section className="section">
        <h2>Jointly owned property</h2>
        <ul>
          <li><strong>The test uses your share.</strong> Two owners of £36,000 of rent at 50/50 each have £18,000 of qualifying income from it. The <Link href="/joint-property-calculator">joint property calculator</Link> does the sum for you.</li>
          <li><strong>Records:</strong> you only need digital records of your own share of income and expenses, and you do not link them to the other owner&rsquo;s records. (<a href={SOURCES.createRecords} rel="nofollow noopener">GOV.UK: create digital records</a>)</li>
          <li><strong>Quarterly updates:</strong> you may send property income only, or income and expenses. Expenses you leave out are reported by resending your fourth update before your tax return. If you also solely own other properties, include both income and expenses for those. (<a href={SOURCES.quarterlyUpdates} rel="nofollow noopener">GOV.UK: send quarterly updates</a>)</li>
          <li>Each owner decides for themselves: one co-owner can be in scope while the other is not.</li>
        </ul>
      </section>
      <section className="section">
        <h2>Each year</h2>
        <p>
          Four quarterly updates, each due by 7 August, 7 November, 7 February and 7 May for standard update periods, then a
          tax return by 31 January after the tax year ends. See the <Link href="/deadlines">deadlines</Link> and download them as a calendar file.
        </p>
        <p>
          You need software that handles property income. <Link href="/software">Compare options</Link> or use HMRC&rsquo;s finder.
        </p>
      </section>
      <section className="section">
        <h2>Common questions</h2>
        <div className="faq">
          {FAQ.map((f, i) => (<details key={f.q} open={i === 0}><summary>{f.q}</summary><p className="faq-a">{f.a}</p></details>))}
        </div>
      </section>
      <PageFoot sources={[["GOV.UK eligibility", SOURCES.eligibility], ["GOV.UK qualifying income", SOURCES.qualifyingIncome], ["GOV.UK digital records", SOURCES.createRecords], ["GOV.UK quarterly updates", SOURCES.quarterlyUpdates]]} />
    </>
  );
}
