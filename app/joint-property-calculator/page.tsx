import type { Metadata } from "next";
import JointCalculator from "@/components/JointCalculator";
import { PageHead, PageFoot } from "@/components/Page";
import { SOURCES } from "@/data/mtd";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Joint property MTD calculator: am I in scope from April 2027 or 2028?",
  description:
    "Enter the rent from a jointly owned property and your share to see, indicatively, whether you pass the £30,000 (April 2027) or £20,000 (April 2028) MTD test. Nothing is stored or sent. Not tax advice.",
  alternates: { canonical: "/joint-property-calculator" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd([{ name: "Home", url: "/" }, { name: "Joint property calculator", url: "/joint-property-calculator" }])) }} />
      <PageHead
        crumb="Joint property calculator"
        kicker="Calculator"
        title="Joint property: am I in scope for MTD?"
        lead="Making Tax Digital is tested per person. For jointly owned property only your share of the rent counts."
      />
      <section className="section">
        <JointCalculator />
      </section>
      <section className="section">
        <h2>How the test works</h2>
        <ul>
          <li>Qualifying income is your gross self-employment turnover plus gross property income, before expenses.</li>
          <li>For jointly owned property only your share counts.</li>
          <li>You are in scope for a phase when your figure is over its threshold: £50,000 from 6 April 2026, £30,000 from 6 April 2027, £20,000 from 6 April 2028.</li>
          <li>Example: £36,000 of rent split 50/50 is £18,000 each. That is not over £30,000 or £20,000, so neither owner is in scope on the rent alone.</li>
          <li>Your share of profit as an individual partner in a partnership does not count.</li>
        </ul>
        <p className="muted small">
          See also <a href="/mtd-for-landlords">MTD for landlords</a>. Source:{" "}
          <a href={SOURCES.qualifyingIncome} rel="nofollow noopener">GOV.UK: work out your qualifying income</a>.
        </p>
      </section>
      <PageFoot sources={[["GOV.UK qualifying income", SOURCES.qualifyingIncome], ["GOV.UK eligibility", SOURCES.eligibility]]} />
    </>
  );
}
