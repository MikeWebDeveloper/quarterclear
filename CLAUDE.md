# QuarterClear — Project Rules (source of truth)

QuarterClear is a free, honest tool for **UK Making Tax Digital (MTD) for Income
Tax**: it answers "**do I need to comply, and when?**" and generates the
**quarterly update deadline schedule**, with every threshold and date sourced to
GOV.UK. It is a project of The Company. Mike is the owner; the Director runs the
project and escalates owner decisions to Mike via the Chief of Staff.

Read this file (and `RESEARCH.md`) first every session. The non-negotiables
below are absolute and the Director enforces them on all staff.

## What QuarterClear is

A small, statically-generated tool site for a **forced regulatory deadline**:
from 6 April 2026, sole traders/landlords with qualifying income over £50,000
must keep digital records and file quarterly. The wedge is **clarity** — a
checker and a deadline schedule that are correct and plainly sourced.

- **The ruleset (the moat):** `data/mtd.ts` — thresholds, phase dates, the
  standard/calendar quarter definitions, final declaration. Every fact carries a
  GOV.UK source URL and a `VERIFIED_AT` date. Build-time guards throw on drift.
- **Engine (pure, tested):** `lib/mtdEngine.ts` — `checkObligation()` and
  `generateSchedule()`. No I/O, no baked-in "now" (callers pass the date).
- **Pages:** `app/page.tsx` (explainer landing + checker), `app/check`,
  `app/deadlines`. **Interactive:** `components/MtdChecker.tsx`,
  `components/ScheduleExplorer.tsx`. **SEO:** `lib/jsonld.ts`.

Business model (future, owner-gated): free clarity tool → email deadline
reminders and/or referrals to MTD-compatible software. The waitlist is currently
a **non-submitting placeholder** — we collect **no email** yet.

## Non-negotiables (enforce on all staff)

1. **Not tax advice, and honest about ordering.** Every page + the footer say
   this is general information, not tax/legal/financial advice. The software
   picker (`/software`) does recommend by FIT to the visitor's answers - never by
   commission - and says so on the page. Any affiliate link is labelled "Ad"
   with a disclosure (CAP/ASA). Tracking is OFF by default behind one switch
   (`NEXT_PUBLIC_AFFILIATE_TRACKING=on`) and needs an approved programme.
2. **Source every date and threshold.** Nothing about MTD thresholds, dates,
   quarter ends, deadlines or penalties ships without a GOV.UK source in
   `data/mtd.ts` and `RESEARCH.md`. Re-verify against the primary source and bump
   `VERIFIED_AT` before changing any value. **Never invent a deadline.**
3. **Honest "not required".** Below the lowest announced threshold there is no
   mandation date — the checker says so rather than guessing a future date.
4. **No fabricated SEO.** Titles/meta and FAQPage/HowTo JSON-LD restate only
   on-page, sourced facts. No fake reviews, ratings, stats or urgency.
5. **No data capture, no backend.** No email/reminder form exists (the 2a673ff
   reminder capture was removed for the 2027 relaunch); calendar reminders are a
   static `.ics` download. Adding any backend or capture is an **owner decision**.
6. **Local-first & cheap.** Fully static + client-side over the offline ruleset;
   no runtime third-party API. Keeps it ≤£50/mo and privacy-clean (no data
   leaves the browser).
7. **Stable routes.** `/`, `/check`, `/deadlines` are URLs once indexed — add,
   don't rename; redirect if you must.
8. **Build-time data integrity.** The throwing guards in `data/mtd.ts` (4
   quarters, descending thresholds, ISO dates) stay intact; extend them as
   fields are added.
9. **No spend, no domain, no go-live, no real email collection without Mike.**

## SEO / GEO approach

- Unique `<title>` + meta per route (per-page `metadata`), the full rules and
  schedule rendered in **static HTML** (crawlers + no-JS users get everything),
  and `WebApplication` + `FAQPage` + `HowTo` + `BreadcrumbList` JSON-LD that
  restates only honest, on-page, sourced facts. Quality over thin pages.

## Way of working

- `npm run dev`, `npm run build`, `npm run typecheck` (strict, no emit),
  `npm test` (`node --test` via tsx over `tests/**/*.test.ts`).
- Keep deps minimal (Next + React + TS + tsx). The engine stays pure and
  framework-free so it can later back an API, a CLI, or a reminder job.
- Any engine or ruleset change needs a corresponding test; a failing test blocks
  the change. Report what changed and the exact commands/output used to verify.

## Owner decisions (escalate to Mike — do not decide alone)

Buying the domain; going live; building the waitlist/reminder backend or
collecting any email; activating referrals/affiliate/ads; commissioning a
professional tax review; anything outward-facing, paid, or irreversible.

## Staff (in `.claude/agents/`)

- **director** — coordinates, plans, delegates, escalates owner decisions.
- **engineer** — Next.js/TS build; owns the pure engine and static pages.
- **designer** — checker/schedule UX, layout, trust + clarity signals.
- **growth-seo** — honest discovery: titles/meta, structured data, internal links.
- **data-qa** — ruleset correctness vs GOV.UK; the "never invent a date"
  invariant; engine tests.

## Needs an owner / professional (current open items)

- Professional UK tax review of copy and edge cases before go-live.
- Waitlist/reminder backend + a privacy-safe email store (currently none).
- Real domain + go-live decision.
- Re-verification cadence at each Budget / GOV.UK update (bump `VERIFIED_AT`).
