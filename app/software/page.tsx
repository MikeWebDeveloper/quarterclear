import type { Metadata } from "next";
import SoftwarePicker, { type LinkMap } from "@/components/SoftwarePicker";
import { PageHead, PageFoot } from "@/components/Page";
import { MTD_TOOLS, resolveToolUrl, isAffiliateLink, anyAffiliateActive } from "@/lib/affiliate";
import { SOURCES } from "@/data/mtd";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Which MTD for Income Tax software? A 5-question picker",
  description:
    "Answer five questions to see MTD for Income Tax software that fits a sole trader or landlord, with dated free-plan notes. Ordered by fit, not by commission. Not tax advice.",
  alternates: { canonical: "/software" },
};

export default function SoftwarePage() {
  // Resolved on the server: env vars are not dynamically readable in the client.
  const links: LinkMap = Object.fromEntries(
    MTD_TOOLS.map((t) => [t.id, { href: resolveToolUrl(t), ad: isAffiliateLink(t) }]),
  );
  const active = anyAffiliateActive();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd([{ name: "Home", url: "/" }, { name: "Software picker", url: "/software" }])) }} />
      <PageHead
        crumb="Software picker"
        kicker="Software picker"
        title="Which MTD for Income Tax software fits you?"
        lead="Five questions. We show the options we could verify that fit your answers, best fit first."
      />
      <div className="ad-disclosure">
        {active && <span className="ad-tag">Ad</span>}
        <p>
          <strong>How this list is ordered.</strong> By how well each product fits
          your answers, then alphabetically. Never by what a vendor pays us.{" "}
          {active
            ? "Links marked Ad are affiliate links: we may earn a commission if you sign up, at no extra cost to you. Unmarked links are plain."
            : "We have not joined any affiliate programme, so every link here is a plain link and we earn nothing from it. If that changes, affiliate links will be marked Ad."}{" "}
          This is general information, not a recommendation or tax advice. The
          list is not exhaustive: HMRC&rsquo;s own{" "}
          <a href={SOURCES.findSoftware} rel="nofollow noopener">software finder</a>{" "}
          lists the products that have been through HMRC&rsquo;s recognition process. Check any product we show is on it before you pay.
        </p>
      </div>
      <section className="section">
        <SoftwarePicker links={links} />
      </section>
      <section className="section">
        <h2>What to check before you pay</h2>
        <ul>
          <li>The product supports all your income sources, sends quarterly updates and submits your tax return.</li>
          <li>It works with your update periods (standard or calendar).</li>
          <li>Free products may have usage limits such as transaction caps.</li>
          <li>Bridging software can connect a spreadsheet; only one product can be used for each separate submission to HMRC.</li>
        </ul>
        <p className="muted small">All from GOV.UK&rsquo;s{" "}
          <a href={SOURCES.chooseSoftware} rel="nofollow noopener">choose the right software</a> guidance. HMRC does not recommend any product.</p>
      </section>
      <PageFoot sources={[["GOV.UK choose the right software", SOURCES.chooseSoftware], ["HMRC software finder", SOURCES.findSoftware]]} />
    </>
  );
}
