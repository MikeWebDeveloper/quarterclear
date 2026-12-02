/** Privacy-first analytics seam — env-gated and INERT by default.
 *
 *  Renders the self-hosted Umami beacon ONLY when both NEXT_PUBLIC_UMAMI_HOST and
 *  NEXT_PUBLIC_UMAMI_WEBSITE_ID are set. With the vars unset (dev/CI/preview, and
 *  pre-launch) it renders nothing — no beacon fires, no data leaves the browser.
 *  Umami website-id for quarterclear.co.uk: 2950eea7-8a86-46be-80f3-e86fd6d96988;
 *  host is the public Umami tunnel URL (e.g. https://umami.parkmath.co.uk).
 *
 *  OWNER DECISION — APPROVED 2026-06-27 (Decision #12): Mike approved firing a
 *  privacy-friendly, cookieless Umami pageview at launch. This is a deliberate,
 *  approved change to CLAUDE.md rule 6's "no data leaves the browser" posture.
 *  Activation is still a one-step ENV flip at launch (no code change): set
 *    NEXT_PUBLIC_UMAMI_HOST=https://stats.quarterclear.co.uk   (first-party host)
 *    NEXT_PUBLIC_UMAMI_WEBSITE_ID=2950eea7-8a86-46be-80f3-e86fd6d96988
 *  in Vercel Production at go-live (see .env.example). Until then it stays inert. */
export function SiteAnalytics() {
  const umamiHost = (process.env.NEXT_PUBLIC_UMAMI_HOST || "").replace(/\/+$/, "");
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!umamiHost || !umamiWebsiteId) return null;
  return <script defer src={`${umamiHost}/script.js`} data-website-id={umamiWebsiteId} />;
}
