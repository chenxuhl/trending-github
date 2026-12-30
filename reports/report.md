# GitHub project radar (2026-12-30)

[Chinese edition](report-zh.md). Tags are editorial labels: side hustle, investing, and job hunting are use cases; engineering and design are productivity areas. “New” marks the first appearance in the same-named table versus the previous issue.

Correction: the previous issue described [superdesk-one/superdesk](https://github.com/superdesk-one/superdesk) as pointing only to a closed beta and pricing page. The current README shows a hosted comparison page available without sign-in and a beta signup; the repository contains a README, documentation, and screenshots, but no runnable source. This issue excludes it as an open-source tool. The script now treats NOASSERTION as no SPDX license and tests the real metadata and complete topics; this does not claim the hosted product is malware.

## 1. Recommended picks

“New” marks recommendations added this issue.

### Side hustle

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,414 |  | LinkedIn writing skills that draft posts and comments in a client’s voice for approval (MIT). | Install the plugin, feed old posts to set the voice, and let the client approve and publish. Ghostwriting reference: Velora lists $650/month for 8 posts, not verified sales. |
| [contentskills](https://github.com/blotato/contentskills) | 1,330 |  | Local content skills that storyboard and edit vertical video for human review (MIT). | Use the setup URL in the README, import client footage, and review each cut; publishing needs Blotato. Fiverr’s AI-video guide lists a $50 median, not a sale guarantee. |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 1,942 |  | MIT GraphRAG SaaS with Docker, Neo4j, Milvus, and cited cross-document answers. | Run init.sh and Docker Compose, then test the offline example. Private deployment is a service idea; ZBJ lists CNY 1,000-5,000, with no sales data. |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,869 |  | MIT skills use TubeLab MCP to research YouTube niches, outliers, comments, and sponsors. | Run `npx skills add TubeLabHQ/youtube-research-skills` and connect TubeLab MCP. Channel audits are a service path; an industry article quotes Playstack at $500. |

### Investing

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,862 |  | MIT open-source trading agent for research, backtests, paper trading, and broker connections. | Install `vibe-trading-ai`, run `vibe-trading init`, and start in paper mode. Check backtest assumptions and broker permissions before live trading. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 849 |  | Self-hosted US options terminal with Greeks, risk, paper trading, and backtests (PolyForm Noncommercial). | Install with `pipx install zeus-options-terminal`, connect a broker or import CSV, then use paper trading. The license forbids commercial use. |
| [wickline](https://github.com/keptaduona/wickline) | 540 |  | MIT charting terminal with multi-market data, 100 indicators, and JavaScript strategy backtests. | Install the Windows, macOS, or Linux release. Inspect charts and test strategies; backtests are not trading advice. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 |  | MIT US-stock backtester replays news by publication time to check for look-ahead bias. | Run `riskaware backtest --compare buy_and_hold,ema_bounce`, then inspect news and fill timestamps. Validate independently before live use. |

### Productivity

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | 133,049 | New | Apache-2.0 design skills for coding agents to build interfaces and run critique and audit. | Run `npx impeccable install`, reload the coding agent, then run `/impeccable init`. Start by critiquing an existing page. |
| [WinRust](https://github.com/HuhDept/WinRust) | 20,195 | New | Rust Windows shell replacement for the taskbar and file tools (MIT or Apache-2.0). | Download from Releases and try the 15-minute temporary mode first. The unsigned installer should be tested in a VM per the README. |
| [tailremote](https://github.com/LewisOrton/tailremote) | 19,997 | New | AGPL-3.0 remote desktop host that connects a browser to your device over Tailscale or LAN. | Install on your own host and connect only through your tailnet or a trusted LAN. Limit access to known accounts and devices. |
| [context-mode](https://github.com/mksglu/context-mode) | 45,216 |  | ELv2 local agent plugin that stores tool output in SQLite and returns searched excerpts. | Install the plugin for your agent as shown in the README, then test it on a long-output task. The hosted Gateway costs extra. |

## 2. GitHub daily

Full [GitHub Trending daily](https://github.com/trending?since=daily) list in GitHub order; stars include today's gain. Tags do not affect rank. “New” compares this table with the previous issue.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 13,096 (+2,086) |  | Design | One prompt turns into 2D game art and playable games |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 30,439 (+2,508) |  | Engineering | Autonomous red-team pentest agent with evidence-backed findings |
| 3 | [Horizon](https://github.com/Thysrael/Horizon) | 23,824 (+1,197) |  | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 4 | [agent-wechat](https://github.com/thisnick/agent-wechat) | 5,163 (+1,877) |  | Engineering | Open-source WeChat client with CLI and agent API |
| 5 | [raea](https://github.com/shinyobjectz/raea) | 7,854 (+295) | New |  | Render React motion and 3D scenes on your GPU |
| 6 | [ragflow](https://github.com/infiniflow/ragflow) | 96,690 (+280) | New |  | RAG and context infrastructure for agents |
| 7 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,308 (+1,676) |  |  | One CLI to read and search across social platforms |
| 8 | [skills](https://github.com/mattpocock/skills) | 360,851 (+1,134) | New |  | Matt Pocock’s skills for engineers |
| 9 | [impeccable](https://github.com/pbakaus/impeccable) | 133,049 (+561) | New | Design | Design and review interfaces with coding agents |
| 10 | [everything](https://github.com/HeyPuter/everything) | 17,562 (+692) | New |  | Open-source effort to rebuild software from scratch |
| 11 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 277,531 (+390) | New |  | An open-source agent that learns user preferences |

## 3. GitHub weekly

Full [GitHub Trending weekly](https://github.com/trending?since=weekly) list in GitHub order; stars include this week's gain. Tags do not affect rank. “New” compares this table with the previous issue.

| Rank | Project | Stars (this week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 23,828 (+7,285) |  | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 2 | [NOCA](https://github.com/NVIDIA/NOCA) | 14,517 (+7,007) | New |  | CLI to run desktop agents on isolated machines |
| 3 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 15,417 (+8,120) |  | Engineering | Turns any website into a typed API client |
| 4 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 13,097 (+5,225) |  | Design | One prompt turns into 2D game art and playable games |
| 5 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 103,246 (+2,906) |  | Design | Real-time face swap and one-click video deepfake |
| 6 | [cinetic](https://github.com/Leonxlnx/cinetic) | 15,789 (+5,743) |  | Design | Coding agents make product launch motion films |
| 7 | [GNM](https://github.com/google/GNM) | 11,397 (+3,589) |  | Engineering | Google parametric human models and perception stack |
| 8 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 175,811 (+8,920) |  | Design | UI/UX design skill: 80 styles and 22 stack guides |
| 9 | [mlflow](https://github.com/mlflow/mlflow) | 30,861 (+1,505) |  | Engineering | ML and LLM experiment tracking and deployment platform |
| 10 | [anarlog](https://github.com/fastrepl/anarlog) | 15,352 (+2,379) |  | Engineering | Local-first AI meeting notes, a Granola alternative |
| 11 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,312 (+6,938) | New |  | One CLI to read and search across social platforms |
| 12 | [echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,560 (+1,641) |  | Engineering | Turn old Echo speakers into local Home Assistant satellites |
| 13 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,414 (+2,594) | New | Side hustle | 12 skills for writing LinkedIn content |
| 14 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,862 (+2,686) |  | Investing | HKU open-source personal trading agent |
| 15 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 30,447 (+7,201) | New | Engineering | Autonomous red-team pentest agent with evidence-backed findings |
| 16 | [sandbox-runtime](https://github.com/anthropics/sandbox-runtime) | 8,747 (+1,075) | New |  | OS-level filesystem and network restrictions for processes |
| 17 | [or-tools](https://github.com/google/or-tools) | 16,899 (+2,132) | New | Engineering | Google toolkit for operations research and scheduling |
| 18 | [MinerU](https://github.com/opendatalab/MinerU) | 89,051 (+3,455) | New | Engineering | Convert complex documents to LLM-ready formats |

## 4. Quarter

GitHub has no official quarterly chart. This is the top 30 repositories created in the last 90 days by stars, queried through the Search API and sorted by total stars. “New” compares this table with the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 84,788 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket |
| 2 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,538 |  | 2026-10-17 | Python | Debloat Android TV over Wi-Fi |
| 3 | [ARTEX](https://github.com/BaaRai/ARTEX) | 58,294 |  | 2026-10-08 | Go | Self-hosted autonomous pentest system with evidence |
| 4 | [craft-anything](https://github.com/storytold/craft-anything) | 57,206 |  | 2026-10-31 | Rust | Understand how any software works, then build your own |
| 5 | [freefall](https://github.com/walidboulanouar/freefall) | 47,048 |  | 2026-12-15 | Python | macOS voice and screen agent, any model |
| 6 | [Argus](https://github.com/Ray-lea/Argus) | 43,705 |  | 2026-10-12 | Rust | Windows task manager written in Rust |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 41,915 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modeling |
| 8 | [unslop](https://github.com/heydamir/unslop) | 35,253 |  | 2026-10-29 | JavaScript | Turns AI-looking UI into designed interfaces |
| 9 | [rattle](https://github.com/anthropics/rattle) | 34,362 |  | 2026-12-17 | Rust | Anthropic formally verified language, research preview |
| 10 | [harness2](https://github.com/google-research/harness2) | 34,004 |  | 2026-10-06 | Python | Google's agent harness |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,473 |  | 2026-10-08 | JavaScript | Skill for interactive isometric system illustrations |
| 12 | [Arke](https://github.com/Koimsurai/Arke) | 31,365 |  | 2026-11-08 | Rust | Fast Rust-built Windows file explorer |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,298 |  | 2026-10-16 | Python | DeepSeek official large-scale inference framework |
| 14 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 28,094 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 15 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 26,583 |  | 2026-11-07 | Rust | Rust file manager that never freezes, dual panes |
| 16 | [mitnc](https://github.com/the-shop/mitnc) | 26,116 |  | 2026-12-19 | - | MIT-style licence that excludes named AI labs |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,993 |  | 2026-10-11 | TypeScript | Cross-platform adult content client, mind copyright |
| 18 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,874 |  | 2026-10-31 | TypeScript | Prototype of a more autonomous DeepSeek agent system |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,252 |  | 2026-10-18 | C | Unlocks AI compute on 20/30/40-series cards |
| 20 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,603 |  | 2026-10-07 | Rust | Pure-Rust parametric 3D CAD with MCP |
| 21 | [blood](https://github.com/anomalyco/blood) | 23,511 |  | 2026-12-12 | C | New programming language built for speed with refinement types |
| 22 | [iDroid](https://github.com/tiann/iDroid) | 23,385 |  | 2026-12-09 | C++ | Run unmodified iOS natively on Android |
| 23 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 23,076 |  | 2026-10-16 | JavaScript | DeepSeek Harness management tool |
| 24 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,835 |  | 2026-10-29 | Python | Reverse-engineer any video shot by shot into VIDEO.md |
| 25 | [math](https://github.com/openai/math) | 22,361 |  | 2026-10-06 | Lean | OpenAI math formalization repo, no description |
| 26 | [agent_skills](https://github.com/janestreet/agent_skills) | 22,220 |  | 2026-11-03 | - | Jane Street agent skills collection |
| 27 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,959 |  | 2026-11-07 | JavaScript | Old Android phone as a desktop control panel |
| 28 | [WinRust](https://github.com/HuhDept/WinRust) | 20,195 | New | 2026-11-17 | Rust | Rust replacement for Windows shell and file tools |
| 29 | [tailremote](https://github.com/LewisOrton/tailremote) | 19,997 | New | 2026-12-02 | C | Lightweight remote desktop over Tailscale or LAN |
| 30 | [wordcraft](https://github.com/storytold/wordcraft) | 19,896 |  | 2026-10-07 | Rust | Clean-room word processor written in pure Rust |

## 5. Year

GitHub has no official yearly chart. This is the top 30 repositories created in the last 365 days by stars, queried through the Search API and sorted by total stars. “New” compares this table with the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 515,694 |  | 2026-04-14 | TypeScript | Reverse engineer anything, from app behavior to binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 360,852 |  | 2026-02-03 | Shell | Matt Pocock’s skills for engineers |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 331,757 |  | 2026-01-18 | JavaScript | Agent harness performance optimization system |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 302,389 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,940 |  | 2026-01-27 | - | CLAUDE.md based on Karpathy's LLM coding observations |
| 6 | [orca](https://github.com/stablyai/orca) | 223,120 |  | 2026-03-17 | TypeScript | Run a bot fleet on your own subscriptions |
| 7 | [ponytail](https://github.com/DietrichGebert/ponytail) | 221,929 |  | 2026-06-12 | JavaScript | Makes agents code like a lazy senior dev |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,018 |  | 2026-03-31 | Rust | Agent-maintained Rust museum exhibit |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 166,526 |  | 2026-04-03 | Python | Codebase and docs into a knowledge graph, no vector store |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 148,803 |  | 2026-03-31 | - | Brand design systems collected as DESIGN.md files |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,418 |  | 2026-03-11 | TypeScript | Trustworthy agent code: review, QA, destructive-command guard |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 137,821 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 135,040 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 14 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,312 |  | 2026-02-24 | Python | One CLI to read and search across social platforms |
| 15 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,455 |  | 2026-04-04 | Go | Proxy and skill that makes agents say less |
| 16 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,438 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skill pack |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 125,300 |  | 2026-03-02 | TypeScript | Open-source app teams use to manage agents |
| 18 | [t3code](https://github.com/pingdotgg/t3code) | 117,175 |  | 2026-02-08 | TypeScript | Control Claude Code and Codex from any device |
| 19 | [hyperframes](https://github.com/heygen-com/hyperframes) | 116,381 |  | 2026-03-10 | TypeScript | HeyGen open-source AI video editor |
| 20 | [archify](https://github.com/tt-a1i/archify) | 115,440 |  | 2026-04-15 | JavaScript | Codebase into interactive diagrams or a one-page answer |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 114,027 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,337 |  | 2026-03-06 | Python | Agents run nanochat research on a single GPU |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 103,028 |  | 2026-09-24 | JavaScript | dsh plugin calls frontier models without login, unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,261 |  | 2026-03-15 | TypeScript | Turns code into a question-answering knowledge graph |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,731 |  | 2026-02-13 | TypeScript | One endpoint to 540 providers and 311 free models |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,722 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,463 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,904 |  | 2026-03-29 | Python | Prompt-to-finished-video agent production system |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,716 |  | 2026-01-22 | Rust | Cuts dev-command token use by 60-90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,596 |  | 2026-04-04 | JavaScript | Job search agent: scores roles and tailors ATS resumes |
