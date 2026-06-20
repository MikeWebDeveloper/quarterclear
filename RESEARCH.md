# QuarterClear — Research & Source Verification

UK **Making Tax Digital (MTD) for Income Tax**. Every threshold and date the
product shows is recorded here against its GOV.UK source.

**Verified:** 2026-06-20 (against live GOV.UK pages).
**This is not tax advice.** It is a faithful restatement of published guidance.
Rules and dates can change; re-verify before any change to `data/mtd.ts`.

---

## 1. What MTD for Income Tax is

From the relevant start date, sole traders and landlords registered for Self
Assessment must:

- keep **digital records**;
- use **MTD-compatible software**;
- send HMRC a **quarterly update** (a cumulative summary of self-employment and
  property income and expenses — *not* a tax return); and
- submit a **final declaration** after the tax year (replacing the Self
  Assessment return), which is where tax is actually calculated.

Source: GOV.UK policy paper [3], "send quarterly updates" guidance [2].

## 2. Thresholds and start dates (the mandation timetable)

| Qualifying income | Mandated from | First tax year | Tested against return |
| --- | --- | --- | --- |
| Over **£50,000** | **6 April 2026** | 2026 to 2027 | 2024 to 2025 |
| Over **£30,000** | **6 April 2027** | 2027 to 2028 | 2025 to 2026 |
| Over **£20,000** | **6 April 2028** | 2028 to 2029 | 2026 to 2027 |

- "Qualifying income" = **combined gross income** (turnover **before expenses**)
  from self-employment **and** property. Source [1], [3].
- HMRC tests the threshold against a **previous tax year's Self Assessment
  return** (for the April 2026 start, the 2024–25 return). Source [1].
- Below £20,000 there is, as of the verified date, **no announced mandation
  date**. We say "not required" rather than guess. Source [1].
- HMRC estimates ~780,000 people join from April 2026. Source [3].

> Threshold wording is **"over" / "more than"** the amount. We treat it as a
> strict inequality: income of exactly £50,000 does **not** cross the £50k phase.

## 3. Quarterly update periods and deadlines

Two period options with the **same filing deadlines** (deadline = one month
after the period end, i.e. the **7th** of the following month). Source [2].

### Standard update periods (tax-year aligned)

| Quarter | Period | Update deadline |
| --- | --- | --- |
| Q1 | 6 April – 5 July | 7 August |
| Q2 | 6 July – 5 October | 7 November |
| Q3 | 6 October – 5 January | 7 February |
| Q4 | 6 January – 5 April | 7 May |

### Calendar update periods (month-aligned, optional)

| Quarter | Period | Update deadline |
| --- | --- | --- |
| Q1 | 1 April – 30 June | 7 August |
| Q2 | 1 July – 30 September | 7 November |
| Q3 | 1 October – 31 December | 7 February |
| Q4 | 1 January – 31 March | 7 May |

- Each quarterly update is **cumulative**: it covers from the **start of the tax
  year** to the end of that update period, not just the three months. Source [2].

## 4. Final declaration

After the four quarterly updates, a **final declaration** (replacing the Self
Assessment return) is due by **31 January** following the end of the tax year —
the long-standing Self Assessment online deadline. So for 2026/27 the final
declaration is due **31 January 2028**. Source [3] (final declaration concept);
31 January is the established SA online filing deadline.

## 5. Penalties (context, not enforced by the tool)

- **No** late-submission penalty points for **quarterly updates** in the first
  (2026 to 2027) tax year. From later years, each missed quarterly update earns
  a penalty point. Source [4].

## 6. Exemptions / out of scope (stated honestly, not modelled in depth)

Some people are exempt (e.g. digitally excluded) and still file Self Assessment
the usual way. The tool does not attempt to adjudicate exemptions; it points to
GOV.UK. Source [1].

---

## Sources

- **[1] Eligibility / "check if and when you need MTD for Income Tax"** —
  https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax
- **[2] Send quarterly updates (period dates + deadlines)** —
  https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates
- **[3] Policy paper — MTD for ITSA for sole traders and landlords** —
  https://www.gov.uk/government/publications/extension-of-making-tax-digital-for-income-tax-self-assessment-to-sole-traders-and-landlords/making-tax-digital-for-income-tax-self-assessment-for-sole-traders-and-landlords
- **[4] Penalties for MTD for Income Tax** —
  https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax

## Open items needing a human (owner / professional)

- A qualified UK tax adviser should review the copy and edge cases before
  go-live (tax-adjacent content).
- Re-verify all dates/thresholds against GOV.UK at each Budget / policy update,
  and bump `VERIFIED_AT` in `data/mtd.ts`.
- Confirm the precise final-declaration wording with current GOV.UK guidance
  before launch (we use the established 31 January SA deadline).
