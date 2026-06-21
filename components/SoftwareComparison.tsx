import {
  MTD_TOOLS,
  EDITORIAL_MENTION,
  resolveToolUrl,
  anyAffiliateActive,
} from "@/lib/affiliate";
import { ArrowIcon } from "@/components/icons";

/**
 * MTD-compatible software comparison block — the PRIMARY on-site monetization
 * surface, shown only at the max-intent moment (a confirmed mandation result).
 *
 * - ASA disclosure label UP FRONT, above the block.
 * - Commission-BLIND order (genuine fit, never payout) — see lib/affiliate.ts.
 * - FAIL-CLOSED links: each "Visit" defaults to the plain product URL with zero
 *   tracking until a real affiliate URL is set in the env.
 *
 * Server component — resolves URLs at render time from the deploy env.
 */
export default function SoftwareComparison() {
  const active = anyAffiliateActive();

  return (
    <section className="mtd-soft" aria-labelledby="mtd-soft-h">
      {/* ASA "Ad" / "Affiliate" disclosure — up front, above the block. */}
      <div className="ad-disclosure">
        <span className="ad-tag">Ad</span>
        <p>
          <strong>Affiliate disclosure.</strong>{" "}
          {active
            ? "Some links below are affiliate links — if you sign up we may earn a commission, at no extra cost to you."
            : "These are plain links to each provider — we currently earn nothing from them."}{" "}
          We list these tools in order of genuine fit for a newly-mandated sole
          trader or landlord, <strong>never by what they pay us</strong>. Not a
          recommendation or tax advice.
        </p>
      </div>

      <h3 id="mtd-soft-h" className="mini-h mtd-soft-h">
        MTD-compatible software, when you're ready
      </h3>
      <p className="muted small mtd-soft-sub">
        You don't need to choose today. When you do, these all support Making
        Tax Digital for Income Tax. Always check the latest features and price
        on each provider's own site.
      </p>

      <ul className="soft-cards">
        {MTD_TOOLS.map((tool) => {
          const href = resolveToolUrl(tool);
          return (
            <li key={tool.id} className="soft-card">
              <div className="soft-card-head">
                <span className="soft-name">{tool.name}</span>
                <span className="soft-mtd" aria-hidden="true">
                  MTD-ready
                </span>
              </div>
              <p className="soft-best">
                <span className="soft-best-k">Best for:</span> {tool.bestFor}
              </p>
              <a
                className="soft-visit"
                href={href}
                target="_blank"
                rel="nofollow sponsored noopener"
              >
                Visit {tool.name}
                <ArrowIcon size={15} />
              </a>
            </li>
          );
        })}
      </ul>

      <p className="muted small mtd-soft-foot">{EDITORIAL_MENTION}</p>
    </section>
  );
}
