import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate disclosure — how QuarterClear is funded",
  description:
    "Some software links on QuarterClear may earn a commission in future. Links that do will be labelled Ad. Commission never changes the order or what we say.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Affiliate disclosure
      </p>

      <section className="hero">
        <span className="kicker">Disclosure</span>
        <h1>Affiliate disclosure</h1>
        <p className="lead">
          How {SITE.name} may be paid, and what that does and does not change.
        </p>
      </section>

      <section className="section">
        <h2>The short version</h2>
        <ul className="facts plain">
          <li>
            <span>
              Some links to software providers may earn us a commission if you
              sign up. We do not earn commission on any link today.
            </span>
          </li>
          <li>
            <span>
              Any link that can earn a commission will be labelled{" "}
              <strong>Ad</strong>.
            </span>
          </li>
          <li>
            <span>
              Commission never changes how the software list is ordered or what
              we say about a product. The list is ordered by fit to your
              answers; ties are broken alphabetically.
            </span>
          </li>
          <li>
            <span>
              It costs you nothing extra. The price you pay is the provider&rsquo;s
              price.
            </span>
          </li>
        </ul>
      </section>

      <section className="section">
        <h2>What we do not do</h2>
        <p>
          We do not accept payment to rank, praise or leave out a product, and
          we do not describe any product as endorsed or recognised by HMRC
          unless HMRC&rsquo;s own software list says so and we link to it. This
          is general information, not a recommendation or tax advice. Prices
          and plans change, so check the provider&rsquo;s site.
        </p>
      </section>

      <p className="muted small">
        See also <Link href="/privacy">privacy</Link> and{" "}
        <Link href="/methodology">methodology</Link>.
      </p>
    </>
  );
}
