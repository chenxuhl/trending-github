# GitHub Project Radar (2026-12-07 evening update)

[Chinese edition](report-zh.md)。The two official charts kept the same lineup as this morning's edition; the change is in the numbers: icm-architect at No. 8 on the daily chart gained 2,723 stars in a day, and Orca still leads weekly growth (+15,240). In the self-built growth data, t3code added 42,374 stars this month and hallmark added 18,721; both were verified and made this edition's recommendations. Tags are editorial: side business, investing and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

## I. Recommendations

### Side business

| Project | Stars | What it is | How to use it |
|---|---:|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 525 | A short-video production pipeline inside your coding agent: the agent writes a storyboard and sends a web preview link; you leave notes and approve, and the video renders locally as vertical video. Ships a material library (themes, effects, transitions, sounds), voiceover and scheduling skills. Runs entirely on your machine; nothing is uploaded. | Tell your agent `setup https://github.com/blotato/contentskills`, then open `http://localhost:3000`; needs Node 22+ and FFmpeg, about 2.5GB full (about 1GB lite). Monetization: make Douyin/Reels shorts for local businesses per clip, test-quote 50–100 RMB per clip with one revision; or deploy it whitelabeled for agencies on a monthly fee as the README suggests — the MIT license allows commercial use. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,466 | A CLI tool plus MCP server: paste a company link and it collects the company's ad-library spend, tracking pixels, SEO and sitemaps, positioning history from the Wayback Machine, app-store and HN records, then produces a competitor marketing report where every claim cites evidence. | `npx reverse-engineer-marketing demo` for a zero-setup example; `npx reverse-engineer-marketing linear.app` runs the base version without keys, reports land in `rem-reports/`. Monetization: sell competitor playbook teardowns to smaller companies, test-quote 500–800 RMB per report; deeper data (ad libraries) needs a ScrapeCreators key (about 25–50 credits per run). Note the README carries the author's own UGC service ad (from $5 a clip); the tool itself is unrelated to that service. |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 458 | A lead-to-payment pipeline for the Brazilian market: find businesses on Google Maps, auto-generate a preview website with their name, converse over WhatsApp, and after the client pays via Pix, Mercado Pago or Stripe, deliver automatically. A Next.js app that runs locally, on a VPS or on Vercel. | After cloning, `npm install && npm run setup` (pick a database, generate .env, install the WhatsApp channel); needs Node 20.19+. Monetization: sell local businesses a "preview website plus deal-closing" service. Cautions: the README has a "toll" checklist (follow the author on X, star a named project) that is star-farming, not required to use the software; unofficial WhatsApp channels risk account bans, so trial on a small account first. |

### Investing

| Project | Stars | What it is | How to use it |
|---|---:|---|---|
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 76,519 | Consolidates market data, news and filings for your watchlist into a daily briefing, replacing manual checks across sites. | Configure `STOCK_LIST`, model and notification channel in GitHub Actions. Start with three stocks you know well, verify prices, filing dates and source text in the report, then decide whether to keep the push. Free data sources may rate-limit. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 540 | A US-stock backtesting tool that replays the market by each news item's actual publication time, checking whether a strategy treats after-hours news as intraday knowledge; includes a public LLM trading-agent leaderboard and frozen historical market data. | Run `riskaware backtest --compare buy_and_hold,ema_bounce` to compare buy-and-hold against a moving-average strategy, then spot-check one trade's news time against the next open's fill time. Some news sources need separate licensing. |

### Efficiency

| Project | Stars | What it is | How to use it |
|---|---:|---|---|
| [t3code](https://github.com/pingdotgg/t3code) | 91,638 | A unified control plane for coding agents: desktop, web and phone show the same thread list and drive the agents you are signed in to (Claude Code, Codex, OpenCode and other ACP agents); approve commands from your phone, switch models mid-thread, hand a task from Claude to Codex; each thread can run in its own worktree, review the diff, then commit and open a PR in one click. MIT. | `brew install --cask t3-code` (Windows: `winget install T3Tools.T3Code`), or `curl -fsSL https://t3.codes/install.sh | sh` for the CLI, run `t3` to start the server, then sign the phone app into the same server. Run long tasks on the desktop and approve steps from your phone; it does not resell tokens — it uses your own subscriptions. |
| [hallmark](https://github.com/Nutlope/hallmark) | 67,989 | A front-end design skill that refuses to look AI-generated: 50 "material" themes plus 755 openly licensed photos, pages organized around what the visitor came to do (a booking page books); after generation it lints the result in a real browser with tiered gates — hard failures like contrast, focus and broken phone layouts never ship, model tics (eyebrow lines above headings, tracked-capital labels, one coloured word) are blocked by default and may be overruled on record. Made by Together AI. | Install into Claude Code, Cursor or Codex and let the agent build pages with it applied; for existing pages use `/hallmark redesign <path>` to keep content and wiring while rebuilding the style, or `/hallmark audit <path>` for a report-only pass. |
| [icm-architect](https://github.com/RinDig/icm-architect) | 7,744 | A skill that turns any process, idea or problem into an ICM workspace — folder structure as agent architecture (backed by an arXiv paper): numbered folders carry sequencing, markdown files carry state, AGENTS.md is the entry file; one agent reading the right files at the right moment does the work of a multi-agent framework, validated by a memory-free walk test. MIT. | Put the `icm-architect/` folder in `~/.claude/skills/` or `~/.agents/skills/` and tell your agent "ICM this"; for an existing directory, use the restructure mode to audit and classify first, then propose a migration map. |

## II. GitHub daily chart

Full [GitHub Trending daily list](https://github.com/trending?since=daily) in GitHub's original order. Stars today come from the page's `stars today`; tags are editorial and do not affect ranking.

| Rank | Project | Stars | Today | Editorial tag | What it is |
|---:|---|---:|---:|---|---|
| 1 | [Strata](https://github.com/Niko1221/Strata) | 55,085 | +1,170 | Engineering | Runs AI models on a personal computer for desktop chat or coding tools to call. |
| 2 | [bitcoin](https://github.com/bitcoin/bitcoin) | 91,901 | +276 | Engineering | The Bitcoin Core development repository, maintaining software that runs and verifies Bitcoin nodes. |
| 3 | [openworker](https://github.com/andrewyng/openworker) | 21,692 | +427 | Engineering | An assistant that organizes local files and handles desktop tasks under granted permissions. |
| 4 | [oMLX](https://github.com/jundot/omlx) | 24,863 | +306 | Engineering | Serves model inference from Apple Silicon devices using batching and SSD caching. |
| 5 | [basalt](https://github.com/jesdga95/basalt) | 3,671 | +304 | Engineering | A local inference engine optimized for NVIDIA Blackwell GPUs. |
| 6 | [Infisical](https://github.com/Infisical/infisical) | 32,780 | +702 | Engineering | Centralizes app secrets, certificates and access so each service stops keeping its own copy. |
| 7 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 61,532 | +405 | Engineering | Lets coding assistants inspect what actually happens in the browser via Chrome DevTools. |
| 8 | [icm-architect](https://github.com/RinDig/icm-architect) | 7,744 | +2,723 | Engineering | Turns workflows into folder structures agents can use, and restructures existing directories. |
| 9 | [Unsloth](https://github.com/unslothai/unsloth) | 81,842 | +476 | Engineering | Runs or trains language and image models through a local UI. |
| 10 | [OpenUI](https://github.com/thesysdev/openui) | 19,825 | +1,056 | Design | Renders a model's streamed answer as UI components the app predefines. |
| 11 | [wacrm](https://github.com/ArnasDon/wacrm) | 3,738 | +357 | Side business | A self-hostable WhatsApp CRM template for organizing customer conversations. |
| 12 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 8,109 | +73 | Engineering | A security research project for red-team assessments. Listed for ranking only. |

## III. GitHub weekly chart

Full [GitHub Trending weekly list](https://github.com/trending?since=weekly) in GitHub's original order. Periods count how many local samples saw the project on the weekly chart, not consecutive weeks. Tags are editorial and do not affect ranking.

| Rank | Project | Stars | This week | Editorial tag | What it is |
|---:|---|---:|---:|---|---|
| 1 | [formal-math](https://github.com/anthropics/formal-math) | 2,173 | +949 | Engineering | A set of Lean 4 mathematical proofs verifiable per project, not a general solver. |
| 2 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 136,239 | +5,939 | Design | Distills brand design systems into DESIGN.md files for UI work to reference. |
| 3 | [heretic](https://github.com/p-e-w/heretic) | 46,153 | +2,057 | Engineering | Studies changes in a language model's answering behavior without retraining. |
| 4 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 81,626 | +4,233 | Engineering | Collects recent public discussion across platforms into research summaries with checkable sources. 64 periods on chart. |
| 5 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 22,841 | +4,162 | Design | Cuts long videos into captioned shorts for the creator to pick and publish. |
| 6 | [Orca](https://github.com/stablyai/orca) | 161,671 | +15,240 | Engineering | Runs your own coding assistants in parallel and lets you view, intervene in and review results in a workspace. |
| 7 | [OpenUI](https://github.com/thesysdev/openui) | 19,827 | +3,232 | Design | Shows result components directly in the chat interface instead of text alone. |
| 8 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 36,071 | +7,983 | Engineering | A skill collection for software security research. Listed for ranking only. |
| 9 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 12,223 | +2,822 | Engineering | Cross-platform remote desktop software, also reachable through a browser. |
| 10 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 80,086 | +4,658 | Design | Turns explanatory material into standalone HTML and SVG diagrams. |
| 11 | [superpowers](https://github.com/obra/superpowers) | 334,127 | +5,642 | Engineering | Gives coding assistants a development workflow splitting tasks into plan, implement and check. |
| 12 | [qm](https://github.com/yc-software/qm) | 16,461 | +405 | Engineering | Lets team members use and jointly manage assistants in one work environment. |
| 13 | [plugins](https://github.com/cursor/plugins) | 22,194 | +1,798 | Engineering | The Cursor plugin specification and examples for packaging editor extensions. |
| 14 | [bitcoin](https://github.com/bitcoin/bitcoin) | 91,901 | +724 | Engineering | The development repository for Bitcoin Core node software. |
| 15 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 17,066 | +2,853 | Design | A skill library for assistants working with Stitch on UI design tasks. 64 periods on chart. |

## IV. Quarterly ranking

GitHub has no official quarterly ranking. The GitHub Search API returned these 30 repositories created in the past 90 days, ranked by total stars, not stars gained during the quarter. Sources crawl independently, so star counts may differ slightly between tables.

| Rank | Project | Stars | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 95,476 | 2026-09-24 | Engineering | A dsh plugin for calling third-party models; service terms and quotas were not verified. |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,420 | 2026-09-30 | Design | A photo editor written in Rust for direct retouching. |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63,611 | 2026-10-17 | Engineering | Organizes Android TV preinstalled apps and the home screen over Wi-Fi. |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 55,089 | 2026-09-24 | Engineering | Turns a personal computer into a local model service for chat or coding tools. |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 49,769 | 2026-10-31 | Engineering | Helps developers understand how software works and attempt their own implementation. |
| 6 | [magpie](https://github.com/yetone/magpie) | 46,439 | 2026-09-23 | Engineering | Connects your existing model subscriptions to a single call entry point. |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 39,874 | 2026-10-25 | Engineering | Uses DeepSeek Harness on a phone or connects to sessions on your computer. |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,220 | 2026-09-18 | Engineering | Converts text judgments into choice, score or yes/no values instead of free text. |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 34,450 | 2026-09-29 | Engineering | Drag a file in to convert formats locally without upload sites. |
| 10 | [ARTEX](https://github.com/BaaRai/ARTEX) | 33,690 | 2026-10-08 | Engineering | A research platform for security assessments. Listed for ranking only. |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30,689 | 2026-10-08 | Design | Draws machines and complex systems as interactive isometric illustrations. |
| 12 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,857 | 2026-10-16 | Engineering | An inference framework for large-scale DeepSeek model deployment. |
| 13 | [harness2](https://github.com/google-research/harness2) | 27,346 | 2026-10-06 | Engineering | Adjusts an assistant's prompts, tools and execution via task feedback without touching model weights. |
| 14 | [unslop](https://github.com/heydamir/unslop) | 27,103 | 2026-10-29 | Design | Makes visual edits to generated interfaces to reduce the one-layout-fits-all look. |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 26,525 | 2026-09-26 | Design | Guides coding assistants to make short films with style prompts and sample footage. |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 25,633 | 2026-09-13 | Engineering | A plugin letting assistants take part in software design and review proposals. |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,249 | 2026-10-31 | Engineering | A prototype system studying how assistants complete multi-step tasks autonomously. |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,884 | 2026-09-16 | Engineering | Lets assistants operate web pages and handle browser tasks. |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23,751 | 2026-09-24 | Design | Brings a SteamOS-like gaming interface to Android devices. |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,687 | 2026-09-30 | Engineering | A Rust application for reading and editing PDF files. |
| 21 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,094 | 2026-10-18 | Engineering | A low-level tool adjusting tensor operation limits on some GeForce cards; performance not tested here. |
| 22 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 22,033 | 2026-10-29 | Engineering | Manages file downloads on Windows, macOS and Linux. |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,234 | 2026-10-07 | Engineering | A parametric 3D CAD application in pure Rust, with desktop, web and MCP automation. |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,591 | 2026-09-30 | Design | A nonlinear video editor written in pure Rust. |
| 25 | [Compositor](https://github.com/robbietilton/Compositor) | 19,062 | 2026-09-16 | Design | An image editing app for macOS positioned as a Photoshop alternative. |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,051 | 2026-10-07 | Engineering | A word processor written in pure Rust. |
| 27 | [math](https://github.com/openai/math) | 19,024 | 2026-10-06 | Engineering | An OpenAI public repository related to mathematics, currently without a description. |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 17,404 | 2026-11-03 | Engineering | Jane Street's public assistant skills, split by task. |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,381 | 2026-10-13 | Engineering | A compatibility project exploring native execution of Switch games on Apple devices. |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17,288 | 2026-09-27 | Design | Pairs generated videos with their prompts so creators can study them together. |

## V. Yearly ranking

GitHub has no official yearly ranking. The GitHub Search API returned these 30 repositories created in the past 365 days, ranked by total stars, not stars gained during the year.

| Rank | Project | Stars | Created | Editorial tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 491,858 | 2026-04-14 | Engineering | An analysis tool for studying software behavior and binary implementations. |
| 2 | [skills](https://github.com/mattpocock/skills) | 341,559 | 2026-02-03 | Engineering | Packages everyday software engineering tasks as reusable coding assistant skills. |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 317,900 | 2026-01-18 | Engineering | Configures habits, memory and checks for coding assistants rather than repeating setup per project. |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 291,750 | 2026-08-13 | Engineering | A DeepSeek assistant runtime that assembles capabilities through plugins. |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,068 | 2026-01-27 | Engineering | A single CLAUDE.md that turns common coding pitfalls into instructions for assistants. |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 206,207 | 2026-06-12 | Engineering | Prompts coding assistants to find the smallest working change and avoid unnecessary code. |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,629 | 2026-03-31 | Engineering | The public Rust implementation of the `claw` command-line assistant runtime. |
| 8 | [Orca](https://github.com/stablyai/orca) | 161,671 | 2026-03-17 | Engineering | A workspace for managing multiple coding assistants and inspecting each one's output. |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 157,960 | 2026-04-03 | Engineering | Turns code, documents and database schemas into a queryable knowledge graph. |
| 10 | [gstack](https://github.com/garrytan/gstack) | 142,760 | 2026-03-11 | Engineering | Adds code review, QA and evidence for changes to coding assistants' delivery workflows. |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 136,239 | 2026-03-31 | Design | A collection of brand design system descriptions for projects to reference. |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 126,545 | 2026-02-19 | Design | Uses reference images and browser checks to guide an assistant's web design decisions. |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,322 | 2026-04-04 | Engineering | Shortens assistant replies and tool output while retaining access to the originals. |
| 14 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,158 | 2026-02-15 | Engineering | Packages software development practices as repeatable coding assistant skills. |
| 15 | [paperclip](https://github.com/paperclipai/paperclip) | 120,082 | 2026-03-02 | Engineering | An application for managing multiple assistants and their work assignments. |
| 16 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 117,734 | 2026-02-24 | Engineering | Gives an assistant connectors for reading and searching public content across platforms. |
| 17 | [open-design](https://github.com/nexu-io/open-design) | 111,362 | 2026-04-28 | Design | A local-first collaborative workspace for prototypes, websites and presentations. |
| 18 | [archify](https://github.com/tt-a1i/archify) | 104,769 | 2026-04-15 | Design | Turns plans or codebase structures into interactive diagrams for explaining a design. |
| 19 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,544 | 2026-03-06 | Engineering | Runs repeated nanochat training experiments on a single GPU using an assistant. |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 96,849 | 2026-03-10 | Design | Composes footage in HTML and renders the result to MP4. |
| 21 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,176 | 2026-05-31 | Engineering | Brings AI tools into a self-hosted workspace. |
| 22 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95,709 | 2026-03-15 | Engineering | Turns code relationships into an interactive knowledge graph to explore, search and query. |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 95,476 | 2026-09-24 | Engineering | A dsh plugin for accessing third-party models. Service terms and quotas were not verified. |
| 24 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 92,690 | 2026-02-13 | Engineering | Routes model requests through one OpenAI-compatible endpoint and switches providers by quota. |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 91,638 | 2026-02-08 | Engineering | Monitors and controls coding assistant sessions from a phone or another computer. |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,573 | 2026-01-08 | Engineering | Brings live events worldwide into one dashboard and exposes the data to applications. |
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 88,997 | 2026-01-22 | Engineering | Compresses common development command output so an assistant has less text to read. |
| 28 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,003 | 2026-04-04 | Job search | Matches openings against a CV before applying, then tailors materials to the role. |
| 29 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,019 | 2026-03-29 | Design | Lets an assistant organize source material and production steps into a video project. |
| 30 | [photocraft](https://github.com/storytold/photocraft) | 83,420 | 2026-09-30 | Design | A Rust photo editor for retouching images. |
