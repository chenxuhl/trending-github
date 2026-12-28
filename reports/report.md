# GitHub Project Radar (2026-12-28)

[Chinese edition](report-zh.md). Tags are editorial labels: side hustle, investing and job hunting are use cases; engineering and design are productivity directions. "New" marks a project entering that table for the first time relative to the previous report. 30 repositories verified today; four star-farmed or promotional repos were newly identified and added to the script's blocklist: `JORDANLAB19/thermo-scientific-amira`, `Bozkurt2002/hedge` and `L3iborisov07/goose-ai` are one template posing as commercial-software setup pages (0 forks, topics stuffed with review/pc/portable, README download buttons to off-site pages), and `superdesk-one/superdesk` has no source, only pointing to a closed-beta site and pricing page. Verified but not recommended: `Albert-Weasker/awesome-geo-benchmarks` is a vendor dataset with UTM links; `sommons-1589/headhunter-ai-job-search-agent` has 0 forks and topics that do not match its language; `nekt0/free-trading-apis` is a browser workspace calling public free endpoints; `the-shop/mitnc` is only a licence text; `hpoenixf/fundlix`, `vipulawl/reddit-leads` and `mobiledevloperlab/nimoteshot` have too few stars. `51bodila/awesome-chatgpt-trading` and its already-retracted sibling `quant-trading-math`, flagged on 12-19 as template trading star-farms, are not recommended this issue.

## 1. Recommended picks

"New" marks projects newly entering the recommendations this issue.

### Side hustle

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,131 | New | LinkedIn content skills: 12 skills draft posts, comments and replies in your voice and wait for approval before publishing (MIT). | `codex plugin marketplace add sergebulaev/linkedin-skills`, or add the plugin in claude.ai, and feed a few old posts to set the voice. Monetize: run LinkedIn for B2B founders, priced per post or monthly. |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 939 | New | Self-hosted SEO and AI-visibility dashboard: Google rankings and what AI answers say about you, on your own Cloudflare account (AGPL-3.0). | Deploy to Cloudflare per docs/SELF_HOSTING.md and add your search and AI keys. Monetize: monthly AI-visibility audits for local businesses, hosted in the client's account. |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 949 |  | Multi-tenant knowledge-graph SaaS: upload docs to extract entities and relations, Neo4j plus Milvus retrieval, self-hosted via Docker (MIT). | Clone, run `./scripts/init.sh` with a SiliconFlow key, start with Docker Compose. Monetize: private deployments for enterprise knowledge Q&A, setup fee or yearly maintenance; based on Yuxi, old data does not auto-upgrade. |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,852 |  | AI skills: find YouTube niches, break down outlier videos, titles and thumbnails, data via TubeLab MCP (MIT). | `npx skills add TubeLabHQ/youtube-research-skills`, connect TubeLab MCP. Monetize: topic and packaging audits for small channels; search and analysis burn quota, reading channel data is free. |

### Investing

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,327 |  | HKU open-source personal trading agent: factor research, backtests, paper and shadow accounts, broker connectors (MIT). | `pip install vibe-trading-ai`, then `vibe-trading init` to pick a model and start with paper trading. No orders by default; scheduled runs cost model fees, check backtest assumptions before going live. |
| [wickline](https://github.com/keptaduona/wickline) | 536 | New | Free open-source charting terminal: live crypto, stock and futures data, 100 indicators and option chains, JS strategies with backtests (MIT). | Install the Windows/macOS/Linux build from Releases, browse charts then write JS strategies with backtests. Replaces a paid TradingView plan; verify indicators and backtest assumptions before real money. |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 50,314 |  | Financial K-line foundation model: pretrained on 45 exchanges, open mini/small/base weights, AAAI 2026 (MIT). | `pip install -r requirements.txt`, pull Hugging Face weights and forecast with `KronosPredictor`. Repo stalled after 2026-04, treat as a research baseline; forecasts are not trading signals. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 | New | US stock backtester that replays news at its real publish time to catch look-ahead bias, with an LLM leaderboard (MIT). | `riskaware backtest --compare buy_and_hold,ema_bounce` to compare strategies, then spot-check one trade's news and fill timestamps. |

### Productivity

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [Horizon](https://github.com/Thysrael/Horizon) | 21,222 | New | Self-hosted AI news radar: pulls global news by topic and writes a daily bilingual briefing, pushable to Feishu and more (MIT). | Clone, add a model key and your feeds per the README, run once to get a briefing. Replaces a paid news aggregator; quality depends on the feeds and model you pick. |
| [wondelai/skills](https://github.com/wondelai/skills) | 4,314 | New | 67 agent skills turning business-book methods for product, marketing and UX into workflows, with 14 guided projects (MIT). | `/plugin marketplace add wondelai/skills` then install the collections you need, or copy the skills folders per the README. Run a workflow before a launch, pricing change or refactor; state stays in your project's docs/. |
| [anarlog](https://github.com/fastrepl/anarlog) | 14,953 |  | Local-first AI meeting notes: no bot joins the call, records device audio, transcripts and summaries stay in local SQLite (MIT). | On macOS run `brew install --cask anarlog`; Windows/Linux beta builds from the site. Use built-in models or your own key; get consent before recording a meeting. |
| [cinetic](https://github.com/Leonxlnx/cinetic) | 14,461 |  | Motion design skill for coding agents: give a product brief, it writes the script, animates, cuts to music and exports the film (MIT). | `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, or install the Codex/Claude Code plugin. Local rendering needs Python 3.10+ and FFmpeg; you get the film and its source. |

## 2. GitHub daily trending

[GitHub Trending daily](https://github.com/trending?since=daily), full list in GitHub's original order; the stars column includes today's gain. Tags are editorial labels and do not affect ranking. "New" marks projects entering this chart for the first time relative to the previous report.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 21,222 (+1,579) | New | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 2 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 9,170 (+770) | New | Design | One prompt turns into 2D game art and playable games |
| 3 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 126,917 (+1,913) | New |  | One CLI reads many social platforms, zero API fees |
| 4 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,131 (+675) | New | Side hustle | 12 skills that write LinkedIn posts, comments and cadence |
| 5 | [or-tools](https://github.com/google/or-tools) | 16,014 (+649) | New | Engineering | Google's operations research toolkit for scheduling problems |
| 6 | [MinerU](https://github.com/opendatalab/MinerU) | 87,298 (+963) | New | Engineering | Turns PDF and Office files into LLM-ready markdown |
| 7 | [demolab](https://github.com/google-gemini/demolab) | 11,354 (+504) | New | Engineering | Skills and scripts behind the official Gemini demos |
| 8 | [whisper](https://github.com/openai/whisper) | 116,352 (+204) | New | Engineering | OpenAI open-source speech recognition model |
| 9 | [Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 1,226 (+227) | New | Engineering | Patched Chromium fingerprint browser, isolated profiles |
| 10 | [everything](https://github.com/HeyPuter/everything) | 14,704 (+1,529) | New | Engineering | Project rebuilding the world’s software from scratch, open source |
| 11 | [pi-web](https://github.com/agegr/pi-web) | 9,559 (+200) | New | Engineering | Web UI for the pi coding agent |
| 12 | [lusor](https://github.com/lusor-ai/lusor) | 1,829 (+58) | New | Engineering | Real iPhones and Android devices in the cloud for agents |
| 13 | [warp](https://github.com/NVIDIA/warp) | 8,126 (+230) | New | Engineering | NVIDIA's Python framework for GPU simulation and robotics |

## 3. GitHub weekly trending

[GitHub Trending weekly](https://github.com/trending?since=weekly), full list in GitHub's original order; the stars column includes this week's gain. Tags are editorial labels and do not affect ranking. "New" marks projects entering this chart for the first time relative to the previous report.

| Rank | Project | Stars (week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [GNM](https://github.com/google/GNM) | 10,636 (+6,797) | New | Engineering | Google parametric human models and perception stack |
| 2 | [OpenHack](https://github.com/openhackai/OpenHack) | 6,252 (+3,707) | New | Engineering | Open-source pentest harness where agents run the attack |
| 3 | [cinetic](https://github.com/Leonxlnx/cinetic) | 14,461 (+8,024) | New | Design | Coding agents make product launch motion films |
| 4 | [Horizon](https://github.com/Thysrael/Horizon) | 21,222 (+4,365) | New | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 5 | [3FS](https://github.com/deepseek-ai/3FS) | 12,973 (+2,004) | New | Engineering | DeepSeek distributed file system for AI training and inference |
| 6 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 13,987 (+7,331) | New | Engineering | Turns any website into a typed API client |
| 7 | [anarlog](https://github.com/fastrepl/anarlog) | 14,953 (+3,474) | New | Engineering | Local-first AI meeting notes, a Granola alternative |
| 8 | [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 55,477 (+2,930) | New | Engineering | 3,823 agent skills with catalog search |
| 9 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,327 (+3,217) | New | Investing | HKU open-source personal trading agent |
| 10 | [mlflow](https://github.com/mlflow/mlflow) | 30,648 (+1,320) | New | Engineering | ML and LLM experiment tracking and deployment platform |
| 11 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 102,674 (+2,940) | New | Design | Real-time face swap and one-click video deepfake |
| 12 | [garak](https://github.com/NVIDIA/garak) | 13,508 (+2,921) | New | Engineering | NVIDIA's LLM vulnerability scanner |
| 13 | [immich](https://github.com/immich-app/immich) | 124,497 (+1,863) | New | Engineering | Self-hosted photo and video library |
| 14 | [Argus](https://github.com/Ray-lea/Argus) | 40,100 (+11,111) |  |  | Windows task manager written in Rust, 4 issues on chart |
| 15 | [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 8,388 (+1,326) | New | Design | 66 ready-made UI transitions plus an agent skill |

## 4. Quarterly chart

GitHub has no official quarterly chart. This is a Search API query for the 30 most-starred repositories created in the last 90 days, sorted by total stars. "New" marks projects entering this chart for the first time relative to the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [photocraft](https://github.com/storytold/photocraft) | 86,345 |  | 2026-09-30 | Rust | Photo editor written from scratch in pure Rust |
| 2 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 81,944 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,113 |  | 2026-10-17 | Python | Debloat Android TV over Wi-Fi |
| 4 | [craft-anything](https://github.com/storytold/craft-anything) | 56,425 |  | 2026-10-31 | Rust | Understand how any software works, then build your own |
| 5 | [ARTEX](https://github.com/BaaRai/ARTEX) | 55,161 |  | 2026-10-08 | Go | Self-hosted autonomous pentest system with evidence |
| 6 | [freefall](https://github.com/walidboulanouar/freefall) | 45,478 |  | 2026-12-15 | Python | macOS voice and screen agent, any model |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 40,487 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modeling |
| 8 | [Argus](https://github.com/Ray-lea/Argus) | 40,100 |  | 2026-10-12 | Rust | Windows task manager written in Rust |
| 9 | [unslop](https://github.com/heydamir/unslop) | 34,458 |  | 2026-10-29 | JavaScript | Turns AI-looking UI into designed interfaces |
| 10 | [rattle](https://github.com/anthropics/rattle) | 33,851 |  | 2026-12-17 | Rust | Anthropic formally verified language, research preview |
| 11 | [harness2](https://github.com/google-research/harness2) | 33,777 |  | 2026-10-06 | Python | Google's agent harness |
| 12 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,298 |  | 2026-10-08 | JavaScript | Skill for interactive isometric system illustrations |
| 13 | [Arke](https://github.com/Koimsurai/Arke) | 28,822 | New | 2026-11-08 | Rust | Fast Rust-built Windows file explorer |
| 14 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,267 |  | 2026-10-16 | Python | DeepSeek official large-scale inference framework |
| 15 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 27,570 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,817 |  | 2026-10-31 | TypeScript | Prototype of a more autonomous DeepSeek agent system |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,578 |  | 2026-10-11 | TypeScript | Cross-platform adult content client, mind copyright |
| 18 | [mitnc](https://github.com/the-shop/mitnc) | 25,549 | New | 2026-12-19 | — | MIT-style licence that excludes named AI labs |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,032 |  | 2026-10-18 | C | Unlocks AI compute on 20/30/40-series cards |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 24,677 |  | 2026-09-30 | Rust | PDF reader and editor written from scratch in pure Rust |
| 21 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 24,539 | New | 2026-11-07 | Rust | Rust file manager that never freezes, dual panes |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,223 |  | 2026-10-07 | Rust | Pure-Rust parametric 3D CAD with MCP |
| 23 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 22,443 |  | 2026-10-16 | JavaScript | DeepSeek Harness management tool |
| 24 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,324 |  | 2026-10-29 | Python | Reverse-engineer any video shot by shot into VIDEO.md |
| 25 | [math](https://github.com/openai/math) | 22,225 |  | 2026-10-06 | Lean | OpenAI math formalization repo, no description |
| 26 | [iDroid](https://github.com/tiann/iDroid) | 22,112 | New | 2026-12-09 | C++ | Run unmodified iOS natively on Android |
| 27 | [agent_skills](https://github.com/janestreet/agent_skills) | 21,878 |  | 2026-11-03 | — | Jane Street agent skills collection |
| 28 | [filmcraft](https://github.com/storytold/filmcraft) | 20,417 |  | 2026-09-30 | Rust | Nonlinear video editor written from scratch in pure Rust |
| 29 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,337 | New | 2026-11-07 | JavaScript | Old Android phone as a desktop control panel |
| 30 | [wordcraft](https://github.com/storytold/wordcraft) | 19,747 | New | 2026-10-07 | Rust | Clean-room word processor written in pure Rust |

## 5. Annual chart

GitHub has no official annual chart. This is a Search API query for the 30 most-starred repositories created in the last 365 days, sorted by total stars. "New" marks projects entering this chart for the first time relative to the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 512,796 |  | 2026-04-14 | TypeScript | Reverse engineer anything, from app behavior to binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 358,662 |  | 2026-02-03 | Shell | Matt Pocock's engineering skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 330,482 |  | 2026-01-18 | JavaScript | Agent harness performance optimization system |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 301,228 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,479 |  | 2026-01-27 | — | CLAUDE.md based on Karpathy's LLM coding observations |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 220,606 |  | 2026-06-12 | JavaScript | Makes agents code like a lazy senior dev |
| 7 | [orca](https://github.com/stablyai/orca) | 217,420 |  | 2026-03-17 | TypeScript | Run a bot fleet on your own subscriptions |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,028 |  | 2026-03-31 | Rust | Agent-maintained Rust museum exhibit |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 165,627 |  | 2026-04-03 | Python | Codebase and docs into a knowledge graph, no vector store |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 147,328 |  | 2026-03-31 | — | Brand design systems collected as DESIGN.md files |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,090 |  | 2026-03-11 | TypeScript | Trustworthy agent code: review, QA, destructive-command guard |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 136,598 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 134,278 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,065 |  | 2026-04-04 | Go | Proxy and skill that makes agents say less |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,032 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skill pack |
| 16 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 126,917 |  | 2026-02-24 | Python | One CLI reads many social platforms, zero API fees |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 124,825 |  | 2026-03-02 | TypeScript | Open-source app teams use to manage agents |
| 18 | [hyperframes](https://github.com/heygen-com/hyperframes) | 115,064 |  | 2026-03-10 | TypeScript | HeyGen open-source AI video editor |
| 19 | [archify](https://github.com/tt-a1i/archify) | 114,706 |  | 2026-04-15 | JavaScript | Codebase into interactive diagrams or a one-page answer |
| 20 | [t3code](https://github.com/pingdotgg/t3code) | 114,383 |  | 2026-02-08 | TypeScript | Control Claude Code and Codex from any device |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 113,745 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,046 |  | 2026-03-06 | Python | Agents run nanochat research on a single GPU |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 102,440 |  | 2026-09-24 | JavaScript | dsh plugin calls frontier models without login, unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 97,950 |  | 2026-03-15 | TypeScript | Turns code into a question-answering knowledge graph |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,042 |  | 2026-02-13 | TypeScript | One endpoint to 540 providers and 311 free models |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,575 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,289 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,463 |  | 2026-03-29 | Python | Prompt-to-finished-video agent production system |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,401 |  | 2026-01-22 | Rust | Cuts dev-command token use by 60–90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,065 |  | 2026-04-04 | JavaScript | Job search agent: scores roles and tailors ATS resumes |
