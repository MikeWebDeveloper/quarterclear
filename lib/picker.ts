// "Which MTD software?" picker: PURE ranking over dated, vendor-sourced facts.
// ORDER = fit to the visitor's answers. Commission is never an input (this file
// does not import lib/affiliate.ts). Ties break alphabetically by name.
//
// Every fact carries a `source` URL and `checked` date (FACTS_CHECKED). Where a
// vendor page could not be read on that date the fact is marked `unverified`
// and is NEVER used to score or filter; the card says so.

export const FACTS_CHECKED = "2026-12-02";

export type Needs = "self-employment" | "property" | "both";
export type PropertyCount = "none" | "one" | "few" | "many"; // 0 / 1 / 2-4 / 5+
export type Bank = "natwest-group" | "other";
export type Budget = "free" | "low" | "any";
export type Style = "simple" | "spreadsheet" | "full";

export interface PickerAnswers {
  needs: Needs;
  properties: PropertyCount;
  bank: Bank;
  budget: Budget;
  style: Style;
}

export interface Vendor {
  id: string;
  name: string;
  se: boolean | "unverified";
  property: boolean | "unverified";
  /** Verified permanent free plan covering what the visitor needs. */
  freeSe?: boolean;
  freeProperty?: boolean;
  /** Free for customers of NatWest Group banks (verified offer); applies when the visitor banks there. */
  freeWithNatwestGroup?: boolean;
  /** Maximum properties/tenancies a verified (paid or free) entry plan supports; undefined = not stated. */
  entryPlanTenancyLimit?: number;
  /** Rough entry paid price per month, GBP ex VAT, verified; undefined if not verified. */
  entryPricePm?: number;
  /** "full accounting" style product (bank feeds etc. beyond simple records). */
  fullAccounting: boolean;
  /** Dated, sourced notes shown on the card. */
  notes: string[];
  unverifiedNotes?: string[];
  source: string;
}

export const VENDORS: readonly Vendor[] = [
  {
    id: "clearbooks",
    name: "Clear Books",
    se: true,
    property: true,
    freeSe: true,
    freeProperty: true,
    entryPlanTenancyLimit: undefined,
    entryPricePm: 5,
    fullAccounting: false,
    notes: [
      "VAT registered? The free Sole Trader plan is only for sole traders who are NOT VAT registered. Clear Books' own plan finder points VAT-registered sole traders to Sole Trader Plus at £15 a month (prices shown ex VAT).",
      "Sole Trader Free (not VAT registered): MTD Income Tax quarterly updates and year-end filing, CIS subcontractor support, no transaction limits; no bank feeds or invoicing on the free plan.",
      "Property Free: one property or grouped properties, MTD quarterly updates and year-end filing; no bank feeds, no per-property profit tracking across several properties.",
      "Paid entry plans (Sole Trader, Property) are listed at £5 a month ex VAT.",
    ],
    source: "https://www.clearbooks.co.uk/pricing",
  },
  {
    id: "landlordvision",
    name: "Landlord Vision",
    se: false,
    property: true,
    entryPlanTenancyLimit: 4,
    // Undiscounted page price; the £7.99 is a promotional 60%-off-for-2-years price, so it is
    // deliberately NOT counted as an entry plan at or under £10 for the low-budget answer.
    entryPricePm: 19.97,
    fullAccounting: false,
    notes: [
      "Landlord-only. Page says every plan includes full MTD functionality; two-week free trial; no permanent free plan listed.",
      "Starter plan (up to 4 tenancies): £7.99 a month on the 60%-off offer for 2 years (the page also shows £19.97; checked 2 December 2026), so confirm the price you will actually pay. Larger plans allow 10, 15 or 25 tenancies.",
      "Joint ownership is not addressed on the pricing page - ask them before relying on it.",
    ],
    source: "https://landlordvision.co.uk/pricing.html",
  },
  {
    id: "xero",
    name: "Xero",
    se: true,
    property: true,
    entryPricePm: 18,
    fullAccounting: true,
    notes: [
      "All four UK plans list \"MTD for Income Tax ready\". No permanent free plan; one month free trial.",
      "Lowest plan (Ignite) is £18 a month ex VAT after an introductory discount for new customers (the discount is time-limited and Xero can change it); limits include 20 invoices and 10 bills a month.",
      "A full accounting system, not a landlord-specific product.",
    ],
    source: "https://www.xero.com/uk/pricing-plans/",
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    se: true,
    property: true,
    fullAccounting: true,
    notes: [
      "Sole Trader Plus, Simple Start, Essentials and Plus list \"MTD for Income Tax ready\". 30-day free trial; no permanent free plan.",
    ],
    unverifiedNotes: [
      "Plan prices did not load when we checked, so we give no price. Check the current price on the QuickBooks site.",
    ],
    source: "https://quickbooks.intuit.com/uk/pricing/",
  },
  {
    id: "freeagent",
    name: "FreeAgent",
    se: true,
    property: true,
    freeWithNatwestGroup: true,
    fullAccounting: true,
    notes: [
      "Free if you hold a business current account with NatWest, Royal Bank of Scotland or Ulster Bank (while you keep the account), or Mettle by NatWest (at least one transaction a month). One free account per bank account; optional add-ons may be chargeable (FreeAgent, checked 2 December 2026).",
      "Banking elsewhere: FreeAgent lists a 30-day free trial then 50% off your first six months; we have not verified the ongoing price.",
      "FreeAgent says you need a separate account for each income stream, so self-employment plus property means two accounts. It says it is on HMRC's list for MTD for Income Tax: check it there.",
    ],
    source: "https://www.freeagent.com/pricing/free-accounting-software/",
  },
  {
    id: "sage",
    name: "Sage",
    se: "unverified",
    property: "unverified",
    fullAccounting: true,
    notes: [],
    unverifiedNotes: [
      "Sage's site blocked our check on 2 December 2026, so we do not state its price, free-tier limits or MTD for Income Tax coverage. Check it directly.",
    ],
    source: "https://www.sage.com/en-gb/",
  },
];

export interface Ranked {
  vendor: Vendor;
  score: number;
  reasons: string[];
  /** Why a product is shown with a caution (e.g. only a trial, outside entry-plan limit). */
  cautions: string[];
  /** True when facts needed to rank it were not verified. */
  unverified: boolean;
}

const PROP_MAX: Record<PropertyCount, number> = { none: 0, one: 1, few: 4, many: 99 };

/** Rank every vendor that can serve the answers. Never reads commission. */
export function rankVendors(a: PickerAnswers): Ranked[] {
  const needSe = a.needs !== "property";
  const needProp = a.needs !== "self-employment";
  const out: Ranked[] = [];

  for (const v of VENDORS) {
    const reasons: string[] = [];
    const cautions: string[] = [];
    let score = 0;
    const unverified = v.se === "unverified" || v.property === "unverified";

    // Hard filters on VERIFIED facts only.
    if (needSe && v.se === false) continue;
    if (needProp && v.property === false) continue;

    if (unverified) {
      // Cannot be scored: shown last with its caveat.
      out.push({ vendor: v, score: -1, reasons: [], cautions: v.unverifiedNotes ?? [], unverified: true });
      continue;
    }

    // Budget.
    const natwestFree = !!v.freeWithNatwestGroup && a.bank === "natwest-group";
    const freeCovers = natwestFree || ((!needSe || !!v.freeSe) && (!needProp || !!v.freeProperty));
    if (a.budget === "free") {
      if (!freeCovers) continue; // only permanent free plans fit "free only"
      score += 30;
      reasons.push(natwestFree ? "Free with your NatWest Group business account." : "Has a permanent free plan covering what you do.");
    } else if (a.budget === "low") {
      if (freeCovers) {
        score += 25;
        reasons.push(natwestFree ? "Free with your NatWest Group business account." : "Free plan covers what you do.");
      } else if (v.entryPricePm !== undefined && v.entryPricePm <= 10) {
        score += 20;
        reasons.push(`Entry plan listed at £${v.entryPricePm} a month (ex VAT).`);
      } else if (v.entryPricePm !== undefined) {
        score += 5;
        cautions.push(`Cheapest plan we verified is £${v.entryPricePm} a month (ex VAT).`);
      } else {
        cautions.push("We could not verify a price.");
      }
    } else {
      // Budget no object: neutral, free is still a plus for fit.
      if (freeCovers) score += 5;
    }

    // Property count.
    const needed = PROP_MAX[a.properties];
    if (needProp && needed > 0) {
      if (v.id === "clearbooks") {
        if (needed <= 1) {
          score += 15;
          reasons.push("Free property plan covers one property.");
        } else {
          score += 6;
          cautions.push("Free property plan is for one property (or grouped); tracking profit per property across several needs a paid plan.");
        }
      } else if (v.entryPlanTenancyLimit !== undefined) {
        if (needed <= v.entryPlanTenancyLimit) {
          score += 12;
          reasons.push(`Entry plan allows up to ${v.entryPlanTenancyLimit} tenancies.`);
        } else {
          score += 6;
          cautions.push(`Entry plan allows ${v.entryPlanTenancyLimit} tenancies; larger plans cost more.`);
        }
      } else {
        score += 8;
      }
      if (v.id === "landlordvision") {
        score += 6;
        reasons.push("Built for landlords.");
      }
    }

    // Bookkeeping style.
    if (a.style === "full") {
      if (v.fullAccounting) {
        score += 12;
        reasons.push("A full accounting product.");
      } else cautions.push("Simple records only, not a full accounting system.");
    } else if (a.style === "simple") {
      if (!v.fullAccounting) {
        score += 10;
        reasons.push("Built around simple records and MTD filing.");
      }
    } else {
      // Spreadsheet: bridging tools are not in this list; say so.
      cautions.push("You said you use a spreadsheet: these are not bridging tools. Use HMRC's finder to look for bridging software.");
    }

    if (v.id === "freeagent" && a.needs === "both") cautions.push("Self-employment and property need two separate FreeAgent accounts.");

    out.push({ vendor: v, score, reasons, cautions, unverified: false });
  }

  return out.sort((x, y) => y.score - x.score || x.vendor.name.localeCompare(y.vendor.name));
}
