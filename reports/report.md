# GitHub Project Radar (2026-12-23)

[Chinese edition](report-zh.md). Tags are editorial: side-hustle, investing and job-search mark use cases; engineering and design mark productivity directions. Star counts are a crawl snapshot.

Verified and skipped this period: matheusmongarde/garimpo has real code, but its README tops out with a "Pedágio" checklist asking you to follow X, register on a ranking board, star other repos and join a WhatsApp group, so it is cross-promotion; bharinosha/stock-research, zeeekh35k/ai-trading-agent, yyexee/ai-stock-screener and nekt0/free-trading-apis were all created within 10 days, share the same "Open the analysis test system" link and have single-digit to low-tens forks, and stock-research installs free but gates quota behind a paid account. No new retractions this period.

## 1. Recommended

**New** marks projects newly recommended this issue.

### Side hustle

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 947 | New | Multi-tenant knowledge-graph SaaS: upload docs to extract entities and relations into a graph, Docker self-hosted (MIT, based on Yuxi). | `docker compose up`, then load one document set and try questions; monetize: per-project enterprise knowledge-base delivery; comparable FastGPT hosting starts at 10,000 RMB/mo. |
| [contentskills](https://github.com/blotato/contentskills) | 1,026 | New | Agent skill pack for short video: writes storyboards, renders locally, and lets you approve cuts in a browser (MIT). | Tell your agent to set up the repo link, then ask for a first cut; monetize: AI short-video gigs, direct-client retainer 8 clips/mo $1,500–4,000 (Upwork listing). |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,732 |  | YouTube research skill pack: spot outliers, break down competitors, and find monetization gaps; some data needs a paid TubeLab plan (MIT). | `npx skills add TubeLabHQ/youtube-research-skills` into your agent, then run one channel for a report. Monetize: channel topic research at 300–800 RMB per report, or 1,000+ RMB monthly. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,122 |  | 32 marketing skills: research, positioning, copy, SEO, ads, and email, plus a local-business pack (MIT). | `npx skills add boringmarketer/boring-marketing-skills` into your agent, then screen local business prospects. Monetize: local-business retainers at 1,500–3,000 RMB/month. |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 942 |  | Self-hosted SEO and AI-visibility tool: track rankings and citations (AGPL). | Deploy to your Cloudflare per docs (or run locally with pnpm); add your own keys and test one site. Monetize: AI-visibility monthly reports at 500–2,000 RMB per site/month. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 | New | HKUDS multi-agent trading research framework: backtests, data sources, and agent orchestration (MIT). | Install `vibe-trading-ai` per README, add a model key, and run a sample backtest first; research only, not for live trading. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 777 |  | Options terminal: Greeks, risk alerts, paper trading, and SEC filings; Chinese UI available (PolyForm Noncommercial). | `./start.sh`, walk every page with the sample portfolio; two weeks of paper trading before live; personal use only, no paid service. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 572 |  | Backtests US stocks with news replayed by actual publish time to prevent look-ahead bias; LLM leaderboard and frozen data (MIT). | `riskaware backtest` compares buy-and-hold vs EMA; spot-check a trade's news timestamp; some news feeds need extra licensing. |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 50,189 |  | Foundation model for candlesticks: pretrained on 45 exchanges, AAAI 2026, inference and fine-tuning scripts (MIT). | Pull weights from Hugging Face and test out-of-sample forecasts on your own symbols; research model only, not for live trading. |

### Productivity

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [open-code-review](https://github.com/alibaba/open-code-review) | 60,206 | New | Alibaba's open code review tool: deterministic pipeline plus LLM for line-level comments (Apache-2.0). | `npx skills add alibaba/open-code-review` into your agent; with no separate key, pick delegation mode on your existing subscription. |
| [res](https://github.com/alextnetto/res) | 342 | New | Agent skill that reverse-engineers a rival SaaS into a rebuild knowledge base: screens, rules, data model (MIT). | `claude plugin marketplace add alextnetto/res`; run it on a trial account in a separate Chrome profile, starting with REPORT.html. |
| [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 7,698 | New | CSS transition snippet library plus agent skill: basics free, Pro needs sign-in (custom license, no redistribution). | `npx skills add Jakubantalik/transitions.dev` into your agent; fetch Pro transitions with `npx transitions-dev login`. |
| [anarlog](https://github.com/fastrepl/anarlog) | 13,537 |  | Local AI meeting notepad: transcribes device audio and stores notes in local SQLite, a Granola alternative (MIT). | macOS: `brew install --cask anarlog`; run one meeting to check the transcript, then choose local Whisper or your own key for summaries. |
| [take-home-assignments](https://github.com/thita-ai/take-home-assignments) | 400 |  | Take-home interview notes from 170 tech companies: formats, time boxes, rubrics, and runnable practice tasks (MIT). | Open your target company's folder, read the format, then do the task under its time box; self-check against the rubric before a real application; re-verify dates. |

## 2. GitHub daily

[GitHub Trending daily](https://github.com/trending?since=daily) in GitHub's original order, full list; the stars column includes today's gain. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 10,043 (+2,976) | New | Engineering | NVIDIA research toolkit for computer-use agents |
| 2 | [google/GNM](https://github.com/google/GNM) | 8,674 (+1,059) | New |  | Google parametric human models and perception |
| 3 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 12,384 (+494) | New | Engineering | DeepSeek distributed file system for training |
| 4 | [google/skills](https://github.com/google/skills) | 26,957 (+430) | New | Engineering | Agent skills for Google products and tech |
| 5 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 54,499 (+539) | New | Engineering | 3,900+ reusable agent skills collection |
| 6 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 (+744) | New | Investing | HKUDS personal trading-agent framework |
| 7 | [NVIDIA/garak](https://github.com/NVIDIA/garak) | 12,733 (+508) | New | Engineering | LLM vulnerability scanner |
| 8 | [google-research/harness2](https://github.com/google-research/harness2) | 32,779 (+839) | New | Engineering | Adjusts assistant behavior via task feedback, no weight changes |
| 9 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 60,206 (+419) | New | Engineering | Open code review tool from Alibaba; see Recs |
| 10 | [openhackai/OpenHack](https://github.com/openhackai/OpenHack) | 5,396 (+821) | New | Engineering | Open-source pentest agent harness, listed only |
| 11 | [MengTo/Skills](https://github.com/MengTo/Skills) | 13,403 (+571) | New | Design | Agent skills for designers and builders |
| 12 | [1jehuang/jcode](https://github.com/1jehuang/jcode) | 23,857 (+269) | New | Engineering | High-performance Rust coding agent harness |
| 13 | [twbs/bootstrap](https://github.com/twbs/bootstrap) | 175,533 (+310) | New | Engineering | The most popular CSS framework |
| 14 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 167,916 (+1,255) | New | Design | UI/UX design intelligence agent skill |
| 15 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 13,537 (+648) |  | Engineering | Local AI meeting notepad; see Recommendations |
| 16 | [earendil-works/pi](https://github.com/earendil-works/pi) | 128,772 (+534) | New | Engineering | AI agent toolkit and coding CLI |
| 17 | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 7,698 (+495) | New | Design | CSS transition library plus skill; see Recs |
| 18 | [vitejs/vite](https://github.com/vitejs/vite) | 84,918 (+291) | New | Engineering | Frontend build tool and dev server |
| 19 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 11,066 (+1,287) |  | Design | Motion-design skill for code-made launch films |
| 20 | [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 101,145 (+858) | New |  | Real-time face swap and deepfake video |

## 3. GitHub weekly

[GitHub Trending weekly](https://github.com/trending?since=weekly) in GitHub's original order, full list; the stars column includes this week's gain. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (this week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 11,065 (+8,028) |  | Design | Motion-design skill for code-made launch films |
| 2 | [openai/plugins](https://github.com/openai/plugins) | 12,872 (+3,920) |  | Engineering | Official OpenAI plugins repo |
| 3 | [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 75,306 (+5,211) |  | Engineering | Claude Code engineering best-practice guide |
| 4 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 22,881 (+7,614) |  | Engineering | Autonomous red-team hacking agent; chart listing only |
| 5 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 12,384 (+1,383) | New | Engineering | DeepSeek distributed file system for training |
| 6 | [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 3,811 (+2,253) | New | Engineering | Native Microsoft Teams chat client in Rust |
| 7 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 33,794 (+11,708) |  | Engineering | Modern Windows task manager in Rust |
| 8 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | 7,830 (+2,379) | New | Engineering | Skills for Gemini API and SDK |
| 9 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 24,722 (+7,768) |  |  | Adult-content aggregator client; chart listing only |
| 10 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 13,536 (+2,823) | New | Engineering | Local AI meeting notepad; see Recommendations |
| 11 | [mattpocock/skills](https://github.com/mattpocock/skills) | 355,832 (+7,707) | New | Engineering | Engineering tasks as reusable coding-agent skills |
| 12 | [commaai/openpilot](https://github.com/commaai/openpilot) | 66,614 (+2,160) | New | Engineering | Driver-assistance OS for 300+ cars |
| 13 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 54,498 (+2,515) | New | Engineering | 3,900+ reusable agent skills collection |
| 14 | [horizon-rust/horizon](https://github.com/horizon-rust/horizon) | 15,866 (+2,217) | New | Engineering | Minecraft 26.3 rewritten in Rust |
| 15 | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 16,491 (+1,867) | New | Engineering | MCP pentest agent with 150+ security tools |
| 16 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 (+2,103) | New | Investing | HKUDS personal trading-agent framework |

## 4. Quarter

GitHub has no official quarter chart. This is the GitHub Search API list of the 30 repos created in the last 90 days with the most stars, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [storytold/photocraft](https://github.com/storytold/photocraft) | 85,654 |  | 2026-09-30 | Rust | Photo editor written in Rust |
| 2 | [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 66,193 |  | 2026-10-17 | Python | Tidy Android TV preinstalled apps over Wi-Fi |
| 3 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | 55,150 |  | 2026-10-31 | Rust | Understand software and attempt your own implementation |
| 4 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 50,321 |  | 2026-10-08 | Go | Security assessment research platform; chart listing only |
| 5 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 41,014 |  | 2026-12-15 | Python | macOS voice and screen agent |
| 6 | [KnifeLemon/Filee](https://github.com/KnifeLemon/Filee) | 38,723 |  | 2026-09-29 | C# | Drag-and-drop local file conversion, no upload |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 36,491 |  | 2026-12-02 | Rust | Pure-Rust headless 3D modeling engine |
| 8 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 33,799 |  | 2026-10-12 | Rust | Modern Windows task manager in Rust |
| 9 | [heydamir/unslop](https://github.com/heydamir/unslop) | 33,119 |  | 2026-10-29 | JavaScript | Revises generated UI to remove the generic AI look |
| 10 | [google-research/harness2](https://github.com/google-research/harness2) | 32,779 |  | 2026-10-06 | Python | Adjusts assistant behavior via task feedback, no weight changes |
| 11 | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 32,777 |  | 2026-10-08 | JavaScript | Machines and systems as interactive isometric diagrams |
| 12 | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 32,336 |  | 2026-09-26 | JavaScript | Style prompts and sample films for agent-made shorts |
| 13 | [anthropics/rattle](https://github.com/anthropics/rattle) | 31,965 | New | 2026-12-17 | Rust | Formally verified language preview; unmaintained |
| 14 | [deepseek-ai/DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,211 |  | 2026-10-16 | Python | DeepSeek large-scale deployment inference framework |
| 15 | [anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 26,684 |  | 2026-10-29 | Rust | Download manager for three desktop platforms |
| 16 | [deepseek-ai/dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,693 |  | 2026-10-31 | TypeScript | Prototype agent for autonomous multi-step tasks |
| 17 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 24,722 |  | 2026-10-11 | TypeScript | Adult-content aggregator client; chart listing only |
| 18 | [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | 24,720 | New | 2026-11-08 | Rust | Rust file explorer for Windows |
| 19 | [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,655 |  | 2026-10-18 | C | GeForce tensor-op limit adjustment; performance untested here |
| 20 | [storytold/pdfcraft](https://github.com/storytold/pdfcraft) | 24,279 |  | 2026-09-30 | Rust | Rust PDF reader and editor |
| 21 | [the-shop/mitnc](https://github.com/the-shop/mitnc) | 22,914 | New | 2026-12-19 |  | MIT variant license banning Anthropic |
| 22 | [tangency-labs/solidcraft](https://github.com/tangency-labs/solidcraft) | 22,672 |  | 2026-10-07 | Rust | Parametric 3D CAD in pure Rust, MCP supported |
| 23 | [openai/math](https://github.com/openai/math) | 21,983 |  | 2026-10-06 | Lean | OpenAI math repository, no description |
| 24 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | 21,370 |  | 2026-11-03 |  | Jane Street's public assistant skill set |
| 25 | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 21,286 |  | 2026-10-16 | JavaScript | Community-maintained DSH prompt/config plugin |
| 26 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 21,266 |  | 2026-10-29 | Python | Shot-by-shot video breakdowns with remake methods |
| 27 | [storytold/filmcraft](https://github.com/storytold/filmcraft) | 20,245 |  | 2026-09-30 | Rust | Nonlinear video editor in pure Rust |
| 28 | [storytold/wordcraft](https://github.com/storytold/wordcraft) | 19,611 |  | 2026-10-07 | Rust | Word processor in pure Rust |
| 29 | [tiann/iDroid](https://github.com/tiann/iDroid) | 19,504 | New | 2026-12-09 | C++ | Run unmodified iOS natively on Android |
| 30 | [gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles) | 19,464 | New | 2026-11-07 | Rust | Rust file manager with tabs and previews |

## 5. Year

GitHub has no official year chart. This is the GitHub Search API list of the 30 repos created in the last 365 days with the most stars, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [morluto/rea](https://github.com/morluto/rea) | 508,413 |  | 2026-04-14 | TypeScript | Reverse-engineering from app behavior to native binaries |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 355,832 |  | 2026-02-03 | Shell | Engineering tasks as reusable coding-agent skills |
| 3 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 327,157 |  | 2026-01-18 | JavaScript | Habits, memory, and checks for coding agents |
| 4 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 299,076 |  | 2026-08-13 | TypeScript | DeepSeek assistant runtime assembled from plugins |
| 5 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 242,782 |  | 2026-01-27 |  | One CLAUDE.md fixing common coding pitfalls |
| 6 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 218,574 |  | 2026-06-12 | JavaScript | Pushes assistants toward minimal working changes |
| 7 | [stablyai/orca](https://github.com/stablyai/orca) | 206,714 |  | 2026-03-17 | TypeScript | Workspace managing multiple coding assistants |
| 8 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 194,156 |  | 2026-03-31 | Rust | Public Rust CLI assistant runtime |
| 9 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 164,211 |  | 2026-04-03 | Python | Code and docs into a queryable knowledge graph |
| 10 | [garrytan/gstack](https://github.com/garrytan/gstack) | 145,491 |  | 2026-03-11 | TypeScript | Review, QA, and evidence for agent delivery |
| 11 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 144,681 |  | 2026-03-31 |  | Brand design systems as DESIGN.md collections |
| 12 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 134,457 |  | 2026-04-09 | Python | Local voice workbench in 646 languages |
| 13 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 132,671 |  | 2026-02-19 | JavaScript | Reference images and browser checks for web design |
| 14 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 128,357 |  | 2026-04-04 | Go | Shorter replies and tool output, originals recoverable |
| 15 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 126,380 |  | 2026-02-15 | JavaScript | Engineering practices as agent skills |
| 16 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 123,856 |  | 2026-03-02 | TypeScript | App for managing assistants and work assignments |
| 17 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 123,112 |  | 2026-02-24 | Python | Cross-platform public-content connectors for assistants |
| 18 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 113,548 |  | 2026-04-15 | JavaScript | Ideas or codebases into interactive diagrams |
| 19 | [nexu-io/open-design](https://github.com/nexu-io/open-design) | 113,181 |  | 2026-04-28 | TypeScript | Local-first collaborative design workspace |
| 20 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 112,532 |  | 2026-03-10 | TypeScript | Organize material in HTML, render to MP4 |
| 21 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 109,321 |  | 2026-02-08 | TypeScript | Control coding assistants from phone or another computer |
| 22 | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 102,785 |  | 2026-03-06 | Python | Automatic nanochat experiments on one GPU |
| 23 | [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 101,144 |  | 2026-09-24 | JavaScript | Third-party models inside dsh; terms unverified |
| 24 | [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 97,440 |  | 2026-03-15 | TypeScript | Code into explorable knowledge graphs; now at KnowifyLab |
| 25 | [odysseus-dev/odysseus](https://github.com/odysseus-dev/odysseus) | 96,531 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 26 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 96,072 |  | 2026-01-08 | TypeScript | Global events dashboard with API |
| 27 | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 95,800 |  | 2026-02-13 | TypeScript | One endpoint routing model requests by quota |
| 28 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | 90,885 |  | 2026-01-22 | Rust | Compresses dev-command output to save tokens |
| 29 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 90,574 |  | 2026-03-29 | Python | Assistant-organized end-to-end video production |
| 30 | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 90,190 |  | 2026-04-04 | JavaScript | Scores jobs against your resume, then tailors applications |
