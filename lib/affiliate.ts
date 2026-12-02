/**
 * MTD software links - FAIL-CLOSED affiliate layer.
 *
 * HOW THE LIST IS ORDERED (the honest statement, shown on the page): by FIT to
 * the answers the visitor gives (lib/picker.ts), never by commission. Where
 * the visitor's answers tie, order is fixed and alphabetical by name. We may
 * earn a commission if tracking is switched on AND the visitor signs up via an
 * "Ad"-labelled link; that does not change the order or what we say.
 *
 * SINGLE CONFIG SWITCH: `NEXT_PUBLIC_AFFILIATE_TRACKING=on` turns tracking on.
 * Default (unset / anything else) = OFF: every link is the plain vendor URL
 * with zero tracking parameters. Even when ON, a tool only gets its tracked link
 * if its own env var holds a real http(s) URL. No programme is joined yet:
 * all `*_AFF_*` env vars are unset.
 */

export type MtdTool = {
  id: string;
  name: string;
  /** Plain product URL, ZERO tracking params. */
  plainUrl: string;
  /** Env var holding the affiliate URL once Mike is approved to a programme. */
  env: string;
};

// Alphabetical by name: the config list itself carries no ranking.
export const MTD_TOOLS: readonly MtdTool[] = [
  { id: "clearbooks", name: "Clear Books", plainUrl: "https://www.clearbooks.co.uk/", env: "NEXT_PUBLIC_AFF_CLEARBOOKS" },
  { id: "freeagent", name: "FreeAgent", plainUrl: "https://www.freeagent.com/", env: "NEXT_PUBLIC_AFF_FREEAGENT" },
  { id: "landlordvision", name: "Landlord Vision", plainUrl: "https://landlordvision.co.uk/", env: "NEXT_PUBLIC_AFF_LANDLORDVISION" },
  { id: "quickbooks", name: "QuickBooks", plainUrl: "https://quickbooks.intuit.com/uk/", env: "NEXT_PUBLIC_AFF_QUICKBOOKS" },
  { id: "sage", name: "Sage", plainUrl: "https://www.sage.com/en-gb/", env: "NEXT_PUBLIC_AFF_SAGE" },
  { id: "xero", name: "Xero", plainUrl: "https://www.xero.com/uk/", env: "NEXT_PUBLIC_AFF_XERO" },
] as const;

type Env = Record<string, string | undefined>;

/** True only when the single switch is exactly "on". */
export function trackingEnabled(env: Env = process.env): boolean {
  return (env.NEXT_PUBLIC_AFFILIATE_TRACKING || "").trim().toLowerCase() === "on";
}

function realUrl(raw: string | undefined): string | null {
  if (typeof raw !== "string") return null;
  const t = raw.trim();
  return /^https?:\/\/\S+$/i.test(t) ? t : null;
}

/** Destination for a tool. Switch OFF, env blank or junk -> plain URL. */
export function resolveToolUrl(tool: MtdTool, env: Env = process.env): string {
  if (!trackingEnabled(env)) return tool.plainUrl;
  return realUrl(env[tool.env]) ?? tool.plainUrl;
}

/** True when this tool's link is a tracked (affiliate) link, i.e. needs the "Ad" label. */
export function isAffiliateLink(tool: MtdTool, env: Env = process.env): boolean {
  return resolveToolUrl(tool, env) !== tool.plainUrl;
}

export function anyAffiliateActive(env: Env = process.env): boolean {
  return MTD_TOOLS.some((t) => isAffiliateLink(t, env));
}
