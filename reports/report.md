# GitHub Project Radar (2026-12-03, second run)

Chinese version: [report-zh.md](report-zh.md). Tag meanings: engineering / design / side-hustle / job-search / investing.
Focus: making money and working faster, equally weighted.

Two corrections this run.

First, the daily, weekly and monthly tiers are now listed in full, in the exact order GitHub's Trending page shows them. I no longer remove projects that also appear on a shorter-period tier, and I no longer re-sort by star delta. GitHub only publishes these three time ranges; it has no quarterly or yearly trending list. The "quarterly" and "yearly" tiers in earlier reports were lists I built myself from the Search API. They are renamed "self-built lists" this run and placed after the three official tiers.

Second, I am withdrawing the recommendation of the "CoreGold virtual card engine". It sat at the top of the picks for several runs. On inspection the entire repository is a single README with no code, and the README contains a sign-up link with a referral code. It is an advertisement, not a tool. My earlier descriptions ("essential for going overseas", "manages overseas subscriptions") were inferred from that ad copy and are not backed by any code. Please disregard them.

## Tool cross-review: resume and job-search skills

| Tool | Stars | What it is |
|---|---|---|
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 173, created 11-18 | Claude / Codex skill that rewrites your experience into an AI-job resume using the STAR method, with bilingual examples and HTML/LaTeX templates |
| [dossier](https://github.com/AienTech/dossier) | 5.6k | Self-hosted job-search app: generates a tailored resume and cover letter from each job description, data stays local |
| [ghost-job](https://github.com/InfernalAzazel/ghost-job) | 212 | Desktop app that auto-applies on BOSS Zhipin: AI job filtering, resume match scoring, automatic greeting and HR replies |
| [jobradar](https://github.com/suvamneog/jobradar) | 201 | Watches company job boards, scores new openings against your resume, emails you when one is worth applying to |
| [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | AI job-search agent: scans job boards, scores each role 1-5 against your CV, generates an ATS-friendly resume |

OfferHunter if you only want to fix your resume; add ghost-job for auto-applying; career-ops for the full pipeline.

## Early opportunities (ranked by stars per day)

| Project | Stars | Velocity | What it is | Monetization |
|---|---|---|---|---|
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 956, 17d | +41/day | 32 marketing skills: positioning, copy, SEO, ads, a local-business pack | Sell a service: AI marketing audit for local businesses, 299 CNY each |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 388, 9d | +33/day | Scrapes local businesses from Google Maps and auto-builds preview sites with each business's name (Portuguese market) | Copy the approach for the Chinese market: "Dianping merchant site building", 299 CNY per deal |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 371, 8d | +33/day | Self-hosted platform that checks your visibility in Google and AI search, like a self-built Ahrefs | Sell a service: "AI search visibility" audits for small sites |
| [trader-skill](https://github.com/Jakeschincariol/trader-skill) | 2,277, 50d | +33/day | Claude skill that copies the trades of investors you trust and watches the news and Congressional trading | For personal use; at 50 days the window is closing |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 522, 21d | +31/day | US-stock trading agent framework with look-ahead-free backtesting and a public leaderboard | For personal use: check its leaderboard before trusting any trading agent |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 450, 21d | +27/day | Self-hosted US options terminal: positions, Greeks, P/L, exit alerts | For personal use |
| [Ultimater](https://github.com/zandy700/Ultimater) (formerly supply-chain-shock-map) | 521, 28d | +27/day | Predicts how news-driven supply-chain shocks ripple across S&P 500 stocks | Signal source for event-driven trading |
| [calibrain-harness](https://github.com/zadescoxp/calibrain-harness) | 628, 23d | +25/day | Forward-testing harness for crypto perpetuals, guards against backtest overfitting | For personal use |
| [AI-Cross-Border-Ecommerce-Toolkit](https://github.com/heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit) | 1,529, 51d | +22/day | Cross-border e-commerce operating SOPs split into 7 AI workflows (Chinese) | Sell a service: AI operations management, 1,500 CNY/month |
| [wickline](https://github.com/keptaduona/wickline) | 355, 20d | +22/day | Desktop charting app for crypto, stocks, forex and futures; write JS indicators and backtest them | For personal use |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,361, 46d | +22/day | Paste a link and get the competitor's whole marketing machine: ads, social, SEO, funnel | Sell a service: competitor marketing teardown, 499 CNY each |
| [tradoor](https://github.com/tradoor-terminal/tradoor) | 449, 40d | +21/day | Web-based crypto terminal: order book, footprint and liquidation data | For personal use |
| [awesome-vibe-coding-websites](https://github.com/liyupi/awesome-vibe-coding-websites) | 425, 38d | +21/day | 340+ website templates generated by AI models, 720+ live demos | Traffic bait, solves no paid problem, not recommended |
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 538, 37d | +18/day | Chinese quantitative research handbook: data engineering, factor mining, ML, index-enhanced live trading, with Python code and offline tests | Self-study for quant; 84 forks, MIT, verified to contain code |

Rejected, recorded only: infosec-cert-black-friday (deals list, expired).

## Top picks (ranked by script score)

| Score | Project | Use |
|---|---|---|
| 66 | [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) (522, investing) | US-stock trading agent framework with a public leaderboard: check which LLM strategy holds up before trusting any bot |
| 66 | [res](https://github.com/alextnetto/res) (327, side-hustle/design) | Claude skill that browses a competitor site and extracts screens, rules and data models into a rebuild-ready knowledge base |
| 66 | [claude-seo](https://github.com/AgriciDaniel/claude-seo) (34k, +8.5k/month) | SEO skill pack for Claude Code: technical audit, keywords, backlinks, so you optimize your own site without hiring a consultant |
| 64 | [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) (450, investing) | Self-hosted US options terminal, paper and live |
| 64 | [free-backlink-sources](https://github.com/sherotree/free-backlink-sources) (55, side-hustle) | A curated list of free launch channels, each with authority and traffic data |
| 63 | [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) (614, Chinese) | China layoff survival handbook: how to compute N+1, claim unemployment insurance, handle social security, each item citing the actual policy |
| 62 | [stock-skill](https://github.com/xiongcp/stock-skill) (124, investing, Chinese) | Claude Code skill that analyzes K-line patterns on A-shares, HK and US stocks |
| 62 | [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) (65, side-hustle) | 614 software ideas collected from real Reddit help requests, each linking to the original thread |
| 61 | [wickline](https://github.com/keptaduona/wickline) (355, investing) | Desktop charting app for crypto, stocks, forex and futures; write JS indicators and backtest them |
| 60 | [open-net-worth](https://github.com/open-net-worth-ai/open-net-worth) (785, investing) | Self-hosted personal finance agent: budgets, net worth, can place trades |
| 59 | [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE) (354, investing) | Backtester that replays market-making strategies order by order on real recorded order books |
| 58 | [OfferHunter](https://github.com/LofiSu/OfferHunter) (173, job-search, Chinese) | Skill that rewrites AI-job resumes with the STAR method |
| 58 | [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) (570, side-hustle) | Growth outsourcing for indie devs: agents watch new keywords, chase backlinks, submit to directories |
| 57 | [tradoor](https://github.com/tradoor-terminal/tradoor) (449, investing) | Web-based crypto terminal |
| 56 | [alpha-harness](https://github.com/residual-lab/alpha-harness) (143, investing) | Quant research workbench: data ingestion, backtesting, management in one place |
| 56 | [aurelio-finance](https://github.com/LosaLosSantos/aurelio-finance) (338, investing) | Open personal finance app, with an AI advisor |
| 56 | [impeccable](https://github.com/pbakaus/impeccable) (121k, +21k/month, design) | Claude Code skill giving agents a design review standard, so produced UI stops looking AI-generated |
| 55 | [bytex](https://github.com/BYTEX-TRADE/bytex) (323, investing) | .NET quant engine: write a strategy once, run it in backtest, paper and live unchanged |
| 52 | [hallmark](https://github.com/Nutlope/hallmark) (65k, +20k/month, design) | Anti-AI-slop design skill, lighter alternative to impeccable |
| 32 | [t3code](https://github.com/pingdotgg/t3code) (88k, +48k/month, engineering) | Control Claude Code and Codex from any phone |

## Velocity anomalies

High-momentum repos missing from the top picks. No missed case this run: every high-momentum repo with a direction tag is in the top picks. The 7 below carry no direction tag and are out of scope.

| Project | Monthly delta | Why it missed the top picks |
|---|---|---|
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) (93k) | +38,831 | Already tracked via seed signals |
| [sherlock](https://github.com/sherlock-project/sherlock) (120k) | +25,298 | OSINT, out of scope |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) (82k) | +24,957 | Security audits are low-frequency for this user |
| [OpenMausBot](https://github.com/milind-soni/OpenMausBot) (30k) | +19,211 | Grok Bot alternative, out of scope |
| [anthropics/skills](https://github.com/anthropics/skills) (204k) | +17,562 | General skill library, no concrete scenario |
| [hyperframes](https://github.com/heygen-com/hyperframes) (95k) | +17,451 | Video editing, out of scope |
| [magpie](https://github.com/yetone/magpie) (45k) | +17,005 | Already tracked via seed signals |

Other rejections: superpowers (332k) and ECC (315k) match weak words only.

## Suspicious repos removed

The 8 repositories below had reached the early-opportunity list or the top-pick candidates. On inspection they are not usable open-source tools, and are now permanently excluded by rule. Please do not download or run any executables from them.

| Project | Where it had reached | Evidence |
|---|---|---|
| CoreGold virtual card engine (120 stars) | Top pick #1, for several runs | The entire repository is a single README with no code; the README holds a sign-up link with a referral code. It is an advertisement |
| coregold-saas-pass (121 stars) | New this run | A second promotional post for the same product, 3KB, no code, 0 forks |
| toggl-track-premium (328 stars) | Early opportunity #1 | Paid product name plus Premium in the repo name; cracked-software distribution |
| wealth-lab-8-pro (323 stars) | Early opportunity #1 | Paid software name plus version plus "Pro for Windows" |
| hyperliquid-trading-bot-mev-x64 (217 stars) | Top pick #6 | Description is one phrase repeated over and over as keywords |
| jito-mev-shredstream-bot (230 stars) | Seed signals | Description contains "Download Free" and "Portable Setup" |
| nexusswitch-auto-profit-switcher (163 stars) | Early opportunity | Description says "profit switcher"; topics are all mining software; 0 forks, no license, suspected trojan |
| youtube-seo-generator (163 stars) | Early opportunity | Description says SEO; most topics are mp3 downloader terms; 0 forks, no license |

The detection rules live in `isScamware()` and cover early opportunities, top picks and seed signals. One limit: the trending page does not expose repository size, so the "README only" rule does not apply to repos that appear only on the daily, weekly and monthly tiers.

## GitHub Trending tiers

The three tiers below are listed in full, in the exact order GitHub's Trending page shows them, with nothing removed or changed. GitHub decides the ranking; I did not re-sort. Tags (engineering / design / side-hustle / job-search / investing) are direction markers I added and do not affect the ranking.

### Weekly tier (15, GitHub order)

| Rank | Project | Stars | Week | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +1.2k | | Agent workspace: plan, annotate and review code, send feedback back to the agent in one click |
| 2 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +2.7k | | Google's official Agent Skills library, used with the Stitch MCP |
| 3 | [modern-web-guidance-src](https://github.com/GoogleChrome/modern-web-guidance-src) | 12k | +1.4k | | Keeps your coding agent up to date on the latest web best practices |
| 4 | [nod](https://github.com/n8n-io/nod) | 6.3k | +2.7k | | n8n's personal agent with its own computer: chases invoices, cancels trials |
| 5 | [open-code-review](https://github.com/alibaba/open-code-review) | 58k | +1.7k | engineering | Alibaba code review, rules engine plus LLM, line-level comments |
| 6 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | +4.7k | | Researches any topic across Reddit, X, YouTube and HN, then writes a grounded summary |
| 7 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 60k | +922 | | Lets coding agents drive Chrome DevTools |
| 8 | [claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 9.5k | +1.1k | investing | Trader skill pack: market analysis, charting, screener |
| 9 | [ag-ui](https://github.com/ag-ui-protocol/ag-ui) | 23k | +808 | | Protocol for agent interaction with frontend applications |
| 10 | [astryx](https://github.com/meta/astryx) | 35k | +1.4k | design | Meta's open-source design system, agent-ready |
| 11 | [HermesEnabler](https://github.com/pookjw/HermesEnabler) | 2.8k | +251 | | Enables Hermès watch faces on any Apple Watch |
| 12 | [sure](https://github.com/we-promise/sure) | 19k | +945 | investing | Personal finance app |
| 13 | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | 56k | +2.1k | | Official Obsidian: teaches agents to use Obsidian and Markdown |
| 14 | [univer](https://github.com/dream-num/univer) | 32k | +731 | | AI office SDK: editing, calculation, collaboration |
| 15 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +2.7k | | Local video editing for agents, 42 FFmpeg tools |

13 of the 15 weekly projects have been on the board for 59 consecutive runs; nod and obsidian-skills for 25 runs.

### Monthly tier (19, GitHub order)

| Rank | Project | Stars | Month | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [hallmark](https://github.com/Nutlope/hallmark) | 65k | +20k | design | Anti-AI-slop design skill, lighter alternative to impeccable |
| 2 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 82k | +25k | | Cloudflare's multi-phase security audit skill, findings independently verified |
| 3 | [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | 30k | +19k | | Open-source Grok Bot alternative, the bot gets its own virtual machine |
| 4 | [t3code](https://github.com/pingdotgg/t3code) | 88k | +48k | engineering | Control Claude Code and Codex from any phone |
| 5 | [anthropics/skills](https://github.com/anthropics/skills) | 204k | +18k | | Anthropic's official Agent Skills repository |
| 6 | [claude-mem](https://github.com/thedotmack/claude-mem) | 121k | +12k | | Persistent memory across agent sessions, context injected into future ones |
| 7 | [instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | 11k | +6.8k | | 13 skills to run an Instagram account |
| 8 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +6.4k | | Agent workspace: plan, annotate and review code |
| 9 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | +39k | | dsh plugin, use DeepSeek and Kimi frontier models with no login or API key |
| 10 | [DeepTutor](https://github.com/HKUDS/DeepTutor) | 65k | +11k | | Lifelong personalized tutoring |
| 11 | [magpie](https://github.com/yetone/magpie) | 45k | +17k | | Pools the model subscriptions you already pay for |
| 12 | [impeccable](https://github.com/pbakaus/impeccable) | 121k | +21k | design | A design review standard for agents, anti-AI-slop |
| 13 | [sherlock](https://github.com/sherlock-project/sherlock) | 120k | +25k | | Finds one person's accounts across social networks by username |
| 14 | [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34k | +8.5k | side-hustle | SEO skill pack for Claude Code, optimize your own site without hiring a consultant |
| 15 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +6.9k | | Google's official Agent Skills library |
| 16 | [hyperframes](https://github.com/heygen-com/hyperframes) | 95k | +17k | | HeyGen's open video editor: write HTML, render MP4 |
| 17 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 33k | +27k | | 85-skill bug hunting and red-team bundle |
| 18 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +9.3k | | Local video editing for agents |
| 19 | [agent-browser](https://github.com/vercel-labs/agent-browser) | 55k | +10k | | Vercel's browser automation CLI |

### Daily tier (16, GitHub order)

| Rank | Project | Stars | Tag | What it is |
|---|---|---|---|---|
| 1 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 33k | | 85-skill bug hunting and red-team bundle |
| 2 | [superpowers](https://github.com/obra/superpowers) | 332k | | Agent skills framework plus software development methodology |
| 3 | [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 70k | | Turns all software into CLIs agents can call |
| 4 | [minimind](https://github.com/jingyaogong/minimind) | 75k | | Train a 64M-parameter model from scratch in two hours |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 21k | | Cursor plugin spec and official plugins |
| 6 | [firecrawl](https://github.com/firecrawl/firecrawl) | 216k | | Knowledge infrastructure that lets agents search and scrape the web |
| 7 | [nginx](https://github.com/nginx/nginx) | 34k | | Official NGINX repository |
| 8 | [openvino](https://github.com/openvinotoolkit/openvino) | 14k | | Intel's toolkit for optimizing and deploying AI inference |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 78k | design | 52 editorial diagram types, generated by the agent as self-contained HTML+SVG |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | | Researches any topic across platforms, then writes a grounded summary |
| 11 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | | Google's official Agent Skills library |
| 12 | [app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 11k | | Handbook for avoiding App Store and Google Play rejections, 125 rejection patterns |
| 13 | [opensre](https://github.com/Tracer-Cloud/opensre) | 18k | engineering | CI/CD reliability agent that diagnoses your own broken pipelines |
| 14 | [AFFiNE](https://github.com/toeverything/AFFiNE) | 82k | | Knowledge base, a Notion plus Miro alternative |
| 15 | [Ghost-Downloader-3](https://github.com/XiaoYouChR/Ghost-Downloader-3) | 24k | | Downloader, Chinese project |
| 16 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 21k | | Open-source OpusClip alternative, turns long videos into subtitled short clips |

## Self-built lists

These two lists are not GitHub rankings. GitHub has no quarterly or yearly trending list. These are the 30 most-starred repositories created within a time range, queried through the Search API and sorted by stars. Their purpose is to cover long-period projects the three tiers miss.

### Created in the last 90 days, top 30 by stars

| Rank | Project | Stars | Created | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh plugin, free frontier models with no login |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83k | 09-30 | | Photo editor written in pure Rust |
| 3 | [HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | 78k | 09-07 | job-search/investing | Chinese life and finance guide, each item with an evidence grade and source |
| 4 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63k | 10-17 | | Removes bloatware from Android TV and gives it an Apple TV-style home |
| 5 | [Strata](https://github.com/Niko1221/Strata) | 50k | 09-24 | | One-click local Qwen3.8 on consumer GPUs, with an OpenAI-compatible API |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 48k | 10-31 | | Teaches you to understand how any software works and build your own |
| 7 | [magpie](https://github.com/yetone/magpie) | 45k | 09-23 | | Pools the model subscriptions you already pay for |
| 8 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 37k | 10-25 | | DeepSeek Harness on your phone, can also remote-control your PC |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36k | 09-18 | | Decision engine that does choice, scoring and yes/no in a single forward pass |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 33k | 09-29 | | Offline converter for 263 file formats, drag and drop |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30k | 10-08 | | Agent skill that generates interactive isometric SVG cutaways of machines and systems |
| 12 | [ARTEX](https://github.com/BaaRai/ARTEX) | 30k | 10-08 | | Autonomous AI penetration testing, self-hosted, model-agnostic |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28k | 10-16 | | DeepSeek's official large-scale inference framework |
| 14 | [harness2](https://github.com/google-research/harness2) | 27k | 10-06 | | Google project, no description |
| 15 | [unslop](https://github.com/heydamir/unslop) | 25k | 10-29 | design | Turns already-generated AI-looking UI into designed interfaces |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25k | 10-31 | | DeepSeek's autonomous agent system prototype |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25k | 09-16 | | Claims to be the fastest, cheapest web agent |
| 18 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 25k | 09-13 | | Google's open-source plugin for designing and reviewing software with agents |
| 19 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 24k | 09-26 | | Film-style toolbox for making videos in code with Claude Code, 99 ready styles |
| 20 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23k | 09-24 | | Brings the SteamOS experience to Android |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22k | 09-30 | | PDF reader and editor written in pure Rust |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22k | 10-18 | | Unlocks AI throughput on GeForce 20/30/40 cards, up to 2x |
| 23 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 21k | 10-29 | | Download manager written in pure Rust |
| 24 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20k | 10-07 | | Parametric 3D CAD in pure Rust, with MCP automation |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19k | 09-30 | | Nonlinear video editor written in pure Rust |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19k | 09-16 | | Photoshop alternative for Mac |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19k | 10-07 | | Word processor written in pure Rust |
| 28 | [math](https://github.com/openai/math) | 19k | 10-06 | | OpenAI's Lean project, no description |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17k | 10-13 | | Runs Switch games natively on iPhone, iPad and Mac |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17k | 09-27 | | Viral videos made with Claude Opus 5.5, with their prompts |

### Created in the last 365 days, top 30 by stars

| Rank | Project | Stars | Created | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 487k | 04-14 | | Reverse-engineer anything with agents, from app behavior down to native binaries |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 338k | 02-03 | | Matt Pocock's open-source engineering skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 315k | 01-18 | | Agent harness performance optimization: skills, memory, security |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 290k | 08-13 | | DeepSeek Harness, everything is a plugin |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 238k | 01-27 | | Karpathy's observations on LLM coding pitfalls, turned into one CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 204k | 06-12 | | Makes your agent think like the laziest senior dev (you use it) |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 195k | 03-31 | | An agent-managed museum exhibit, in Rust |
| 8 | [graphify](https://github.com/Graphify-Labs/graphify) | 156k | 04-03 | | Turns codebases, docs, SQL and PDFs into a queryable knowledge graph |
| 9 | [orca](https://github.com/stablyai/orca) | 152k | 03-17 | | Run a fleet of bots on your own subscription (you use it) |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143k | 03-11 | | Garry Tan's Claude Code setup: review, QA, release tools |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 131k | 03-31 | design | DESIGN.md analyses of brand design systems |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 125k | 02-19 | design | Gives agents taste, with reference images and a browser check |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 124k | 04-04 | | Fewer-tokens skill plus local proxy, shorter answers (you use it) |
| 14 | [agent-skills](https://github.com/addyosmani/agent-skills) | 122k | 02-15 | | Production-grade engineering skills |
| 15 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 122k | 04-09 | | Fully local ElevenLabs alternative |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 119k | 03-02 | | App for managing the agents you use at work |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 117k | 02-24 | | Lets agents read the whole internet, incl. Bilibili and Xiaohongshu |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111k | 04-28 | design | Local-first collaborative AI design workspace |
| 19 | [archify](https://github.com/tt-a1i/archify) | 103k | 04-15 | | Turns ideas, plans and codebases into interactive diagrams |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101k | 03-06 | | Karpathy: agents run nanochat training research automatically on a single GPU |
| 21 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96k | 05-31 | | Self-hosted AI workspace |
| 22 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95k | 03-15 | | Turns any code into an explorable interactive knowledge graph |
| 23 | [hyperframes](https://github.com/heygen-com/hyperframes) | 95k | 03-10 | | HeyGen's open video editor |
| 24 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh plugin, free frontier models with no login |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 92k | 02-13 | | Free AI gateway: one endpoint, 375 providers |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91k | 01-08 | | Open-source real-time global intelligence dashboard |
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 89k | 01-22 | | CLI proxy that cuts token use 60-90% on common dev commands |
| 28 | [t3code](https://github.com/pingdotgg/t3code) | 88k | 02-08 | engineering | Control Claude Code from any phone |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | 04-04 | job-search | AI job-search agent, scans boards and scores against your CV |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 85k | 03-29 | | Open-source agentic video production system |

---

2026-12-03. Raw script output: raw.md (not committed). Tier source: the GitHub Trending page.
