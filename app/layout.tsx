import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { jsonLdScript, websiteJsonLd, organizationJsonLd } from "@/lib/jsonld";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
};

/** QuarterClear mark: a ring divided into four quarters, the first filled —
 *  a calm "quarterly cycle / made clear" glyph. Distinct from any HMRC mark. */
function BrandMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" fill="#eef3f9" />
      <path d="M16 16 L16 2 A14 14 0 0 1 30 16 Z" fill="#0f7d74" />
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke="#1f3a5f"
        strokeWidth="2"
        fill="none"
      />
      <path d="M16 2 V30 M2 16 H30" stroke="#1f3a5f" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill="#fbfcfd" stroke="#1f3a5f" strokeWidth="1.5" />
    </svg>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd()) }}
        />
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
              <span className="brand-mark" aria-hidden="true">
                <BrandMark />
              </span>
              {SITE.name}
            </Link>
            <span className="brand-tag">{SITE.tagline}</span>
            <nav className="site-nav" aria-label="Primary">
              <Link href="/check" className="nav-cta">
                Check
              </Link>
              <Link href="/deadlines">Deadlines</Link>
              <Link href="/methodology">Methodology</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <div>
              <span className="footer-brand">
                <span className="brand-mark" aria-hidden="true">
                  <BrandMark />
                </span>
                {SITE.name}
              </span>
              <div className="footer-caveat">
                <strong>Not tax advice.</strong> {SITE.name} provides general
                information about UK Making Tax Digital for Income Tax, based on
                published GOV.UK guidance. It does not give tax, legal or
                financial advice and does not recommend any course of action.
                Rules and dates can change — always check GOV.UK or a qualified
                adviser for your situation. We do not collect your email or any
                data.
              </div>
              <p className="footer-meta">
                A project of The Company. Not affiliated with HMRC or GOV.UK.
              </p>
            </div>
            <nav className="footer-links" aria-label="Footer">
              <Link href="/">Home</Link>
              <Link href="/check">Check if you need MTD</Link>
              <Link href="/deadlines">Quarterly deadlines</Link>
              <Link href="/methodology">Methodology &amp; sources</Link>
              <Link href="/about">About &amp; contact</Link>
              <a
                href="https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax"
                rel="nofollow noopener"
              >
                GOV.UK guidance
              </a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
