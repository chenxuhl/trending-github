# GitHub Project Radar (2026-11-30, second run)

Chinese version: [report-zh.md](report-zh.md). Script output (raw data): [raw.md](raw.md).
Tag meanings: engineering / design / side-hustle / job-search / investing.
Focus: making money and working faster, equally weighted.

No new entries. Two filter fixes took effect: steam-game-idler (trading card matched the investing tag) is gone; supply-chain-shock-map is now named Ultimater. boring-marketing-skills holds the early-opportunity lead for the fifth run.

## Tool cross-review: stock-picking and charting tools (investing)

| Tool | Stars | What it does |
|---|---|---|
| [stock-skill](https://github.com/xiongcp/stock-skill) | 124 | Ask Claude Code to analyze K-line patterns (divergence, breakout) on A-shares, HK and US stocks, instead of reading charts by hand |
| [stock-strategy-dashboard](https://github.com/zc6503204-collab/stock-strategy-dashboard) | 119 | Local stock-picking workbench: screen by strategy, paper trade, get price alerts; never places live orders |
| [wickline](https://github.com/keptaduona/wickline) | 292 | Desktop charting app for crypto, stocks, forex and futures; write JS indicators and backtest them |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 383 | Self-hosted US options terminal: live positions, Greeks, P/L and exit alerts, connects to tastytrade/Alpaca |
| [tradoor](https://github.com/tradoor-terminal/tradoor) | 434 | Web-based crypto terminal: order book, footprint and liquidation data for short-term tape reading |
| [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE) | 351 | Backtester that replays market-making strategies order by order on real recorded order books |

For A-shares use stock-skill plus stock-strategy-dashboard; for US options use zeus; for crypto use tradoor; validate all strategies with HFTENGINE.

## Early opportunities (ranked by stars per day)

| Project | Stars | Velocity | What it is | Monetization |
|---|---|---|---|---|
| [steam-game-idler](https://github.com/Basil0879/steam-game-idler) | 1,301, 7d | +134/day | Steam card farming, achievement management, multi-account automation | Not recommended. Gray zone; the card market is dominated by professional sellers |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 917, 14d | +48/day | 32 marketing skills: positioning, copy, SEO, ads | Sell a service: AI marketing audit for local businesses, 299 CNY each |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 235, 5d | +34/day | Self-hosted platform checking your visibility in Google and AI search, like a self-built Ahrefs | Sell a service: "AI search visibility" audits for small sites |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 274, 6d | +33/day | Finds local businesses on Google Maps, auto-generates a preview site, payment-ready (Portuguese market) | Copy the approach for the Chinese market: "Dianping merchant site building", 299 CNY per deal |
| [supply-chain-shock-map](https://github.com/zandy700/supply-chain-shock-map) | 521, 25d | +29/day | Predicts how news-driven supply-chain shocks ripple across S&P 500 stocks | Signal source for event-driven trading |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 505, 18d | +27/day | US-stock trading agents with look-ahead-free news backtesting | Open-source US-stock trading agent framework with a public leaderboard: check which LLM strategy actually holds up before trusting any bot |
| [AI-Cross-Border-Ecommerce-Toolkit](https://github.com/heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit) | 1,513, 48d | +23/day | Cross-border e-commerce operating SOPs (Chinese) | Sell a service: AI operations management, 1,500 CNY/month |
| [reverse-engineering-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,233, 43d | +21/day | Paste a link, get the competitor's whole marketing machine | Sell a service: competitor marketing teardown, 499 CNY each |

Rejected, recorded only: trader-skill (copy-trading, 47d, near the end of its window), calibrain-harness (personal tool), wickline/tradoor/zeus (already in the cross-review), awesome-vibe-coding-websites (traffic bait), black-friday deals list (expired).

## New this run (9, filtered by direction)

| Project | Stars | Direction | What it is |
|---|---|---|---|
| [stock-skill](https://github.com/xiongcp/stock-skill) | 124 | Investing | Claude Code skill analyzing K-line patterns on A-shares, HK and US stocks, Chinese-language project |
| [stock-strategy-dashboard](https://github.com/zc6503204-collab/stock-strategy-dashboard) | 119 | Investing | Local stock-picking workbench: strategy screening, paper trading, risk alerts, no live orders |
| [Thingary](https://github.com/CoderJackZhu/Thingary) | 86 | Investing | Desktop tool: log account balances monthly, it computes how much to save and when salary becomes optional, Chinese-language |
| [job-search-bot](https://github.com/busygktrider92-lab/job-search-bot) | 210 | Job-search | Telegram bot watching job boards: pushes new matching roles instantly and tailors your resume to each JD |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 274 | Side-hustle | Maps merchant mining to preview sites (Portuguese; the approach is copyable) |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 235 | Side-hustle | SEO / AI-visibility platform |
| [find-me-saas](https://github.com/Latifox/find-me-saas) | 16 | Side-hustle | Claude skill that researches your startup idea for real and scores it, against the AI habit of saying every idea is brilliant |

One line for the technical item: stablyai/electron (Orca's official Electron fork with zero-CPU compositor loaders).

## Top picks (script score, first 18)

| Score | Project | Use |
|---|---|---|
| 69 | [CoreGold virtual card engine](https://github.com/tankfnmb-droid/CoreGold---Virtual-Card-Engine-for-Indie-Hackers-Micro-SaaS-Builders) (120, Chinese) | Virtual-card system for overseas subscriptions and API spend: one card per project, auto-cut at budget, dead projects stop billing |
| 66 | [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) (505, investing) | Open-source US-stock trading agent framework with a public leaderboard: check which LLM strategy actually holds up before trusting any bot |
| 66 | [res](https://github.com/alextnetto/res) (324, side-hustle/design) | Claude skill that browses a competitor site and extracts screens, rules and data models into a rebuild-ready knowledge base |
| 66 | [claude-seo](https://github.com/AgriciDaniel/claude-seo) (33k, +9.6k/month) | SEO skill pack for Claude Code: technical audit, keywords, backlinks, schema, so you optimize your own site without hiring a consultant |
| 64 | [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) (383, investing) | Self-hosted US options terminal: positions, Greeks, exit alerts, SEC filings, paper and live |
| 64 | [free-backlink-sources](https://github.com/sherotree/free-backlink-sources) (55, side-hustle) | A curated list of free launch channels: directories, launchers, communities, each with authority and traffic data |
| 63 | [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) (612, Chinese) | China layoff survival handbook: how to compute N+1, claim unemployment insurance, handle social security, each item citing the actual policy |
| 62 | [stock-skill](https://github.com/xiongcp/stock-skill) (124, investing, Chinese) | K-line structure analysis for A-shares |
| 62 | [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) (61, side-hustle) | 614 software ideas collected from real Reddit help requests, each linking to the original thread, for picking a side-hustle direction |
| 61 | [wickline](https://github.com/keptaduona/wickline) (292, investing) | Self-hosted charting app, replacing the free TradingView limits |
| 60 | [open-net-worth](https://github.com/open-net-worth-ai/open-net-worth) (741, investing) | Self-hosted personal finance agent: budgets, net worth, can place trades, instead of handing accounts to a cloud SaaS |
| 59 | [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE) (351, investing) | Market-making strategy backtester on real order-book data |
| 58 | [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) (562, side-hustle) | Growth outsourcing for indie devs: agents watch new keywords, chase backlinks, submit to directories, analyze Douyin comments |
| 57 | [tradoor](https://github.com/tradoor-terminal/tradoor) (434, investing) | Web crypto terminal: order flow, market profile, liquidations, 15 exchanges |
| 56 | [alpha-harness](https://github.com/residual-lab/alpha-harness) (140, investing) | Quant research workbench: data ingestion, backtesting, management in one place |
| 56 | [aurelio-finance](https://github.com/LosaLosSantos/aurelio-finance) (337, investing) | Open personal finance app: net worth, investments, budgets, with an AI advisor |
| 56 | [impeccable](https://github.com/pbakaus/impeccable) (119k, design) | Claude Code skill giving agents a design review standard, so produced UI stops looking AI-generated |
| 55 | [trading-hub](https://github.com/ralphtradesz/trading-hub) (167, investing) | Native Mac trading terminal: footprint, DOM, backtesting |

## Velocity anomalies

| Project | Monthly delta | Why it missed the top picks |
|---|---|---|
| [t3code](https://github.com/pingdotgg/t3code) (84k) | +52,556 | Real productivity need, but its description has no engineering strong-words; held for manual review for two runs |
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) (91k) | +43,076 | Already tracked via seed signals |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) (80k) | +27,928 | Security audits are low-frequency for this user |
| [sherlock](https://github.com/sherlock-project/sherlock) (119k) | +24,380 | OSINT, out of scope |
| [hallmark](https://github.com/Nutlope/hallmark) (63k) | +21,544 | Same category as impeccable, which is already in the top picks |
| [magpie](https://github.com/yetone/magpie) (43k) | +18,389 | Already tracked via seed signals |

Other rejections: superpowers (328k) and ECC (311k) tagged only by weak words; the weekly board's 13 long-stayers have been on it 38 runs (decay); the storytold series is out of scope.


## Tier summary

Direction-matched projects get one line. Monthly, quarterly and yearly tiers are listed in full below.

**Daily, direction-matched**: [diagram-design](https://github.com/cathrynlavery/diagram-design) (74k, design): 52 editorial diagram types as self-contained HTML+SVG; [opensre](https://github.com/Tracer-Cloud/opensre) (16k, engineering): CI/CD reliability agent; [autoclip](https://github.com/zhouxiaoka/autoclip) (17k, Chinese-language): turns long videos into subtitled short clips. No new faces.

**Weekly, direction-matched**: [sure](https://github.com/we-promise/sure) (18k, investing): personal finance app; [claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) (9.1k, investing): market analysis, charting, screener skills; [astryx](https://github.com/meta/astryx) (33k, design): Meta open-source design system, agent-ready; [open-code-review](https://github.com/alibaba/open-code-review) (57k, engineering): Alibaba code review: rules engine plus LLM。13 projects on board 48 runs; new arrivals nod (n8n personal agent, chases invoices and cancels trials)  and  obsidian-skills (official Obsidian, teaches agents Markdown) , on board 14 runs。

**Seed signals**: New:  [stablyai/electron](https://github.com/stablyai/electron): Orca official Electron fork, zero-CPU compositor loaders。

### Monthly tier (16, minus weekly)

| Project | Stars | Month | What it is |
|---|---|---|---|
| [t3code](https://github.com/pingdotgg/t3code) | 84k | +53k | Control Claude Code and Codex from any phone or computer |
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 91k | +43k | Use DeepSeek/Kimi frontier models free inside dsh |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 80k | +28k | Cloudflares multi-phase security audit skill |
| [impeccable](https://github.com/pbakaus/impeccable) | 119k | +25k | design: Claude Code skill giving agents a design review standard, so produced UI stops looking AI-generated |
| [sherlock](https://github.com/sherlock-project/sherlock) | 119k | +24k | OSINT: hunt accounts by username across networks |
| [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 29k | +23k | 84-skill bug hunting and red-team bundle |
| [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | 29k | +22k | Open-source Grok Bot alternative |
| [hallmark](https://github.com/Nutlope/hallmark) | 63k | +22k | design: Anti-AI-slop design skill, lighter alternative to impeccable |
| [magpie](https://github.com/yetone/magpie) | 43k | +18k | Pool every plan you pay for |
| [anthropics/skills](https://github.com/anthropics/skills) | 202k | +18k | Anthropics official Agent Skills repo |
| [hyperframes](https://github.com/heygen-com/hyperframes) | 93k | +18k | HeyGens open video editor: write HTML, render MP4 |
| [claude-mem](https://github.com/thedotmack/claude-mem) | 121k | +17k | Persistent memory across agent sessions |
| [DeepTutor](https://github.com/HKUDS/DeepTutor) | 64k | +15k | Lifelong personalized tutoring |
| [agent-browser](https://github.com/vercel-labs/agent-browser) | 55k | +10k | Vercels browser automation CLI |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 33k | +10k | side-hustle: SEO skill pack for Claude Code: technical audit, keywords, backlinks, schema, so you optimize your own site without hiring a consultant with 26 sub-skills |
| [instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | 10k | +6.7k | 13 skills to run an Instagram account |

### Quarterly tier (created <90d, 30)

| Project | Stars | Created | What it is |
|---|---|---|---|
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 91k | 09-24 | Free frontier models in dsh |
| [photocraft](https://github.com/storytold/photocraft) | 82k | 09-30 | Photo editor in pure Rust |
| [HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | 78k | 09-07 | job-search/investing: Chinese life and finance guide, evidence-graded |
| [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 62k | 10-17 | Debloat Android TV |
| [Strata](https://github.com/Niko1221/Strata) | 49k | 09-24 | Run Qwen3.8 locally, OpenAI-compatible API |
| [craft-anything](https://github.com/storytold/craft-anything) | 46k | 10-31 | Understand how any software works, then build your own |
| [magpie](https://github.com/yetone/magpie) | 43k | 09-23 | Pool every plan you pay for |
| [laya](https://github.com/NandhaKishorM/laya) | 36k | 09-18 | Non-autoregressive decision engine, 100+ languages |
| [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 35k | 10-25 | DeepSeek Harness on your phone, remote-control your PC |
| [Filee](https://github.com/KnifeLemon/Filee) | 33k | 09-29 | Offline converter for 263 file formats |
| [anatomy](https://github.com/wheresryan22/anatomy) | 30k | 10-08 | Interactive isometric SVG illustrations |
| [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 26k | 10-16 | DeepSeek official inference framework |
| [ARTEX](https://github.com/BaaRai/ARTEX) | 26k | 10-08 | Autonomous AI penetration testing |
| [harness2](https://github.com/google-research/harness2) | 26k | 10-06 | Google(no description) |
| [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25k | 10-31 | DeepSeek autonomous agent prototype |
| [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25k | 09-16 | Fastest, cheapest web agent |
| [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 24k | 09-13 | Google agent plugin for designing and reviewing software |
| [unslop](https://github.com/heydamir/unslop) | 24k | 10-29 | design: Turns AI-looking UI into designed interfaces |
| [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 23k | 09-26 | Film-style toolbox for Claude Code (EN/CN) |
| [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23k | 09-24 | SteamOS experience on Android |
| [pdfcraft](https://github.com/storytold/pdfcraft) | 22k | 09-30 | PDF editor in pure Rust |
| [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22k | 10-18 | Doubles AI throughput on GeForce |
| [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 20k | 10-29 | Download manager in pure Rust |
| [filmcraft](https://github.com/storytold/filmcraft) | 19k | 09-30 | Nonlinear video editor in pure Rust |
| [solidcraft](https://github.com/tangency-labs/solidcraft) | 19k | 10-07 | Parametric 3D CAD in pure Rust |
| [Compositor](https://github.com/robbietilton/Compositor) | 19k | 09-16 | Photoshop alternative for Mac |
| [wordcraft](https://github.com/storytold/wordcraft) | 19k | 10-07 | Word processor in pure Rust |
| [openai/math](https://github.com/openai/math) | 19k | 10-06 | OpenAI Lean(no description) |
| [nxnative](https://github.com/seedds/nxnative) | 17k | 10-13 | Switch games running natively on iPhone/Mac |
| [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17k | 09-27 | Viral Opus 5.5 videos with their prompts |

### Yearly tier (created <365d, 30)

| Project | Stars | Created | What it is |
|---|---|---|---|
| [rea](https://github.com/morluto/rea) | 484k | 04-14 | Reverse-engineer anything with agents, down to binaries |
| [mattpocock/skills](https://github.com/mattpocock/skills) | 336k | 02-03 | Engineering skills from Matt Pococks .agents directory |
| [ECC](https://github.com/affaan-m/ECC) | 313k | 01-18 | Agent harness performance optimization system |
| [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 289k | 08-13 | Everything is a plugin |
| [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 237k | 01-27 | Karpathy coding observations as a CLAUDE.md |
| [ponytail](https://github.com/DietrichGebert/ponytail) | 202k | 06-12 | Laziest-senior-dev thinking (you use it) |
| [claw-code](https://github.com/ultraworkers/claw-code) | 195k | 03-31 | An agent-managed museum exhibit, in Rust |
| [graphify](https://github.com/Graphify-Labs/graphify) | 155k | 04-03 | Codebases become queryable knowledge graphs |
| [orca](https://github.com/stablyai/orca) | 146k | 03-17 | side-hustle: The bot-fleet tool you already use |
| [gstack](https://github.com/garrytan/gstack) | 143k | 03-11 | Garry Tans Claude Code setup, 23 opinionated tools |
| [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 130k | 03-31 | design: DESIGN.md files from brand design systems |
| [caveman](https://github.com/JuliusBrussee/caveman) | 124k | 04-04 | Fewer tokens per answer (you use it) |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | 123k | 02-19 | design: Gives agents taste: reference images, browser check |
| [agent-skills](https://github.com/addyosmani/agent-skills) | 121k | 02-15 | Production-grade engineering skills |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 121k | 04-09 | Fully local ElevenLabs alternative |
| [paperclip](https://github.com/paperclipai/paperclip) | 118k | 03-02 | Manage the agents you use at work |
| [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 116k | 02-24 | Agents read the whole internet, incl. Bilibili/Xiaohongshu |
| [open-design](https://github.com/nexu-io/open-design) | 110k | 04-28 | Collaborative AI design workspace, local-first |
| [archify](https://github.com/tt-a1i/archify) | 102k | 04-15 | Ideas and codebases become interactive diagrams |
| [autoresearch](https://github.com/karpathy/autoresearch) | 101k | 03-06 | Karpathy: agents run research on single-GPU nanochat |
| [odysseus](https://github.com/odysseus-dev/odysseus) | 96k | 05-31 | Self-hosted AI workspace |
| [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95k | 03-15 | Code becomes an explorable knowledge graph |
| [hyperframes](https://github.com/heygen-com/hyperframes) | 93k | 03-10 | HeyGens open video editor |
| [worldmonitor](https://github.com/koala73/worldmonitor) | 91k | 01-08 | Real-time global intelligence dashboard |
| [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 91k | 02-13 | One gateway, 375 providers, 1400+ models |
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 91k | 09-24 | Free frontier models in dsh |
| [rtk](https://github.com/rtk-ai/rtk) | 88k | 01-22 | CLI proxy, cuts token use 60-90% |
| [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | 04-04 | job-search: AI job-search agent |
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 84k | 03-29 | Open-source agentic video production system |
| [t3code](https://github.com/pingdotgg/t3code) | 84k | 02-08 | Control Claude Code from any device |

---

2026-11-30。Raw script output: `raw.md` (not committed) 。

