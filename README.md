# trending-github

GitHub project radar for **finding money-making opportunities before they get crowded**. GitHub's three official trending tiers (daily, weekly, monthly), reproduced exactly, plus seed signals and an **early-opportunity list**: repos created <60d with 30–3000 stars, money-keyword match, quality-gated, ranked by **stars-per-day velocity** — the window is when growth is taking off but attention is still low. Built so you never learn about the next [Orca](https://github.com/stablyai/orca) months late.

## Latest report

→ **[reports/report.md](reports/report.md)** (English) · [reports/report-zh.md](reports/report-zh.md) (中文) — same content, both maintained.

## How it works

```
node trending.mjs             # fetch all tiers + seed signals, diff vs last run
node trending.mjs --selftest  # offline parser/diff/scoring self-check
```

Each run produces `reports/raw.md` (intermediate, not committed), which is then turned into the two reports above:

| Section | Source |
|---|---|
| Early opportunities | created <60d, 30–3000 stars, money-keyword match, quality-gated, ranked by stars/day velocity |
| Top picks | scored and ranked by `score()` — see below |
| New this run | auto-diff vs `data/seen.json` (last run's repo set) |
| Velocity anomalies | high-momentum repos missing from top picks — a per-run alarm for tag-domain gaps |
| Seed signals | `data/seeds.json`: new repos from followed authors + topic projects (<90d, interest-tagged) |
| Daily / Weekly / Monthly | GitHub Trending pages, listed in full in GitHub's own order — never filtered or re-sorted |
| Self-built lists (90d / 365d) | **Not a GitHub ranking.** GitHub has no quarterly or yearly trending page, so these are Search API queries for the most-starred repos created in the window (authenticated via `gh auth token`, 30 req/min) |

Filtering, deduplication and scoring only affect the self-built sections above. They are never applied to the three official tiers.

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
