# GitHub project radar (2026-12-31)

[Chinese edition](report-zh.md). Tags are editorial labels: side hustle, investing, and job hunting are use cases; engineering and design are productivity areas. "New" marks the first appearance in the same-named table versus the previous issue.

## 1. Recommended picks

"New" marks recommendations added this issue.

### Side hustle

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [marketingskills](https://github.com/coreyhaines31/marketingskills) | 69,951 | New | MIT marketing skills that give agents copywriting, SEO, CRO, and growth workflows for landing pages and email. | Run `npx skills add coreyhaines31/marketingskills --all`, then start with copywriting or cro on an existing page. Can be used for small-business landing-page and copy work. |
| [ecommerce-product-image-skill](https://github.com/KrisWuli006/ecommerce-product-image-skill) | 104 | New | MIT e-commerce image skill that turns product data into main-image, scene, and detail-page shot lists with prompts. | Clone it into your agent's skills folder and run `python3 scripts/storyboard.py references/example.json` to see the offline example, then generate images with your image tool. Service idea: Amazon listing image work. |
| [the-shape-of-income](https://github.com/Usertreej/the-shape-of-income) | 135 | New | A 90,000-character Chinese handbook: 254 entries on pay, negotiation, and side-hustle math, CC BY-NC-SA. | No setup; open the entry for your situation and follow it. It cites Chinese statutes and red lines, useful as pricing and salary reference; verify legal details yourself. |

### Investing

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [apilot](https://github.com/AlphaPilotHQ/apilot) | 305 | New | Apache-2.0 quant engine with free US, China, and crypto data including delisted names, from research to live trading. | `pip install apilot`, backtest with the free data, then connect Hyperliquid or Binance for live trading; past results do not predict returns, start small. |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 857 |  | Self-hosted US options terminal with Greeks, risk, paper trading, and backtests back to 2005 (PolyForm noncommercial). | `pipx install zeus-options-terminal`, connect a broker or import CSV, and start with paper trading. The license forbids commercial use. |
| [wickline](https://github.com/keptaduona/wickline) | 542 |  | MIT open-source charting app with multi-market data, 100 indicators, option chains, and JS strategy backtests. | Install the desktop release, inspect charts, then test a JS strategy; backtests are not trading advice. |

### Productivity

| Project | Stars | New | What it is | How to use |
|---|---:|---|---|---|
| [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,815 | New | MIT skills that turn a prompt into 2D characters, moves, maps, and playable browser games. | Install with `claude plugin install agent-sprite-forge@agent-sprite-forge`, then try one character first. |
| [MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | 1,138 | New | GPL-3.0 Chrome extension that turns Gemini web and AI Studio into a local coding agent. | Download the zip from Releases, load it in Chrome, and connect a local MCP server per the README. Reusing a web subscription may break Google's terms; check first. |
| [ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh) | 13,388 | New | MIT character reference gallery with 7,000+ characters, poses, outfits, and portraits, plus MCP and ComfyUI nodes. | Browse the online gallery or connect the `/mcp` endpoint to your agent. It includes adult reference poses; check image and character rights before commercial use. |
| [cursor/plugins](https://github.com/cursor/plugins) | 32,729 | New | Cursor's official plugin repo: plugin spec, official plugins, and community examples. | Follow the `.cursor-plugin/plugin.json` spec to write a plugin or use the official ones; start from the create-plugin scaffold. |

## 2. GitHub daily

Full [GitHub Trending daily](https://github.com/trending?since=daily) list in GitHub order; stars include today's gain. Tags do not affect rank. "New" compares this table with the previous issue.

| Rank | Project | Stars (today) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [cursor/plugins](https://github.com/cursor/plugins) | 32,729 (+2,574) | New | Engineering | Cursor plugin spec and official plugin collection |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,815 (+2,326) |  | Design | One prompt turns into 2D game art and playable games |
| 3 | [mattpocock/skills](https://github.com/mattpocock/skills) | 362,427 (+1,689) |  |  | Matt Pocock’s skills for engineers |
| 4 | [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | 46,736 (+495) | New | Engineering | Tokenizer-free multilingual TTS with voice design and cloning |
| 5 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 134,035 (+1,065) |  | Design | Design and review interfaces with coding agents |
| 6 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 32,144 (+2,052) |  | Engineering | Autonomous red-team pentest agent with evidence-backed findings |
| 7 | [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 97,232 (+635) |  |  | RAG and context infrastructure for agents |
| 8 | [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | 5,780 (+1,024) |  | Engineering | Open-source WeChat client with CLI and agent API |
| 9 | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 69,951 (+313) | New | Side hustle | Marketing skills: copy, SEO, CRO, and growth |
| 10 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 89,767 (+403) | New | Engineering | Convert complex documents to LLM-ready formats |
| 11 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 226,428 (+515) | New | Engineering | Web scraping platform that turns pages into LLM-ready data |
| 12 | [obra/superpowers](https://github.com/obra/superpowers) | 346,149 (+541) | New | Engineering | Agent skills framework and software development methodology |
| 13 | [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) | 5,938 (+1,170) | New | Engineering | UEFI pre-driver NVIDIA GPU unlocker |
| 14 | [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 2,826 (+520) | New | Engineering | Anti-detect browser with isolated profiles and proxies |
| 15 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 278,241 (+776) |  |  | An open-source agent that learns user preferences |
| 16 | [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) | 32,998 (+1,164) | New |  | Collection of LLM jailbreak prompts |

## 3. GitHub weekly

Full [GitHub Trending weekly](https://github.com/trending?since=weekly) list in GitHub order; stars include this week's gain. Tags do not affect rank. "New" compares this table with the previous issue.

| Rank | Project | Stars (this week) | New | Tag | What it is |
|---:|---|---:|---|---|---|
| 1 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 24,580 (+8,288) |  | Engineering | Self-hosted AI news radar with daily bilingual briefings |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,812 (+7,338) |  | Design | One prompt turns into 2D game art and playable games |
| 3 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 16,118 (+7,506) |  | Engineering | Turns any website into a typed API client |
| 4 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 14,980 (+4,788) |  |  | CLI to run desktop agents on isolated machines |
| 5 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 176,672 (+8,594) |  | Design | UI/UX design skill: 80 styles and 22 stack guides |
| 6 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 131,264 (+8,092) |  |  | One CLI to read and search across social platforms |
| 7 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 89,763 (+3,770) |  | Engineering | Convert complex documents to LLM-ready formats |
| 8 | [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,622 (+2,790) |  | Side hustle | 12 skills for writing LinkedIn content |
| 9 | [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 103,564 (+2,399) |  | Design | Real-time face swap and one-click video deepfake |
| 10 | [anhao/ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh) | 13,388 (+2,377) | New | Design | Character reference gallery with MCP and ComfyUI nodes |
| 11 | [Gamer92000/echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,706 (+1,662) |  | Engineering | Turn old Echo speakers into local Home Assistant satellites |
| 12 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 32,140 (+8,483) |  | Engineering | Autonomous red-team pentest agent with evidence-backed findings |
| 13 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 16,389 (+5,078) |  | Design | Coding agents make product launch motion films |

## 4. Quarter

GitHub has no official quarterly chart. This is the top 30 repositories created in the last 90 days by stars, queried through the Search API and sorted by total stars. "New" compares this table with the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 86,085 |  | 2026-10-25 | Dart | DeepSeek Harness in your pocket |
| 2 | [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,767 |  | 2026-10-17 | Python | Debloat Android TV over Wi-Fi |
| 3 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 59,836 |  | 2026-10-08 | Go | Self-hosted autonomous pentest system with evidence |
| 4 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | 57,579 |  | 2026-10-31 | Rust | Understand how any software works, then build your own |
| 5 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 47,782 |  | 2026-12-15 | Python | macOS voice and screen agent, any model |
| 6 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 45,392 |  | 2026-10-12 | Rust | Windows task manager written in Rust |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 42,546 |  | 2026-12-02 | Rust | 1.2MB pure-Rust 3D modeling |
| 8 | [heydamir/unslop](https://github.com/heydamir/unslop) | 35,626 |  | 2026-10-29 | JavaScript | Turns AI-looking UI into designed interfaces |
| 9 | [anthropics/rattle](https://github.com/anthropics/rattle) | 34,594 |  | 2026-12-17 | Rust | Anthropic formally verified language, research preview |
| 10 | [google-research/harness2](https://github.com/google-research/harness2) | 34,236 |  | 2026-10-06 | Python | Google's agent harness |
| 11 | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 33,565 |  | 2026-10-08 | JavaScript | Skill for interactive isometric system illustrations |
| 12 | [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | 32,810 |  | 2026-11-08 | Rust | Fast Rust-built Windows file explorer |
| 13 | [anomalyco/blood](https://github.com/anomalyco/blood) | 29,000 |  | 2026-12-12 | C | New programming language built for speed with refinement types |
| 14 | [anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 28,358 |  | 2026-10-29 | Rust | Download manager written from scratch in pure Rust |
| 15 | [deepseek-ai/DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,309 |  | 2026-10-16 | Python | DeepSeek official large-scale inference framework |
| 16 | [gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles) | 27,600 |  | 2026-11-07 | Rust | Rust file manager that never freezes, dual panes |
| 17 | [the-shop/mitnc](https://github.com/the-shop/mitnc) | 26,373 |  | 2026-12-19 | - | MIT-style licence that excludes named AI labs |
| 18 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 26,296 |  | 2026-10-11 | TypeScript | Cross-platform adult content client, mind copyright |
| 19 | [deepseek-ai/dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,887 |  | 2026-10-31 | TypeScript | Prototype of a more autonomous DeepSeek agent system |
| 20 | [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,338 |  | 2026-10-18 | C | Unlocks AI compute on 20/30/40-series cards |
| 21 | [tiann/iDroid](https://github.com/tiann/iDroid) | 24,162 |  | 2026-12-09 | C++ | Run unmodified iOS natively on Android |
| 22 | [tangency-labs/solidcraft](https://github.com/tangency-labs/solidcraft) | 23,740 |  | 2026-10-07 | Rust | Pure-Rust parametric 3D CAD with MCP |
| 23 | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 23,418 |  | 2026-10-16 | JavaScript | DeepSeek Harness management tool |
| 24 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 23,102 |  | 2026-10-29 | Python | Reverse-engineer any video shot by shot into VIDEO.md |
| 25 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | 22,444 |  | 2026-11-03 | - | Jane Street agent skills collection |
| 26 | [openai/math](https://github.com/openai/math) | 22,390 |  | 2026-10-06 | Lean | OpenAI math formalization repo, no description |
| 27 | [ersinkoc/phonebox](https://github.com/ersinkoc/phonebox) | 21,269 |  | 2026-11-07 | JavaScript | Old Android phone as a desktop control panel |
| 28 | [HuhDept/WinRust](https://github.com/HuhDept/WinRust) | 21,011 |  | 2026-11-17 | Rust | Rust replacement for Windows shell and file tools |
| 29 | [LewisOrton/tailremote](https://github.com/LewisOrton/tailremote) | 20,525 |  | 2026-12-02 | C | Lightweight remote desktop over Tailscale or LAN |
| 30 | [storytold/wordcraft](https://github.com/storytold/wordcraft) | 19,942 |  | 2026-10-07 | Rust | Clean-room word processor written in pure Rust |

## 5. Year

GitHub has no official yearly chart. This is the top 30 repositories created in the last 365 days by stars, queried through the Search API and sorted by total stars. "New" compares this table with the previous issue.

| Rank | Project | Stars | New | Created | Language | What it is |
|---:|---|---:|---|---|---|---|
| 1 | [morluto/rea](https://github.com/morluto/rea) | 517,249 |  | 2026-04-14 | TypeScript | Reverse engineer anything, from app behavior to binaries |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 362,429 |  | 2026-02-03 | Shell | Matt Pocock’s skills for engineers |
| 3 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 332,276 |  | 2026-01-18 | JavaScript | Agent harness performance optimization system |
| 4 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 303,012 |  | 2026-08-13 | TypeScript | DeepSeek's agent harness |
| 5 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 244,144 |  | 2026-01-27 | - | CLAUDE.md based on Karpathy's LLM coding observations |
| 6 | [stablyai/orca](https://github.com/stablyai/orca) | 226,024 |  | 2026-03-17 | TypeScript | Run a bot fleet on your own subscriptions |
| 7 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 222,702 |  | 2026-06-12 | JavaScript | Makes agents code like a lazy senior dev |
| 8 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 194,023 |  | 2026-03-31 | Rust | Agent-maintained Rust museum exhibit |
| 9 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 167,193 |  | 2026-04-03 | Python | Codebase and docs into a knowledge graph, no vector store |
| 10 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 149,388 |  | 2026-03-31 | - | Brand design systems collected as DESIGN.md files |
| 11 | [garrytan/gstack](https://github.com/garrytan/gstack) | 146,592 |  | 2026-03-11 | TypeScript | Trustworthy agent code: review, QA, destructive-command guard |
| 12 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 138,390 |  | 2026-04-09 | Python | Fully local ElevenLabs alternative, 646 languages |
| 13 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 135,503 |  | 2026-02-19 | JavaScript | Gives coding agents taste: art direction plus browser check |
| 14 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 131,264 |  | 2026-02-24 | Python | One CLI to read and search across social platforms |
| 15 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 129,618 |  | 2026-04-04 | Go | Proxy and skill that makes agents say less |
| 16 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 127,596 |  | 2026-02-15 | JavaScript | Addy Osmani's engineering skill pack |
| 17 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 125,731 |  | 2026-03-02 | TypeScript | Open-source app teams use to manage agents |
| 18 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 118,506 |  | 2026-02-08 | TypeScript | Control Claude Code and Codex from any device |
| 19 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 117,079 |  | 2026-03-10 | TypeScript | HeyGen open-source AI video editor |
| 20 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 115,922 |  | 2026-04-15 | JavaScript | Codebase into interactive diagrams or a one-page answer |
| 21 | [nexu-io/open-design](https://github.com/nexu-io/open-design) | 114,154 |  | 2026-04-28 | TypeScript | Local-first collaborative AI design workspace |
| 22 | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 103,563 |  | 2026-03-06 | Python | Agents run nanochat research on a single GPU |
| 23 | [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 103,465 |  | 2026-09-24 | JavaScript | dsh plugin calls frontier models without login, unverified |
| 24 | [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,432 |  | 2026-03-15 | TypeScript | Turns code into a question-answering knowledge graph |
| 25 | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 98,098 |  | 2026-02-13 | TypeScript | One endpoint to 540 providers and 311 free models |
| 26 | [odysseus-dev/odysseus](https://github.com/odysseus-dev/odysseus) | 96,784 |  | 2026-05-31 | Python | Self-hosted AI workspace |
| 27 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 96,583 |  | 2026-01-08 | TypeScript | Real-time global intelligence dashboard with MCP |
| 28 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 92,095 |  | 2026-03-29 | Python | Prompt-to-finished-video agent production system |
| 29 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | 91,897 |  | 2026-01-22 | Rust | Cuts dev-command token use by 60-90% |
| 30 | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 91,797 |  | 2026-04-04 | JavaScript | Job search agent: scores roles and tailors ATS resumes |
