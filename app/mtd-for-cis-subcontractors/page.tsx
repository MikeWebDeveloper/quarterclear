import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, PageFoot } from "@/components/Page";
import { SOURCES } from "@/data/mtd";
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Making Tax Digital for CIS subcontractors",
  description:
    "What MTD for Income Tax means for sole-trader CIS subcontractors: the thresholds, what counts as turnover, how CIS deductions appear on your return, and what to ask your software. Sourced to GOV.UK. Not tax advice.",
  alternates: { canonical: "/mtd-for-cis-subcontractors" },
};

const CIS_GOV = "https://www.gov.uk/what-you-must-do-as-a-cis-subcontractor";
const FAQ = [
  { q: "Do CIS deductions show on my MTD tax return?", a: "GOV.UK says HMRC adds Construction Industry Scheme subcontractor deductions to your return where it has the information, and you must check them before you submit." },
  { q: "Is my CIS income counted before or after deductions?", a: "GOV.UK defines qualifying income as self-employment turnover before expenses, but its qualifying income page does not mention CIS. If you are close to a threshold, ask HMRC or an adviser how your figures are treated." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd([{ name: "Home", url: "/" }, { name: "MTD for CIS subcontractors", url: "/mtd-for-cis-subcontractors" }])) }} />
      <PageHead
        crumb="MTD for CIS subcontractors"
        kicker="Guide for subcontractors"
        title="Making Tax Digital for CIS subcontractors"
        lead="If you are a sole-trader subcontractor in the Construction Industry Scheme, MTD for Income Tax applies to you on the same income test as everyone else."
      />
      <section className="section">
        <h2>The test</h2>
        <p>
          Subcontracting is self-employment. You must use MTD for Income Tax if your qualifying income is over{" "}
          <strong>£50,000 (from 6 April 2026)</strong>, <strong>£30,000 (from 6 April 2027)</strong> or{" "}
          <strong>£20,000 (from 6 April 2028)</strong>. For self-employment it is your turnover before expenses, not profit.{" "}
          <a href={SOURCES.qualifyingIncome} rel="nofollow noopener">GOV.UK: qualifying income</a>. Use the <Link href="/check">checker</Link> for your dates.
        </p>
      </section>
      <section className="section">
        <h2>CIS deductions</h2>
        <p>
          When your tax return is prepared in your MTD software, HMRC adds your CIS subcontractor deductions where it has the
          information, and you must check them before you submit.{" "}
          <a href={SOURCES.submitReturn} rel="nofollow noopener">GOV.UK: submit your tax return</a>.
        </p>
        <p>
          <strong>What we could not confirm:</strong> GOV.UK&rsquo;s qualifying income page does not mention CIS, so we cannot
          say from it whether the figure tested is before or after deductions. If you are close to a threshold, ask HMRC or an
          adviser. For context only: on Self Assessment, GOV.UK has you report your pay before deductions and record the deductions
          separately, but that guidance does not say how the MTD threshold test treats them. Registering as a subcontractor and gross payment status are separate:{" "}
          <a href={CIS_GOV} rel="nofollow noopener">GOV.UK: what you must do as a CIS subcontractor</a>.
        </p>
      </section>
      <section className="section">
        <h2>Software</h2>
        <p>
          Check the product records CIS deductions, supports your update periods and sends quarterly updates. GOV.UK&rsquo;s
          software guidance does not mention CIS, so ask the provider or use HMRC&rsquo;s finder. Our{" "}
          <Link href="/software">picker</Link> shows which products state CIS support where we could verify it.
        </p>
      </section>
      <section className="section">
        <h2>Each year</h2>
        <p>Four quarterly updates (7 August, 7 November, 7 February, 7 May for standard periods) and a tax return by 31 January. See the <Link href="/deadlines">deadlines</Link>.</p>
      </section>
      <section className="section">
        <h2>Common questions</h2>
        <div className="faq">
          {FAQ.map((f, i) => (<details key={f.q} open={i === 0}><summary>{f.q}</summary><p className="faq-a">{f.a}</p></details>))}
        </div>
      </section>
      <PageFoot sources={[["GOV.UK qualifying income", SOURCES.qualifyingIncome], ["GOV.UK submit your tax return", SOURCES.submitReturn], ["GOV.UK eligibility", SOURCES.eligibility]]} />
    </>
  );
}
