# GitHub Project Radar (2026-12-11)

[Chinese edition](report-zh.md)。Tags are editorial: side business, investing and job hunting describe use cases; engineering and design describe efficiency directions. Star counts are today's fetch snapshot. "New" marks projects appearing on a chart for the first time since the previous report (12-10). We verified 22 repos this issue and found no new scam patterns; jastxmarket, which claims "TradingView DNA", still has only 2 forks and marketing-heavy copy, and remains excluded.

## 1. Recommendations

"New" marks projects newly recommended this issue.

### Side hustles

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,553 | New | Competitor marketing teardown tool (MIT): give it a website or app link and it collects public evidence — ad libraries, tracking pixels, SEO page templates, organic social, founders — then writes a playbook where every claim cites its source and everything it couldn't see is listed as unknown. CLI, MCP server and a local web app, running on your existing Claude Code or Codex plan. | Run `npx reverse-engineer-marketing <competitor-url>`, read the report, then copy their winning ads and SEO templates with evidence in hand. Monetization: sell competitor marketing teardowns to cross-border sellers and indie site owners, $70–280 per report or a monthly subscription. Note: the README cross-promotes the author's own UGC clip store (from $9 a clip); the tool itself is free. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,029 | New | 32 free marketing skills (MIT) for your AI agent: research, positioning, copy, pages, SEO, AI search, ads, email and content, plus a deep local-business pack. Built by @boringmarketer from real campaigns; none of them need a paid tool. | Run `npx skills add boringmarketer/boring-marketing-skills` in any agent, or `/plugin marketplace add boringmarketer/boring-marketing-skills` in Claude Code; then type `/start-here` plus the business name — it reads the site and reviews, writes brand files and routes you to the next skill (first run ~3 minutes). Monetization: run marketing for local businesses — SEO, review management, landing pages at a monthly retainer. |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 684 | New | Self-hosted SEO and AI-visibility platform (AGPL-3.0): deploys on your own Cloudflare account (Workers + D1/KV/R2) with your own provider keys, tracks Google rankings and what ChatGPT, Gemini, AI Overviews and Perplexity say about you, with an MCP server. Hosted edition at search.caldrin.co. | Follow docs/SELF_HOSTING.md to deploy on your Cloudflare, configure search and model keys, add a site and start tracking. Monetization: sell monthly "AI search visibility" monitoring to client sites as a replacement for per-seat SEO tool subscriptions. Note AGPL: modifications must be open-sourced if you offer it as a service. |
| [contentskills](https://github.com/blotato/contentskills) | 651 |  | A short-video production pipeline inside your coding agent: the agent writes a storyboard and sends a preview link; you annotate and approve; the video renders locally. Ships a theme/effect library, voiceover and scheduling skills; everything runs on your machine, nothing uploaded. 3rd issue on this list. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg. Monetization: make short videos for local businesses at $7–14 per clip; or whitelabel-deploy it for agencies at a monthly fee — MIT allows commercial use. |
| [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 37,396 | New | A Claude Code skill bundle for bug hunting (MIT): 85 skills, 16 slash commands, 681 vulnerability patterns from disclosed reports across 24 core classes, plus enterprise identity and infrastructure attack matrices and Burp MCP integration. Positioned for authorized red-team and bug-bounty work. | Install the bundle into Claude Code and run it only against authorized scope (HackerOne/Bugcrowd programs, DVWA, OWASP Juice Shop practice ranges). Monetization: bounties per vulnerability severity, from tens to tens of thousands of dollars per platform. Note: authorized testing only; the README carries third-party sponsor badges. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,054 | New | A quant-trading math teaching repo (MIT): 10 levels, 50 formulas, each with a plain-language explanation, where it matters, and a runnable Python implementation (README badges list 152 functions and 226 passing tests; only numpy and scipy), plus quant interview questions. Hit 3k stars two days after creation. | Clone, run pytest to confirm the environment, then work through valuation, option pricing and portfolio optimization level by level; for job hunting, drill the interview module and add your own small backtest. It is a learning resource, not a production trading system. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 615 | New | A self-hosted US options trading terminal (PolyForm Noncommercial, no commercial use): live positions and Greeks, P/L and risk, exit alerts, paper trading, a stock screener, four-source news, SEC filings and a trade journal in one interface. Connects tastytrade, Alpaca, Public or any broker CSV; bilingual Chinese/English; on PyPI. | `pip install zeus-options-terminal` (Python 3.10+) or clone and follow the quick start; connect a CSV or paper-trade first to learn the layout before wiring a real account; user manual in docs/. Fine for personal use; commercial use needs a separate license. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 550 |  | A US-stock backtesting tool that replays the market by each news item's actual publish time, so it can catch strategies treating post-close news as intraday knowledge; ships a public LLM trading-agent leaderboard and frozen historical markets. 3rd issue on this list. | Use `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against an EMA strategy, then spot-check one trade's news timestamp against the next open fill. Some news feeds need separate licensing. |

### Productivity

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [hermes-agent](https://github.com/NousResearch/hermes-agent) | 270,320 | New | A self-improving agent from Nous Research (README states MIT): a built-in learning loop — it creates skills from experience, improves them in use, nudges itself to persist knowledge, searches its own past conversations, and builds a deepening model of you across sessions; the makers say it runs on a $5 VPS up to GPU clusters. | Install per the docs at hermes-agent.nousresearch.com, connect your own model, then hand it daily tasks and let it turn repetitive work into reusable skills. Good candidate for a long-lived personal agent. Large and fast-moving; we only read the README — trial it on small tasks first. |
| [nod](https://github.com/n8n-io/nod) | 7,357 | New | An open-source personal agent from n8n (Apache-2.0) with its own computer: it chases invoices, preps your calls and cancels trial subscriptions on real websites, asking before it acts; runs on your machine with the model you choose. | Download the desktop app from nod.n8n.io (macOS 14+ or Windows), pick a model, hand it tasks like "chase this batch of invoices" and approve each step in the UI; docs at nod.n8n.io/docs. Good for outsourcing fiddly web errands. |
| [PiBot](https://github.com/w01fb0ss/PiBot) | 950 | New | A local-first AI agent-team desktop app (Apache-2.0, built on the pi kernel): a group of Bots plans and executes tasks on your own computer — commands run in a sandbox, every tool call passes one policy engine, every change is listed for review, and an Android app links back over end-to-end encryption so you can approve from your phone; Claude Code and Codex join as Bots in group chats; no telemetry. | Download the desktop app from GitHub Releases (macOS/Windows/Linux), connect your signed-in coding agents, create a group chat and send tasks; risky steps pause for your approval, and with the Android app you can approve anywhere. Good when you want multiple agents working but every step under control. |
| [gpui](https://github.com/zed-industries/gpui) | 4,687 | New | The Zed editor team's open-source GPU-accelerated UI framework for Rust (Apache-2.0), mixing immediate and retained modes: draws directly on each platform's graphics API (Metal, DirectX, wgpu, WASM), styling that reads like Tailwind, state updates like React without a virtual DOM; Zed and Delta run it in production. | Start with `cargo add gpui`; tutorials at gpui.rs; native on macOS, Windows and Linux, WASM in the browser. Pre-1.0 — APIs evolve with Zed and can break. For teams building Rust desktop apps. |
| [blender-skills](https://github.com/arjun988/blender-skills) | 6,705 | New | 95 specialist Blender skills (MIT): turn Cursor, Claude Code, Kiro or Codex into a technical-art team, with Blender MCP execution and a production pipeline from blockout to engine export. README notes the marketplace listing is under review; install from GitHub for now. | `git clone` and copy `.claude/skills/` into your project's skill directory (Cursor and Kiro have their own commands), set up Blender MCP, then give the agent modeling tasks. Good for indie game teams handing the 3D asset pipeline to agents. |

## 2. GitHub Daily Trending

The [GitHub Trending daily list](https://github.com/trending?since=daily) in original order, verified entry-by-entry against a fresh fetch of the page. "Stars today" comes from the page; tags are editorial and do not affect ranking. "New" marks first appearance since the previous report.

| # | Project | Stars | New | Stars today | Tag (editorial) | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [LangBot](https://github.com/langbot-app/LangBot) | 22,016 |  | +832 | Engineering | Multi-platform IM bot development platform: Discord, Slack, WeChat, Feishu, DingTalk, QQ and more, with agent, knowledge-base and plugin orchestration. 2nd issue. |
| 2 | [magnitude](https://github.com/magnitudedev/magnitude) | 16,659 |  | +1,741 | Engineering | Open-source inference engine spreading models across GPU, RAM and SSD so ordinary PCs run large models. 4th issue. |
| 3 | [context-mode](https://github.com/mksglu/context-mode) | 35,920 |  | +438 | Engineering | Local plugin keeping coding-agent tool output out of the context window; official benchmark claims 99% byte savings. 2nd issue. |
| 4 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,382 | New | +6 | Engineering | Salesforce's official agent skill library: Lightning, Flow, Apex, SOQL, LWC skills and plugins, compatible with any AI tool. |
| 5 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 270,320 | New | +384 | Engineering | Nous Research's self-improving agent runtime that persists skills from experience. |
| 6 | [hindsight](https://github.com/hindsightai/hindsight) | 69,768 |  | +2,235 | Engineering | Agent memory system that learns long-term, with paper and benchmarks. 2nd issue. |
| 7 | [ai-money-maker-handbook](https://github.com/XiaomingX/ai-money-maker-handbook) | 11,235 |  | +1,184 | Side hustle | Bilingual collection of AI side-hustle playbooks; a content list, not runnable software. 2nd issue. |
| 8 | [gpui](https://github.com/zed-industries/gpui) | 4,687 | New | +948 | Engineering | The Zed team's open-source GPU-accelerated Rust UI framework. |
| 9 | [worldmonitor](https://github.com/koala73/worldmonitor) | 92,380 | New | +239 | Engineering | Open-source real-time global intelligence dashboard with REST API and MCP server: geopolitics, conflicts, shipping, markets. |
| 10 | [minimax-code](https://github.com/MiniMax-AI/minimax-code) | 3,059 | New | +201 | Engineering | MiniMax's open-source coding-agent runtime: terminal TUI, headless CLI, SDKs and a multi-workline coordinator, with a technical report. |
| 11 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,448 |  | +238 | Engineering | Distributed search and analytics engine. |
| 12 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 7,507 |  | +1,102 | Engineering | All-in-one local AI studio for the desktop: chat, image and video generation plus a coding agent, no Docker or terminal. 2nd issue. |

## 3. GitHub Weekly Trending

The [GitHub Trending weekly list](https://github.com/trending?since=weekly) in original order, verified entry-by-entry against a fresh fetch of the page. "Streak" counts how many of our local samples have seen the repo on this chart. Tags are editorial and do not affect ranking. "New" marks first appearance since the previous report.

| # | Project | Stars | New | Stars this week | Tag (editorial) | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [openui](https://github.com/thesysdev/openui) | 22,484 |  | +5,893 | Design | Open standard for generative UI — results rendered as components in the conversation. Streak 8. |
| 2 | [magnitude](https://github.com/magnitudedev/magnitude) | 16,659 |  | +6,347 | Engineering | Inference engine spreading models across GPU, RAM and SSD. Streak 4. |
| 3 | [basalt](https://github.com/jesdga95/basalt) | 5,713 |  | +2,859 | Engineering | Local inference engine optimized for NVIDIA Blackwell. Streak 7. |
| 4 | [openworker](https://github.com/andrewyng/openworker) | 22,940 |  | +2,909 | Engineering | Andrew Ng team's open-source work agent handling local and desktop tasks under set permissions. Streak 4. |
| 5 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,767 |  | +6,790 | Design | Brand design systems as DESIGN.md files — drop one in and agents generate matching UI. Streak 9. |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 59,928 |  | +9,398 | Engineering | One-click local inference on consumer hardware across Intel, AMD, Nvidia and Apple. |
| 7 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,326 |  | +1,566 | Engineering | Development repository of Bitcoin Core. Streak 6. |
| 8 | [orca](https://github.com/stablyai/orca) | 173,327 |  | +18,651 | Engineering | Run a fleet of bots on your own coding-agent subscriptions; desktop, mobile and remote runtimes. Streak 9. |
| 9 | [omlx](https://github.com/jundot/omlx) | 25,398 |  | +1,179 | Engineering | Apple Silicon inference server with continuous batching and SSD caching, managed from the menu bar. Streak 4. |
| 10 | [infisical](https://github.com/Infisical/infisical) | 33,672 |  | +2,610 | Engineering | Open-source platform for secrets, certificates and access management. Streak 4. |
| 11 | [laravel/rust](https://github.com/laravel/rust) | 3,140 | New | +945 | Engineering | Application skeleton repo of the Rust edition of the Laravel full-stack framework: routing, ORM, queues, task scheduling out of the box. |
| 12 | [laravel/rust-framework](https://github.com/laravel/rust-framework) | 1,244 | New | +349 | Engineering | Core framework implementation of Laravel for Rust. |
| 13 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,326 |  | +1,372 | Side hustle | Self-hostable WhatsApp CRM template: shared inbox, pipelines, broadcasts, no-code automations — fork, brand, deliver. |
| 14 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 10,685 | New | +3,337 | Engineering | Autonomous hacking agent for red-team assessment. Security research; listed for ranking only. |
| 15 | [plugins](https://github.com/cursor/plugins) | 23,125 |  | +1,756 | Engineering | Cursor plugin specification and official plugins. Streak 9. |
| 16 | [unsloth](https://github.com/unslothai/unsloth) | 83,205 | New | +2,496 | Engineering | Local UI to run and train LLMs and diffusion models, supporting GGUF, MLX and more. |
| 17 | [archify](https://github.com/tt-a1i/archify) | 107,520 |  | +4,584 | Design | Agent skill turning ideas, plans or codebases into interactive diagrams, 10 types. |
| 18 | [mcp-server-guide](https://github.com/figma/mcp-server-guide) | 2,575 |  | +304 | Engineering | Figma's official MCP server guide. |
| 19 | [LangBot](https://github.com/langbot-app/LangBot) | 22,016 | New | +1,916 | Engineering | Multi-platform IM bot development platform. |

## 4. Quarterly chart

GitHub has no official quarterly chart. The 30 repos below are the most-starred repositories created within the last 90 days, found via the GitHub Search API, sorted by total stars — not by stars gained this quarter. Sources are fetched independently, so star counts may differ slightly across tables. "New" marks first appearance since the previous report.

| # | Project | Stars | New | Created | Tag (editorial) | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,910 |  | 2026-09-24 | Engineering | Plugin for calling third-party models in dsh; service authorization and quotas unverified. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,030 |  | 2026-09-30 | Design | Photo editor written from scratch in pure Rust. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,218 |  | 2026-10-17 | Engineering | Declutter Android TV preinstalled apps and home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 59,928 |  | 2026-09-24 | Engineering | One-click local inference on consumer hardware. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 51,484 |  | 2026-10-31 | Engineering | Helps developers understand how software works and craft their own implementation. |
| 6 | [magpie](https://github.com/yetone/magpie) | 47,673 |  | 2026-09-23 | Engineering | Pools paid model subscriptions behind one endpoint with automatic failover. |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 44,669 |  | 2026-10-25 | Engineering | DeepSeek Harness on your phone, or remote-control your desktop sessions. |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 36,814 |  | 2026-10-08 | Engineering | Autonomous AI penetration-testing system for security assessment. Listed for ranking only. |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,298 |  | 2026-09-18 | Engineering | Turns text judgments into choice, score or yes/no values in a single forward pass. |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,397 |  | 2026-09-29 | Engineering | Drag-and-drop offline conversion of 300+ formats, no upload needed. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,136 |  | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric illustrations. |
| 12 | [unslop](https://github.com/heydamir/unslop) | 28,810 |  | 2026-10-29 | Design | Restyles generic AI-generated UI into designed interfaces. |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 28,008 |  | 2026-09-26 | Design | Style prompts plus demo films guiding coding agents through short-film making, 99 ready styles. |
| 14 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,978 |  | 2026-10-16 | Engineering | DeepSeek's inference framework for large-scale deployment. |
| 15 | [harness2](https://github.com/google-research/harness2) | 27,945 |  | 2026-10-06 | Engineering | Google Research agent-runtime research project, no description yet. |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,625 |  | 2026-09-13 | Engineering | Plugin letting agents take part in software design and review. |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,396 |  | 2026-10-31 | Engineering | DeepSeek prototype toward a more autonomous agent system. |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,000 |  | 2026-09-16 | Engineering | Web agent built for speed and cost. |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,281 |  | 2026-09-24 | Design | A SteamOS-like gaming interface on Android devices. |
| 20 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,307 |  | 2026-10-29 | Engineering | Download manager written from scratch in pure Rust, three platforms. |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,891 |  | 2026-09-30 | Engineering | Rust app for reading and editing PDFs. |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,877 |  | 2026-10-18 | Engineering | Low-level tool relaxing tensor-throughput limits on some GeForce cards; performance untested. |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,920 |  | 2026-10-07 | Engineering | Parametric 3D CAD application in pure Rust, with desktop, web and MCP automation. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,750 |  | 2026-09-30 | Design | Nonlinear video editor in pure Rust. |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,187 |  | 2026-10-07 | Engineering | Word processor in pure Rust. |
| 26 | [math](https://github.com/openai/math) | 19,133 |  | 2026-10-06 | Engineering | OpenAI's public math repository, no description yet. |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,131 |  | 2026-09-16 | Design | macOS image editor positioned as a Photoshop alternative. |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,231 |  | 2026-11-03 | Engineering | Jane Street's public agent skill collection. |
| 29 | [rea-video](https://github.com/JuneYaooo/rea-video) | 17,849 |  | 2026-10-29 | Design | Shot-by-shot breakdown of whether a video was filmed, AI-generated or coded, with remake guidance in VIDEO.md format. |
| 30 | [sculta](https://github.com/wrong-nebula/sculta) | 17,592 | New | 2026-12-02 | Engineering | A 1.2 MB pure-Rust 3D modeling engine as an independent headless-Blender alternative for AI agents, with B-rep modeling, CLI and MCP server. |

## 5. Yearly chart

GitHub has no official yearly chart. The 30 repos below are the most-starred repositories created within the last 365 days, found via the GitHub Search API, sorted by total stars — not by stars gained this year. The list is identical to the previous issue; no new entries.

| # | Project | Stars | New | Created | Tag (editorial) | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 495,858 |  | 2026-04-14 | Engineering | Reverse-engineering toolkit from app behavior down to native binaries. |
| 2 | [skills](https://github.com/mattpocock/skills) | 344,513 |  | 2026-02-03 | Engineering | Everyday software-engineering tasks packaged as reusable coding-agent skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 320,933 |  | 2026-01-18 | Engineering | Habits, memory and checks for coding agents, avoiding per-project re-setup. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 293,223 |  | 2026-08-13 | Engineering | DeepSeek's agent runtime, assembled through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,958 |  | 2026-01-27 | Engineering | A single CLAUDE.md turning common coding pitfalls into agent instructions. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 208,596 |  | 2026-06-12 | Engineering | Makes coding agents find the smallest working change and skip unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,628 |  | 2026-03-31 | Engineering | Open implementation of a command-line agent runtime in Rust. |
| 8 | [orca](https://github.com/stablyai/orca) | 173,327 |  | 2026-03-17 | Engineering | Workspace for managing multiple coding agents and reviewing their output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 159,570 |  | 2026-04-03 | Engineering | Turns code, docs and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,445 |  | 2026-03-11 | Engineering | Adds review, QA and change evidence to coding-agent delivery. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,767 |  | 2026-03-31 | Design | Brand design systems as DESIGN.md collections for projects. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,041 |  | 2026-02-19 | Design | Reference images and browser checks guide agent web-design decisions. |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,070 |  | 2026-04-04 | Engineering | Shortens agent replies and tool output while keeping originals recoverable. |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 125,724 |  | 2026-04-09 | Engineering | Fully local open-source voice workstation: cloning, voice design, dubbing, dictation, transcription and audiobooks in 646 languages; AGPL-3.0. |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,031 |  | 2026-02-15 | Engineering | Software-development practices packaged as reusable coding-agent skills. |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,970 |  | 2026-03-02 | Engineering | App for managing multiple agents and their assignments. |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,426 |  | 2026-02-24 | Engineering | Connectors letting agents read and search public content across platforms. |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,866 |  | 2026-04-28 | Design | Local-first collaborative design workspace covering prototypes, web and presentations. |
| 19 | [archify](https://github.com/tt-a1i/archify) | 107,520 |  | 2026-04-15 | Design | Turns ideas, plans or codebases into interactive diagrams for explanation. |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,909 |  | 2026-03-06 | Engineering | Agents running nanochat training experiments automatically on a single GPU. |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 98,430 |  | 2026-03-10 | Design | Video editing via HTML-organized footage rendered to MP4. |
| 22 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,910 |  | 2026-09-24 | Engineering | Plugin for calling third-party models in dsh; terms and quotas unverified. |
| 23 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,286 |  | 2026-05-31 | Engineering | Self-hosted AI workspace collecting your usual tools. |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,126 |  | 2026-03-15 | Engineering | Turns code relationships into explorable, queryable knowledge graphs. |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 96,040 |  | 2026-02-08 | Engineering | Monitor and control coding-agent sessions from a phone or another computer. |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,438 |  | 2026-02-13 | Engineering | Routes model requests through one OpenAI-compatible endpoint with quota-aware failover. |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 92,381 |  | 2026-01-08 | Engineering | Aggregates real-time global events into one dashboard with an API. |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,449 |  | 2026-01-22 | Engineering | Compresses common dev-command output so agents read less text. |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,847 |  | 2026-04-04 | Job hunting | Scores each job against your CV before applying, then tailors application materials. |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,895 |  | 2026-03-29 | Design | Agents organize footage and production steps into complete video projects. |
