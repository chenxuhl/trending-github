# GitHub Project Radar (2026-12-03)

Chinese version: [report-zh.md](report-zh.md). Tag meanings: engineering / design / side-hustle / job-search / investing.
Focus: making money and working faster, equally weighted.

One correction this run: app-ideas-from-reddit contains 194 ideas (from 140 subreddits), not the 614 I wrote in several earlier runs. The 614 came from the repo's one-line description and does not match its README. The README is the source of truth.

## 1. Recommendations

Picked for your two directions: making money (side-hustle, job-search, investing) and working faster (engineering, design). Every repo below was opened and checked to contain code and an open-source license. No repo is listed twice.

### Side-hustle

| Project | Stars | What it is | How to use it |
|---|---|---|---|
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 956 | 32 marketing skills. Once installed in Claude Code or Codex they do research, positioning, copy, SEO and ads, with one pack built for local businesses. 319 forks | The shortest path to revenue: run a marketing audit for a nearby business with it, deliver the report, charge 299 CNY |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,362 | Paste a URL and get the competitor's whole marketing operation: ads, social, SEO, funnel, with evidence for each finding | Sell "competitor marketing teardowns" at 499 CNY each. Higher ticket than the audit |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34k | SEO plugin for Claude Code: give it a site and it runs a full SEO audit in 10 to 15 minutes, then hands you an action list. 4,220 forks | Use it when your own side project needs traffic, instead of hiring an SEO consultant |
| [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) | 570 | Hands the repetitive parts of SaaS growth to an agent that runs daily: watch new search terms, check competitor backlinks, submit to directories | Use it for growth once the side project is running |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 65 | 194 software ideas collected from real Reddit help requests, each linking to the original thread | Browse it when picking a direction. You are looking at real demand, not guesswork |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 388 | Scrapes local businesses from Google Maps and auto-builds a preview site with each shop's name. Built for the Brazilian market | The approach transfers to the Chinese market: scrape Dianping listings, build a preview site, pitch site-building in person |

### Investing

| Project | Stars | What it is | How to use it |
|---|---|---|---|
| [stock-skill](https://github.com/xiongcp/stock-skill) | 124 | Chinese-language skill for Claude Code: recognizes K-line structure and does risk checks on A-shares, HK and US stocks, with backtesting | Ask Claude Code about the K-line structure of a stock |
| [wickline](https://github.com/keptaduona/wickline) | 355 | Desktop charting app: live crypto, stocks, ETFs, indices, forex and futures; write your own JS indicators and backtest them | A TradingView replacement that keeps data local |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 450 | US options terminal: positions, Greeks, P/L, exit alerts, paper trading. Connects to tastytrade, Alpaca or Public | One window replaces the ten browser tabs an options trader normally keeps open |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 522 | A benchmark for LLM trading agents. News is replayed at the minute it was published, so a backtest cannot peek at the future | Check its leaderboard before trusting any trading agent |
| [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE) | 354 | Replay console for market-making backtests: real recorded Binance order books, showing frame by frame what the engine saw and decided | For validating market-making strategies. It does not place orders itself |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 614 | Chinese-language guide to handling unemployment: how N, N+1 and 2N are computed, claiming unemployment insurance, social security and housing fund, each item citing the official policy with a verification date | Read it once, about an hour. It is organized by stage: before, first 7 days, 3 months, 6 months, 1 year |

### Productivity

| Project | Stars | What it is | How to use it |
|---|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | 121k | Gives coding agents a design review standard, so the UI they produce no longer looks AI-made | Install it when writing front end. The landing pages you build for merchants directly affect whether they buy |
| [res](https://github.com/alextnetto/res) | 327 | Studies a SaaS product through the browser, documents how it works, and packages everything needed to rebuild it. Never touches production data | Before building a competing product, use it to understand the incumbent |
| [open-code-review](https://github.com/alibaba/open-code-review) | 58k | Alibaba's code review: a rules engine plus an LLM, with line-level comments | Everyday code review |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 372 | Self-hosted platform that shows where you rank in Google and how AI search answers mention you, running on your own Cloudflare account | Sell "AI search visibility" audits to small sites, another service to monetize |
| [t3code](https://github.com/pingdotgg/t3code) | 88k | Control Claude Code and Codex on your computer from a phone | Pick up tasks when you are away from the desk |

### Withdrawn this run

For several runs I listed the "CoreGold virtual card engine" as the top recommendation. On inspection the entire repository is a single README with no code, containing a sign-up link with a referral code. It is an advertisement. Please disregard the earlier recommendation.

## 2. GitHub daily tier

Source: the GitHub Trending page (`since=daily`). Rows and order exactly as GitHub shows them, with rank. Tags are direction markers I added and do not affect the ranking.

| Rank | Project | Stars | Tag | What it is |
|---|---|---|---|---|
| 1 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 33k | | 85-skill bug hunting and red-team bundle |
| 2 | [superpowers](https://github.com/obra/superpowers) | 332k | | Agent skills framework plus software development methodology |
| 3 | [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 70k | | Turns all software into command lines that agents can call |
| 4 | [minimind](https://github.com/jingyaogong/minimind) | 75k | | Train a 64M-parameter model from scratch in two hours |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 21k | | Cursor plugin spec and official plugins |
| 6 | [firecrawl](https://github.com/firecrawl/firecrawl) | 216k | | Infrastructure that lets agents search and scrape the web |
| 7 | [nginx](https://github.com/nginx/nginx) | 34k | | Official NGINX repository |
| 8 | [openvino](https://github.com/openvinotoolkit/openvino) | 14k | | Intel's toolkit for optimizing and deploying AI inference |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 78k | design | 52 editorial diagram types, generated by the agent as self-contained HTML plus SVG |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | | Researches any topic across Reddit, X, YouTube and HN, then writes a sourced summary |
| 11 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | | Google's official Agent Skills library, used with the Stitch MCP |
| 12 | [app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 11k | | Handbook for avoiding App Store and Google Play rejections, 125 rejection patterns |
| 13 | [opensre](https://github.com/Tracer-Cloud/opensre) | 18k | engineering | CI/CD reliability agent that diagnoses your own broken pipelines |
| 14 | [AFFiNE](https://github.com/toeverything/AFFiNE) | 82k | | Knowledge base, a Notion plus Miro alternative |
| 15 | [Ghost-Downloader-3](https://github.com/XiaoYouChR/Ghost-Downloader-3) | 24k | | Downloader, Chinese project |
| 16 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 21k | | Open-source OpusClip alternative, turns long videos into subtitled short clips |

## 3. GitHub weekly tier

Source: the GitHub Trending page (`since=weekly`). Rows and order exactly as GitHub shows them, with rank.

| Rank | Project | Stars | Week | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +1.2k | | Agent workspace: plan, annotate and review code, send feedback back to the agent in one click |
| 2 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +2.7k | | Google's official Agent Skills library |
| 3 | [modern-web-guidance-src](https://github.com/GoogleChrome/modern-web-guidance-src) | 12k | +1.4k | | Keeps your coding agent up to date on the latest web best practices |
| 4 | [nod](https://github.com/n8n-io/nod) | 6.3k | +2.7k | | n8n's personal agent with its own computer: chases invoices, cancels trials |
| 5 | [open-code-review](https://github.com/alibaba/open-code-review) | 58k | +1.7k | engineering | Alibaba code review, rules engine plus LLM |
| 6 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | +4.7k | | Researches any topic across platforms, then writes a sourced summary |
| 7 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 60k | +922 | | Lets coding agents drive Chrome DevTools |
| 8 | [claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 9.5k | +1.1k | investing | Trader skill pack: market analysis, charting, screener |
| 9 | [ag-ui](https://github.com/ag-ui-protocol/ag-ui) | 23k | +808 | | Protocol for agent interaction with frontend applications |
| 10 | [astryx](https://github.com/meta/astryx) | 35k | +1.4k | design | Meta's open-source design system, agent-ready |
| 11 | [HermesEnabler](https://github.com/pookjw/HermesEnabler) | 2.8k | +251 | | Enables Hermès watch faces on any Apple Watch |
| 12 | [sure](https://github.com/we-promise/sure) | 19k | +945 | investing | Personal finance app |
| 13 | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | 56k | +2.1k | | Official Obsidian: teaches agents to use Obsidian and Markdown |
| 14 | [univer](https://github.com/dream-num/univer) | 32k | +731 | | AI office SDK: editing, calculation, collaboration |
| 15 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +2.7k | | Local video editing for agents, 42 FFmpeg tools |

13 projects have been on this board for 59 consecutive runs. nod and obsidian-skills for 25 runs.

## 4. Quarterly tier

GitHub publishes no official quarterly list. Below are the 30 most-starred repositories created in the last 90 days, queried through the GitHub Search API and sorted by stars, with rank.

| Rank | Project | Stars | Created | Tag | What it is |
|---|---|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh plugin, use DeepSeek and Kimi frontier models with no login or API key |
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
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22k | 10-18 | | Unlocks AI throughput on GeForce 20, 30 and 40 cards, up to 2x |
| 23 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 21k | 10-29 | | Download manager written in pure Rust |
| 24 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20k | 10-07 | | Parametric 3D CAD in pure Rust, with MCP automation |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19k | 09-30 | | Nonlinear video editor written in pure Rust |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19k | 09-16 | | Photoshop alternative for Mac |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19k | 10-07 | | Word processor written in pure Rust |
| 28 | [math](https://github.com/openai/math) | 19k | 10-06 | | OpenAI's Lean project, no description |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17k | 10-13 | | Runs Switch games natively on iPhone, iPad and Mac |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17k | 09-27 | | Viral videos made with Claude Opus 5.5, with their prompts |

## 5. Yearly tier

GitHub publishes no official yearly list. Below are the 30 most-starred repositories created in the last 365 days, queried through the GitHub Search API and sorted by stars, with rank.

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
| 10 | [gstack](https://github.com/garrytan/gstack) | 143k | 03-11 | | Garry Tan's Claude Code setup: review, QA and release tools |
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
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 89k | 01-22 | | Command-line proxy that cuts token use 60% to 90% on common dev commands |
| 28 | [t3code](https://github.com/pingdotgg/t3code) | 88k | 02-08 | engineering | Control Claude Code from any phone |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | 04-04 | job-search | AI job-search agent: scans job boards and scores each role against your CV |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 85k | 03-29 | | Open-source agentic video production system |

---

2026-12-03. The daily and weekly tiers come from the GitHub Trending page, with rows and order unchanged.
