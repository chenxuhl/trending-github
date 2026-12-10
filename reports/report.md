# GitHub Project Radar (2026-12-10)

[Chinese edition](report-zh.md)。Verification this period uncovered a star-farm clone cluster: three Windows crypto apps created on the same day (ai-crypto-signals, crypto-grid-bot, crypto-portfolio-tracker) with an identical fork count (87), roughly 100KB in size, no language, and a README badge pointing at someone else's repository. The pattern is now encoded in the script's `isScamware()` with selftest assertions, and this period's data excludes them automatically. A quantitative platform calling itself "TradingView DNA", jastxmarket (2 forks, mostly marketing prose), was not recommended. Six of the daily chart's 12 entries are new; hindsight (agent memory) and context-mode (context slimming) both matter for daily agent work and made the recommendations. Tags are editorial: side business, investing and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

## I. Recommendations

**New** marks first-time recommendations this period.

### Side business

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 616 |  | A short-video production pipeline inside your coding agent: the agent writes a storyboard and sends a web preview link; you leave notes and approve, and the video renders locally as vertical video. Ships a material library (themes, effects, transitions, sounds), voiceover and scheduling skills. Runs entirely on your machine; nothing is uploaded. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg, about 2.5GB full (about 1GB lite). Monetization: make Douyin/Reels shorts for local businesses per clip, test-quote 50–100 RMB per clip with one revision; or deploy it whitelabeled for agencies on a monthly fee as the README suggests — the MIT license allows commercial use. |
| [sellbird](https://github.com/ethanplusai/sellbird) | 9,861 | **New** | An open-source outreach platform that runs on your own machine (formerly Harvey): uses your existing Claude or ChatGPT subscription to find target companies and decision makers, verify emails, write personalized cold emails, send them and handle replies — with per-email approval before anything goes out. AGPL-3.0, Python 3.11+. | Clone, install dependencies (Python 3.11+), connect your own model subscription and sending channel, then trial-run on a 20-person list with per-email approval. Monetization: run cold outreach for yourself or local businesses; mind anti-spam law in target markets, and AGPL requires open-sourcing if you offer it as a modified service. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 550 |  | A handbook-style course for A-share quant research (not trading software): 8 core modules and 31 lectures covering point-in-time data governance, factor evaluation, machine learning, Barra risk models and portfolio optimization, with 31 runnable Python scripts and a full offline test suite. The README states plainly that synthetic data verifies engineering logic only and proves no returns. | After cloning, run the scripts lecture by lecture (Python 3.11+, dependencies via uv); each lecture ships offline unit tests. Learning path: get the factor-evaluation and portfolio-optimization lectures running first, then substitute your own data; going live requires connecting a compliant market-data and trading interface yourself. |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 77,051 |  | Consolidates market data, news and filings for your watchlist into a daily briefing, replacing manual checks across sites. | Configure `STOCK_LIST`, model and notification channel in GitHub Actions. Start with three stocks you know well, verify prices, filing dates and source text in the report, then decide whether to keep the push. Free data sources may rate-limit. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 548 |  | A US-stock backtesting tool that replays the market by each news item's actual publication time, checking whether a strategy treats after-hours news as intraday knowledge; includes a public LLM trading-agent leaderboard and frozen historical market data. | Run `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against a moving-average strategy, then spot-check one trade's news time against the next open's fill time. Some news sources need separate licensing. |

### Efficiency

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 35,436 | **New** | A local plugin that keeps coding-agent tool output out of the context window: output first goes into a local sandbox and SQLite index, and the agent pulls only the part it asks for — the project's own benchmark shows a 99.4% median byte saving on outputs over 10KB; works with 11 agents including Claude Code, Codex and Pi, zero telemetry. The plugin is free forever under an ELv2 source-available license; a separate paid hosted Gateway service shares the brand. | Install `context-mode` per the README (npm package) and wire it into your agent's hooks; data lives in `~/.context-mode`, one database per project, fully offline after install. Built for long debugging sessions: one measured case compressed 281K bytes of output to about 800 context tokens. The paid part is the cloud Gateway; the plugin itself runs free and local. |
| [hindsight](https://github.com/hindsightai/hindsight) | 68,450 | **New** | An agent memory system (MIT) aimed at making agents learn over time, not just recall conversations; claims state-of-the-art long-term-memory benchmark results over vanilla RAG and knowledge graphs, with an arXiv paper. Built by hindsight.ai (formerly Vectorize), shipped as an API plus clients. | `pip install hindsight-api` to run the local API, then follow the docs to write and query agent memories; cookbook and integration examples at hindsight.ai/oss. Fits agent projects that must remember user preferences and work state across sessions. |
| [openbot](https://github.com/nightly-labs/openbot) | 15,786 | **New** | A local-first desktop workspace for persistent AI teammates: each agent gets its own workspace and conversation, with task queues, file transfers, an embedded browser and agent-to-agent messaging; supports Codex, Claude Code, Grok, Cursor, Cline and more (12 agents) over ACP. PolyForm Noncommercial license — no commercial use. | Install the desktop app and connect the agent CLIs you are already signed in to; queue long tasks to run unattended. Caution from the README: agents run with full access and no per-action confirmation after first-launch consent — run only trusted tasks and keep backups; the license forbids commercial use. |
| [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | A Rust inference engine that spreads open models across GPU, RAM and SSD in layers, so everyday Macs and PCs run large models without a new GPU card; works on Apple Silicon, NVIDIA, AMD, Intel or plain CPU, and one click connects it to the agent you already use (Pi, OpenCode, Codex and more). | Download the installer from the website (macOS/Windows/Linux all covered); on servers install the CLI only with `curl -fsSL https://magnitude.dev/install.sh \| sh`; then serve models locally as the backend for your coding agents instead of renting cloud GPUs. |
| [astryx](https://github.com/meta/astryx) | 35,774 |  | Meta's internal design system, now open source (Beta): grown over eight years inside Meta where it powered 13,000+ apps, now shipping 150+ accessible components, brand-level theming, dark mode and a CLI as one system; styles are authored with StyleX but invisible to consumers, overridable with Tailwind or plain CSS; API, docs and CLI are designed so a person and an AI assistant build the same way. MIT. | `npm install @astryxdesign/core` (requires React 19+); docs and Storybook at astryx.atmeta.com, with a Sandbox page for direct trials; when building a new UI, feed the same docs to your agent to generate pages. The project is in Beta and APIs may change. |

## II. GitHub daily chart

Full [GitHub Trending daily list](https://github.com/trending?since=daily) in GitHub's original order. Stars today come from the page's `stars today`; tags are editorial and do not affect ranking. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Today | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | +1,598 | Engineering | An open-source inference engine that spreads models across GPU, RAM and SSD. |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 10,025 |  | +601 | Engineering | A security research project for red-team assessments. Listed for ranking only. |
| 3 | [Unsloth](https://github.com/unslothai/unsloth) | 82,908 |  | +344 | Engineering | Runs or trains language and image models through a local UI. |
| 4 | [hindsight](https://github.com/hindsightai/hindsight) | 68,450 | **New** | +1,573 | Engineering | An agent memory system built for long-term learning, with a paper and benchmarks. |
| 5 | [ruflo](https://github.com/ruvnet/ruflo) | 83,838 |  | +465 | Engineering | A multi-agent orchestration framework for swarm collaboration, autonomous workflows and conversational AI systems, compatible with Claude Code, Codex and more. |
| 6 | [context-mode](https://github.com/mksglu/context-mode) | 35,436 | **New** | +114 | Engineering | A local plugin that keeps tool output out of your agent's context window. |
| 7 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 6,417 | **New** | +504 | Engineering | An all-in-one local AI studio for the desktop: chat, image and video generation plus a coding agent, no Docker or terminal needed. |
| 8 | [LangBot](https://github.com/langbot-app/LangBot) | 20,698 | **New** | +265 | Engineering | A production-grade IM bot platform: connects Discord, Slack, Telegram, WeChat, Feishu, DingTalk and QQ, with agent, knowledge-base and plugin orchestration. |
| 9 | [sellbird](https://github.com/ethanplusai/sellbird) | 9,861 | **New** | +264 | Side business | An open-source cold-outreach platform that runs on your own model subscription, approving every email before it sends. |
| 10 | [rancher](https://github.com/rancher/rancher) | 26,386 |  | +169 | Engineering | A container management platform. |
| 11 | [ai-money-maker-handbook](https://github.com/XiaomingX/ai-money-maker-handbook) | 9,839 | **New** | +232 | Side business | A bilingual list of AI side-hustle playbooks; it is a collection of methods, not runnable software. |
| 12 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,239 |  | +202 | Engineering | A distributed search and analytics engine. |

## III. GitHub weekly chart

Full [GitHub Trending weekly list](https://github.com/trending?since=weekly) in GitHub's original order. Periods count how many local samples saw the project on the weekly chart, not consecutive weeks. Tags are editorial and do not affect ranking. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | This week | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [OpenUI](https://github.com/thesysdev/openui) | 22,110 |  | +6,157 | Design | Shows result components directly in the chat interface instead of text alone. 7 periods on chart. |
| 2 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,209 |  | +7,360 | Design | Distills brand design systems into DESIGN.md files for UI work to reference. 8 periods on chart. |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | +4,609 | Engineering | An open-source inference engine that spreads models across GPU, RAM and SSD. |
| 4 | [basalt](https://github.com/jesdga95/basalt) | 5,161 |  | +2,308 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. 6 periods on chart. |
| 5 | [openworker](https://github.com/andrewyng/openworker) | 22,586 |  | +2,660 | Engineering | An assistant that organizes local files and handles desktop tasks under granted permissions. |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 58,948 | **New** | +8,593 | Engineering | Turns a personal computer into a local model service for chat or coding tools. |
| 7 | [Orca](https://github.com/stablyai/orca) | 169,751 |  | +17,969 | Engineering | Runs your own coding assistants in parallel and lets you view, intervene in and review results in a workspace. 8 periods on chart. |
| 8 | [oMLX](https://github.com/jundot/omlx) | 25,289 |  | +1,097 | Engineering | Serves model inference from Apple Silicon devices using batching and SSD caching. |
| 9 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,278 |  | +1,541 | Engineering | The development repository for Bitcoin Core node software. 5 periods on chart. |
| 10 | [Infisical](https://github.com/Infisical/infisical) | 33,534 |  | +2,562 | Engineering | Centralizes app secrets, certificates and access so each service stops keeping its own copy. |
| 11 | [formal-math](https://github.com/anthropics/formal-math) | 2,384 |  | +750 | Engineering | A set of Lean 4 mathematical proofs verifiable per project, not a general solver. 8 periods on chart. |
| 12 | [plugins](https://github.com/cursor/plugins) | 22,795 |  | +1,758 | Engineering | The Cursor plugin specification and examples for packaging editor extensions. 8 periods on chart. |
| 13 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,120 | **New** | +1,118 | Side business | A self-hostable WhatsApp CRM template for organizing customer conversations. |
| 14 | [archify](https://github.com/tt-a1i/archify) | 106,955 | **New** | +4,378 | Design | An agent skill turning ideas, plans or codebases into interactive diagrams. |
| 15 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 82,868 |  | +3,451 | Engineering | Collects recent public discussion across platforms into research summaries with checkable sources. 70 periods on chart. |
| 16 | [mcp-server-guide](https://github.com/figma/mcp-server-guide) | 2,530 | **New** | +268 | Engineering | Figma's official guide to using its MCP server. |
| 17 | [agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) | 4,358 | **New** | +654 | Engineering | A cross-harness, self-improving memory layer for AI agents (Go). |
| 18 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 13,116 |  | +2,241 | Engineering | Cross-platform remote desktop software, also reachable through a browser. 8 periods on chart. |

## IV. Quarterly ranking

GitHub has no official quarterly ranking. The GitHub Search API returned these 30 repositories created in the past 90 days, ranked by total stars, not stars gained during the quarter. Sources crawl independently, so star counts may differ slightly between tables. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,485 |  | 2026-09-24 | Engineering | A dsh plugin for calling third-party models; service terms and quotas were not verified. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,897 |  | 2026-09-30 | Design | A photo editor written in Rust for direct retouching. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,106 |  | 2026-10-17 | Engineering | Organizes Android TV preinstalled apps and the home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 58,948 |  | 2026-09-24 | Engineering | Turns a personal computer into a local model service for chat or coding tools. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 51,101 |  | 2026-10-31 | Engineering | Helps developers understand how software works and attempt their own implementation. |
| 6 | [magpie](https://github.com/yetone/magpie) | 47,291 |  | 2026-09-23 | Engineering | Connects your existing model subscriptions to a single call entry point. |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 42,063 |  | 2026-10-25 | Engineering | Uses DeepSeek Harness on a phone or connects to sessions on your computer. |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,274 |  | 2026-09-18 | Engineering | Converts text judgments into choice, score or yes/no values instead of free text. |
| 9 | [ARTEX](https://github.com/BaaRai/ARTEX) | 35,769 |  | 2026-10-08 | Engineering | A research platform for security assessments. Listed for ranking only. |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,154 |  | 2026-09-29 | Engineering | Drag a file in to convert formats locally without upload sites. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,004 |  | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric illustrations. |
| 12 | [unslop](https://github.com/heydamir/unslop) | 28,329 |  | 2026-10-29 | Design | Makes visual edits to generated interfaces to reduce the one-layout-fits-all look. |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,956 |  | 2026-10-16 | Engineering | An inference framework for large-scale DeepSeek model deployment. |
| 14 | [harness2](https://github.com/google-research/harness2) | 27,699 |  | 2026-10-06 | Engineering | Adjusts an assistant's prompts, tools and execution via task feedback without touching model weights. |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 27,543 |  | 2026-09-26 | Design | Guides coding assistants to make short films with style prompts and sample footage. |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,429 |  | 2026-09-13 | Engineering | A plugin letting assistants take part in software design and review proposals. |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,362 |  | 2026-10-31 | Engineering | A prototype system studying how assistants complete multi-step tasks autonomously. |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,958 |  | 2026-09-16 | Engineering | Lets assistants operate web pages and handle browser tasks. |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,133 |  | 2026-09-24 | Design | Brings a SteamOS-like gaming interface to Android devices. |
| 20 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,047 |  | 2026-10-29 | Engineering | Manages file downloads on Windows, macOS and Linux. |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,845 |  | 2026-09-30 | Engineering | A Rust application for reading and editing PDF files. |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,391 |  | 2026-10-18 | Engineering | A low-level tool adjusting tensor operation limits on some GeForce cards; performance not tested here. |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,773 |  | 2026-10-07 | Engineering | A parametric 3D CAD application in pure Rust, with desktop, web and MCP automation. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,721 |  | 2026-09-30 | Design | A nonlinear video editor written in pure Rust. |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,146 |  | 2026-10-07 | Engineering | A word processor written in pure Rust. |
| 26 | [math](https://github.com/openai/math) | 19,120 |  | 2026-10-06 | Engineering | An OpenAI public repository related to mathematics, currently without a description. |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,112 |  | 2026-09-16 | Design | An image editing app for macOS positioned as a Photoshop alternative. |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,106 |  | 2026-11-03 | Engineering | Jane Street's public assistant skills, split by task. |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,509 |  | 2026-10-13 | Engineering | A compatibility project exploring native execution of Switch games on Apple devices. |
| 30 | [rea-video](https://github.com/JuneYaooo/rea-video) | 17,477 | **New** | 2026-10-29 | Design | Breaks any video down shot by shot — filmed, AI-generated or coded — and shows how to remake it, output in the open VIDEO.md format. |

## V. Yearly ranking

GitHub has no official yearly ranking. The GitHub Search API returned these 30 repositories created in the past 365 days, ranked by total stars, not stars gained during the year. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 494,835 |  | 2026-04-14 | Engineering | An analysis tool for studying software behavior and binary implementations. |
| 2 | [skills](https://github.com/mattpocock/skills) | 343,699 |  | 2026-02-03 | Engineering | Packages everyday software engineering tasks as reusable coding assistant skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 320,304 |  | 2026-01-18 | Engineering | Configures habits, memory and checks for coding assistants rather than repeating setup per project. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 292,764 |  | 2026-08-13 | Engineering | A DeepSeek assistant runtime that assembles capabilities through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,729 |  | 2026-01-27 | Engineering | A single CLAUDE.md that turns common coding pitfalls into instructions for assistants. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 207,940 |  | 2026-06-12 | Engineering | Prompts coding assistants to find the smallest working change and avoid unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,639 |  | 2026-03-31 | Engineering | The public Rust implementation of the `claw` command-line assistant runtime. |
| 8 | [Orca](https://github.com/stablyai/orca) | 169,752 |  | 2026-03-17 | Engineering | A workspace for managing multiple coding assistants and inspecting each one's output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 159,143 |  | 2026-04-03 | Engineering | Turns code, documents and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,113 |  | 2026-03-11 | Engineering | Adds code review, QA and evidence for changes to coding assistants' delivery workflows. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,209 |  | 2026-03-31 | Design | A collection of brand design system descriptions for projects to reference. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 127,644 |  | 2026-02-19 | Design | Uses reference images and browser checks to guide an assistant's web design decisions. |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,854 |  | 2026-04-04 | Engineering | Shortens assistant replies and tool output while retaining access to the originals. |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 125,247 |  | 2026-04-09 | Engineering | A fully-local open-source voice workstation: voice cloning, voice design, video dubbing, dictation, transcription and audiobook creation in 646 languages; AGPL-3.0. |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,820 |  | 2026-02-15 | Engineering | Packages software development practices as repeatable coding assistant skills. |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,752 |  | 2026-03-02 | Engineering | An application for managing multiple assistants and their work assignments. |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,105 |  | 2026-02-24 | Engineering | Gives an assistant connectors for reading and searching public content across platforms. |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,722 |  | 2026-04-28 | Design | A local-first collaborative workspace for prototypes, websites and presentations. |
| 19 | [archify](https://github.com/tt-a1i/archify) | 106,955 |  | 2026-04-15 | Design | Turns plans or codebase structures into interactive diagrams for explaining a design. |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,814 |  | 2026-03-06 | Engineering | Runs repeated nanochat training experiments on a single GPU using an assistant. |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 98,015 |  | 2026-03-10 | Design | Composes footage in HTML and renders the result to MP4. |
| 22 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,485 |  | 2026-09-24 | Engineering | A dsh plugin for accessing third-party models. Service terms and quotas were not verified. |
| 23 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,224 |  | 2026-05-31 | Engineering | Brings AI tools into a self-hosted workspace. |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,014 |  | 2026-03-15 | Engineering | Turns code relationships into an interactive knowledge graph to explore, search and query. |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 94,800 |  | 2026-02-08 | Engineering | Monitors and controls coding assistant sessions from a phone or another computer. |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,247 |  | 2026-02-13 | Engineering | Routes model requests through one OpenAI-compatible endpoint and switches providers by quota. |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,863 |  | 2026-01-08 | Engineering | Brings live events worldwide into one dashboard and exposes the data to applications. |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,324 |  | 2026-01-22 | Engineering | Compresses common development command output so an assistant has less text to read. |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,664 |  | 2026-04-04 | Job search | Matches openings against a CV before applying, then tailors materials to the role. |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,671 |  | 2026-03-29 | Design | Lets an assistant organize source material and production steps into a video project. |
