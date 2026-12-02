import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { SITE, INDEXABLE } from "@/lib/site";
import { jsonLdScript, websiteJsonLd, organizationJsonLd } from "@/lib/jsonld";
import ThemeToggle from "@/components/ThemeToggle";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import "./globals.css";

/* ---- Type system (bespoke, distinctive — no Inter, no system stack) ----
 * Fraunces: an editorial "old-style" display serif with optical sizing — gives
 *   QuarterClear an almanac/broadsheet authority that reads as trustworthy,
 *   not corporate-template.
 * Geist: clean, modern, neutral body — high legibility for dense tax copy.
 * Geist Mono: tabular figures for every threshold, date and deadline. */
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-num",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "/" },
  // Previews and local builds are never indexable; only a Vercel production build is.
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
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
 *  a calm "quarterly cycle / made clear" glyph. Distinct from any HMRC mark.
 *  Recoloured to the new brand via currentColor + accent CSS vars. */
function BrandMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-hidden="true"
      className="brand-glyph"
    >
      <circle cx="16" cy="16" r="14" className="bg-fill" />
      <path d="M16 16 L16 2 A14 14 0 0 1 30 16 Z" className="bg-accent" />
      <circle cx="16" cy="16" r="14" className="bg-stroke" strokeWidth="2" fill="none" />
      <path d="M16 2 V30 M2 16 H30" className="bg-stroke" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="3" className="bg-center" strokeWidth="1.5" />
    </svg>
  );
}

/** Inline, render-blocking theme bootstrap — sets data-theme before paint so
 *  there is no flash of the wrong theme. Respects saved choice, else system. */
const themeScript = `(function(){try{var t=localStorage.getItem('qc-theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme', t|| (m?'dark':'light'));}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd()) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="page-grain" aria-hidden="true" />
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
              <span className="brand-mark" aria-hidden="true">
                <BrandMark />
              </span>
              <span className="brand-word">{SITE.name}</span>
            </Link>
            <nav className="site-nav" aria-label="Primary">
              <Link href="/deadlines">Deadlines</Link>
              <Link href="/software">Software</Link>
              <Link href="/mtd-for-landlords">Landlords</Link>
              <Link href="/about">About</Link>
              <ThemeToggle />
              <Link href="/check" className="nav-cta">
                <span className="nav-cta-full">Check eligibility</span>
                <span className="nav-cta-short">Check</span>
              </Link>
            </nav>
          </div>
        </header>
        <main id="main" className="container">
          {children}
        </main>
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
                financial advice. Our software list is ordered by fit to your
                answers, never by commission; any affiliate link is marked Ad.
                Rules and dates can change — always check GOV.UK or a qualified
                adviser for your situation. We do not collect your email or any
                data.
              </div>
              <p className="footer-meta">
                A project of The Company. Not affiliated with HMRC or GOV.UK.
              </p>
            </div>
            <nav className="footer-links" aria-label="Footer">
              <span className="footer-links-h">Explore</span>
              <Link href="/">Home</Link>
              <Link href="/check">Check if you need MTD</Link>
              <Link href="/deadlines">Quarterly deadlines</Link>
              <Link href="/mtd-april-2027">MTD in April 2027 (£30,000)</Link>
              <Link href="/mtd-for-landlords">MTD for landlords</Link>
              <Link href="/mtd-for-cis-subcontractors">MTD for CIS subcontractors</Link>
              <Link href="/joint-property-calculator">Joint property calculator</Link>
              <Link href="/software">Which MTD software?</Link>
              <Link href="/methodology">Methodology &amp; sources</Link>
              <Link href="/about">About &amp; contact</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
              <a
                href="https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax"
                rel="nofollow noopener"
              >
                GOV.UK guidance ↗
              </a>
            </nav>
          </div>
        </footer>
        {/* Env-gated Umami beacon — inert until NEXT_PUBLIC_UMAMI_* are set at launch.
            Owner APPROVED activation 2026-06-27 (Decision #12): fire first-party Umami
            at launch via first-party host stats.quarterclear.co.uk (see .env.example). */}
        <SiteAnalytics />
      </body>
    </html>
  );
}
