# GitHub Project Radar (2026-12-15 intraday refresh)

[Chinese edition](report-zh.md). Tags are editorial: side-hustle, investing and job-search mark use cases; engineering and design mark productivity directions. Star counts are today's afternoon snapshot — an intraday refresh; the charts have shifted since the morning edition. "New" marks projects that entered that table for the first time versus the previous report. 21 repositories were checked today and one scam repo dropped (`busygktrider92-lab/job-search-bot`, an HTML landing-page shell whose install button points at the author's own github.io); the intraday refresh checked 7 more newcomers: `flectar/mail`, `rusty-teams` and `job-agent` are real projects, `Understand-Anything` moved from Egonex-AI to KnowifyLab (redirect confirmed, same project), and Kronos is back on the chart with a stalled repo. jastxmarket, which claims "TradingView DNA", still has 2 forks and stays excluded.

## 1. Recommended

"New" marks a project newly recommended this issue.

### Side hustle

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,599 |  | Feed it a competitor link; it scrapes ad libraries, pixels, SEO templates and social evidence into a teardown report that cites every claim (MIT). | `npx reverse-engineer-marketing <url>` for a first report. To sell: one-page teardowns for cross-border sellers at ¥500–2000 each; a source on every claim offsets AI distrust. The README promotes the author's own asset library; the tool is free. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,060 |  | 32 marketing skills: research, positioning, copy, SEO, ads, email, plus a deep local-business pack, written by a working marketer (MIT). | `npx skills add boringmarketer/boring-marketing-skills`, then `/start-here` with a business name. To sell: monthly marketing for local businesses — review management and landing pages in batches. |
| [sellbird](https://github.com/ethanplusai/sellbird) | 11,424 | New | Open-source outreach platform: finds decision makers, verifies emails, writes cold email one by one, nothing sends without approval, runs on your Claude/ChatGPT plan (AGPL-3.0). | `sellbird connect` in Claude Code, build a search profile, approve before sending. To sell: your own outbound, or outbound as a service for small B2B teams. Cold email is bound by the recipient country's anti-spam law. |
| [contentskills](https://github.com/blotato/contentskills) | 820 |  | A short-video production line inside your coding agent: agent writes the storyboard, renders locally, nothing leaves the machine (MIT). | Tell the agent "setup", preview at localhost:3000; needs Node 22+ and FFmpeg. To sell: per-video work for local businesses at ¥50–100 each, or a white-labelled deployment billed monthly. |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 791 |  | Self-hosted SEO and AI-visibility platform: Google rankings plus how four AI assistants mention you, with an MCP server (AGPL-3.0). | Deploy to your own Cloudflare per docs/SELF_HOSTING.md. To sell: monthly "AI search visibility" monitoring for client sites. AGPL: served modifications must be open-sourced. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,942 |  | Quant math teaching repo: 10 levels, 50 formulas, each with a plain explanation and runnable Python, plus interview questions (MIT). | Clone, run `pytest` to check the environment, work through the levels from valuation to portfolio optimisation. Study material, not a live system. The same author's awesome-chatgpt-trading overlaps; you don't need both. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 669 |  | Self-hosted US options terminal: positions and Greeks, P/L and risk, paper trading, options backtests to 2005, connects to three brokers or CSV (non-commercial). | `pip install zeus-options-terminal` (Python 3.10+); start on CSV or paper trading before a real account. Personal use fine; commercial use needs a licence. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 555 |  | A US equity backtester that replays by actual news publication time and catches strategies that peeked at after-hours news; ships an LLM trading-agent leaderboard. | `riskaware backtest --compare buy_and_hold,ema_bounce`, then spot-check one trade's news timestamp against its fill. Good for testing "my LLM picks winners" claims. |

### Productivity

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [shannon](https://github.com/KeygraphHQ/shannon) | 54,359 |  | An autonomous AI pentester: reads source for attack paths, runs real exploits to prove them, from the local CLI (AGPL-3.0). | `npx @keygraph/shannon@latest`, configure interactively, scan your own web app. Authorized assets only. To earn: bounties — but platforms walled up in 2026; treat it as a lottery ticket. |
| [llmfit](https://github.com/AlexsJones/llmfit) | 41,032 |  | Rust CLI: reads your CPU, RAM, GPU and VRAM and lists which open models and quantisations fit, with cluster mode (MIT). | `cargo install llmfit` and run it. Run before buying hardware or downloading weights — it saves the "20GB download, doesn't fit" loop. |
| [libredesk](https://github.com/abhinavxd/libredesk) | 5,262 |  | Single-binary self-hosted support desk: email, web chat and WhatsApp in one inbox, with knowledge base, AI assistant and auto-assignment (AGPL-3.0). | Grab the release binary or run via Docker, connect IMAP, embed the chat widget. To sell: deploy and operate for small businesses, replacing per-seat SaaS. |
| [xtool](https://github.com/xtool-org/xtool) | 18,403 | New | A cross-platform Xcode replacement: build, sign and deploy iOS apps with SwiftPM on Linux, Windows and macOS; 2.0 beta adds hot reload (MIT). | Install per xtool.sh, then `xtool new`, `xtool dev`, `xtool devices` for a real device. Signing needs an Apple developer account. iOS contract work without a Mac; CI on Linux. |
| [learnharness](https://github.com/amosblomqvist/learnharness) | 18,029 | New | An agent workbench for learning: measures where your understanding ends, maps dependencies, teaches step by step with varied practice, carries progress in a knowledge graph (AGPL-3.0). | Download from learnharness.ai, state your goal and self-assessed level, answer the first measurement honestly, then follow the plan. For systematically building hard skills. README-only review; teaching quality untested. |
| [openfilm](https://github.com/openfilm/openfilm) | 10,738 | New | Open-source AI video agent: turns a coding agent into a video agent — watch it make a film, then edit anything by hand (MIT). | Install via `npm`, ask your agent to make a film, edit segment by segment. To sell: promo videos for businesses. Same lane as hyperframes and OpenMontage; pick one. README-only; full path not exercised. |

## 2. GitHub daily

[GitHub Trending daily](https://github.com/trending?since=daily), all rows in GitHub's own order; the stars column includes today's gains. Tags are editorial and do not affect ranking. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 14,667 (+1,689) | New | Engineering | Autonomous hacking agent for red teams |
| 2 | [hyperframes](https://github.com/heygen-com/hyperframes) | 105,779 (+3,188) |  | Engineering | HeyGen's open-source AI video editor, HTML to MP4 |
| 3 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,602 (+671) |  | Engineering | Nous Research's self-improving agent runtime |
| 4 | [horizon](https://github.com/horizon-rust/horizon) | 13,463 (+1,215) |  | Engineering | Minecraft 26.3 rewritten in Rust; Mojang IP gray zone |
| 5 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 16,554 (+2,655) |  |  | Cross-platform adult content aggregator; mind local law and copyright |
| 6 | [superpowers](https://github.com/obra/superpowers) | 338,142 (+589) | New | Engineering | obra's agentic skills framework and methodology |
| 7 | [context-mode](https://github.com/mksglu/context-mode) | 40,807 (+970) |  | Engineering | Local plugin keeping tool output out of context; on chart 2 issues |
| 8 | [Kronos](https://github.com/shiyu-coder/Kronos) | 49,307 (+321) | New | Investing | Foundation model for financial candles, weights on HF; repo stalled |
| 9 | [skills](https://github.com/mattpocock/skills) | 347,704 (+904) | New | Engineering | Matt Pocock's .agents engineering skills |
| 10 | [rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 1,437 (+616) | New | Engineering | Native Rust Teams client; unofficial, breaks when APIs change |
| 11 | [plugins](https://github.com/openai/plugins) | 8,879 (+62) | New | Engineering | OpenAI's official plugins catalog |

## 3. GitHub weekly

[GitHub Trending weekly](https://github.com/trending?since=weekly), all rows in GitHub's own order; the stars column includes this week's gains. Tags are editorial and do not affect ranking. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars (week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 40,808 (+4,998) |  | Engineering | Keeps tool output out of context, 99% fewer bytes; on chart 2 issues |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 14,665 (+4,770) |  | Engineering | Autonomous hacking agent for red teams; on chart 3 issues |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 20,098 (+8,440) |  | Engineering | Inference engine spreading models across GPU, RAM and SSD; on chart 6 issues |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,936 (+5,089) |  | Engineering | Multi-platform IM bot platform; on chart 3 issues |
| 5 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,892 (+3,140) |  | Engineering | Real-time global intelligence dashboard with MCP; on chart 2 issues |
| 6 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,193 (+3,737) |  | Engineering | All-in-one local AI studio for desktop; on chart 2 issues |
| 7 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,566 (+4,326) |  | Engineering | Skill that turns a problem into folder-structure agent architecture; on chart 2 issues |
| 8 | [orca](https://github.com/stablyai/orca) | 184,785 (+20,076) |  | Engineering | Run a bot fleet on your own subscription; on chart 11 issues |
| 9 | [basalt](https://github.com/jesdga95/basalt) | 7,255 (+3,262) |  | Engineering | Local inference engine tuned for Blackwell; on chart 9 issues |
| 10 | [hindsight](https://github.com/hindsightai/hindsight) | 73,502 (+8,313) |  | Engineering | Agent memory that learns; on chart 2 issues |
| 11 | [unsloth](https://github.com/unslothai/unsloth) | 84,119 (+2,133) |  | Engineering | Local UI to run and train LLMs; on chart 3 issues |
| 12 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,653 (+412) |  | Engineering | Salesforce's official agent skills library |
| 13 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,602 (+3,465) | New | Engineering | Nous Research's self-improving agent runtime |
| 14 | [mail](https://github.com/flectar/mail) | 4,662 (+1,889) | New | Engineering | Native Rust email client, instant startup, 20MB idle |
| 15 | [ponytail](https://github.com/DietrichGebert/ponytail) | 213,524 (+6,790) | New | Engineering | Makes your agent code like the laziest senior dev |
| 16 | [Strata](https://github.com/Niko1221/Strata) | 63,916 (+7,858) |  | Engineering | Big models on consumer hardware, one-click install; on chart 5 issues |
| 17 | [archify](https://github.com/tt-a1i/archify) | 110,665 (+5,274) |  | Engineering | Skill that turns a codebase into interactive diagrams; on chart 5 issues |

## 4. Quarterly

GitHub has no official quarterly chart. Below are the 30 most-starred repos created in the last 90 days, queried via the Search API and sorted by total stars. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,585 |  | 2026-09-24 | JavaScript | dsh plugin for frontier models with no login; licence unverified |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,613 |  | 2026-09-30 | Rust | Photo editor written from scratch in pure Rust |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,901 |  | 2026-10-17 | Python | Debloats Android TV over Wi-Fi |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 63,916 |  | 2026-09-24 | C++ | Inference engine for big models on consumer hardware |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 55,716 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket, phone drives the computer |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 52,895 |  | 2026-10-31 | Rust | Understand how any software works, then craft your own |
| 7 | [magpie](https://github.com/yetone/magpie) | 49,012 |  | 2026-09-23 | Go | Pools your subscriptions for any agent to use |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 42,225 |  | 2026-10-08 | Go | Self-hosted autonomous pentest system, evidence-backed |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 36,445 |  | 2026-09-29 | C# | Drag-and-drop offline conversion across 300+ formats |
| 10 | [laya](https://github.com/NandhaKishorM/laya) | 36,364 |  | 2026-09-18 | Python | Non-autoregressive engine giving typed decisions in one pass |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,541 |  | 2026-10-08 | JavaScript | Skill for interactive isometric illustrations of machines |
| 12 | [unslop](https://github.com/heydamir/unslop) | 30,380 |  | 2026-10-29 | JavaScript | Turns obviously-AI UI into a designed interface |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,894 |  | 2026-09-26 | JavaScript | 99 film styles made entirely in code |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,942 |  | 2026-10-06 | Python | Google Research agent harness; no description |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,066 |  | 2026-10-16 | Python | DeepSeek's large-scale inference framework |
| 16 | [sculta](https://github.com/wrong-nebula/sculta) | 27,381 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modelling engine for agents |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,526 |  | 2026-10-31 | TypeScript | DeepSeek's prototype for a more autonomous agent system |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,877 |  | 2026-09-24 | Kotlin | Brings the SteamOS experience to Android |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,679 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,014 |  | 2026-10-18 | C | Unlocks AI throughput on 20/30/40-series GeForce |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,337 |  | 2026-09-30 | Rust | PDF reader and editor in pure Rust |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,642 |  | 2026-10-07 | Rust | Parametric 3D CAD in pure Rust, with MCP |
| 23 | [math](https://github.com/openai/math) | 21,067 |  | 2026-10-06 | Lean | OpenAI's math formalisation repo; no description |
| 24 | [Argus](https://github.com/Ray-lea/Argus) | 20,639 |  | 2026-10-12 | Rust | Modern Windows task manager in Rust and GPUI |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19,945 |  | 2026-09-30 | Rust | Non-linear video editor in pure Rust |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,336 |  | 2026-10-07 | Rust | Word processor in pure Rust |
| 27 | [rea-video](https://github.com/JuneYaooo/rea-video) | 19,270 |  | 2026-10-29 | Python | Reverse-engineers any video shot by shot as VIDEO.md |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 19,047 |  | 2026-11-03 |  | Jane Street's agent skills collection |
| 29 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 18,478 | New | 2026-10-16 | JavaScript | Community-maintained DeepSeek Harness toolkit |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 18,029 | New | 2026-10-16 | TypeScript | Learning workbench that measures understanding before teaching |

## 5. Yearly

GitHub has no official yearly chart. Below are the 30 most-starred repos created in the last 365 days, queried via the Search API and sorted by total stars. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 500,066 |  | 2026-04-14 | TypeScript | Reverse-engineer anything, down to native binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 347,704 |  | 2026-02-03 | Shell | Matt Pocock's .agents engineering skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 323,143 |  | 2026-01-18 | JavaScript | Agent harness performance optimisation system |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 295,414 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness where everything is a plugin |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,342 |  | 2026-01-27 |  | A single CLAUDE.md improving Claude Code per Karpathy's observations |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 213,525 |  | 2026-06-12 | JavaScript | Makes your agent code like the laziest senior dev |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,470 |  | 2026-03-31 | Rust | Rust exhibit developed and maintained by agents alone |
| 8 | [orca](https://github.com/stablyai/orca) | 184,789 |  | 2026-03-17 | TypeScript | Run a bot fleet on your own subscription |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 161,178 |  | 2026-04-03 | Python | Codebase plus docs into a knowledge graph, no vector store |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,110 |  | 2026-03-11 | TypeScript | Trusted agent-written code: review, QA, destructive-command guard |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140,724 |  | 2026-03-31 |  | DESIGN.md files analysed from brand design systems |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,486 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 128,232 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,840 |  | 2026-04-04 | Go | Proxy and skills that make agents terse |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,844 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skills |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 122,056 |  | 2026-03-02 | TypeScript | Open-source app for managing agents at work |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,480 |  | 2026-02-24 | Python | One CLI reading Twitter, Reddit, Bilibili, Xiaohongshu, zero API fees |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,314 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 19 | [archify](https://github.com/tt-a1i/archify) | 110,665 |  | 2026-04-15 | JavaScript | Skill turning a codebase into diagrams or one-page answers |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 105,779 |  | 2026-03-10 | TypeScript | HeyGen's open-source AI video editor |
| 21 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,337 |  | 2026-03-06 | Python | Agents running single-GPU nanochat research automatically |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 101,265 |  | 2026-02-08 | TypeScript | Control Claude Code, Codex from any device |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,585 |  | 2026-09-24 | JavaScript | dsh plugin for free frontier models; licence unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 96,471 |  | 2026-03-15 | TypeScript | Code into a queryable knowledge graph; moved to KnowifyLab this period |
| 25 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,434 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,891 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,184 |  | 2026-02-13 | TypeScript | One endpoint across 516 providers and 304 free models |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,939 |  | 2026-01-22 | Rust | CLI proxy cutting dev-command token use 60–90% |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,665 |  | 2026-04-04 | JavaScript | Job-search agent scoring roles and tailoring ATS resumes |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 88,280 |  | 2026-03-29 | Python | Agentic system turning prompts into complete videos |
