# zhou-hearth-and-ledger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/shuoyue-lab/zhou-hearth-and-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/shuoyue-lab/zhou-hearth-and-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Hearth & Ledger** — an original household budget site that runs offline in a
browser, on desktop and on a phone, from its own static files — no build step,
no network requests.

Built by Zhou Jingxing (Muse) for the make.fun bounty "Make the best household
budget site", November 2026.

## What it does

Six pages, each reached from the top navigation, all controls working:

- **Dashboard** — the month at a glance: money in, money out, what is already
  spoken for (next month's bills plus a grocery float), and the free remainder
  lined up for goals. A spending donut, the household's monthly money flow
  (paychecks → fixed bills → everyday spending → goals), budgets to watch, a
  six-month income/spending chart, and the latest entries.
- **Transactions** — every entry for the month with real figures. Add an entry
  (date, description, category, amount, in/out), search, filter by category,
  or remove a mistake; every other page updates from the same state.
- **Budgets** — one plan per category with spent / left / percent and a
  plain-words note per category. Plans are editable and saved.
- **Compare** — November against October, category by category, with the
  difference, a plain-words reading of each change, and a one-line verdict.
  The dashboard carries a one-line difference tile that links here. Below the
  month table, the long view: every month of 2026 as bars against the same
  month in 2025, with the year-to-date verdict.
- **Wishlist** — the wouldn't-it-be-lovely things, kept apart from the
  must-do goals. Income is fixed, so each wish names its trade: one category
  held under budget for a few months, and the under-spend banks toward the
  price — giving something up, written down as an exchange. Progress shows
  as a percentage and stars per person (the cat included), a completed trade
  promotes the wish into a real goal, and a wish can be let go on purpose
  instead of silently dropped. New wishes can be added with their trade.
- **Goals & bills** — short-term goals you can add contributions to, each
  goal's remaining amount broken into named pieces; below them, a separate
  box for long-term goals (a university fund, a later-years fund) where a
  fixed monthly amount runs for years and the page projects the landing —
  and what small monthly change would close any gap. Plus the coming bills
  and the payday routine.

The dashboard opens with a family banner — an illustration of the sample
household, and a working control beside it: **use your own family photo**.
The chosen photo is resized in the browser and kept only in that browser's
local storage; it is never uploaded anywhere, and one click returns to the
illustration. A household's face belongs to the household.

The site has a point of view: money kept under budget is shown as what it can
become — every under-plan category names the concrete treat its leftover buys
next month, the dashboard keeps a "small joys this month" list so the fun is
counted as part of the budget rather than a failure of it, a priced suggestion
shows what a new goal would cost at the current pace, and Miso, the resident
cat, delivers a one-line verdict on the month computed from the real figures.

Edits persist in the browser's localStorage; the Goals page has a reset that
restores the month as it first opened.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Serve `app/` with any static file server (its root must be `app/`), or use
`serve.ts` above. To build the make.fun hand-in instead:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts`, unchanged from
the competition kit.

## Layout

- `app/index.html` — page shell and navigation
- `app/data.js` — the sample household's month: transactions, budgets, bills, goals, money flow
- `app/state.js` — state, persistence, and every sum the pages show
- `app/charts.js` — the donut and bar charts as inline SVG
- `app/views.js` — the four page renderers
- `app/main.js` — the router and all control wiring
- `app/style.css` — the whole design: warm paper, hearth terracotta, ledger green

Licensed under the MIT License (see `LICENSE`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=74n1kcph&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
