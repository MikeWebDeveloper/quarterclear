import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { jsonLdScript, websiteJsonLd } from "@/lib/jsonld";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
};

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
          dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd()) }}
        />
        <header className="site-header">
          <Link href="/" className="brand">
            {SITE.name}
          </Link>
          <span className="brand-tag">{SITE.tagline}</span>
          <nav className="site-nav">
            <Link href="/check">Check</Link>
            <Link href="/deadlines">Deadlines</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <p>
            <strong>Not tax advice.</strong> {SITE.name} provides general
            information about UK Making Tax Digital for Income Tax, based on
            published GOV.UK guidance. It does not give tax, legal or financial
            advice and does not recommend any course of action. Rules and dates
            can change — always check GOV.UK or a qualified adviser for your
            situation. We do not collect your email or any data.
          </p>
        </footer>
      </body>
    </html>
  );
}
