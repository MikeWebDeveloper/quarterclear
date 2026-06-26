/** Privacy-first analytics seam — env-gated and INERT by default.
 *
 *  Renders the self-hosted Umami beacon ONLY when both NEXT_PUBLIC_UMAMI_HOST and
 *  NEXT_PUBLIC_UMAMI_WEBSITE_ID are set. With the vars unset (dev/CI/preview, and
 *  pre-launch) it renders nothing — no beacon fires, no data leaves the browser.
 *  Umami website-id for quarterclear.co.uk: 2950eea7-8a86-46be-80f3-e86fd6d96988;
 *  host is the public Umami tunnel URL (e.g. https://umami.parkmath.co.uk).
 *
 *  ⚠️ OWNER DECISION TO ACTIVATE: QuarterClear's non-negotiables (CLAUDE.md rule 6)
 *  state "no runtime third-party API … no data leaves the browser". Enabling this
 *  beacon (by setting the two env vars at launch) sends a privacy-friendly,
 *  cookieless pageview to our self-hosted Umami — a deliberate change to that
 *  posture. Leave it OFF unless Mike decides analytics is wanted here. The seam is
 *  pre-wired so the choice is a one-step env flip, not a code change. */
export function SiteAnalytics() {
  const umamiHost = (process.env.NEXT_PUBLIC_UMAMI_HOST || "").replace(/\/+$/, "");
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!umamiHost || !umamiWebsiteId) return null;
  return <script defer src={`${umamiHost}/script.js`} data-website-id={umamiWebsiteId} />;
}
