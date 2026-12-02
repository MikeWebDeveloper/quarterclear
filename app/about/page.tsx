import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, FOUNDER } from "@/lib/site";
import { SOURCES, VERIFIED_AT } from "@/data/mtd";
import { formatLongDate } from "@/lib/mtdEngine";
import {
  founderJsonLd,
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "About QuarterClear — who's behind it",
  description:
    "QuarterClear is built and maintained by Mike, a developer and its founder, to make the UK's Making Tax Digital rules and quarterly deadlines clear and current. Every threshold and date is taken from official GOV.UK rules and date-stamped. Not tax advice.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(founderJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "About", url: "/about" },
            ]),
          ),
        }}
      />

      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> About
      </p>

      <section className="hero">
        <span className="kicker">About</span>
        <h1>Who&apos;s behind QuarterClear</h1>
        <p className="lead">
          QuarterClear is a real project with a real person behind it — not a
          faceless content site.
        </p>
      </section>

      <section className="section author-card">
        <Image
          src={FOUNDER.photo}
          alt={`${FOUNDER.name}, founder of QuarterClear`}
          width={96}
          height={96}
          className="author-photo"
          priority
        />
        <div>
          <h2 className="author-name">{FOUNDER.name}</h2>
          <p className="author-role">Founder &amp; maintainer</p>
          <p>{FOUNDER.bio}</p>
          <p className="author-contact">
            Questions or a correction to a sourced figure?{" "}
            <a href={`mailto:${FOUNDER.email}`}>{FOUNDER.email}</a>
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Why this exists</h2>
        <p>
          From <strong>6 April 2026</strong>, many UK sole traders and landlords
          must keep digital records and send HMRC quarterly updates under Making
          Tax Digital for Income Tax. The rules — who&apos;s in, from when, and
          which deadlines apply — are scattered across GOV.UK guidance and policy
          papers. QuarterClear pulls the thresholds, start dates and quarterly
          deadlines into one clear checker and schedule, with every figure
          sourced to GOV.UK and date-stamped.
        </p>
      </section>

      <section className="section">
        <h2>The honesty rules we hold ourselves to</h2>
        <ul className="facts plain">
          <li>
            <span>
              Every threshold and date comes from official{" "}
              <a href={SOURCES.eligibility} rel="nofollow noopener">
                GOV.UK
              </a>{" "}
              rules — we never invent or estimate a deadline.
            </span>
          </li>
          <li>
            <span>
              Each figure is date-stamped with when we last checked it against
              GOV.UK (currently{" "}
              <time dateTime={VERIFIED_AT}>{formatLongDate(VERIFIED_AT)}</time>).
            </span>
          </li>
          <li>
            <span>
              This is general information, <strong>not tax advice</strong>. Our
              software list is ordered by fit to your answers, never by
              commission, and any affiliate link is marked Ad.
            </span>
          </li>
          <li>
            <span>
              We collect no email and no data leaves your browser — the tool runs
              entirely client-side.
            </span>
          </li>
        </ul>
        <p className="muted small">
          See <Link href="/methodology">our methodology</Link> for exactly where
          each figure comes from and how we calculate the schedule.
        </p>
      </section>

      <section className="section">
        <h2>Independence</h2>
        <p>
          {SITE.name} is an independent project of The Company. It is{" "}
          <strong>not affiliated with, or endorsed by, HMRC or GOV.UK</strong>.
          Rules and dates can change — always verify your own situation on GOV.UK
          or with a qualified tax adviser before you rely on them.
        </p>
      </section>

      <p className="source">
        Sources:{" "}
        <a href={SOURCES.eligibility} rel="nofollow noopener">
          eligibility &amp; thresholds
        </a>
        ,{" "}
        <a href={SOURCES.quarterlyUpdates} rel="nofollow noopener">
          quarterly updates
        </a>{" "}
        (GOV.UK). {SITE.name} restates these; it is not affiliated with HMRC.
      </p>
    </>
  );
}
