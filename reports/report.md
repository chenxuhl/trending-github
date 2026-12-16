# GitHub Project Radar (2026-12-16)

[Chinese edition](report-zh.md). Tags are editorial: side-hustle, investing and job-search mark use cases; engineering and design mark productivity directions. "New" marks projects that entered that table for the first time versus the previous report. 21 repositories were checked today and no new scam repo was found. `nazribenla/jastxmarket` still has only 2 forks and stays excluded; `11charts/11charts-app` ships only a README, screenshots and release binaries with no source and is not recommended; `hqzhon/opc-opportunity-wiki` is an 8-star content repo and is not recommended.

## 1. Recommended

"New" marks a project newly recommended this issue.

### Side hustle

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,463 | New | Agent skills for YouTube research: outlier videos, niche validation, competitor and thumbnail research via TubeLab MCP (MIT). | `npx skills add TubeLabHQ/youtube-research-skills`, connect TubeLab MCP. To sell: packaging and niche audits for small channels; searches and analyses cost credits, channel reads are free. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,609 |  | Feed it a competitor link; it scrapes ads, SEO and social evidence into a source-cited marketing teardown (MIT). | `npx reverse-engineer-marketing <url>` for a report. To sell: one-page teardowns for cross-border sellers at ¥500–2000; sources on every claim offset AI distrust. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,064 |  | 32 marketing skills: research, copy, SEO, ads, email, plus a local-business pack (MIT). | `npx skills add boringmarketer/boring-marketing-skills`, then `/start-here` with a business name. To sell: monthly marketing for local businesses — reviews and landing pages in batches. |
| [contentskills](https://github.com/blotato/contentskills) | 838 |  | A short-video pipeline inside your coding agent: agent writes storyboards, renders vertical video locally (MIT). | Tell the agent setup, preview at localhost:3000; needs Node 22+ and FFmpeg. To sell: per-video work for local businesses at ¥50–100 each, or a white-labelled monthly deployment. |
| [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) | 587 | New | SaaS growth skills: new-term radar, site opportunities, backlinks, directory submissions; data via AIsa pay-per-call (MIT). | Let the agent self-install per bootstrap.md and add an AIsa key. To sell: directory submissions and monthly SEO ops for indie SaaS. README carries referral links; data is billed per call. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 4,007 |  | Quant math teaching repo: 10 levels, 50 formulas with explanations and runnable Python, plus interview questions (MIT). | Clone, run `pytest` to check the environment, work through levels from valuation to portfolio optimisation. Study material, not a live system. Overlaps awesome-chatgpt-trading by the same author. |
| [awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading) | 1,134 | New | Quant learning repo: 44 strategies, 13 runnable backtests, 100 prompts and an AI trading-agent desk (MIT+CC BY 4.0). | Follow the learning map in ChatGPT/Codex, or run `./install.sh` for the desk and start on paper trading. Same author and overlapping content as quant-trading-math; paper-only by default. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 685 |  | Self-hosted US options terminal: Greeks, P/L and risk, paper trading, backtests to 2005 (non-commercial). | `pip install zeus-options-terminal`; start on CSV or paper trading before a real account. Personal use fine; commercial use needs a licence. |
| [open-net-worth](https://github.com/open-net-worth-ai/open-net-worth) | 1,042 | New | Self-hosted personal finance ledger: multi-currency assets, budgets, investments; AI can edit books and trade via brokers (AGPL-3.0). | Install the desktop app from opennetworth.ai or run Docker; import statements or email first, then connect a broker if needed. AI live trades need approval by default; Windows installer unsigned. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 557 |  | US equity backtester replaying actual news publication times to catch look-ahead; ships an LLM trading-agent leaderboard. | `riskaware backtest --compare buy_and_hold,ema_bounce`, then spot-check one trade's news and fill timestamps. |

### Productivity

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [PiBot](https://github.com/w01fb0ss/PiBot) | 990 | New | Local AI agent-team desktop: sandboxed runs, every step approved, phone approval; Claude Code/Codex as bots (Apache-2.0). | Install the desktop app from pibot.space, add your model or subscription, create group chats. Windows installer unsigned; Android app connects over end-to-end encryption. |
| [freefall](https://github.com/walidboulanouar/freefall) | 10,219 | New | macOS voice and screen agent: acts while you speak, controls the screen, any model, runs locally (MIT). | Download the DMG or run the one-line curl installer; macOS 14+, add your own model key. Windows/Linux preview only; passed 10k stars the day after creation, untested. |
| [learnharness](https://github.com/amosblomqvist/learnharness) | 18,122 |  | Learning agent workbench: measures your understanding, maps dependencies, teaches step by step with variation drills (AGPL-3.0). | Download from learnharness.ai, state goal and level, answer the first measurement honestly, then follow the plan. For hard skills; quality untested. |
| [zeqi](https://github.com/banbanzhige/zeqi) | 267 | New | Local AI job-search workbench: aggregates 6 Chinese job boards for salary data, screening, resume edits and interview prep (non-commercial). | Download the Windows portable package from Releases, fill target role and city, then screen jobs. Free for personal use; scraping job boards carries ToS risk. |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 212 | New | Resume-writing skill: rewrites project experience in STAR format into an interview-proof resume, Chinese and English (MIT). | Copy `skills/resume-engineering` into `.claude/skills/` or upload SKILL.md, attach project notes and the JD, and let the agent rewrite. |

## 2. GitHub daily

[GitHub Trending daily](https://github.com/trending?since=daily), all rows in GitHub's own order; the stars column includes today's gains. Tags are editorial and do not affect ranking. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 16,658 (+1,685) |  | Engineering | Autonomous hacking agent for red teams |
| 2 | [hyperframes](https://github.com/heygen-com/hyperframes) | 107,280 (+3,193) |  | Engineering | HeyGen's open-source AI video editor, HTML to MP4 |
| 3 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,190 (+672) |  | Engineering | Nous Research's self-improving agent runtime |
| 4 | [horizon](https://github.com/horizon-rust/horizon) | 14,228 (+1,216) |  | Engineering | Minecraft 26.3 rewritten in Rust; Mojang IP gray zone |
| 5 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 17,795 (+2,654) |  |  | Cross-platform adult content aggregator; mind local law and copyright |
| 6 | [superpowers](https://github.com/obra/superpowers) | 338,729 (+588) |  | Engineering | obra's agentic skills framework and methodology |
| 7 | [context-mode](https://github.com/mksglu/context-mode) | 41,388 (+968) |  | Engineering | Local plugin keeping tool output out of context; on chart 3 issues |
| 8 | [Kronos](https://github.com/shiyu-coder/Kronos) | 49,553 (+76) |  | Investing | Foundation model for financial candles; repo stalled |
| 9 | [skills](https://github.com/mattpocock/skills) | 348,633 (+953) |  | Engineering | Matt Pocock's .agents engineering skills |
| 10 | [rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 2,038 (+621) |  | Engineering | Native Rust Teams client; unofficial |
| 11 | [plugins](https://github.com/openai/plugins) | 9,360 (+106) |  | Engineering | OpenAI's official plugins catalog |

## 3. GitHub weekly

[GitHub Trending weekly](https://github.com/trending?since=weekly), all rows in GitHub's own order; the stars column includes this week's gains. Tags are editorial and do not affect ranking. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars (week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 41,388 (+5,826) |  | Engineering | Keeps tool output out of context, 99% fewer bytes; on chart 3 issues |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 16,658 (+5,745) |  | Engineering | Autonomous hacking agent for red teams; on chart 4 issues |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 20,703 (+7,804) |  | Engineering | Inference engine layering GPU/RAM/SSD; on chart 7 issues |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 25,130 (+5,036) |  | Engineering | Multi-platform IM bot platform; on chart 4 issues |
| 5 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,070 (+3,337) |  | Engineering | Real-time global intelligence dashboard with MCP; on chart 3 issues |
| 6 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,435 (+3,996) |  | Engineering | All-in-one local AI desktop studio; on chart 3 issues |
| 7 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,826 (+3,050) |  | Engineering | Turns a problem into folder-structure agent architecture; on chart 3 issues |
| 8 | [orca](https://github.com/stablyai/orca) | 186,915 (+19,879) |  | Engineering | Run a fleet of bots on your own subscriptions; on chart 12 issues |
| 9 | [basalt](https://github.com/jesdga95/basalt) | 7,482 (+2,937) |  | Engineering | Local inference engine tuned for Blackwell; on chart 10 issues |
| 10 | [hindsight](https://github.com/hindsightai/hindsight) | 73,796 (+8,856) |  | Engineering | Agent memory that learns; on chart 3 issues |
| 11 | [unsloth](https://github.com/unslothai/unsloth) | 84,265 (+1,846) |  | Engineering | Local UI to run and train LLMs; on chart 4 issues |
| 12 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,681 (+446) |  | Engineering | Salesforce's official agent skills; on chart 2 issues |
| 13 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,190 (+3,788) |  | Engineering | Nous Research's self-improving agent runtime |
| 14 | [mail](https://github.com/flectar/mail) | 4,871 (+1,251) |  | Engineering | Native Rust mail client, instant start, 20MB idle |
| 15 | [ponytail](https://github.com/DietrichGebert/ponytail) | 214,117 (+6,805) |  | Engineering | Makes your agent code like the laziest senior dev |
| 16 | [Strata](https://github.com/Niko1221/Strata) | 64,425 (+6,857) |  | Engineering | One-click big models on consumer hardware; on chart 6 issues |
| 17 | [archify](https://github.com/tt-a1i/archify) | 111,115 (+4,680) |  | Engineering | Turns a codebase into interactive diagrams; on chart 6 issues |

## 4. Quarterly

GitHub has no official quarterly chart. This is the Search API result for the 30 most-starred repositories created in the last 90 days, sorted by total stars. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,809 |  | 2026-09-24 | JavaScript | dsh plugin calling frontier models with no login; licence unverified |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,708 |  | 2026-09-30 | Rust | Photo editor written from scratch in pure Rust |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 65,044 |  | 2026-10-17 | Python | Debloat Android TV over Wi-Fi |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 64,427 |  | 2026-09-24 | C++ | Inference engine for big models on consumer hardware |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 57,533 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket, control your PC from phone |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 53,113 |  | 2026-10-31 | Rust | Understand how any software works and craft your own |
| 7 | [magpie](https://github.com/yetone/magpie) | 49,254 |  | 2026-09-23 | Go | Pool all your paid plans for any agent |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 43,167 |  | 2026-10-08 | Go | Self-hosted autonomous pentesting with evidence |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 36,794 |  | 2026-09-29 | C# | Drag-and-drop offline conversion of 300+ formats, no Office |
| 10 | [laya](https://github.com/NandhaKishorM/laya) | 36,380 |  | 2026-09-18 | Python | Non-autoregressive engine emitting typed decisions in one pass |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,593 |  | 2026-10-08 | JavaScript | Skill drawing interactive isometric diagrams of machines |
| 12 | [unslop](https://github.com/heydamir/unslop) | 30,593 |  | 2026-10-29 | JavaScript | Turns obviously AI-generated UI into designed interfaces |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 30,103 |  | 2026-09-26 | JavaScript | Toolbox of 99 code-made film styles |
| 14 | [harness2](https://github.com/google-research/harness2) | 29,053 |  | 2026-10-06 | Python | Google Research agent harness; no description |
| 15 | [sculta](https://github.com/wrong-nebula/sculta) | 28,801 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modelling engine for agents |
| 16 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,092 |  | 2026-10-16 | Python | DeepSeek's official large-scale inference framework |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,543 |  | 2026-10-31 | TypeScript | DeepSeek prototype for a more autonomous agent system |
| 18 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,965 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,955 |  | 2026-09-24 | Kotlin | Brings the SteamOS experience to Android |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,067 |  | 2026-10-18 | C | Unlocks AI tensor throughput on RTX 20/30/40 cards |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,486 |  | 2026-09-30 | Rust | PDF reader and editor written from scratch in pure Rust |
| 22 | [Argus](https://github.com/Ray-lea/Argus) | 21,886 |  | 2026-10-12 | Rust | Modern Windows task manager in Rust and GPUI |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,784 |  | 2026-10-07 | Rust | Pure-Rust parametric 3D CAD with MCP |
| 24 | [math](https://github.com/openai/math) | 21,245 |  | 2026-10-06 | Lean | OpenAI maths formalisation repo; no description |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19,972 |  | 2026-09-30 | Rust | Non-linear video editor written from scratch in pure Rust |
| 26 | [rea-video](https://github.com/JuneYaooo/rea-video) | 19,457 |  | 2026-10-29 | Python | Reverse-engineers any video shot by shot into VIDEO.md |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19,367 |  | 2026-10-07 | Rust | Word processor written from scratch in pure Rust |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 19,199 |  | 2026-11-03 |  | Jane Street's agent skills collection |
| 29 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 18,825 |  | 2026-10-16 | JavaScript | Community-maintained management tool for DeepSeek Harness |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 18,122 |  | 2026-10-16 | TypeScript | Learning agent workbench that measures then teaches |

## 5. Yearly

GitHub has no official yearly chart. This is the Search API result for the 30 most-starred repositories created in the last 365 days, sorted by total stars. "New" marks a project entering this chart for the first time versus the previous report.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 500,894 |  | 2026-04-14 | TypeScript | Reverse engineer anything, from app behaviour to native binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 348,637 |  | 2026-02-03 | Shell | Matt Pocock's .agents engineering skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 323,627 |  | 2026-01-18 | JavaScript | Agent harness performance optimisation system |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 295,733 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness, everything is a plugin |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,447 |  | 2026-01-27 |  | One CLAUDE.md improving Claude Code per Karpathy's observations |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 214,121 |  | 2026-06-12 | JavaScript | Makes your agent code like the laziest senior dev |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,448 |  | 2026-03-31 | Rust | Agent-managed Rust exhibit built without human intervention |
| 8 | [orca](https://github.com/stablyai/orca) | 186,923 |  | 2026-03-17 | TypeScript | Run a fleet of bots on your own subscriptions |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 161,479 |  | 2026-04-03 | Python | Codebase plus docs into a knowledge graph, no vector store |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,262 |  | 2026-03-11 | TypeScript | Trustworthy agent-written code: review, QA, destructive-command guard |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 141,138 |  | 2026-03-31 |  | Brand design systems distilled into DESIGN.md files |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,757 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 128,604 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,950 |  | 2026-04-04 | Go | Proxy and skill making agents say less |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 125,099 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skills pack |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 122,247 |  | 2026-03-02 | TypeScript | Open-source app for managing agents at work |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,908 |  | 2026-02-24 | Python | One CLI reads Twitter, Reddit, Bilibili, Xiaohongshu, zero API fees |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,388 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 19 | [archify](https://github.com/tt-a1i/archify) | 111,117 |  | 2026-04-15 | JavaScript | Codebase into interactive diagrams or a one-page answer |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 107,284 |  | 2026-03-10 | TypeScript | HeyGen's open-source AI video editor |
| 21 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,399 |  | 2026-03-06 | Python | Agents automatically running single-GPU nanochat research |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 102,134 |  | 2026-02-08 | TypeScript | Control Claude Code and Codex from any device |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,809 |  | 2026-09-24 | JavaScript | Free-model dsh plugin, no login; licence unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 96,617 |  | 2026-03-15 | TypeScript | Turns code into a question-answering knowledge graph |
| 25 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,455 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,070 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,337 |  | 2026-02-13 | TypeScript | One endpoint to 516 providers and 304 free models |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 90,032 |  | 2026-01-22 | Rust | CLI proxy cutting dev-command token use by 60–90% |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,819 |  | 2026-04-04 | JavaScript | Job-search agent: scores jobs, tailors ATS resumes |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 88,781 |  | 2026-03-29 | Python | Plain prompts to finished video, agent-run production system |
