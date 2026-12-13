# GitHub Project Radar (2026-12-13)

[Chinese edition](report-zh.md). Tags are editorial: side business, investing, and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

This round's verification added two new star-farming patterns to the script's exclusion rules: set-and-forget funnel repos (two Ryze-AI-Adgent repositories created within two minutes of each other on the same day, never pushed again, 0 forks, README is a templated funnel header pointing to the owner's paid service) and a zero-fork HTML installer shell (job-search-bot, an off-site one-click install button plus decorative badges); both patterns got selftest assertions per convention. jastxmarket, verified last period as a marketing shell (2 forks), still ranks high among essence candidates this period and remains unrecommended.

## I. Recommendations

**New** marks projects newly entering the recommendations this period.

### Side business

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 705 |  | A short-video production pipeline inside your coding agent: the agent writes storyboards and posts a preview link; you annotate, and it renders vertical videos locally. Ships a material library, voiceover, and scheduling/posting skills; everything runs locally, materials never uploaded. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg, full version ~2.5GB (lite ~1GB). Monetization: make Douyin/Reels shorts for local businesses at 50–100 RMB per clip with one revision, or white-label deploy for agencies on a monthly fee — MIT allows commercial use. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,568 | New | A CLI plus MCP server: give it a website or app-store link and it collects the target's ad-library history, tracking pixels, SEO page templates, organic social, and homepage repositioning, producing a competitor marketing report where every claim cites evidence and unseen areas are listed as unknown; runs on your existing Claude Code or Codex plan, MIT. Note: the maker DansUGC sells UGC clips, and the README promotes that library — the tool itself works standalone. | Run `npx reverse-engineer-marketing <url>` for a first report; sort by ad-library duration first — ads that ran longest are proven hooks. Monetization: deliver reports per-engagement as a marketing consultant, or reverse-engineer a competitor's creatives before launching your own ads. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,048 | New | 32 marketing skills: research, positioning, copy, pages, SEO, AI search, ads, email, and content, each designed to run without paid tools, plus a deep local-business pack; MIT. The author is a practitioner with light self-promotion. | `npx skills add boringmarketer/boring-marketing-skills` into Claude Code/Codex; screen local businesses with the local pack first, then apply the SEO and ads skills to produce proposals. Monetization: monthly marketing retainers for local businesses, with the skill pack as your production tooling. |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 74 | New | An idea list collected from real "someone should build this" Reddit threads, each linking back to the original post; the README body contains 194 ideas (the repo bio says 614 — trust the README), grouped into SaaS, micro SaaS, AI, and mobile, MIT. The repo has not been updated since late September; the bio's "updated monthly" is stale. | Browse categories for "wanted but unbuilt" directions, then read the original threads for follow-up questions and budgets; treat it as an idea pool, not a project list. Monetization: build a small tool per idea and validate willingness to pay by replying in the thread first. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,680 | New | A quant-trading math tutorial repo: 10 levels, 50 formulas, each with an importable Python function and unit tests (README claims 226 passing tests, numpy/scipy only), plus interview questions and an MCP integration; MIT. Created Dec 9; 3,680 stars and 825 forks in 4 days is an unusually high velocity. Structure verified; tests not run individually. | Clone and run `pytest` first to confirm the tests pass before reading; go level by level, focusing on each formula's "where the money is computed" section; for job hunting, self-test with the interview questions. Treat it as learning material, not a strategy source. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 552 |  | A US-stock backtesting tool that replays markets using news' actual publish times and checks whether a strategy treated post-close news as intraday knowledge; ships a public LLM trading-agent leaderboard and frozen historical market data. | Run `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against an EMA-bounce strategy, then spot-check one trade's news timestamp against the next open. Some news feeds need separate licensing. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 633 | New | A self-hosted US-options terminal: positions and Greeks, P/L and risk, exit alerts, paper trading, a four-source news desk, SEC filings, and a trade journal; connects tastytrade, Alpaca, Public, or any broker's CSV; Chinese UI available. PolyForm Noncommercial license — commercial use prohibited. | Clone and run `./start.sh` (Python 3.10+); press "Load the sample" to walk every page with a sample portfolio first; run two weeks on paper trading before connecting real accounts; it does not place orders for your broker. Personal use only — cannot be resold as a service. |
| [tradoor-terminal/tradoor](https://github.com/tradoor-terminal/tradoor) | 535 | New | An open-source crypto trading terminal in the browser: 26 exchanges, candles, order-book heatmap, DOM, footprint charts, TPO market profile, custom indicators, backtests, a journal, and paper trading; Rust compiled to WebAssembly for rendering, AGPL-3.0. | Open the official site or self-host per the README; connect market data only at first, and use read-only API keys when you go further; treat backtest results as reference, not promised returns. |

### Job hunting

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [zeqi](https://github.com/banbanzhige/zeqi) | 254 | New | A locally-run job-search decision workbench (Tauri desktop app): aggregates six channels — Boss Zhipin, Zhilian, Liepin, 51job, state-owned-enterprise postings, and an overseas board — for salary/skill comparison, scored screening, and good-fit alerts, plus AI background checks, resume rewriting, and negotiation references; PolyForm Noncommercial license, commercial use prohibited. | The official Windows desktop build runs out of the box; enable aggregation and alerts first, and confirm each auto-contact feature individually before turning it on; listings are scraped from public pages — re-verify each job yourself before applying. |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 645 | New | A China-specific layoff survival handbook: N+1/2N math, unemployment-benefit claims, health-insurance and social-security transitions, housing fund, and cash-flow planning while job hunting, each item citing policy source texts with verification dates. | Read it once now and keep it; if laid off, follow the "negotiate severance first, then file claims" order; re-check any money-related clause against current local policy — the handbook's verification dates tell you when a re-check is due. |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 206 | New | A STAR-resume skill and template set for AI jobs: bilingual examples, real JD references, and HTML/LaTeX templates, for use with Claude, ChatGPT, Codex, and other agents; MIT. | Install the skill into your coding agent, paste a target JD to generate a tailored resume; export PDF via the LaTeX templates; self-check each experience bullet against Situation, Task, Action, Result. |

### Engineering

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | A local plugin that keeps coding agents' tool output out of the context window: output lands in a local sandbox and SQLite index, and the agent fetches only what it needs; the vendor benchmark shows a 99.4% median byte reduction for outputs above 10KB; supports 11 agents including Claude Code, Codex, and Pi, zero telemetry. The plugin is permanently free under a source-available ELv2 license; a same-brand hosted Gateway service is paid. | Install the `context-mode` npm package per the README and hook it into your agent; data lives in `~/.context-mode`, one database per project; works offline after install. Best for long debugging sessions: one measured run compressed a 280KB output to about 800 tokens in context. Note the paid part is the cloud Gateway — the plugin itself runs free and local. |
| [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | A Rust inference engine that spreads open models across GPU, RAM, and SSD tiers so everyday Macs and PCs can run large-parameter models without a GPU upgrade; supports Apple Silicon, NVIDIA, AMD, Intel, or plain CPU, and plugs into agents you already run (Pi, OpenCode, Codex, etc.). | Download an installer from the official site (macOS/Windows/Linux all covered); for servers use `curl -fsSL https://magnitude.dev/install.sh \| sh` to install the CLI only; then serve models locally as the backend for your coding agent and skip cloud GPU rent. |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | New | Cloudflare's official security-audit coding-agent skill: audits a whole codebase, reviews each CI change against that audit, and can run a six-phase workflow of isolated agents that reproduces findings in a sandbox; backed by Cloudflare's vulnerability-harness blog post, MIT. | In the target repository tell your agent `security audit this codebase`; run a single-repo audit first, then wire CI for incremental reviews; the agent asks before spawning sub-agents or fetching dependency sources — approve as needed. |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 20,679 | New | A pure-Rust headless 3D modeling engine (CLI, WASM, and MCP server): declarative pipe language for booleans, bevels, shelling and more, replacing Blender's 953MB headless stack; includes a zero-GPU renderer and dimensioned blueprint output, GPL-3.0. | Install the `sculta` CLI or let your coding agent call it via MCP; write models as Sculta-Pipe pipelines (e.g. `box \| bevel \| shell \| cut`); export STEP or GLB when a deliverable goes downstream. |

## II. GitHub Daily Trending

Full [GitHub Trending daily](https://github.com/trending?since=daily) in GitHub's original order. "Today" comes from the page's `stars today`; tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Today | Tag (edit) | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | +1,274 | Eng | Local plugin that keeps tool output out of the agent's context window. |
| 2 | [gpui](https://github.com/zed-industries/gpui) | 6,137 | New | +649 | Eng | Zed's open-source Rust GPU-accelerated UI framework, mixing immediate and retained modes. |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 |  | +927 | Eng | Multi-platform IM bot development platform: Discord, Slack, Telegram, WeChat, Feishu, DingTalk, QQ, and more, with agent, knowledge-base, and plugin orchestration. |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,485 | New | +1,090 | Eng | Autonomous penetration-testing platform for security assessment. Chart listing only. |
| 5 | [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 2,215 | New | +108 | Eng | Community character-build planner for Path of Exile 2; repo has no description. |
| 6 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | New | +1,416 | Eng | Cloudflare's official security-audit coding-agent skill; see Recommendations. |
| 7 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 | New | +607 | Eng | Real-time global events dashboard with API and MCP server. |
| 8 | [OpenBot](https://github.com/CopilotKit/OpenBot) | 15,591 | New | +229 | Eng | Self-hostable open-source AI bot framework from CopilotKit. Note: same short name as last period's nightly-labs/openbot recommendation — two different projects. |
| 9 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,228 | New | +342 | Eng | NousResearch's agent framework, "the agent that grows with you". |
| 10 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,854 | New | +1,109 | Eng | Prompt tooling that pushes coding agents toward the smallest working change. |
| 11 | [router](https://github.com/weave-os/router) | 6,355 | New | +293 | Eng | Model router for agentic systems: routes each prompt to the right model in under 50ms via an endpoint swap. |
| 12 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 10,154 | New | +1,618 | — | Cross-platform adult-content aggregator client. Chart listing only. |

## III. GitHub Weekly Trending

Full [GitHub Trending weekly](https://github.com/trending?since=weekly) in GitHub's original order. Run count is the number of local sampling runs that have seen the project on this chart, not consecutive weeks. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Week | Tag (edit) | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | +8,325 | Eng | Open-source inference engine tiering models across GPU, RAM, and SSD. |
| 2 | [basalt](https://github.com/jesdga95/basalt) | 6,514 |  | +3,362 | Eng | Local inference engine optimized for NVIDIA Blackwell GPUs. On chart 7 runs. |
| 3 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 11,327 | New | +3,784 | Eng | Security research project for red-team assessment. Chart listing only. |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 | New | +4,248 | Eng | Multi-platform IM bot development platform; same as daily #3. |
| 5 | [OpenUI](https://github.com/thesysdev/openui) | 23,200 |  | +5,302 | Design | Shows result components directly in the conversation instead of text only. On chart 8 runs. |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | +9,798 | Eng | Turns a personal computer into a local model service for chat or coding tools. |
| 7 | [openworker](https://github.com/andrewyng/openworker) | 23,363 |  | +2,656 | Eng | Assistant that organizes local files and handles desktop tasks under set permissions. |
| 8 | [Infisical](https://github.com/Infisical/infisical) | 33,924 |  | +2,254 | Eng | Centralizes app secrets, certificates, and access instead of each service keeping its own credentials. |
| 9 | [Orca](https://github.com/stablyai/orca) | 178,185 |  | +19,818 | Eng | Runs tasks in parallel with your own coding assistants; inspect, intervene, or review in the workspace. On chart 9 runs. |
| 10 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 | New | +2,655 | Eng | Local plugin that keeps tool output out of the agent context window; see Recommendations. |
| 11 | [oMLX](https://github.com/jundot/omlx) | 25,602 |  | +1,245 | Eng | Serves model inference from Apple Silicon devices with continuous batching and SSD caching. |
| 12 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | +5,515 | Design | Brand design systems as DESIGN.md files for UI generation reference. On chart 9 runs. |
| 13 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 8,244 | New | +3,177 | Eng | All-in-one local AI desktop studio: chat, image and video generation, plus a coding agent — no Docker, no terminal. |
| 14 | [unsloth](https://github.com/unslothai/unsloth) | 83,714 | New | +2,659 | Eng | Local UI to run and train LLMs and diffusion models. |
| 15 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,403 |  | +1,291 | Eng | Development repository of Bitcoin Core node software. On chart 6 runs. |
| 16 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 | New | +1,817 | Eng | Real-time global events dashboard; same as daily #7. |
| 17 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,607 |  | +1,389 | Side | Self-hostable WhatsApp CRM template for organizing customer conversations. |

## IV. Quarter Chart

GitHub has no official quarter chart. The following 30 repositories are the most-starred repos created within the last 90 days, queried via the GitHub Search API, sorted by total stars, not by stars gained within the quarter. Sources are fetched independently, so star counts for the same project may differ slightly. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Tag (edit) | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | Eng | Plugin that calls third-party models inside dsh; service terms and quotas not verified in this report. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,299 |  | 2026-09-30 | Design | Photo editor written in Rust; edit images directly. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,503 |  | 2026-10-17 | Eng | Tidy up Android TV preinstalled apps and home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | 2026-09-24 | Eng | Turns a personal computer into a local model service for chat or coding tools. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 52,172 |  | 2026-10-31 | Eng | Helps developers understand how software works and attempt their own implementation. |
| 6 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 50,065 |  | 2026-10-25 | Eng | Use DeepSeek Harness on a phone or connect to a computer session. |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,187 |  | 2026-09-23 | Eng | Routes multiple existing model subscriptions through one entry point. |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,482 |  | 2026-10-08 | Eng | Research platform for security assessment. Chart listing only. |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,326 |  | 2026-09-18 | Eng | Turns text judgments into choices, scores, or yes/no values instead of free-form text. |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,798 |  | 2026-09-29 | Eng | Drag in a file to convert formats locally, no upload to conversion sites. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,345 |  | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric diagrams. |
| 12 | [unslop](https://github.com/heydamir/unslop) | 29,589 |  | 2026-10-29 | Design | Visually revises generated UI to reduce the generic AI look. |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,024 |  | 2026-09-26 | Design | Style prompts and sample films to guide coding agents making short films. |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,337 |  | 2026-10-06 | Eng | Adjusts an assistant's prompts, tools, and execution via task feedback without touching model weights. |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,014 |  | 2026-10-16 | Eng | Inference framework for large-scale DeepSeek model deployment. |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,452 |  | 2026-10-31 | Eng | Prototype system studying how assistants complete multi-step tasks autonomously. |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,035 |  | 2026-09-16 | Eng | Lets assistants operate webpages and handle browser tasks. |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,588 |  | 2026-09-24 | Design | A SteamOS-like gaming interface on Android devices. |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,880 |  | 2026-10-29 | Eng | Manages file downloads on Windows, macOS, and Linux. |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 23,853 |  | 2026-10-18 | Eng | Low-level tool adjusting tensor-op limits on some GeForce cards; performance untested here. |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,028 |  | 2026-09-30 | Eng | Rust app for reading and editing PDF files. |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,254 |  | 2026-10-07 | Eng | Parametric 3D CAD application in pure Rust, with desktop, web, and MCP automation. |
| 23 | [sculta](https://github.com/wrong-nebula/sculta) | 20,663 | New | 2026-12-02 | Eng | Pure-Rust headless 3D modeling engine; see Recommendations. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,837 |  | 2026-09-30 | Design | Nonlinear video editor written in pure Rust. |
| 25 | [math](https://github.com/openai/math) | 19,596 |  | 2026-10-06 | Eng | OpenAI's math-related public repository, no description. |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,253 |  | 2026-10-07 | Eng | Word processor written in pure Rust. |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,162 |  | 2026-09-16 | Design | Image editing app on macOS, positioned as a Photoshop alternative. |
| 28 | [rea-video](https://github.com/JuneYaooo/rea-video) | 18,575 |  | 2026-10-29 | Design | Breaks any video down shot by shot — filmed, AI-generated, or coded — and how to remake it, output in VIDEO.md format. |
| 29 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,532 |  | 2026-11-03 | Eng | Jane Street's public assistant skill set, split by task. |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 17,691 | New | 2026-10-16 | Eng | Agent tooling for learning difficult subjects. |

## V. Year Chart

GitHub has no official year chart. The following 30 repositories are the most-starred repos created within the last 365 days, queried via the GitHub Search API, sorted by total stars, not by stars gained within the year. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Tag (edit) | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 497,654 |  | 2026-04-14 | Eng | Reverse-engineering tool from app behavior down to native binaries. |
| 2 | [skills](https://github.com/mattpocock/skills) | 345,797 |  | 2026-02-03 | Eng | Everyday software-engineering tasks packaged as reusable coding-agent skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 321,952 |  | 2026-01-18 | Eng | Configures habits, memory, and checks for coding agents so each project doesn't start from scratch. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 294,139 |  | 2026-08-13 | Eng | DeepSeek's assistant runtime, assembled through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 240,712 |  | 2026-01-27 | Eng | A single CLAUDE.md turning common coding pitfalls into assistant instructions. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,847 |  | 2026-06-12 | Eng | Pushes coding assistants toward the smallest working change and less unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,568 |  | 2026-03-31 | Eng | A public Rust implementation of a command-line assistant runtime. |
| 8 | [Orca](https://github.com/stablyai/orca) | 178,178 |  | 2026-03-17 | Eng | Workspace for managing multiple coding assistants, viewing and reviewing their output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 160,332 |  | 2026-04-03 | Eng | Turns code, docs, and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,806 |  | 2026-03-11 | Eng | Adds review, QA, and change evidence to coding-assistant delivery. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | 2026-03-31 | Design | Brand design systems as DESIGN.md collections for project reference. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,762 |  | 2026-02-19 | Design | Guides web-design decisions with reference images and browser checks. |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 126,547 |  | 2026-04-09 | Eng | Open-source local voice workbench: cloning, voice design, video dubbing, dictation, transcription, audiobooks in 646 languages; AGPL-3.0. |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,435 |  | 2026-04-04 | Eng | Shortens assistant replies and tool output while keeping originals recoverable. |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,419 |  | 2026-02-15 | Eng | Software-engineering practices packaged as reusable coding-agent skills. |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,377 |  | 2026-03-02 | Eng | App for managing multiple assistants and their work assignments. |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,915 |  | 2026-02-24 | Eng | Connectors letting assistants read and search public content across platforms. |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,083 |  | 2026-04-28 | Design | Local-first collaborative design workspace covering prototypes, websites, and presentations. |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,137 |  | 2026-04-15 | Design | Turns ideas, plans, or codebases into interactive diagrams for explanation. |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,128 |  | 2026-03-06 | Eng | Runs nanochat training experiments automatically with assistants on a single GPU. |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 100,233 |  | 2026-03-10 | Design | Video editing approach that organizes material in HTML and renders to MP4. |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 98,383 |  | 2026-02-08 | Eng | Monitor and control coding-assistant sessions from a phone or another computer. |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | Eng | Plugin that calls third-party models inside dsh; terms and quotas unverified. |
| 24 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,401 |  | 2026-05-31 | Eng | Self-hosted AI workspace gathering commonly used tools in one place. |
| 25 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,290 |  | 2026-03-15 | Eng | Turns code relationships into explorable, queryable interactive knowledge graphs. |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,759 |  | 2026-02-13 | Eng | Routes model requests through one OpenAI-compatible endpoint, switching providers by quota. |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 |  | 2026-01-08 | Eng | Aggregates real-time global events into one dashboard with an API for applications. |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,722 |  | 2026-01-22 | Eng | Compresses common dev-command output so assistants read less text. |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,151 |  | 2026-04-04 | Jobs | Scores each job against your resume before applying, then tailors application materials. |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,249 |  | 2026-03-29 | Design | Organizes material and production steps with assistants into complete video projects. |
