# trending-github

GitHub project radar for **finding money-making opportunities before they get crowded**. Each report has five sections: recommendations picked for two interests (making money, working faster), then the GitHub daily, weekly, quarterly and yearly tiers. Built so you never learn about the next [Orca](https://github.com/stablyai/orca) months late.

## Latest report

→ **[reports/report.md](reports/report.md)** (English) · [reports/report-zh.md](reports/report-zh.md) (中文) — same content, both maintained.

## Report sections

| Section | Source |
|---|---|
| 1. Recommendations | Hand-picked per run from the data below, for side-hustle / investing / productivity. Every repo is opened and checked to contain code and a license before it is listed |
| 2. Daily tier | GitHub Trending page (`since=daily`), every row in GitHub's own order, with rank |
| 3. Weekly tier | GitHub Trending page (`since=weekly`), every row in GitHub's own order, with rank |
| 4. Quarterly tier | **Not a GitHub ranking.** GitHub has no quarterly trending page, so this is a Search API query for the 30 most-starred repos created in the last 90 days |
| 5. Yearly tier | **Not a GitHub ranking.** The 30 most-starred repos created in the last 365 days, same method |

## How it works

```
node trending.mjs             # fetch all tiers + seed signals, diff vs last run
node trending.mjs --selftest  # offline parser/diff/scoring self-check
```

Each run produces `reports/raw.md` (intermediate, not committed). It holds the tier data plus four working lists used to build the recommendations:

| Working list | Source |
|---|---|
| Early opportunities | created <60d, 30–3000 stars, money-keyword match, quality-gated, ranked by stars/day velocity |
| Top picks | scored by `score()` — see below |
| New this run | auto-diff vs `data/seen.json` (last run's repo set) |
| Seed signals | `data/seeds.json`: new repos from followed authors + topic projects (<90d, interest-tagged) |

GitHub publishes daily, weekly and monthly tiers only. Filtering, deduplication and scoring are applied to the working lists and never to the official tiers. The monthly tier is fetched for the new-this-run diff but is not shown in the report.

## Junk filtering

Repos that inflate their stars to climb the lists are excluded by `isScamware()`, with self-test cases for each rule:

- Pirated software: a paid product name plus Premium/Pro/Crack/Portable in the repo name, or "Download Free" / "Portable Setup" in the description.
- Keyword stuffing: the description repeats one phrase.
- Bait-and-switch: the description and topics are unrelated, with 0 forks and no license (a "profit switcher" whose topics were all mining software).
- README-only promos: no language, 10KB or less, 0 forks. One such repo held the top recommendation spot for several runs before it was checked and found to be a single README with a referral link.

The README-only rule needs the repository size field, which the Search API returns and the trending page does not, so it does not apply to the daily and weekly tiers.

## Scoring

Stars rank popularity, not usefulness. `score()` ranks by relevance to five interest domains — engineering productivity / design productivity / side-hustle / job-search / investing:

- **Strong keywords only**: in 2026 nearly every trending repo says "agent" or "skill", so those are demoted to weak signals worth a flat +3. A tag requires a concrete scenario word (`stripe`, `backtest`, `resume`, `design system`, …) with word boundaries (substring matches caused false positives: `formats` matching `ats`).
- **Money + design first**: side-hustle/job-search/investing/design hits get +15 over engineering-only.
- **Keyword density** (+2 each, capped +16): a repo that is really about trading beats one that merely mentions a market.
- **Early window** (+20): created <90d with 50–5000 stars — found before everyone else.
- **Momentum** (log-scaled, capped +20): weekly/monthly star delta.
- **Penalties**: on the weekly board >= 4 runs −1/run (decay: you've had your chance), <50 stars −12 (unvalidated), missing description −10.
- **Hard excluded**: mirrors, nightly/hourly build repos, read-only catalogs.

Edit `STRONG` / `score()` in `trending.mjs` to retune; `--selftest` asserts the ranking invariants.

## Project layout

```
trending.mjs          # fetcher + parser + classifier (zero dependencies, Node 18+)
data/                 # state: seeds.json (your follows), seen.json (diff base), history.json (streaks)
reports/              # output: report.md (EN) + report-zh.md (CN), same content, full tier tables inside
.claude/skills/       # /trending skill: report workflow + style rules
```

## Conventions

- Trending HTML may change and break the parser: run `--selftest`, fix `parseTrending` regexes.
- Anonymous Search API is unstable and rate-limited; the script picks up `gh auth token` automatically.
- `reports/report-zh.md` is rewritten each run by an agent session (see `.claude/skills/trending/SKILL.md`) — Chinese-first, interest-driven, plain style, no icons.
