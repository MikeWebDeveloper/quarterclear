import type { Metadata } from "next";
import Link from "next/link";
import { SITE, FOUNDER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy — what QuarterClear does with your data",
  description:
    "QuarterClear asks for no account, email or personal details. The checker and calculators run in your browser. No cookies are set. Plain-English privacy notice.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <p className="crumbs">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Privacy
      </p>

      <section className="hero">
        <span className="kicker">Privacy</span>
        <h1>Privacy</h1>
        <p className="lead">
          {SITE.name} asks for no account, no email address and no personal
          details. This page says what that means in practice.
        </p>
      </section>

      <section className="section">
        <h2>What you type in</h2>
        <p>
          The MTD checker, deadline schedule, joint property calculator and
          software picker run in your browser. Your answers are not sent to us
          and we do not store them.
        </p>
      </section>

      <section className="section">
        <h2>Cookies and local storage</h2>
        <p>
          {SITE.name} sets no cookies. If you use the light/dark switch, your
          choice is saved in your own browser (local storage, key
          &ldquo;qc-theme&rdquo;) so the site remembers it. It stays on your
          device and is never sent to us.
        </p>
      </section>

      <section className="section">
        <h2>Visit statistics</h2>
        <p>
          We may count page views with a privacy-friendly, cookieless analytics
          tool (Umami) on a host we control. It records which pages are viewed,
          not who views them: no cookies, no advertising profile and no
          cross-site tracking. This is switched off until the site launches.
        </p>
      </section>

      <section className="section">
        <h2>Hosting</h2>
        <p>
          The site is hosted on Vercel. Like any web host, it handles your IP
          address and basic request details to deliver pages and keep the
          service secure. Fonts are served from our own site, not from a
          third party.
        </p>
      </section>

      <section className="section">
        <h2>Links to other sites</h2>
        <p>
          We link to GOV.UK and to software providers. Once you leave{" "}
          {SITE.name}, that site&rsquo;s own privacy notice applies. Some
          software links may earn us a commission in future; see{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </p>
      </section>

      <section className="section">
        <h2>Emailing us</h2>
        <p>
          If you email{" "}
          <a href={`mailto:${FOUNDER.email}`}>{FOUNDER.email}</a>, we use your
          message and address only to reply, and delete them when the matter is
          closed. You can ask us to delete them sooner, or complain to the
          Information Commissioner&rsquo;s Office (ico.org.uk).
        </p>
      </section>

      <p className="muted small">
        General information, not tax advice. {SITE.name} is not affiliated with
        HMRC or GOV.UK.
      </p>
    </>
  );
}
