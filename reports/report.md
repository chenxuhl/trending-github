# GitHub Project Radar (2026-12-13)

[Chinese edition](report-zh.md). Tags are editorial: side business, investing, and job search describe use cases; engineering and design describe efficiency directions. Star counts are a crawl snapshot.

Verification this period added two new star-farming patterns to the script's exclusion rules: set-and-forget funnel repos (two Ryze-AI-Adgent repositories created within two minutes of each other on the same day, never pushed again, 0 forks, README is a templated funnel header pointing to the owner's paid service) and a zero-fork HTML installer shell (job-search-bot, an off-site one-click install button plus decorative badges); both got selftest assertions. jastxmarket, verified last period as a marketing shell (2 forks), still ranks high among essence candidates and remains unrecommended.

## I. Recommendations

**New** marks projects newly entering the recommendations this period.

### Side business

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 705 |  | Short-video pipeline inside your coding agent: agent writes storyboards, renders vertical video locally, materials never leave the machine (MIT). | Tell your agent `setup ...`, then open localhost:3000; needs Node 22+ and FFmpeg. Monetize: shorts for local businesses at 50–100 RMB per clip; or white-label to agencies monthly. |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,568 | New | Feed a competitor link, get an evidence-cited marketing report: ads, SEO pages, social, landing-page history (MIT; maker promotes its own clip library). | `npx reverse-engineer-marketing <url>` for a first report; look at longest-running ads first. Monetize: sell reports to advertisers, or reverse a competitor before launching yours. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,048 | New | 32 marketing skills: research, copy, SEO, ads, email, content; none need paid tools, includes a local-business pack (MIT). | `npx skills add boringmarketer/boring-marketing-skills` into your agent; screen local businesses first, then draft proposals. Monetize: monthly marketing retainers. |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 74 | New | 194 ideas from real "someone should build this" Reddit threads (bio says 614; trust the README), each linking to the source post; unmaintained since September. | Browse categories for wanted-but-unbuilt ideas, verify demand in the thread. Monetize: build a small tool per idea, test willingness to pay in the thread first. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,680 | New | Quant math tutorial: 10 levels, 50 formulas with importable Python functions and tests, plus interview questions (MIT); 3,680 stars in 4 days is unusual velocity, tests not individually verified. | Run `pytest` before reading; go level by level, use interview questions for job prep. Learning material only, not a strategy source. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 552 |  | US-stock backtesting that replays news by actual publish time to prevent look-ahead bias; ships an LLM trader leaderboard and frozen historical data. | `riskaware backtest` to compare buy-and-hold vs EMA strategies; spot-check a trade's news timestamp; some news feeds need separate licensing. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 633 | New | Self-hosted options terminal: positions and Greeks, risk alerts, paper trading, news and SEC filings, Chinese UI available (PolyForm Noncommercial). | `./start.sh`, walk every page with the sample portfolio first; two weeks of paper trading before live accounts; personal use only. |
| [tradoor-terminal/tradoor](https://github.com/tradoor-terminal/tradoor) | 535 | New | Crypto trading terminal in the browser: 26 exchanges, order-book heatmap, DOM, custom indicators, backtests (Rust/WASM, AGPL). | Use the hosted site or self-host; market data only at first, then read-only API keys, step by step. |

### Job hunting

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [zeqi](https://github.com/banbanzhige/zeqi) | 254 | New | Locally-run job-search workbench: aggregates six channels including Boss Zhipin, Zhilian, Liepin, 51job; scored screening and alerts (PolyForm Noncommercial). | Windows desktop build runs out of the box; enable aggregation and alerts first, confirm auto-contact features one by one; re-verify listings yourself. |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 645 | New | China layoff survival handbook: N+1/2N, unemployment benefits, insurance transitions, cash flow, each item citing policy texts with verification dates. | Read once now, keep it; if laid off, negotiate severance first then file claims; re-check money clauses against current local policy. |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 206 | New | STAR-resume skill for AI jobs: bilingual examples, real JD references, HTML/LaTeX templates (MIT). | Install into your coding agent, paste a JD for a tailored resume, export PDF via LaTeX; self-check each bullet against the four elements. |

### Engineering

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | Local plugin that keeps agent tool output out of the context window; 99.4% median byte reduction above 10KB, supports 11 agents (plugin free, cloud gateway paid). | Install the context-mode npm package and hook into your agent; data stays local; biggest wins in long debugging sessions. |
| [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | Rust inference engine tiering models across GPU, RAM, and SSD so ordinary computers run large models; plugs into Pi, Codex, and other agents. | Install the desktop client or the CLI via curl; serve models locally as your agent backend and skip cloud GPU rent. |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | New | Cloudflare's official security-audit skill: full-repo audit, CI incremental review, six-phase sandbox reproduction (MIT). | Tell your agent `security audit this codebase`; single-repo audit first, then CI; it asks before spawning sub-agents or fetching dependencies. |
| [sculta](https://github.com/wrong-nebula/sculta) | 20,679 | New | Pure-Rust headless 3D modeling engine: declarative pipe language for booleans, bevels, shelling, replacing the 953MB Blender stack (GPL). | Install the CLI or call via MCP; write models as Sculta-Pipe pipelines; export STEP/GLB downstream. |

## II. GitHub Daily Trending

Full [GitHub Trending daily](https://github.com/trending?since=daily) in GitHub's original order; the stars column includes today's gain. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 (+1,274) |  | Eng | Local plugin keeping tool output out of the context window; see Recommendations |
| 2 | [gpui](https://github.com/zed-industries/gpui) | 6,137 (+649) | New | Eng | Zed's open-source GPU-accelerated Rust UI framework |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 (+927) |  | Eng | Multi-platform IM bot development platform |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,485 (+1,090) | New | Eng | Autonomous penetration-testing platform; chart listing only |
| 5 | [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 2,215 (+108) | New | Eng | Path of Exile 2 build planner; no description |
| 6 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 (+1,416) | New | Eng | Cloudflare's official security-audit skill; see Recommendations |
| 7 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 (+607) | New | Eng | Real-time global events dashboard |
| 8 | [OpenBot](https://github.com/CopilotKit/OpenBot) | 15,591 (+229) | New | Eng | CopilotKit's self-hostable bot framework; same name as last period's nightly-labs/openbot, different project |
| 9 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,228 (+342) | New | Eng | NousResearch's agent framework |
| 10 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,854 (+1,109) | New | Eng | Prompt tooling pushing agents to minimal changes |
| 11 | [router](https://github.com/weave-os/router) | 6,355 (+293) | New | Eng | Model router gateway, works via endpoint swap |
| 12 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 10,154 (+1,618) | New | — | Adult-content aggregator client; chart listing only |

## III. GitHub Weekly Trending

Full [GitHub Trending weekly](https://github.com/trending?since=weekly) in GitHub's original order; the stars column includes this week's gain. Run count is how many local sampling runs have seen the project on this chart. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 (+8,325) |  | Eng | Inference engine tiering models across GPU, RAM, SSD |
| 2 | [basalt](https://github.com/jesdga95/basalt) | 6,514 (+3,362) |  | Eng | Local inference engine optimized for Blackwell GPUs, on chart 7 runs |
| 3 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 11,327 (+3,784) | New | Eng | Red-team security research project; chart listing only |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 (+4,248) | New | Eng | Same as daily #3 |
| 5 | [openui](https://github.com/thesysdev/openui) | 23,200 (+5,302) |  | Design | Shows result components in the conversation, on chart 8 runs |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 61,793 (+9,798) |  | Eng | Turns a PC into a local model service |
| 7 | [openworker](https://github.com/andrewyng/openworker) | 23,363 (+2,656) |  | Eng | Organizes local files and desktop tasks under permissions |
| 8 | [infisical](https://github.com/Infisical/infisical) | 33,924 (+2,254) |  | Eng | Centralizes secrets, certificates, and access |
| 9 | [orca](https://github.com/stablyai/orca) | 178,185 (+19,818) |  | Eng | Workspace for running tasks with your own coding assistants, on chart 9 runs |
| 10 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 (+2,655) | New | Eng | See Recommendations |
| 11 | [omlx](https://github.com/jundot/omlx) | 25,602 (+1,245) |  | Eng | Apple Silicon inference with batching and SSD caching |
| 12 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 (+5,515) |  | Design | Brand design systems as DESIGN.md files, on chart 9 runs |
| 13 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 8,244 (+3,177) | New | Eng | All-in-one local AI desktop studio |
| 14 | [unsloth](https://github.com/unslothai/unsloth) | 83,714 (+2,659) | New | Eng | Local GUI to run or train language models |
| 15 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,403 (+1,291) |  | Eng | Bitcoin Core development repository, on chart 6 runs |
| 16 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 (+1,817) | New | Eng | Same as daily #7 |
| 17 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,607 (+1,389) |  | Side | Self-hostable WhatsApp CRM template |

## IV. Quarter Chart

GitHub has no official quarter chart. The following 30 repositories are the most-starred repos created within the last 90 days, queried via the GitHub Search API, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | Eng | Third-party models inside dsh; terms unverified |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,299 |  | 2026-09-30 | Design | Photo editor written in Rust |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,503 |  | 2026-10-17 | Eng | Tidy Android TV preinstalled apps over Wi-Fi |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | 2026-09-24 | Eng | Turns a PC into a local model service |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 52,172 |  | 2026-10-31 | Eng | Understand software and attempt your own implementation |
| 6 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 50,065 |  | 2026-10-25 | Eng | DeepSeek Harness on a phone, or remote a computer |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,187 |  | 2026-09-23 | Eng | Pools model subscriptions into one entry point |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,482 |  | 2026-10-08 | Eng | Security assessment research platform; chart listing only |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,326 |  | 2026-09-18 | Eng | Turns text judgments into choices, scores, or yes/no |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,798 |  | 2026-09-29 | Eng | Drag-and-drop local file conversion, no upload |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,345 |  | 2026-10-08 | Design | Machines and systems as interactive isometric diagrams |
| 12 | [unslop](https://github.com/heydamir/unslop) | 29,589 |  | 2026-10-29 | Design | Revises generated UI to remove the generic AI look |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,024 |  | 2026-09-26 | Design | Style prompts and sample films for agent-made shorts |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,337 |  | 2026-10-06 | Eng | Adjusts assistant behavior via task feedback, no weight changes |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,014 |  | 2026-10-16 | Eng | DeepSeek large-scale deployment inference framework |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,452 |  | 2026-10-31 | Eng | Prototype agent for autonomous multi-step tasks |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,035 |  | 2026-09-16 | Eng | Agents operating webpages and browser tasks |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,588 |  | 2026-09-24 | Design | SteamOS-like gaming interface on Android |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,880 |  | 2026-10-29 | Eng | Download manager for three desktop platforms |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 23,853 |  | 2026-10-18 | Eng | GeForce tensor-op limit adjustment; performance untested here |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,028 |  | 2026-09-30 | Eng | Rust PDF reader and editor |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,254 |  | 2026-10-07 | Eng | Parametric 3D CAD in pure Rust, MCP supported |
| 23 | [sculta](https://github.com/wrong-nebula/sculta) | 20,663 | New | 2026-12-02 | Eng | Pure-Rust headless 3D modeling engine; see Recommendations |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,837 |  | 2026-09-30 | Design | Nonlinear video editor in pure Rust |
| 25 | [math](https://github.com/openai/math) | 19,596 |  | 2026-10-06 | Eng | OpenAI math repository, no description |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,253 |  | 2026-10-07 | Eng | Word processor in pure Rust |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,162 |  | 2026-09-16 | Design | macOS image editing, positioned as a Photoshop alternative |
| 28 | [rea-video](https://github.com/JuneYaooo/rea-video) | 18,575 |  | 2026-10-29 | Design | Shot-by-shot video breakdowns with remake methods |
| 29 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,532 |  | 2026-11-03 | Eng | Jane Street's public assistant skill set |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 17,691 | New | 2026-10-16 | Eng | Agent tooling for learning difficult subjects |

## V. Year Chart

GitHub has no official year chart. The following 30 repositories are the most-starred repos created within the last 365 days, queried via the GitHub Search API, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Tag | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 497,654 |  | 2026-04-14 | Eng | Reverse-engineering from app behavior to native binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 345,797 |  | 2026-02-03 | Eng | Engineering tasks as reusable coding-agent skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 321,952 |  | 2026-01-18 | Eng | Habits, memory, and checks for coding agents |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 294,139 |  | 2026-08-13 | Eng | DeepSeek assistant runtime assembled from plugins |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 240,712 |  | 2026-01-27 | Eng | One CLAUDE.md fixing common coding pitfalls |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,847 |  | 2026-06-12 | Eng | Pushes assistants toward minimal working changes |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,568 |  | 2026-03-31 | Eng | Public Rust CLI assistant runtime |
| 8 | [orca](https://github.com/stablyai/orca) | 178,178 |  | 2026-03-17 | Eng | Workspace managing multiple coding assistants |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 160,332 |  | 2026-04-03 | Eng | Code and docs into a queryable knowledge graph |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,806 |  | 2026-03-11 | Eng | Review, QA, and evidence for agent delivery |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | 2026-03-31 | Design | Brand design systems as DESIGN.md collections |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,762 |  | 2026-02-19 | Design | Reference images and browser checks for web design |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 126,547 |  | 2026-04-09 | Eng | Local voice workbench in 646 languages |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,435 |  | 2026-04-04 | Eng | Shorter replies and tool output, originals recoverable |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,419 |  | 2026-02-15 | Eng | Engineering practices as agent skills |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,377 |  | 2026-03-02 | Eng | App for managing assistants and work assignments |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,915 |  | 2026-02-24 | Eng | Cross-platform public-content connectors for assistants |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,083 |  | 2026-04-28 | Design | Local-first collaborative design workspace |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,137 |  | 2026-04-15 | Design | Ideas or codebases into interactive diagrams |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,128 |  | 2026-03-06 | Eng | Automatic nanochat experiments on one GPU |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 100,233 |  | 2026-03-10 | Design | Organize material in HTML, render to MP4 |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 98,383 |  | 2026-02-08 | Eng | Control coding assistants from phone or another computer |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | Eng | Third-party models inside dsh; terms unverified |
| 24 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,401 |  | 2026-05-31 | Eng | Self-hosted AI workspace |
| 25 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,290 |  | 2026-03-15 | Eng | Code into explorable knowledge graphs |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,759 |  | 2026-02-13 | Eng | One endpoint routing model requests by quota |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 |  | 2026-01-08 | Eng | Global events dashboard with API |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,722 |  | 2026-01-22 | Eng | Compresses dev-command output to save tokens |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,151 |  | 2026-04-04 | Jobs | Scores jobs against your resume, then tailors applications |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,249 |  | 2026-03-29 | Design | Assistant-organized end-to-end video production |
