/**
 * MTD-compatible software comparison — the on-site monetization surface.
 *
 * FAIL-CLOSED AFFILIATE (the RefixMath pattern): every "visit" link reads from
 * an env var and DEFAULTS to the plain product URL with ZERO tracking params.
 * Until Mike sets a real affiliate link in the env, the site links straight to
 * the vendor's homepage with nothing appended — so the page is fully compliant
 * and earns nothing until the moment a real affiliate URL is pasted in.
 *
 * COMMISSION-BLIND ORDER. The `order` below is by genuine fit for a freshly-
 * mandated UK sole trader / landlord — NOT by payout. We never reorder by
 * commission. The "best for" note is an honest one-liner per tool.
 *
 * To turn a tool on: set the matching env var (see `env`) to the affiliate URL
 * at deploy time. Leave unset (or blank) and the visitor gets the plain URL.
 *
 * Sourced: research/venture-deep-dives/quarterclear-game-monetization.md
 */

export type MtdTool = {
  /** Stable id (used for keys, env lookup, test assertions). */
  id: string;
  /** Display name. */
  name: string;
  /** Honest one-line "best for…" fit note. Genuine, not marketing. */
  bestFor: string;
  /** The plain product URL — ZERO tracking params. The fail-closed default. */
  plainUrl: string;
  /** Name of the env var that, when set, overrides `plainUrl` with the
   *  affiliate link. Must be NEXT_PUBLIC_* so it is readable in the client. */
  env: string;
};

/**
 * Commission-BLIND order, by genuine fit. (Payouts, for the record, run the
 * other way — ANNA's one-off is the largest — so this ordering deliberately
 * ignores money.) FreeAgent / Coconut are mentioned editorially, unlinked,
 * for neutrality (see `EDITORIAL_MENTION`).
 */
export const MTD_TOOLS: readonly MtdTool[] = [
  {
    id: "xero",
    name: "Xero",
    bestFor:
      "Best all-rounder if you want a full accounting system you'll grow into — strong app, lots of accountants know it.",
    plainUrl: "https://www.xero.com/uk/",
    env: "NEXT_PUBLIC_AFF_XERO",
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    bestFor:
      "Best if you want the most widely-used option with frequent discounts and a large support ecosystem.",
    plainUrl: "https://quickbooks.intuit.com/uk/",
    env: "NEXT_PUBLIC_AFF_QUICKBOOKS",
  },
  {
    id: "anna",
    name: "ANNA",
    bestFor:
      "Best for a simple, low-cost start — markets free MTD Income Tax filing and is built around the quarterly deadlines.",
    plainUrl: "https://anna.money/",
    env: "NEXT_PUBLIC_AFF_ANNA",
  },
  {
    id: "freshbooks",
    name: "FreshBooks",
    bestFor:
      "Best if you mainly invoice clients and want billing + expenses to feel effortless over deep bookkeeping.",
    plainUrl: "https://www.freshbooks.com/en-gb",
    env: "NEXT_PUBLIC_AFF_FRESHBOOKS",
  },
] as const;

/** Tools we mention honestly but do NOT link/monetize — for neutrality. */
export const EDITORIAL_MENTION =
  "Other MTD-compatible names (e.g. FreeAgent, Coconut) exist too — we don't link them here because they don't run a public affiliate, not because they're worse for you.";

/**
 * Resolve the destination URL for a tool. FAIL-CLOSED: returns the env value
 * ONLY if it is a real, non-empty http(s) URL; otherwise returns the plain
 * product URL with zero tracking params. A blank, unset, or junk env value
 * falls through to the plain URL — never a half-built tracking link.
 */
export function resolveToolUrl(
  tool: MtdTool,
  env: Record<string, string | undefined> = process.env,
): string {
  const raw = env[tool.env];
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (/^https?:\/\/\S+$/i.test(trimmed)) return trimmed;
  }
  return tool.plainUrl;
}

/**
 * True when ANY tool has a real affiliate link configured. Used to decide
 * whether the disclosure should say "contains affiliate links" (paid) vs
 * "links are plain, unpaid" — so the label is always honest about the
 * current state.
 */
export function anyAffiliateActive(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return MTD_TOOLS.some((t) => resolveToolUrl(t, env) !== t.plainUrl);
}
