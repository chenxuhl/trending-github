# GitHub project radar (2026-12-29)

[Chinese edition](report-zh.md). Tags are editorial labels: side hustle, investing and job hunting are use cases; engineering and design are productivity areas. "New" marks items entering that table for the first time versus the previous issue. We verified 15 repos this issue and added one more promo repo to the script blocklist: `elthinshorde6389/betflow-sports-betting-signals` poses as a sports-betting analytics platform, but the repo holds DLLs and filler files, its README download button points to an off-site link, a workflow auto-commits every two hours to fake activity, its topics are a kafka/snowflake stack unrelated to the description, and a NOASSERTION license slipped past the old rule; NOASSERTION now counts as no license, with positive and negative selftest cases. Verified and not recommended: `huifer/affiliate-to-cross-border-ecommerce` is an unlicensed tutorial repo, not a runnable tool; `open-net-worth-ai/open-net-worth` lets its AI edit the ledger and place trades, a high self-hosting risk; `zandy700/Ultimater` claims to predict supply-chain shocks but its README describes a news, portfolio and stock-analysis workspace. `MakeSomeFakeNews/lemon-ecom` is a real open-source cross-border ERP (GPL-3.0, 33 forks, active) but only 146 stars, so it stays a side-hustle research candidate.

## 1. Recommended picks

"New" marks projects entering the recommendation list for the first time this issue.

### Side hustle

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,956 |  | LinkedIn content skills: 12 skills draft posts, comments and replies in your voice and wait for approval before publishing (MIT). | `codex plugin marketplace add sergebulaev/linkedin-skills`, or add the plugin in claude.ai, and feed a few old posts to set the voice. Monetize: run LinkedIn for B2B founders, priced per post or monthly. |
| [contentskills](https://github.com/blotato/contentskills) | 1,295 | New | Content skill pack for AI agents: writes scripts, edits vertical video, schedules posts, ships a white-label template; runs locally (MIT). | Run `/plugin install contentskills --marketplace blotato/contentskills` then tell the agent to set it up and review cuts in the local web app. Money: short-video operations for local businesses with white-label delivery; the client supplies footage and a human still approves each cut. |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 1,930 |  | Multi-tenant knowledge-graph SaaS: upload docs to extract entities and relations, Neo4j plus Milvus retrieval, self-hosted via Docker (MIT). | Clone, run `./scripts/init.sh` with a SiliconFlow key, start with Docker Compose. Monetize: private deployments for enterprise knowledge Q&A, setup fee or yearly maintenance; based on Yuxi, old data does not auto-upgrade. |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,855 |  | AI skills: find YouTube niches, break down outlier videos, titles and thumbnails, data via TubeLab MCP (MIT). | `npx skills add TubeLabHQ/youtube-research-skills`, connect TubeLab MCP. Monetize: topic and packaging audits for small channels; search and analysis burn quota, reading channel data is free. |

### Investing

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,626 |  | HKU open-source personal trading agent: factor research, backtests, paper and shadow accounts, broker connectors (MIT). | `pip install vibe-trading-ai`, then `vibe-trading init` to pick a model and start with paper trading. No orders by default; scheduled runs cost model fees, check backtest assumptions before going live. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 839 | New | Self-hosted US options terminal: Greeks, P/L and risk, paper trading, backtests back to 2005, read-only broker access (PolyForm Noncommercial). | `pipx install zeus-options-terminal && zeus`, then connect a broker in Settings or upload a CSV. The license is noncommercial only; it never places real orders. |
| [wickline](https://github.com/keptaduona/wickline) | 537 |  | Free open-source charting terminal: live crypto, stock and futures data, 100 indicators and option chains, JS strategies with backtests (MIT). | Install the Windows/macOS/Linux build from Releases, browse charts then write JS strategies with backtests. Replaces a paid TradingView plan; verify indicators and backtest assumptions before real money. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 |  | US stock backtester that replays news at its real publish time to catch look-ahead bias, with an LLM leaderboard (MIT). | `riskaware backtest --compare buy_and_hold,ema_bounce` to compare strategies, then spot-check one trade's news and fill timestamps. |

### Productivity

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 174,838 | New | UI/UX design skill: 80 styles, 194 product-type palettes and font pairings, 22 framework guides, BM25 search (MIT). | `npm i -g ui-ux-pro-max-cli` then `uipro init --ai claude`. Branding and logo generation sit behind a paid premium tier. |
| [context-mode](https://github.com/mksglu/context-mode) | 45,036 | New | Local plugin that keeps tool output in a local SQLite sandbox and returns only the slice the agent asks for (ELv2 source-available). | `claude plugin marketplace add mksglu/context-mode` then install the plugin. Needs Node 24+; data stays on your machine, the hosted Gateway is a separate paid service. |
| [Horizon](https://github.com/Thysrael/Horizon) | 22,689 |  | Self-hosted AI news radar: pulls global news by topic and writes a daily bilingual briefing, pushable to Feishu and more (MIT). | Clone, add a model key and your feeds per the README, run once to get a briefing. Replaces a paid news aggregator; quality depends on the feeds and model you pick. |
| [cinetic](https://github.com/Leonxlnx/cinetic) | 15,217 |  | Motion design skill for coding agents: give a product brief, it writes the script, animates, cuts to music and exports the film (MIT). | `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, or install the Codex/Claude Code plugin. Local rendering needs Python 3.10+ and FFmpeg; you get the film and its source. |

## 2. GitHub daily trending

Full [GitHub Trending daily](https://github.com/trending?since=daily) list in GitHub order; the star column includes today's gain. Tags are editorial labels and do not affect ranking. "New" marks repos entering this table for the first time versus the previous issue.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 10,847 (+1,492) |  | Design | One prompt turns into 2D game art and playable games |
| 2 | [Horizon](https://github.com/Thysrael/Horizon) | 22,689 (+1,853) |  | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 3 | [agent-wechat](https://github.com/thisnick/agent-wechat) | 3,609 (+841) | New | Engineering | Open-source WeChat client with CLI and agent API |
| 4 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 28,326 (+1,546) | New | Engineering | Autonomous red-team pentest agent with evidence-backed findings |
| 5 | [warp](https://github.com/NVIDIA/warp) | 8,713 (+680) |  | Engineering | NVIDIA's Python framework for GPU simulation and robotics |
| 6 | [lusor](https://github.com/lusor-ai/lusor) | 2,629 (+920) |  | Engineering | Real iPhones and Android devices in the cloud for agents |
| 7 | [or-tools](https://github.com/google/or-tools) | 16,561 (+605) |  | Engineering | Google's operations research toolkit for scheduling problems |
| 8 | [Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 1,716 (+532) |  | Engineering | Patched Chromium fingerprint browser, isolated profiles |
| 9 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 128,680 (+2,232) |  |  | One CLI reads many social platforms, zero API fees |
| 10 | [MinerU](https://github.com/opendatalab/MinerU) | 88,366 (+1,071) |  | Engineering | Turns PDF and Office files into LLM-ready markdown |
| 11 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,956 (+910) |  | Side hustle | 12 skills that write LinkedIn posts, comments and cadence |

## 3. GitHub weekly trending

Full [GitHub Trending weekly](https://github.com/trending?since=weekly) list in GitHub order; the star column includes this week's gain. Tags are editorial labels and do not affect ranking. "New" marks repos entering this table for the first time versus the previous issue.

| Rank | Project | Stars (this week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 22,689 (+6,163) |  | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 2 | [GNM](https://github.com/google/GNM) | 11,052 (+5,340) |  | Engineering | Google parametric human models and perception stack |
| 3 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 14,719 (+7,825) |  | Engineering | Turns any website into a typed API client |
| 4 | [cinetic](https://github.com/Leonxlnx/cinetic) | 15,217 (+6,968) |  | Design | Coding agents make product launch motion films |
| 5 | [3FS](https://github.com/deepseek-ai/3FS) | 13,050 (+1,672) |  | Engineering | DeepSeek distributed file system for AI training and inference |
| 6 | [OpenHack](https://github.com/openhackai/OpenHack) | 6,487 (+2,828) |  | Engineering | Open-source pentest harness where agents run the attack |
| 7 | [anarlog](https://github.com/fastrepl/anarlog) | 15,167 (+2,923) |  | Engineering | Local-first AI meeting notes, a Granola alternative |
| 8 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,626 (+3,228) |  | Investing | HKU open-source personal trading agent |
| 9 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 102,973 (+2,978) |  | Design | Real-time face swap and one-click video deepfake |
| 10 | [mlflow](https://github.com/mlflow/mlflow) | 30,764 (+1,426) |  | Engineering | ML and LLM experiment tracking and deployment platform |
| 11 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 10,848 (+3,153) | New | Design | One prompt turns into 2D game art and playable games |
| 12 | [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 8,582 (+1,405) |  | Design | 66 ready-made UI transitions plus an agent skill |
| 13 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 174,838 (+8,272) | New | Design | UI/UX design skill: 80 styles and 22 stack guides |
| 14 | [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 55,754 (+2,473) |  | Engineering | 3,823 agent skills with catalog search |
| 15 | [garak](https://github.com/NVIDIA/garak) | 13,647 (+2,314) |  | Engineering | NVIDIA's LLM vulnerability scanner |
| 16 | [echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,395 (+1,556) | New | Engineering | Turn old Echo speakers into local Home Assistant satellites |
| 17 | [Argus](https://github.com/Ray-lea/Argus) | 41,897 (+10,904) |  |  | Windows task manager written in Rust, 4 issues on chart |

## 4. Quarterly chart

GitHub has no official quarterly chart. This is the top 30 repos created in the last 90 days by stars, queried through the Search API and sorted by total stars. "New" marks repos entering this table for the first time versus the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 83,436 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket |
| 2 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,325 |  | 2026-10-17 | Python | Debloat Android TV over Wi-Fi |
| 3 | [craft-anything](https://github.com/storytold/craft-anything) | 56,717 |  | 2026-10-31 | Rust | Understand how any software works, then build your own |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 56,491 |  | 2026-10-08 | Go | Self-hosted autonomous pentest system with evidence |
| 5 | [freefall](https://github.com/walidboulanouar/freefall) | 46,312 |  | 2026-12-15 | Python | macOS voice and screen agent, any model |
| 6 | [Argus](https://github.com/Ray-lea/Argus) | 41,899 |  | 2026-10-12 | Rust | Windows task manager written in Rust |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 41,233 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modeling |
| 8 | [unslop](https://github.com/heydamir/unslop) | 34,857 |  | 2026-10-29 | JavaScript | Turns AI-looking UI into designed interfaces |
| 9 | [rattle](https://github.com/anthropics/rattle) | 34,126 |  | 2026-12-17 | Rust | Anthropic formally verified language, research preview |
| 10 | [harness2](https://github.com/google-research/harness2) | 33,921 |  | 2026-10-06 | Python | Google's agent harness |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,379 |  | 2026-10-08 | JavaScript | Skill for interactive isometric system illustrations |
| 12 | [Arke](https://github.com/Koimsurai/Arke) | 29,974 |  | 2026-11-08 | Rust | Fast Rust-built Windows file explorer |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,280 |  | 2026-10-16 | Python | DeepSeek official large-scale inference framework |
| 14 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 27,812 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 15 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,847 |  | 2026-10-31 | TypeScript | Prototype of a more autonomous DeepSeek agent system |
| 16 | [mitnc](https://github.com/the-shop/mitnc) | 25,845 |  | 2026-12-19 | — | MIT-style licence that excludes named AI labs |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,713 |  | 2026-10-11 | TypeScript | Cross-platform adult content client, mind copyright |
| 18 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 25,558 |  | 2026-11-07 | Rust | Rust file manager that never freezes, dual panes |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,148 |  | 2026-10-18 | C | Unlocks AI compute on 20/30/40-series cards |
| 20 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,324 |  | 2026-10-07 | Rust | Pure-Rust parametric 3D CAD with MCP |
| 21 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 22,749 |  | 2026-10-16 | JavaScript | DeepSeek Harness management tool |
| 22 | [iDroid](https://github.com/tiann/iDroid) | 22,688 |  | 2026-12-09 | C++ | Run unmodified iOS natively on Android |
| 23 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,590 |  | 2026-10-29 | Python | Reverse-engineer any video shot by shot into VIDEO.md |
| 24 | [math](https://github.com/openai/math) | 22,316 |  | 2026-10-06 | Lean | OpenAI math formalization repo, no description |
| 25 | [agent_skills](https://github.com/janestreet/agent_skills) | 22,111 |  | 2026-11-03 | — | Jane Street agent skills collection |
| 26 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,659 |  | 2026-11-07 | JavaScript | Old Android phone as a desktop control panel |
| 27 | [blood](https://github.com/anomalyco/blood) | 20,156 | New | 2026-12-12 | C | New programming language built for speed with refinement types |
| 28 | [wordcraft](https://github.com/storytold/wordcraft) | 19,815 |  | 2026-10-07 | Rust | Clean-room word processor written in pure Rust |
| 29 | [learnharness](https://github.com/amosblomqvist/learnharness) | 19,680 | New | 2026-10-16 | TypeScript | Agent harness that teaches you difficult subjects |
| 30 | [kiri](https://github.com/libracoder/kiri) | 19,580 | New | 2026-11-02 | Rust | Drop-in Docker-compatible container runtime in Rust |

## 5. Year

GitHub has no official yearly chart. This is the top 30 repos created in the last 365 days by stars, queried through the Search API and sorted by total stars. "New" marks repos entering this table for the first time versus the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 514,149 |  | 2026-04-14 | TypeScript | Reverse engineer anything, from app behavior to binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 359,469 |  | 2026-02-03 | Shell | Matt Pocock's engineering skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 331,091 |  | 2026-01-18 | JavaScript | Agent harness performance optimization system |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 301,742 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,681 |  | 2026-01-27 | — | CLAUDE.md based on Karpathy's LLM coding observations |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 221,214 |  | 2026-06-12 | JavaScript | Makes agents code like a lazy senior dev |
| 7 | [orca](https://github.com/stablyai/orca) | 220,171 |  | 2026-03-17 | TypeScript | Run a bot fleet on your own subscriptions |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,005 |  | 2026-03-31 | Rust | Agent-maintained Rust museum exhibit |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 166,028 |  | 2026-04-03 | Python | Codebase and docs into a knowledge graph, no vector store |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 147,973 |  | 2026-03-31 | — | Brand design systems collected as DESIGN.md files |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,241 |  | 2026-03-11 | TypeScript | Trustworthy agent code: review, QA, destructive-command guard |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 137,214 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 134,635 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,248 |  | 2026-04-04 | Go | Proxy and skill that makes agents say less |
| 15 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 128,683 |  | 2026-02-24 | Python | undefined |
| 16 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,206 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skill pack |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 125,035 |  | 2026-03-02 | TypeScript | Open-source app teams use to manage agents |
| 18 | [hyperframes](https://github.com/heygen-com/hyperframes) | 115,698 |  | 2026-03-10 | TypeScript | HeyGen open-source AI video editor |
| 19 | [t3code](https://github.com/pingdotgg/t3code) | 115,628 |  | 2026-02-08 | TypeScript | Control Claude Code and Codex from any device |
| 20 | [archify](https://github.com/tt-a1i/archify) | 115,035 |  | 2026-04-15 | JavaScript | Codebase into interactive diagrams or a one-page answer |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 113,871 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,137 |  | 2026-03-06 | Python | Agents run nanochat research on a single GPU |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 102,674 |  | 2026-09-24 | JavaScript | dsh plugin calls frontier models without login, unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,106 |  | 2026-03-15 | TypeScript | Turns code into a question-answering knowledge graph |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,387 |  | 2026-02-13 | TypeScript | One endpoint to 540 providers and 311 free models |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,654 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,364 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,677 |  | 2026-03-29 | Python | Prompt-to-finished-video agent production system |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,541 |  | 2026-01-22 | Rust | Cuts dev-command token use by 60–90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,367 |  | 2026-04-04 | JavaScript | Job search agent: scores roles and tailors ATS resumes |
