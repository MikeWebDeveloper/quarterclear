# QuarterClear

> Making Tax Digital for Income Tax, made clear.

A free, honest tool for **UK Making Tax Digital (MTD) for Income Tax**:

- **Checker** — "do I need to comply, and when?" Enter your gross
  self-employment + property income and get a clear yes / no / when.
- **Deadline schedule** — the standard (and calendar) quarterly update periods
  and filing deadlines, plus the final declaration, for each mandation year.
- **Explainer landing** — the thresholds, dates and obligations in plain
  English, every fact sourced to GOV.UK.

A project of **The Company**. This is **not tax advice** — it restates published
GOV.UK guidance. See `RESEARCH.md` for sources and `CLAUDE.md` for the rules.

## The verified facts (see `RESEARCH.md`)

- Mandation: over **£50,000** from **6 April 2026**; over **£30,000** from 6
  April 2027; over **£20,000** from 6 April 2028. Qualifying income = combined
  **gross** self-employment + property income.
- Standard quarters end **5 Jul / 5 Oct / 5 Jan / 5 Apr**; updates due **7 Aug /
  7 Nov / 7 Feb / 7 May** (one month after each period end). Calendar quarters
  are month-aligned with the **same** deadlines.
- Final declaration (replacing Self Assessment) due **31 January** after the tax
  year. Quarterly updates are cumulative summaries, **not** tax returns.

## Architecture

```
data/mtd.ts            Sourced ruleset (thresholds, phases, quarters) + guards
lib/mtdEngine.ts       Pure engine: checkObligation(), generateSchedule()
lib/jsonld.ts          Honest structured data (WebApplication/FAQ/HowTo/Breadcrumb)
lib/site.ts            Site constants + static "today"
app/page.tsx           Explainer landing + checker
app/check/             Focused checker page
app/deadlines/         Static schedules + interactive explorer
components/             MtdChecker, ScheduleExplorer, ToolsCta, SoftwarePicker, JointCalculator
tests/mtdEngine.test.ts Engine unit tests (node --test via tsx)
```

The engine is **pure and framework-free** (no I/O, no baked-in "now") so it can
later back an API, a CLI, or a reminder job. Everything is statically generated
over the offline ruleset — no runtime third-party API, no data leaves the
browser.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit (strict)
npm test           # pure-engine unit tests
npm run build      # static production build
```

## Status / what needs a human

- **Not yet live.** No domain, no deployment.
- **Waitlist is a non-submitting placeholder** — no email is collected; there is
  no backend.
- **Professional tax review** recommended before go-live (tax-adjacent content).
- Re-verify dates/thresholds against GOV.UK at each Budget / policy change and
  bump `VERIFIED_AT` in `data/mtd.ts`.
