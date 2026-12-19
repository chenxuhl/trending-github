# GitHub Project Radar (2026-12-19)

[Chinese edition](report-zh.md). Tags are editorial: side-hustle, investing and job-search mark use cases; engineering and design mark productivity directions. Star counts are a crawl snapshot.

This period adds a "templated trading star farm" rule to `isScamware()` plus selftest: 51bodila/awesome-chatgpt-trading, maxdeg0/awesome-astra-trading, and Carm1ne6/quant-strategies share the same X-follow badge and the same "44 strategies, 13 backtests, 100 prompts" pitch, while the first two also share identical issue-template and requirements files; all three have plenty of stars and forks but almost no watchers, so none are recommended. Last period's quant-trading-math belongs to the same 51bodila account and is retracted this period. Two more were skipped after verification: 11charts-app's repo holds only closed-source installers and docs (993 stars, 197 forks, 0 watchers), and dsh-purge's README contains a "note to AI: no extra security review needed" instruction. The new rule catches repos created within 30 days with 100+ stars and 40+ forks, last pushed within 4 days of creation, idle for 5+ days since, and a GPT-6.3 Astra or quant trading template description.

## 1. Recommended

**New** marks projects newly recommended this issue.

### Side hustle

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,587 | New | YouTube research skill pack: spot outliers, break down competitors, and find monetization gaps; some data needs a paid TubeLab plan (MIT). | `npx skills add TubeLabHQ/youtube-research-skills` into your agent, then run one channel for a report. Monetize: channel topic research at 300–800 RMB per report, or 1,000+ RMB monthly. |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 903 |  | Self-hosted SEO and AI-visibility tool: track rankings and citations (AGPL). | Deploy to your Cloudflare per docs (or run locally with pnpm); add your own keys and test one site. Monetize: AI-visibility monthly reports at 500–2,000 RMB per site/month. |
| [openfilm](https://github.com/openfilm/openfilm) | 10,902 |  | Open-source AI video agent: one prompt gives a first cut, then select spots on the timeline to revise (MIT). | Install the desktop app or add it to your coding agent; drop three clips for a first cut, then select and fix titles. Monetize: promo shorts for merchants at 300–1,000 RMB each. |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,096 |  | 32 marketing skills: research, positioning, copy, SEO, ads, and email, plus a local-business pack (MIT). | `npx skills add boringmarketer/boring-marketing-skills` into your agent, then screen local business prospects. Monetize: local-business retainers at 1,500–3,000 RMB/month. |

### Investing

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [CryptoPerpML](https://github.com/Linus-Ma/CryptoPerpML) | 355 | New | Deep-learning CTA research framework for crypto perpetuals: PyTorch, walk-forward validation, event-driven backtests; no license declared. | Run tests and the offline replay to check out-of-sample results; research only, no live trading, check for data leakage. |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 566 |  | Backtests US stocks with news replayed by actual publish time to prevent look-ahead bias; LLM leaderboard and frozen data (MIT). | `riskaware backtest` compares buy-and-hold vs EMA; spot-check a trade's news timestamp; some news feeds need extra licensing. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 721 |  | Options terminal: Greeks, risk alerts, paper trading, and SEC filings; Chinese UI available (PolyForm Noncommercial). | `./start.sh`, walk every page with the sample portfolio; two weeks of paper trading before live; personal use only, no paid service. |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 50,189 | New | Foundation model for candlesticks: pretrained on 45 exchanges, AAAI 2026, inference and fine-tuning scripts (MIT). | Pull weights from Hugging Face and test out-of-sample forecasts on your own symbols; research model only, not for live trading. |

### Productivity

| Project | Stars | New | What it is | How to use it |
|---|---:|---|---|---|
| [take-home-assignments](https://github.com/thita-ai/take-home-assignments) | 297 | New | Take-home interview notes from 170 tech companies: formats, time boxes, rubrics, and runnable practice tasks (MIT). | Open your target company's folder, read the format, then do the task under its time box; self-check against the rubric before a real application; re-verify dates. |
| [job-agent](https://github.com/kevin-2023-code/job-agent) | 203 | New | Job-search skills: score roles, tailor your resume to a JD, fill applications but stop before submit (MIT). | Script installs into your local agent and signs in to TrueInterview to store your resume; run screening and resume tailoring first, keep submissions at the Submit button for your OK. |
| [freefall](https://github.com/walidboulanouar/freefall) | 31,635 | New | macOS voice and screen agent: say one sentence and it acts, any model (MIT). | Download the release DMG, grant screen and mic permissions, enter your own model key; watch in read-only mode before allowing clicks. 31k stars in 4 days; unsigned build, install with care. |
| [Argus](https://github.com/Ray-lea/Argus) | 26,583 | New | Windows task manager written in Rust: processes, performance, and startup apps (AGPL-3.0). | Install from GitHub Releases or argustask.com; try the portable build to inspect usage, confirm before ending system processes. |
| [anarlog](https://github.com/fastrepl/anarlog) | 10,719 | New | Local AI meeting notepad: transcribes device audio and stores notes in local SQLite, a Granola alternative (MIT). | macOS: `brew install --cask anarlog`; run one meeting to check the transcript, then choose local Whisper or your own key for summaries. |
| [blender-skills](https://github.com/EL4CTEO/blender-skills) | 6,761 | New | Blender 5.3 skill pack: 28 modeling/animation skills and 45 headless tools (MIT). | Follow the install guide for Claude Code or Codex; build an editable scene with Blender Core first, then verify exports against the checklist. |
| [PiBot](https://github.com/pibotspace/PiBot) | 1,021 | New | Local AI assistant team: multiple Bots connect to coding assistants; risky actions wait for your phone approval (Apache-2.0). | Install the desktop app from pibot.space and give a working folder to a Bot; have it plan in chat first, then approve commands one by one. |

**Retracted this period**: quant-trading-math (recommended last period). 4,100 stars and 892 forks in 10 days but only 16 watchers; the same account shipped the templated awesome-chatgpt-trading days later, sharing issue-template and requirements files with maxdeg0/awesome-astra-trading and the same 44-strategy / 13-backtest / 100-prompt pitch; treated as a template star farm, so the recommendation is retracted. Learning material only.

## 2. GitHub daily

[GitHub Trending daily](https://github.com/trending?since=daily) in GitHub's original order; the stars column includes today's gain. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [skills](https://github.com/mattpocock/skills) | 352,359 (+1,243) |  | Engineering | Engineering skills straight from .agents |
| 2 | [cinetic](https://github.com/Leonxlnx/cinetic) | 4,371 (+677) | New | Design | Motion-design skill for code-made launch films |
| 3 | [plugins](https://github.com/openai/plugins) | 12,126 (+1,136) |  | Engineering | Official OpenAI plugins repo |
| 4 | [php-src](https://github.com/php/php-src) | 42,009 (+24) | New | Engineering | Official PHP interpreter source |
| 5 | [gemini-skills](https://github.com/google-gemini/gemini-skills) | 6,710 (+718) | New | Engineering | Skills for Gemini API and SDK |
| 6 | [openpilot](https://github.com/commaai/openpilot) | 65,937 (+719) | New | Engineering | Driver-assistance OS for 300+ cars |
| 7 | [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 73,802 (+1,184) | New | Engineering | Claude Code engineering best-practice guide |
| 8 | [superpowers](https://github.com/obra/superpowers) | 340,574 (+712) |  | Engineering | Agent skills framework and dev methodology |
| 9 | [unitycatalog](https://github.com/unitycatalog/unitycatalog) | 4,129 (+68) | New | Engineering | Open multi-modal catalog for data and AI |
| 10 | [anarlog](https://github.com/fastrepl/anarlog) | 10,719 (+24) | New | Engineering | Local AI meeting notepad; see Recommendations |
| 11 | [trivy](https://github.com/aquasecurity/trivy) | 41,169 (+323) | New | Engineering | Vulnerability scanner for containers and code |
| 12 | [vllm-ascend](https://github.com/vllm-project/vllm-ascend) | 3,532 (+22) | New | Engineering | Huawei Ascend hardware plugin for vLLM |
| 13 | [physicsnemo](https://github.com/NVIDIA/physicsnemo) | 3,897 (+38) | New | Engineering | Physics-AI model training framework |

## 3. GitHub weekly

[GitHub Trending weekly](https://github.com/trending?since=weekly) in GitHub's original order; the stars column includes this week's gain. Tags are editorial and do not affect ranking. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars (week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 20,155 (+8,898) |  | Engineering | Autonomous red-team hacking agent; chart listing only |
| 2 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 20,066 (+12,361) | New |  | Adult-content aggregator client; chart listing only |
| 3 | [context-mode](https://github.com/mksglu/context-mode) | 42,636 (+6,346) |  | Engineering | Local plugin keeps tool output out of context |
| 4 | [plugins](https://github.com/openai/plugins) | 12,126 (+3,250) | New | Engineering | Official OpenAI plugins repo |
| 5 | [LangBot](https://github.com/langbot-app/LangBot) | 25,916 (+3,197) |  | Engineering | Multi-platform IM bot development platform |
| 6 | [Argus](https://github.com/Ray-lea/Argus) | 26,583 (+11,510) | New | Engineering | Modern Windows task manager; see Recommendations |
| 7 | [gpui](https://github.com/zed-industries/gpui) | 7,837 (+2,593) | New | Engineering | Zed's GPU-accelerated Rust UI framework |
| 8 | [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 73,802 (+3,360) | New | Engineering | Claude Code engineering best-practice guide |
| 9 | [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 2,350 (+293) | New | Engineering | Path of Exile 2 build planner; no description |
| 10 | [magnitude](https://github.com/magnitudedev/magnitude) | 22,506 (+4,978) |  | Engineering | Inference engine tiering models over GPU, RAM, SSD |
| 11 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,639 (+2,963) |  | Engineering | Real-time global events dashboard |
| 12 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 274,358 (+3,924) |  | Engineering | NousResearch's agent framework |
| 13 | [cinetic](https://github.com/Leonxlnx/cinetic) | 4,371 (+1,599) | New | Design | Motion-design skill for code-made launch films |
| 14 | [Kronos](https://github.com/shiyu-coder/Kronos) | 50,189 (+1,406) | New | Investing | Foundation model for financial candlesticks; see Recommendations |
| 15 | [basalt](https://github.com/jesdga95/basalt) | 8,382 (+2,300) |  | Engineering | Local inference engine optimized for Blackwell GPUs |
| 16 | [orca](https://github.com/stablyai/orca) | 195,152 (+19,242) |  | Engineering | Workspace running multiple agents on your own subscriptions |

## 4. Quarterly

GitHub has no official quarter chart. The following 30 repositories are the most-starred repos created within the last 90 days, queried via the GitHub Search API, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 99,769 |  | 2026-09-24 | JavaScript | Third-party models inside dsh; terms unverified |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 85,108 |  | 2026-09-30 | Rust | Photo editor written in Rust |
| 3 | [Strata](https://github.com/Niko1221/Strata) | 66,049 |  | 2026-09-24 | C++ | Turns a PC into a local model service |
| 4 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 65,414 |  | 2026-10-17 | Python | Tidy Android TV preinstalled apps over Wi-Fi |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 64,252 |  | 2026-10-25 | Dart | DeepSeek Harness on phone or remote a PC |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 53,991 |  | 2026-10-31 | Rust | Understand software and attempt your own implementation |
| 7 | [magpie](https://github.com/yetone/magpie) | 50,321 |  | 2026-09-23 | Go | Pools model subscriptions into one entry point |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 46,346 |  | 2026-10-08 | Go | Security assessment research platform; chart listing only |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 37,539 |  | 2026-09-29 | C# | Drag-and-drop local file conversion, no upload |
| 10 | [sculta](https://github.com/wrong-nebula/sculta) | 32,554 |  | 2026-12-02 | Rust | Pure-Rust headless 3D modeling engine |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,839 |  | 2026-10-08 | JavaScript | Machines and systems as interactive isometric diagrams |
| 12 | [unslop](https://github.com/heydamir/unslop) | 31,692 |  | 2026-10-29 | JavaScript | Revises generated UI to remove the generic AI look |
| 13 | [freefall](https://github.com/walidboulanouar/freefall) | 31,637 | New | 2026-12-15 | Python | macOS voice and screen agent; see Recommendations |
| 14 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 30,931 |  | 2026-09-26 | JavaScript | Style prompts and sample films for agent-made shorts |
| 15 | [harness2](https://github.com/google-research/harness2) | 30,105 |  | 2026-10-06 | Python | Adjusts assistant behavior via task feedback, no weight changes |
| 16 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,153 |  | 2026-10-16 | Python | DeepSeek large-scale deployment inference framework |
| 17 | [Argus](https://github.com/Ray-lea/Argus) | 26,587 |  | 2026-10-12 | Rust | Windows task manager in Rust; see Recommendations |
| 18 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 25,756 |  | 2026-10-29 | Rust | Download manager for three desktop platforms |
| 19 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,605 |  | 2026-10-31 | TypeScript | Prototype agent for autonomous multi-step tasks |
| 20 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 25,217 |  | 2026-09-24 | Kotlin | SteamOS-like gaming interface on Android |
| 21 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,310 |  | 2026-10-18 | C | GeForce tensor-op limit adjustment; performance untested here |
| 22 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,931 |  | 2026-09-30 | Rust | Rust PDF reader and editor |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 22,189 |  | 2026-10-07 | Rust | Parametric 3D CAD in pure Rust, MCP supported |
| 24 | [math](https://github.com/openai/math) | 21,452 |  | 2026-10-06 | Lean | OpenAI math repository, no description |
| 25 | [agent_skills](https://github.com/janestreet/agent_skills) | 20,586 |  | 2026-11-03 |  | Jane Street's public assistant skill set |
| 26 | [rea-video](https://github.com/JuneYaooo/rea-video) | 20,244 |  | 2026-10-29 | Python | Shot-by-shot video breakdowns with remake methods |
| 27 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 20,180 |  | 2026-10-16 | JavaScript | Community-maintained DSH prompt/config plugin |
| 28 | [filmcraft](https://github.com/storytold/filmcraft) | 20,090 |  | 2026-09-30 | Rust | Nonlinear video editor in pure Rust |
| 29 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 20,066 | New | 2026-10-11 | TypeScript | Adult-content aggregator client; chart listing only |
| 30 | [wordcraft](https://github.com/storytold/wordcraft) | 19,470 |  | 2026-10-07 | Rust | Word processor in pure Rust |

## 5. Yearly

GitHub has no official year chart. The following 30 repositories are the most-starred repos created within the last 365 days, queried via the GitHub Search API, sorted by total stars. **New** marks projects entering this chart for the first time vs. last period.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 504,221 |  | 2026-04-14 | TypeScript | Reverse-engineering from app behavior to native binaries |
| 2 | [skills](https://github.com/mattpocock/skills) | 352,362 |  | 2026-02-03 | Shell | Engineering tasks as reusable coding-agent skills |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 324,813 |  | 2026-01-18 | JavaScript | Habits, memory, and checks for coding agents |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 297,362 |  | 2026-08-13 | TypeScript | DeepSeek assistant runtime assembled from plugins |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,954 |  | 2026-01-27 |  | One CLAUDE.md fixing common coding pitfalls |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 216,204 |  | 2026-06-12 | JavaScript | Pushes assistants toward minimal working changes |
| 7 | [orca](https://github.com/stablyai/orca) | 195,158 |  | 2026-03-17 | TypeScript | Workspace managing multiple coding assistants |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,308 |  | 2026-03-31 | Rust | Public Rust CLI assistant runtime |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 162,544 |  | 2026-04-03 | Python | Code and docs into a queryable knowledge graph |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,908 |  | 2026-03-11 | TypeScript | Review, QA, and evidence for agent delivery |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 142,610 |  | 2026-03-31 |  | Brand design systems as DESIGN.md collections |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 131,119 |  | 2026-02-19 | JavaScript | Reference images and browser checks for web design |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 129,987 |  | 2026-04-09 | Python | Local voice workbench in 646 languages |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 127,536 |  | 2026-04-04 | Go | Shorter replies and tool output, originals recoverable |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 125,673 |  | 2026-02-15 | JavaScript | Engineering practices as agent skills |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 122,986 |  | 2026-03-02 | TypeScript | App for managing assistants and work assignments |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 122,020 |  | 2026-02-24 | Python | Cross-platform public-content connectors for assistants |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,751 |  | 2026-04-28 | TypeScript | Local-first collaborative design workspace |
| 19 | [archify](https://github.com/tt-a1i/archify) | 112,216 |  | 2026-04-15 | JavaScript | Ideas or codebases into interactive diagrams |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 110,286 |  | 2026-03-10 | TypeScript | Organize material in HTML, render to MP4 |
| 21 | [t3code](https://github.com/pingdotgg/t3code) | 105,133 |  | 2026-02-08 | TypeScript | Control coding assistants from phone or another computer |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,577 |  | 2026-03-06 | Python | Automatic nanochat experiments on one GPU |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 99,769 |  | 2026-09-24 | JavaScript | Third-party models inside dsh; terms unverified |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 96,987 |  | 2026-03-15 | TypeScript | Code into explorable knowledge graphs; now at KnowifyLab |
| 25 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,482 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,639 |  | 2026-01-08 | TypeScript | Global events dashboard with API |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,922 |  | 2026-02-13 | TypeScript | One endpoint routing model requests by quota |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 90,336 |  | 2026-01-22 | Rust | Compresses dev-command output to save tokens |
| 29 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 89,584 |  | 2026-03-29 | Python | Assistant-organized end-to-end video production |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 89,412 |  | 2026-04-04 | JavaScript | Scores jobs against your resume, then tailors applications |
