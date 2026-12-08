# GitHub Project Radar (2026-12-08)

[Chinese edition](report-zh.md)。The daily chart reshuffled sharply: 6 of 16 entries are new, and icm-architect rose from yesterday's No. 8 to No. 1. On the weekly chart basalt entered while bitcoin and qm dropped out. The self-built lists added 2 projects: quant-handbook (an A-share quant course) and Tally-android (an offline expense app), both verified. Tags are editorial: side business, investing and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

## I. Recommendations

**New** marks first-time recommendations this period.

### Side business

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 544 |  | A short-video production pipeline inside your coding agent: the agent writes a storyboard and sends a web preview link; you leave notes and approve, and the video renders locally as vertical video. Ships a material library (themes, effects, transitions, sounds), voiceover and scheduling skills. Runs entirely on your machine; nothing is uploaded. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg, about 2.5GB full (about 1GB lite). Monetization: make Douyin/Reels shorts for local businesses per clip, test-quote 50–100 RMB per clip with one revision; or deploy it whitelabeled for agencies on a monthly fee as the README suggests — the MIT license allows commercial use. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,499 |  | A CLI tool plus MCP server: paste a company link and it collects the company's ad-library spend, tracking pixels, SEO and sitemaps, positioning history from the Wayback Machine, app-store and HN records, then produces a competitor marketing report where every claim cites evidence. | `npx reverse-engineer-marketing demo` for a zero-setup example; `npx reverse-engineer-marketing linear.app` runs the base version without keys, reports land in `rem-reports/`. Monetization: sell competitor playbook teardowns to smaller companies, test-quote 500–800 RMB per report; deeper data (ad libraries) needs a ScrapeCreators key (about 25–50 credits per run). Note the README carries the author's own UGC service ad (from $5 a clip); the tool itself is unrelated to that service. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 547 | **New** | A handbook-style course for A-share quant research (not trading software): 8 core modules and 31 lectures covering point-in-time data governance, factor evaluation, machine learning, Barra risk models and portfolio optimization, with 31 runnable Python scripts and a full offline test suite. The README states plainly that synthetic data verifies engineering logic only and proves no returns. | After cloning, run the scripts lecture by lecture (Python 3.11+, dependencies via uv); each lecture ships offline unit tests. Learning path: get the factor-evaluation and portfolio-optimization lectures running first, then substitute your own data; going live requires connecting a compliant market-data and trading interface yourself. |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 76,731 |  | Consolidates market data, news and filings for your watchlist into a daily briefing, replacing manual checks across sites. | Configure `STOCK_LIST`, model and notification channel in GitHub Actions. Start with three stocks you know well, verify prices, filing dates and source text in the report, then decide whether to keep the push. Free data sources may rate-limit. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 544 |  | A US-stock backtesting tool that replays the market by each news item's actual publication time, checking whether a strategy treats after-hours news as intraday knowledge; includes a public LLM trading-agent leaderboard and frozen historical market data. | Run `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against a moving-average strategy, then spot-check one trade's news time against the next open's fill time. Some news sources need separate licensing. |

### Efficiency

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [icm-architect](https://github.com/RinDig/icm-architect) | 9,331 |  | A skill that turns any process, idea or problem into an ICM workspace — folder structure as agent architecture (backed by an arXiv paper): numbered folders carry sequencing, markdown files carry state, AGENTS.md is the entry file; one agent reading the right files at the right moment does the work of a multi-agent framework, validated by a memory-free walk test. MIT. | Put the `icm-architect/` folder in `~/.claude/skills/` or `~/.agents/skills/` and tell your agent "ICM this"; for an existing directory, use the restructure mode to audit and classify first, then propose a migration map. |
| [magnitude](https://github.com/magnitudedev/magnitude) | 12,196 | **New** | A Rust inference engine that spreads open models across GPU, RAM and SSD in layers, so everyday Macs and PCs run large models without a new GPU card; works on Apple Silicon, NVIDIA, AMD, Intel or plain CPU, and one click connects it to the agent you already use (Pi, OpenCode, Codex and more). | Download the installer from the website (macOS/Windows/Linux all covered); on servers install the CLI only with `curl -fsSL https://magnitude.dev/install.sh \| sh`; then serve models locally as the backend for your coding agents instead of renting cloud GPUs. |
| [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,440 | **New** | A browser-automation tool that turns any website into a CLI interface (Apache-2.0): it reuses your logged-in Chrome, ships 170+ built-in site adapters (Bilibili, Zhihu, Xiaohongshu, Reddit and more), and outputs JSON by default for agents to consume; an opencli-browser skill also lets Claude Code operate any page, with zero cookie export and no built-in LLM token overhead. | `npm install -g @jackwener/opencli` plus the Chrome extension, then try `opencli browser open <url> --session research` on one site; turn your repeated web operations (pulling your own account data, scheduled posting) into adapters fixed as commands. Note the README's top banner is a paid NiuProxy sponsorship; the tool itself is free. |
| [archify](https://github.com/tt-a1i/archify) | 105,883 | **New** | An agent skill that turns ideas, plans or codebases into interactive visuals: 10 diagram types, one-page answers in 4 styles, Architecture Diagnosis, 1080p story walkthroughs and PR/MR walkthroughs; the project is free and open source (Apache-2.0), and third-party hosted paid services are operated separately. | Tell your agent "use archify to diagram X", or install it into Claude Code, Codex or Cursor per the README; use Architecture Diagnosis to map a legacy system you inherited, and PR walkthroughs to explain changes to colleagues. |

## II. GitHub daily chart

Full [GitHub Trending daily list](https://github.com/trending?since=daily) in GitHub's original order. Stars today come from the page's `stars today`; tags are editorial and do not affect ranking. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Today | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [icm-architect](https://github.com/RinDig/icm-architect) | 9,331 |  | +1,293 | Engineering | Turns workflows into folder structures agents can use, and restructures existing directories. |
| 2 | [Strata](https://github.com/Niko1221/Strata) | 56,871 |  | +2,852 | Engineering | Runs AI models on a personal computer for desktop chat or coding tools to call. |
| 3 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,147 |  | +573 | Engineering | The Bitcoin Core development repository, maintaining software that runs and verifies Bitcoin nodes. |
| 4 | [OpenUI](https://github.com/thesysdev/openui) | 20,994 |  | +1,306 | Design | Renders a model's streamed answer as UI components the app predefines. |
| 5 | [Infisical](https://github.com/Infisical/infisical) | 33,218 |  | +582 | Engineering | Centralizes app secrets, certificates and access so each service stops keeping its own copy. |
| 6 | [basalt](https://github.com/jesdga95/basalt) | 4,253 |  | +523 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. |
| 7 | [magnitude](https://github.com/magnitudedev/magnitude) | 12,196 | **New** | +1,026 | Engineering | An open-source inference engine that spreads models across GPU, RAM and SSD. |
| 8 | [Unsloth](https://github.com/unslothai/unsloth) | 82,272 |  | +483 | Engineering | Runs or trains language and image models through a local UI. |
| 9 | [oMLX](https://github.com/jundot/omlx) | 25,074 |  | +305 | Engineering | Serves model inference from Apple Silicon devices using batching and SSD caching. |
| 10 | [awesome-remote-job](https://github.com/lukasz-madon/awesome-remote-job) | 54,760 | **New** | +1,780 | Job search | A curated list of remote jobs and resources for job seekers to browse by direction. |
| 11 | [Flectar Mail](https://github.com/flectar/mail) | 3,311 | **New** | +270 | Engineering | A Rust desktop mail client focused on fast startup and low idle memory. |
| 12 | [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,440 | **New** | +124 | Engineering | Turns websites into CLI interfaces and drives your logged-in Chrome for agent automation. |
| 13 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 61,908 |  | +432 | Engineering | Lets coding assistants inspect what actually happens in the browser via Chrome DevTools. |
| 14 | [awesome-go](https://github.com/avelino/awesome-go) | 198,331 | **New** | +219 | Engineering | A curated list of Go frameworks, libraries and software. |
| 15 | [archify](https://github.com/tt-a1i/archify) | 105,883 | **New** | +712 | Design | An agent skill turning ideas, plans or codebases into interactive diagrams. |
| 16 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 8,772 |  | +684 | Engineering | A security research project for red-team assessments. Listed for ranking only. |

## III. GitHub weekly chart

Full [GitHub Trending weekly list](https://github.com/trending?since=weekly) in GitHub's original order. Periods count how many local samples saw the project on the weekly chart, not consecutive weeks; 11 of this week's 14 entries have now been on the chart for 5 sampled periods. Tags are editorial and do not affect ranking.

| Rank | Project | Stars | New | This week | Editorial tag | What it is |
|---:|---|---:|---|---:|---|---|
| 1 | [formal-math](https://github.com/anthropics/formal-math) | 2,255 |  | +1,039 | Engineering | A set of Lean 4 mathematical proofs verifiable per project, not a general solver. 5 periods on chart. |
| 2 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,056 |  | +6,680 | Design | Distills brand design systems into DESIGN.md files for UI work to reference. 5 periods on chart. |
| 3 | [OpenUI](https://github.com/thesysdev/openui) | 20,994 |  | +4,419 | Design | Shows result components directly in the chat interface instead of text alone. 5 periods on chart. |
| 4 | [Orca](https://github.com/stablyai/orca) | 164,631 |  | +15,894 | Engineering | Runs your own coding assistants in parallel and lets you view, intervene in and review results in a workspace. 5 periods on chart. |
| 5 | [heretic](https://github.com/p-e-w/heretic) | 46,321 |  | +2,245 | Engineering | Studies changes in a language model's answering behavior without retraining. 5 periods on chart. |
| 6 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 12,572 |  | +2,738 | Engineering | Cross-platform remote desktop software, also reachable through a browser. 5 periods on chart. |
| 7 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 23,149 |  | +3,834 | Design | Cuts long videos into captioned shorts for the creator to pick and publish. 5 periods on chart. |
| 8 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 82,090 |  | +3,959 | Engineering | Collects recent public discussion across platforms into research summaries with checkable sources. 67 periods on chart. |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 80,545 |  | +4,403 | Design | Turns explanatory material into standalone HTML and SVG diagrams. 5 periods on chart. |
| 10 | [basalt](https://github.com/jesdga95/basalt) | 4,253 | **New** | +1,296 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. New on the weekly chart this period. |
| 11 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 36,491 |  | +6,959 | Engineering | A skill collection for software security research. Listed for ranking only. 5 periods on chart. |
| 12 | [plugins](https://github.com/cursor/plugins) | 22,394 |  | +1,750 | Engineering | The Cursor plugin specification and examples for packaging editor extensions. 5 periods on chart. |
| 13 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 17,253 |  | +2,534 | Design | A skill library for assistants working with Stitch on UI design tasks. 67 periods on chart. |
| 14 | [superpowers](https://github.com/obra/superpowers) | 334,633 |  | +5,405 | Engineering | Gives coding assistants a development workflow splitting tasks into plan, implement and check. 5 periods on chart. |

## IV. Quarterly ranking

GitHub has no official quarterly ranking. The GitHub Search API returned these 30 repositories created in the past 90 days, ranked by total stars, not stars gained during the quarter. Sources crawl independently, so star counts may differ slightly between tables. **New** marks entries not on this chart in the previous edition.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 95,831 |  | 2026-09-24 | Engineering | A dsh plugin for calling third-party models; service terms and quotas were not verified. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,613 |  | 2026-09-30 | Design | A photo editor written in Rust for direct retouching. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63,786 |  | 2026-10-17 | Engineering | Organizes Android TV preinstalled apps and the home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 56,872 |  | 2026-09-24 | Engineering | Turns a personal computer into a local model service for chat or coding tools. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 50,239 |  | 2026-10-31 | Engineering | Helps developers understand how software works and attempt their own implementation. |
| 6 | [magpie](https://github.com/yetone/magpie) | 46,748 |  | 2026-09-23 | Engineering | Connects your existing model subscriptions to a single call entry point. |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 40,499 |  | 2026-10-25 | Engineering | Uses DeepSeek Harness on a phone or connects to sessions on your computer. |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,240 |  | 2026-09-18 | Engineering | Converts text judgments into choice, score or yes/no values instead of free text. |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 34,665 |  | 2026-09-29 | Engineering | Drag a file in to convert formats locally without upload sites. |
| 10 | [ARTEX](https://github.com/BaaRai/ARTEX) | 34,383 |  | 2026-10-08 | Engineering | A research platform for security assessments. Listed for ranking only. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30,806 |  | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric illustrations. |
| 12 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,902 |  | 2026-10-16 | Engineering | An inference framework for large-scale DeepSeek model deployment. |
| 13 | [unslop](https://github.com/heydamir/unslop) | 27,535 |  | 2026-10-29 | Design | Makes visual edits to generated interfaces to reduce the one-layout-fits-all look. |
| 14 | [harness2](https://github.com/google-research/harness2) | 27,448 |  | 2026-10-06 | Engineering | Adjusts an assistant's prompts, tools and execution via task feedback without touching model weights. |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 26,868 |  | 2026-09-26 | Design | Guides coding assistants to make short films with style prompts and sample footage. |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 25,988 |  | 2026-09-13 | Engineering | A plugin letting assistants take part in software design and review proposals. |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,291 |  | 2026-10-31 | Engineering | A prototype system studying how assistants complete multi-step tasks autonomously. |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,901 |  | 2026-09-16 | Engineering | Lets assistants operate web pages and handle browser tasks. |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23,875 |  | 2026-09-24 | Design | Brings a SteamOS-like gaming interface to Android devices. |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,747 |  | 2026-09-30 | Engineering | A Rust application for reading and editing PDF files. |
| 21 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 22,246 |  | 2026-10-29 | Engineering | Manages file downloads on Windows, macOS and Linux. |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,162 |  | 2026-10-18 | Engineering | A low-level tool adjusting tensor operation limits on some GeForce cards; performance not tested here. |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,431 |  | 2026-10-07 | Engineering | A parametric 3D CAD application in pure Rust, with desktop, web and MCP automation. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,656 |  | 2026-09-30 | Design | A nonlinear video editor written in pure Rust. |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,083 |  | 2026-10-07 | Engineering | A word processor written in pure Rust. |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19,078 |  | 2026-09-16 | Design | An image editing app for macOS positioned as a Photoshop alternative. |
| 27 | [math](https://github.com/openai/math) | 19,075 |  | 2026-10-06 | Engineering | An OpenAI public repository related to mathematics, currently without a description. |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 17,678 |  | 2026-11-03 | Engineering | Jane Street's public assistant skills, split by task. |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,428 |  | 2026-10-13 | Engineering | A compatibility project exploring native execution of Switch games on Apple devices. |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17,352 |  | 2026-09-27 | Design | Pairs generated videos with their prompts so creators can study them together. |

## V. Yearly ranking

GitHub has no official yearly ranking. The GitHub Search API returned these 30 repositories created in the past 365 days, ranked by total stars, not stars gained during the year.

| Rank | Project | Stars | New | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 492,902 |  | 2026-04-14 | Engineering | An analysis tool for studying software behavior and binary implementations. |
| 2 | [skills](https://github.com/mattpocock/skills) | 342,330 |  | 2026-02-03 | Engineering | Packages everyday software engineering tasks as reusable coding assistant skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 318,805 |  | 2026-01-18 | Engineering | Configures habits, memory and checks for coding assistants rather than repeating setup per project. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 292,128 |  | 2026-08-13 | Engineering | A DeepSeek assistant runtime that assembles capabilities through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,272 |  | 2026-01-27 | Engineering | A single CLAUDE.md that turns common coding pitfalls into instructions for assistants. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 206,846 |  | 2026-06-12 | Engineering | Prompts coding assistants to find the smallest working change and avoid unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,636 |  | 2026-03-31 | Engineering | The public Rust implementation of the `claw` command-line assistant runtime. |
| 8 | [Orca](https://github.com/stablyai/orca) | 164,632 |  | 2026-03-17 | Engineering | A workspace for managing multiple coding assistants and inspecting each one's output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 158,299 |  | 2026-04-03 | Engineering | Turns code, documents and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 142,862 |  | 2026-03-11 | Engineering | Adds code review, QA and evidence for changes to coding assistants' delivery workflows. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,056 |  | 2026-03-31 | Design | A collection of brand design system descriptions for projects to reference. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 126,929 |  | 2026-02-19 | Design | Uses reference images and browser checks to guide an assistant's web design decisions. |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,493 |  | 2026-04-04 | Engineering | Shortens assistant replies and tool output while retaining access to the originals. |
| 14 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,404 |  | 2026-02-15 | Engineering | Packages software development practices as repeatable coding assistant skills. |
| 15 | [paperclip](https://github.com/paperclipai/paperclip) | 120,318 |  | 2026-03-02 | Engineering | An application for managing multiple assistants and their work assignments. |
| 16 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 118,446 |  | 2026-02-24 | Engineering | Gives an assistant connectors for reading and searching public content across platforms. |
| 17 | [open-design](https://github.com/nexu-io/open-design) | 111,477 |  | 2026-04-28 | Design | A local-first collaborative workspace for prototypes, websites and presentations. |
| 18 | [archify](https://github.com/tt-a1i/archify) | 105,883 |  | 2026-04-15 | Design | Turns plans or codebase structures into interactive diagrams for explaining a design. |
| 19 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,626 |  | 2026-03-06 | Engineering | Runs repeated nanochat training experiments on a single GPU using an assistant. |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 97,258 |  | 2026-03-10 | Design | Composes footage in HTML and renders the result to MP4. |
| 21 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,190 |  | 2026-05-31 | Engineering | Brings AI tools into a self-hosted workspace. |
| 22 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95,849 |  | 2026-03-15 | Engineering | Turns code relationships into an interactive knowledge graph to explore, search and query. |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 95,830 |  | 2026-09-24 | Engineering | A dsh plugin for accessing third-party models. Service terms and quotas were not verified. |
| 24 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 92,872 |  | 2026-02-13 | Engineering | Routes model requests through one OpenAI-compatible endpoint and switches providers by quota. |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 92,788 |  | 2026-02-08 | Engineering | Monitors and controls coding assistant sessions from a phone or another computer. |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,635 |  | 2026-01-08 | Engineering | Brings live events worldwide into one dashboard and exposes the data to applications. |
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 89,092 |  | 2026-01-22 | Engineering | Compresses common development command output so an assistant has less text to read. |
| 28 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,272 |  | 2026-04-04 | Job search | Matches openings against a CV before applying, then tailors materials to the role. |
| 29 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,262 |  | 2026-03-29 | Design | Lets an assistant organize source material and production steps into a video project. |
| 30 | [photocraft](https://github.com/storytold/photocraft) | 83,613 |  | 2026-09-30 | Design | A Rust photo editor for retouching images. |
