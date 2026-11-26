# mf-best-household-budget-site-20261126-14-r2

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/JEPEHHH/mf-best-household-budget-site-20261126-14-r2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/JEPEHHH/mf-best-household-budget-site-20261126-14-r2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

best-household-budget-site-20261126-1457

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>


---

# Rumah Ledger

An offline household budget site. Static files only, no build step, no network requests.

- `app/` — the site. Open `app/index.html` with any static server rooted at `app/`.
- `main.ts` — Node 22 entrypoint; copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored kit library.
- `screenshots/` — real browser renders of the site (desktop and phone).
- `vendor/makefun-frontend.ts` — unchanged copy of the competition kit's dossier library.

Run locally:

```
node --experimental-strip-types main.ts          # writes /output
MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
node serve.ts                                    # serves app/ at localhost:8080
```

Sites: Overview, Transactions, Budgets, Goals, Guide. Data is seeded with one household's March 2026 figures; edits are kept in browser local storage and can be reset from the Goals page.

MIT licensed. Copyright (c) 2026 jepehhh.