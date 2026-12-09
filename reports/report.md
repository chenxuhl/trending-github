# GitHub Project Radar (2026-12-09)

[Chinese edition](report-zh.md)。A big shuffle this period: 17 newly added projects after deduplication, and 13 of the daily chart's 21 entries are new. Eleven of those are long-established infrastructure projects — Node, Prettier, Elasticsearch, Prometheus and the like — whose daily gains are only a dozen or few dozen stars; seeing them on the daily chart is unusual. This report keeps GitHub's original order but does not recommend on that basis. The real new variable is Astryx, Meta's internal design system open-sourced for the first time (+20,739 stars this week, verified), which enters this period's recommendations. The yearly chart gains VoiceStudio, a fully-local voice workstation (124,750 stars). Tags are editorial: side business, investing and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

## I. Recommendations

**New** marks first-time recommendations this period.

### Side business

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 563 |  | A short-video production pipeline inside your coding agent: the agent writes a storyboard and sends a web preview link; you leave notes and approve, and the video renders locally as vertical video. Ships a material library (themes, effects, transitions, sounds), voiceover and scheduling skills. Runs entirely on your machine; nothing is uploaded. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg, about 2.5GB full (about 1GB lite). Monetization: make Douyin/Reels shorts for local businesses per clip, test-quote 50–100 RMB per clip with one revision; or deploy it whitelabeled for agencies on a monthly fee as the README suggests — the MIT license allows commercial use. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,517 |  | A CLI tool plus MCP server: paste a company link and it collects the company's ad-library spend, tracking pixels, SEO and sitemaps, positioning history from the Wayback Machine, app-store and HN records, then produces a competitor marketing report where every claim cites evidence. | `npx reverse-engineer-marketing demo` for a zero-setup example; `npx reverse-engineer-marketing linear.app` runs the base version without keys, reports land in `rem-reports/`. Monetization: sell competitor playbook teardowns to smaller companies, test-quote 500–800 RMB per report; deeper data (ad libraries) needs a ScrapeCreators key (about 25–50 credits per run). Note the README carries the author's own UGC service ad (from $5 a clip); the tool itself is unrelated to that service. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 547 |  | A handbook-style course for A-share quant research (not trading software): 8 core modules and 31 lectures covering point-in-time data governance, factor evaluation, machine learning, Barra risk models and portfolio optimization, with 31 runnable Python scripts and a full offline test suite. The README states plainly that synthetic data verifies engineering logic only and proves no returns. | After cloning, run the scripts lecture by lecture (Python 3.11+, dependencies via uv); each lecture ships offline unit tests. Learning path: get the factor-evaluation and portfolio-optimization lectures running first, then substitute your own data; going live requires connecting a compliant market-data and trading interface yourself. |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 76,917 |  | Consolidates market data, news and filings for your watchlist into a daily briefing, replacing manual checks across sites. | Configure `STOCK_LIST`, model and notification channel in GitHub Actions. Start with three stocks you know well, verify prices, filing dates and source text in the report, then decide whether to keep the push. Free data sources may rate-limit. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 546 |  | A US-stock backtesting tool that replays the market by each news item's actual publication time, checking whether a strategy treats after-hours news as intraday knowledge; includes a public LLM trading-agent leaderboard and frozen historical market data. | Run `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against a moving-average strategy, then spot-check one trade's news time against the next open's fill time. Some news sources need separate licensing. |

### Efficiency

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [astryx](https://github.com/meta/astryx) | 35,593 | **New** | Meta's internal design system, now open source (Beta): grown over eight years inside Meta where it powered 13,000+ apps, now shipping 150+ accessible components, brand-level theming, dark mode and a CLI as one system; styles are authored with StyleX but invisible to consumers, overridable with Tailwind or plain CSS; API, docs and CLI are designed so a person and an AI assistant build the same way. MIT. | `npm install @astryxdesign/core` (requires React 19+); docs and Storybook at astryx.atmeta.com, with a Sandbox page for direct trials; when building a new UI, feed the same docs to your agent to generate pages. The project is in Beta and APIs may change. |
| [icm-architect](https://github.com/RinDig/icm-architect) | 10,118 |  | A skill that turns any process, idea or problem into an ICM workspace — folder structure as agent architecture (backed by an arXiv paper): numbered folders carry sequencing, markdown files carry state, AGENTS.md is the entry file; one agent reading the right files at the right moment does the work of a multi-agent framework, validated by a memory-free walk test. MIT. | Put the `icm-architect/` folder in `~/.claude/skills/` or `~/.agents/skills/` and tell your agent "ICM this"; for an existing directory, use the restructure mode to audit and classify first, then propose a migration map. |
| [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | A Rust inference engine that spreads open models across GPU, RAM and SSD in layers, so everyday Macs and PCs run large models without a new GPU card; works on Apple Silicon, NVIDIA, AMD, Intel or plain CPU, and one click connects it to the agent you already use (Pi, OpenCode, Codex and more). | Download the installer from the website (macOS/Windows/Linux all covered); on servers install the CLI only with `curl -fsSL https://magnitude.dev/install.sh \| sh`; then serve models locally as the backend for your coding agents instead of renting cloud GPUs. |
| [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,826 |  | A browser-automation tool that turns any website into a CLI interface (Apache-2.0): it reuses your logged-in Chrome, ships 170+ built-in site adapters (Bilibili, Zhihu, Xiaohongshu, Reddit and more), and outputs JSON by default for agents to consume; an opencli-browser skill also lets Claude Code operate any page, with zero cookie export and no built-in LLM token overhead. | `npm install -g @jackwener/opencli` plus the Chrome extension, then try `opencli browser open <url> --session research` on one site; turn your repeated web operations (pulling your own account data, scheduled posting) into adapters fixed as commands. Note the README's top banner is a paid NiuProxy sponsorship; the tool itself is free. |
| [archify](https://github.com/tt-a1i/archify) | 106,371 |  | An agent skill that turns ideas, plans or codebases into interactive visuals: 10 diagram types, one-page answers in 4 styles, Architecture Diagnosis, 1080p story walkthroughs and PR/MR walkthroughs; the project is free and open source (Apache-2.0), and third-party hosted paid services are operated separately. | Tell your agent "use archify to diagram X", or install it into Claude Code, Codex or Cursor per the README; use Architecture Diagnosis to map a legacy system you inherited, and PR walkthroughs to explain changes to colleagues. |

## II. GitHub daily chart

Full [GitHub Trending daily list](https://github.com/trending?since=daily) in GitHub's original order. Stars today come from the page's `stars today`; tags are editorial and do not affect ranking. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Today | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 62,309 |  | +398 | Engineering | Lets coding assistants inspect what actually happens in the browser via Chrome DevTools. |
| 2 | [helm](https://github.com/helm/helm) | 30,753 | **New** | +23 | Engineering | The Kubernetes package manager: pack, share and release apps as Charts. |
| 3 | [icm-architect](https://github.com/RinDig/icm-architect) | 10,118 |  | +1,709 | Engineering | Turns workflows into folder structures agents can use, and restructures existing directories. |
| 4 | [ruflo](https://github.com/ruvnet/ruflo) | 83,456 | **New** | +129 | Engineering | A multi-agent orchestration framework for swarm collaboration, autonomous workflows and conversational AI systems, compatible with Claude Code, Codex and more. |
| 5 | [prettier](https://github.com/prettier/prettier) | 52,713 | **New** | +19 | Engineering | An opinionated code formatter that enforces one style across a team. |
| 6 | [flux2](https://github.com/fluxcd/flux2) | 8,721 | **New** | +13 | Engineering | GitOps continuous delivery for Kubernetes. |
| 7 | [ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 82,475 | **New** | +219 | Engineering | An AI engineering course repository: from basic concepts to building and shipping. |
| 8 | [OpenUI](https://github.com/thesysdev/openui) | 21,635 |  | +1,187 | Design | Renders a model's streamed answer as UI components the app predefines. |
| 9 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,118 | **New** | +18 | Engineering | A distributed search and analytics engine. |
| 10 | [node](https://github.com/nodejs/node) | 123,759 | **New** | +45 | Engineering | The development repository for the Node.js JavaScript runtime. |
| 11 | [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | +1,409 | Engineering | An open-source inference engine that spreads models across GPU, RAM and SSD. |
| 12 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 9,259 |  | +714 | Engineering | A security research project for red-team assessments. Listed for ranking only. |
| 13 | [Unsloth](https://github.com/unslothai/unsloth) | 82,583 |  | +465 | Engineering | Runs or trains language and image models through a local UI. |
| 14 | [rancher](https://github.com/rancher/rancher) | 26,233 | **New** | +14 | Engineering | A container management platform. |
| 15 | [harbor](https://github.com/goharbor/harbor) | 30,056 | **New** | +24 | Engineering | A CNCF-graduated container registry with access policies, vulnerability scanning and signing. |
| 16 | [meshoptimizer](https://github.com/zeux/meshoptimizer) | 9,332 | **New** | +27 | Engineering | A mesh optimization library that makes 3D meshes smaller and faster to render. |
| 17 | [basalt](https://github.com/jesdga95/basalt) | 4,647 |  | +618 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. |
| 18 | [prometheus](https://github.com/prometheus/prometheus) | 68,425 | **New** | +43 | Engineering | A monitoring system and time series database. |
| 19 | [loki](https://github.com/grafana/loki) | 29,549 | **New** | +29 | Engineering | A log aggregation system, pitched as "like Prometheus, but for logs". |
| 20 | [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,826 |  | +575 | Engineering | Turns websites into CLI interfaces and drives your logged-in Chrome for agent automation. |
| 21 | [openworker](https://github.com/andrewyng/openworker) | 22,236 | **New** | +247 | Engineering | An assistant that organizes local files and handles desktop tasks under granted permissions. |

## III. GitHub weekly chart

Full [GitHub Trending weekly list](https://github.com/trending?since=weekly) in GitHub's original order. Periods count how many local samples saw the project on the weekly chart, not consecutive weeks. Tags are editorial and do not affect ranking. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | This week | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,616 |  | +7,273 | Design | Distills brand design systems into DESIGN.md files for UI work to reference. 6 periods on chart. |
| 2 | [formal-math](https://github.com/anthropics/formal-math) | 2,327 |  | +804 | Engineering | A set of Lean 4 mathematical proofs verifiable per project, not a general solver. 6 periods on chart. |
| 3 | [heretic](https://github.com/p-e-w/heretic) | 46,455 |  | +1,942 | Engineering | Studies changes in a language model's answering behavior without retraining. 6 periods on chart. |
| 4 | [basalt](https://github.com/jesdga95/basalt) | 4,647 |  | +1,879 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. 4 periods on chart. |
| 5 | [Orca](https://github.com/stablyai/orca) | 166,898 |  | +17,137 | Engineering | Runs your own coding assistants in parallel and lets you view, intervene in and review results in a workspace. 6 periods on chart. |
| 6 | [openworker](https://github.com/andrewyng/openworker) | 22,236 | **New** | +2,300 | Engineering | An assistant that organizes local files and handles desktop tasks under granted permissions. |
| 7 | [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | +3,172 | Engineering | An open-source inference engine that spreads models across GPU, RAM and SSD. |
| 8 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,231 |  | +1,486 | Engineering | The development repository for Bitcoin Core node software. |
| 9 | [oMLX](https://github.com/jundot/omlx) | 25,177 | **New** | +1,007 | Engineering | Serves model inference from Apple Silicon devices using batching and SSD caching. |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 82,451 |  | +3,692 | Engineering | Collects recent public discussion across platforms into research summaries with checkable sources. 68 periods on chart. |
| 11 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 12,809 |  | +2,514 | Engineering | Cross-platform remote desktop software, also reachable through a browser. 6 periods on chart. |
| 12 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 23,404 |  | +3,360 | Design | Cuts long videos into captioned shorts for the creator to pick and publish. 6 periods on chart. |
| 13 | [plugins](https://github.com/cursor/plugins) | 22,580 |  | +1,782 | Engineering | The Cursor plugin specification and examples for packaging editor extensions. 6 periods on chart. |
| 14 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 80,844 |  | +3,943 | Design | Turns explanatory material into standalone HTML and SVG diagrams. 6 periods on chart. |
| 15 | [Infisical](https://github.com/Infisical/infisical) | 33,400 | **New** | +2,408 | Engineering | Centralizes app secrets, certificates and access so each service stops keeping its own copy. |

## IV. Quarterly ranking

GitHub has no official quarterly ranking. The GitHub Search API returned these 30 repositories created in the past 90 days, ranked by total stars, not stars gained during the quarter. Sources crawl independently, so star counts may differ slightly between tables. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,129 |  | 2026-09-24 | Engineering | A dsh plugin for calling third-party models; service terms and quotas were not verified. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,748 |  | 2026-09-30 | Design | A photo editor written in Rust for direct retouching. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63,945 |  | 2026-10-17 | Engineering | Organizes Android TV preinstalled apps and the home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 57,925 |  | 2026-09-24 | Engineering | Turns a personal computer into a local model service for chat or coding tools. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 50,628 |  | 2026-10-31 | Engineering | Helps developers understand how software works and attempt their own implementation. |
| 6 | [magpie](https://github.com/yetone/magpie) | 46,993 |  | 2026-09-23 | Engineering | Connects your existing model subscriptions to a single call entry point. |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 41,006 |  | 2026-10-25 | Engineering | Uses DeepSeek Harness on a phone or connects to sessions on your computer. |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,257 |  | 2026-09-18 | Engineering | Converts text judgments into choice, score or yes/no values instead of free text. |
| 9 | [ARTEX](https://github.com/BaaRai/ARTEX) | 34,955 |  | 2026-10-08 | Engineering | A research platform for security assessments. Listed for ranking only. |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 34,856 |  | 2026-09-29 | Engineering | Drag a file in to convert formats locally without upload sites. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30,894 |  | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric illustrations. |
| 12 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,924 |  | 2026-10-16 | Engineering | An inference framework for large-scale DeepSeek model deployment. |
| 13 | [unslop](https://github.com/heydamir/unslop) | 27,841 |  | 2026-10-29 | Design | Makes visual edits to generated interfaces to reduce the one-layout-fits-all look. |
| 14 | [harness2](https://github.com/google-research/harness2) | 27,531 |  | 2026-10-06 | Engineering | Adjusts an assistant's prompts, tools and execution via task feedback without touching model weights. |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 27,182 |  | 2026-09-26 | Design | Guides coding assistants to make short films with style prompts and sample footage. |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,225 |  | 2026-09-13 | Engineering | A plugin letting assistants take part in software design and review proposals. |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,329 |  | 2026-10-31 | Engineering | A prototype system studying how assistants complete multi-step tasks autonomously. |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,915 |  | 2026-09-16 | Engineering | Lets assistants operate web pages and handle browser tasks. |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,000 |  | 2026-09-24 | Design | Brings a SteamOS-like gaming interface to Android devices. |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,784 |  | 2026-09-30 | Engineering | A Rust application for reading and editing PDF files. |
| 21 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 22,563 |  | 2026-10-29 | Engineering | Manages file downloads on Windows, macOS and Linux. |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,252 |  | 2026-10-18 | Engineering | A low-level tool adjusting tensor operation limits on some GeForce cards; performance not tested here. |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,603 |  | 2026-10-07 | Engineering | A parametric 3D CAD application in pure Rust, with desktop, web and MCP automation. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,689 |  | 2026-09-30 | Design | A nonlinear video editor written in pure Rust. |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,121 |  | 2026-10-07 | Engineering | A word processor written in pure Rust. |
| 26 | [math](https://github.com/openai/math) | 19,097 |  | 2026-10-06 | Engineering | An OpenAI public repository related to mathematics, currently without a description. |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,093 |  | 2026-09-16 | Design | An image editing app for macOS positioned as a Photoshop alternative. |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 17,842 |  | 2026-11-03 | Engineering | Jane Street's public assistant skills, split by task. |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,466 |  | 2026-10-13 | Engineering | A compatibility project exploring native execution of Switch games on Apple devices. |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17,387 |  | 2026-09-27 | Design | Pairs generated videos with their prompts so creators can study them together. |

## V. Yearly ranking

GitHub has no official yearly ranking. The GitHub Search API returned these 30 repositories created in the past 365 days, ranked by total stars, not stars gained during the year. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 493,802 |  | 2026-04-14 | Engineering | An analysis tool for studying software behavior and binary implementations. |
| 2 | [skills](https://github.com/mattpocock/skills) | 342,970 |  | 2026-02-03 | Engineering | Packages everyday software engineering tasks as reusable coding assistant skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 319,614 |  | 2026-01-18 | Engineering | Configures habits, memory and checks for coding assistants rather than repeating setup per project. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 292,412 |  | 2026-08-13 | Engineering | A DeepSeek assistant runtime that assembles capabilities through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,509 |  | 2026-01-27 | Engineering | A single CLAUDE.md that turns common coding pitfalls into instructions for assistants. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 207,340 |  | 2026-06-12 | Engineering | Prompts coding assistants to find the smallest working change and avoid unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,642 |  | 2026-03-31 | Engineering | The public Rust implementation of the `claw` command-line assistant runtime. |
| 8 | [Orca](https://github.com/stablyai/orca) | 166,898 |  | 2026-03-17 | Engineering | A workspace for managing multiple coding assistants and inspecting each one's output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 158,704 |  | 2026-04-03 | Engineering | Turns code, documents and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 142,958 |  | 2026-03-11 | Engineering | Adds code review, QA and evidence for changes to coding assistants' delivery workflows. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,616 |  | 2026-03-31 | Design | A collection of brand design system descriptions for projects to reference. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 127,235 |  | 2026-02-19 | Design | Uses reference images and browser checks to guide an assistant's web design decisions. |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,664 |  | 2026-04-04 | Engineering | Shortens assistant replies and tool output while retaining access to the originals. |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 124,750 | **New** | 2026-04-09 | Engineering | A fully-local open-source voice workstation: voice cloning, voice design, video dubbing, dictation, transcription and audiobook creation in 646 languages; AGPL-3.0. |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,598 |  | 2026-02-15 | Engineering | Packages software development practices as repeatable coding assistant skills. |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,531 |  | 2026-03-02 | Engineering | An application for managing multiple assistants and their work assignments. |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 118,801 |  | 2026-02-24 | Engineering | Gives an assistant connectors for reading and searching public content across platforms. |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,593 |  | 2026-04-28 | Design | A local-first collaborative workspace for prototypes, websites and presentations. |
| 19 | [archify](https://github.com/tt-a1i/archify) | 106,371 |  | 2026-04-15 | Design | Turns plans or codebase structures into interactive diagrams for explaining a design. |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,699 |  | 2026-03-06 | Engineering | Runs repeated nanochat training experiments on a single GPU using an assistant. |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 97,602 |  | 2026-03-10 | Design | Composes footage in HTML and renders the result to MP4. |
| 22 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,206 |  | 2026-05-31 | Engineering | Brings AI tools into a self-hosted workspace. |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,129 |  | 2026-09-24 | Engineering | A dsh plugin for accessing third-party models. Service terms and quotas were not verified. |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95,919 |  | 2026-03-15 | Engineering | Turns code relationships into an interactive knowledge graph to explore, search and query. |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 93,677 |  | 2026-02-08 | Engineering | Monitors and controls coding assistant sessions from a phone or another computer. |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,033 |  | 2026-02-13 | Engineering | Routes model requests through one OpenAI-compatible endpoint and switches providers by quota. |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,702 |  | 2026-01-08 | Engineering | Brings live events worldwide into one dashboard and exposes the data to applications. |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,216 |  | 2026-01-22 | Engineering | Compresses common development command output so an assistant has less text to read. |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,437 |  | 2026-04-04 | Job search | Matches openings against a CV before applying, then tailors materials to the role. |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,436 |  | 2026-03-29 | Design | Lets an assistant organize source material and production steps into a video project. |
