# QuarterClear — Go-to-Market & Launch Plan

Owner: Head of Marketing (with growth-seo). Source of truth: `CLAUDE.md`,
`RESEARCH.md`. This is **tax-adjacent** — every claim below stays within the
project's honesty/compliance posture: **general information, not tax advice; we
never steer toward a product or course of action; we are not affiliated with
HMRC.** No fabricated traction, no fearmongering, no false urgency.

**Status: planning only.** Nothing here is published, sent, or paid for.
Outward-facing and paid items are flagged **[OWNER-GATED]** and wait for Mike.

---

## 1. One-line positioning

**QuarterClear tells UK sole traders and landlords, in plain English, whether
the new Making Tax Digital for Income Tax rules apply to them and exactly when
their quarterly deadlines fall — free, and sourced to GOV.UK.**

Shorter, for headers: **"Making Tax Digital for Income Tax, made clear."**

What we are *not* (kept honest):
- Not tax advice and not a recommendation engine — we restate published guidance.
- Not HMRC and not HMRC-affiliated.
- Not MTD-compatible software — we don't file anything; we tell you *if* and
  *when* you must, and point to GOV.UK.

## 2. ICP (who we serve)

**Primary — people pulled into MTD for the April 2026 wave:**
- **Sole traders** with gross self-employment income **over £50,000** (turnover
  before expenses), registered for Self Assessment.
- **Landlords** with gross property income — alone or combined with
  self-employment — **over £50,000**.
- Shared trait: aware "something is changing" but unclear *whether it applies to
  them* and *what the dates are*. High intent, time-boxed, anxious about getting
  it wrong. Our job is to **remove confusion**, not add pressure.

**Secondary — the professional advisers around them:**
- **Accountants & bookkeepers** who field "does this affect me?" from clients and
  want a clear, correct, plainly-sourced page to share. They are a distribution
  multiplier (one accountant → many clients) and a credibility signal.

**Later phases (same product, wider audience):** the £30k (April 2027) and £20k
(April 2028) cohorts. The site already covers them; messaging can widen over time
without changing the tool.

**Explicitly out of scope in messaging:** anyone below the lowest announced
threshold. We say "not required" honestly and never imply universal mandation.

## 3. The hook: a real, dated deadline — used responsibly

The growth engine is that MTD is a **forced, dated, high-intent** event: from
**6 April 2026**, qualifying income **over £50,000** is mandated (then £30k from
April 2027, £20k from April 2028). Demand is genuine, urgent, and time-boxed.

**How we use it (responsibly):**
- State the date and threshold plainly and let the facts carry the weight.
- Frame as **clarity and preparation**, not fear: "find out if this applies to
  you, and when your deadlines are."
- Provide real context that *reduces* panic — e.g. quarterly updates are
  cumulative summaries, **not** tax returns, and there are **no late-submission
  penalty points for quarterly updates in the first (2026–27) year**
  (`RESEARCH.md`). Calm, correct framing is itself a differentiator.

**What we never do:** countdown-to-panic language, "act now or get fined,"
invented penalties, implied universal mandation, or any "trusted by / thousands
use" claim we can't substantiate. No fabricated urgency — the real deadline is
enough.

## 4. Best organic channels (≤£50/mo, in priority order)

The audience is already gathering to ask exactly the question we answer. Win by
being the **clearest, most correct, plainly-sourced** answer — not by volume.

### Channel 1 — Search & answer engines (owned by growth-seo; the backbone)
The forced deadline mints high-intent queries: *"do I need MTD for Income Tax?"*,
*"MTD income tax quarterly deadlines 2026"*, *"making tax digital £50,000
landlord"*. Cost: ~£0 (organic). **growth-seo owns** titles/meta, static-HTML
rendering, internal linking, and honest `WebApplication`/`FAQPage`/`HowTo`/
`BreadcrumbList` JSON-LD so engines can cite us. Marketing's job: feed the real
questions and segment language; keep every asserted fact sourced.

### Channel 2 — Landlord, contractor & accountant communities (earned, not spammed)
Where the ICP already discusses MTD: landlord forums/associations, contractor &
freelancer communities, and accounting/bookkeeping circles. **Approach:** show up
as a genuinely useful, free, correct reference when someone asks "does this apply
to me / when are the deadlines?" — link the relevant page, disclose plainly that
we built it and it's free/not affiliated with HMRC. Cost: ~£0. **[OWNER-GATED:
any actual posting, account creation, or outreach — drafts only until Mike.]**
Rule: contribute value, never astroturf; no fake personas, no fabricated praise.

### Channel 3 — The deadline schedule as a shareable, plus an accountant-shareable explainer
Our generated **per-year quarterly deadline schedule** (5 Jul / 5 Oct / 5 Jan /
5 Apr period ends; updates due 7 Aug / 7 Nov / 7 Feb / 7 May) is inherently
useful and link-worthy — a clean "here are your MTD dates" reference an
accountant can send a client. **Approach:** make the schedule page genuinely the
best free version of that reference (designer + growth-seo), so it earns links
and shares on its own merit. Optional honest visual asset (e.g. a plain,
non-alarmist deadline calendar) via the designer. Cost: ~£0–£50/mo.

> Note on the "countdown": a quiet, factual "next deadline" indicator is fine as
> a *utility*. It must stay informational — no pressure, no manufactured
> urgency. Any countdown styling/copy gets reviewed against the no-fearmongering
> rule before it ships.

**Deliberately deferred (need Mike / budget):** paid ads, sponsorships,
influencer/affiliate, and email/newsletter (no email collection or backend yet).

## 5. Launch checklist

Legend: **[no-gate]** = planning/setup we can do now; **[OWNER-GATED]** = waits
for Mike (outward, paid, irreversible, or needs the tax review).

### A. Foundations (now)
- [no-gate] Lock positioning + one-liner (this doc).
- [no-gate] Finalize ICP/segment language and the real questions per segment.
- [no-gate] Confirm every marketing-asserted date/threshold traces to
  `data/mtd.ts` / `RESEARCH.md` (with data-qa).
- [no-gate] Draft channel briefs (search, communities, shareable schedule).
- [no-gate] Draft the first-30-days content angles (section 6) — outlines only.
- [no-gate] Pre-write the "who we are / not HMRC / not tax advice" disclosure
  snippet used anywhere we appear.

### B. Pre-launch gates (required before any go-live)
- [OWNER-GATED] **Professional UK tax review** of all public + marketing copy and
  edge cases. **This is a hard gate — no outward marketing or go-live before it.**
- [OWNER-GATED] Domain purchase and go-live decision.
- [OWNER-GATED] Re-verify all GOV.UK dates/thresholds at the latest Budget/policy
  update and bump `VERIFIED_AT`.
- [OWNER-GATED] Decision on email collection / waitlist backend (currently none —
  the input is a non-submitting placeholder).

### C. Launch (only after B clears)
- [OWNER-GATED] Publish/announce in the chosen communities (value-first, disclosed).
- [OWNER-GATED] Any paid channel — defaults to **off** unless Mike approves.
- [no-gate] Monitor the key metric (section 7); keep facts re-verified.

## 6. First-30-days content angles (outlines only; all sourced, non-advisory)

Each is a restatement of GOV.UK-sourced facts in the audience's language. No
advice, no steering, no fabricated stats.

1. **"Do the new MTD for Income Tax rules apply to me?"** — the £50k/£30k/£20k
   thresholds and their dates, plus the honest "not required below the lowest
   threshold." Routes to the checker.
2. **"What counts as 'qualifying income'?"** — combined **gross** self-employment
   + property income (before expenses); how HMRC tests it against a prior year's
   return.
3. **"Your MTD quarterly deadlines, in one place"** — the standard vs calendar
   period options with the **same** filing deadlines (the shareable schedule).
4. **"A quarterly update is not a tax return"** — the calming, clarity angle:
   cumulative summary vs the year-end **final declaration** (due 31 January).
5. **"Landlords and MTD for Income Tax"** — property-income-specific framing for
   the landlord segment.
6. **"For accountants: a clear page to send clients"** — positions the tool as a
   correct, free, sourced reference; secondary-ICP distribution.
7. **"What happens if you miss a quarterly update?"** — penalty *context* only,
   including no penalty points for quarterly updates in the first year — honest,
   non-alarmist.

Each angle: one honest on-site explainer (with growth-seo for intent/schema) and
a short, factual community-shareable version. **Drafts/outlines only until the
tax review and go-live gates clear.**

## 7. Key metric

**North-star: qualifying visitors who complete the checker and reach a clear
answer ("yes + your dates" / "not yet" / "not required").** That is the unit of
value delivered — clarity given — and it's honestly measurable without invasive
tracking, consistent with the local-first/privacy-clean posture.

Supporting (read honestly, not vanity): organic impressions/clicks on the
high-intent MTD queries, and shares/links to the deadline schedule page. We will
**not** publish or imply traction numbers we don't have.

> When the email/reminder backend is eventually approved (owner decision), the
> metric can extend to reminder opt-ins — but only after Mike greenlights any
> email collection.

## 8. What needs Mike (summary)

- **Professional UK tax review of all copy — the hard pre-launch gate.**
- Domain purchase + go-live decision.
- Any outward posting / community outreach (value-first, disclosed — drafted, not sent).
- Any spend, paid channel, sponsorship, or affiliate/referral activation.
- Email collection / waitlist backend (none today).
- Re-verification of GOV.UK facts at the latest Budget/policy update before launch.
