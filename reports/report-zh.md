# GitHub 项目雷达（2026-12-28）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。「新增」标记相对上一期报告首次进入该表格的项目。本日核实 30 个仓库，新识别 4 个刷星推广仓库并已加进脚本黑名单：`JORDANLAB19/thermo-scientific-amira`、`Bozkurt2002/hedge`、`L3iborisov07/goose-ai` 是同一模板的伪商业软件安装页农场（0 fork，topics 堆 review/pc/portable，README 下载按钮指向站外），`superdesk-one/superdesk` 无源码，只指向自家 closed beta 站点与定价页。核实后未推荐：`Albert-Weasker/awesome-geo-benchmarks` 是厂商带 UTM 链接的数据集；`sommons-1589/headhunter-ai-job-search-agent` 0 fork、topics 与语言不符；`nekt0/free-trading-apis` 是浏览器工作台，只调各家免费公开接口；`the-shop/mitnc` 只是许可证文本；`hpoenixf/fundlix`、`vipulawl/reddit-leads`、`mobiledevloperlab/nimoteshot` 星数过低。12-19 已判定为交易模板刷星农场的 `51bodila/awesome-chatgpt-trading` 与同账号已撤回的 `quant-trading-math` 本期不再推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,131 | 新增 | LinkedIn 内容技能包：12 个技能写帖子、评论和回复，按你的语气起草，发布前等你确认（MIT）。 | `codex plugin marketplace add sergebulaev/linkedin-skills` 或 claude.ai 里装插件，先喂几篇旧帖定语气。变现：给 B2B 老板做 LinkedIn 代运营，按月收内容费。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 939 | 新增 | 自托管 SEO 与 AI 可见度后台：查 Google 排名和 AI 回答里的提及（AGPL-3.0）。 | 按 docs/SELF_HOSTING.md 部署到 Cloudflare，填自己的搜索与 AI key。变现：给本地商家做 AI 可见度月度体检，部署在客户自己账号收服务费。 |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 949 |  | 多租户知识图谱 SaaS：上传文档自动抽实体关系，Neo4j 加 Milvus 双检索，Docker 私有化（MIT）。 | clone 后跑 `./scripts/init.sh` 填 SiliconFlow Key，Docker Compose 起服务。变现：给企业私有化部署知识库问答收搭建费或年维护；基于上游 Yuxi，旧数据不自动升级。 |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,852 |  | AI 技能包：查 YouTube 冷门赛道、爆款拆解、标题缩略图，数据走 TubeLab MCP（MIT）。 | `npx skills add TubeLabHQ/youtube-research-skills`，接 TubeLab MCP。变现：给中小频道做选题和包装诊断；搜索和分析耗额度，读频道数据免费。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,327 |  | 港大开源个人交易 agent：因子研究、回测、模拟盘和影子账户，可接券商（MIT）。 | `pip install vibe-trading-ai` 后 `vibe-trading init` 选模型，先跑模拟盘。默认不下单；自动任务会耗模型费，实盘前先核对回测口径。 |
| [wickline](https://github.com/keptaduona/wickline) | 536 | 新增 | 免费开源看盘终端：加密、股票、期货实时行情，100 个指标加期权链，可用 JS 写策略回测（MIT）。 | 从 Releases 装 Windows/macOS/Linux 客户端，先看行情再写 JS 策略回测。替代 TradingView 付费订阅；实盘前自行核对指标和回测口径。 |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 50,314 |  | 金融 K 线基础模型：45 家交易所数据预训练，开源三档权重，AAAI 2026（MIT）。 | `pip install -r requirements.txt`，用 `KronosPredictor` 拉权重预测。仓库 2026-04 后停更，预测不是买卖信号。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 | 新增 | 按新闻实际发布时间回放的美股回测器，查策略有没有偷看盘后消息；带 LLM 榜单（MIT）。 | `riskaware backtest --compare buy_and_hold,ema_bounce` 比较策略，再抽查一笔交易的新闻与成交时间。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [Horizon](https://github.com/Thysrael/Horizon) | 21,222 | 新增 | 自建 AI 新闻雷达：按主题抓全球新闻，每天生成中英双语简报，可推到飞书等渠道（MIT）。 | clone 后按 README 填模型 key 和订阅源，跑一次生成简报。替代付费新闻聚合订阅；简报质量取决于你选的源和模型。 |
| [wondelai/skills](https://github.com/wondelai/skills) | 4,314 | 新增 | 67 个 agent 技能：把畅销书的产品、营销、UX 方法拆成流程，含 14 个分步引导项目（MIT）。 | `/plugin marketplace add wondelai/skills` 后按需装集合，或照 README 拷 skills 目录。立项、定价、重构前照着流程走一遍；进度存在项目 docs/ 里。 |
| [anarlog](https://github.com/fastrepl/anarlog) | 14,953 |  | 本地优先的 AI 会议笔记：不派机器人入会，录设备音频，转写和摘要存本机 SQLite（MIT）。 | macOS 跑 `brew install --cask anarlog`，Windows/Linux 下载 beta 包。自带模型或填自己的 Key；会议录音前先确认对方同意。 |
| [cinetic](https://github.com/Leonxlnx/cinetic) | 14,461 |  | 编码 agent 的动效设计技能：给产品简报，写脚本、做动画、配乐并导出成片（MIT）。 | `npx skills add Leonxlnx/cinetic --skill cinetic-studio`，需 Python 3.10+ 和 FFmpeg 渲染，成片带源码。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 21,222 (+1,579) | 新增 | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 2 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 9,170 (+770) | 新增 | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 3 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 126,917 (+1,913) | 新增 |  | 一个 CLI 读多平台社媒，零 API 费 |
| 4 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,131 (+675) | 新增 | 副业 | 12 个技能写 LinkedIn 帖子、评论和发帖节奏 |
| 5 | [or-tools](https://github.com/google/or-tools) | 16,014 (+649) | 新增 | 工程 | Google 运筹优化工具库，解排班排程问题 |
| 6 | [MinerU](https://github.com/opendatalab/MinerU) | 87,298 (+963) | 新增 | 工程 | 把 PDF 和 Office 文档转成 LLM 可读格式 |
| 7 | [demolab](https://github.com/google-gemini/demolab) | 11,354 (+504) | 新增 | 工程 | Gemini 官方 demo 的技能与脚本 |
| 8 | [whisper](https://github.com/openai/whisper) | 116,352 (+204) | 新增 | 工程 | OpenAI 开源语音识别模型 |
| 9 | [Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 1,226 (+227) | 新增 | 工程 | 改版 Chromium 指纹浏览器，多环境隔离 |
| 10 | [everything](https://github.com/HeyPuter/everything) | 14,704 (+1,529) | 新增 | 工程 | 从零重写并开源整套软件的项目 |
| 11 | [pi-web](https://github.com/agegr/pi-web) | 9,559 (+200) | 新增 | 工程 | pi 编码 agent 的网页界面 |
| 12 | [lusor](https://github.com/lusor-ai/lusor) | 1,829 (+58) | 新增 | 工程 | 云端批量跑真 iPhone 和安卓设备 |
| 13 | [warp](https://github.com/NVIDIA/warp) | 8,126 (+230) | 新增 | 工程 | NVIDIA 的 Python GPU 物理仿真框架 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [GNM](https://github.com/google/GNM) | 10,636 (+6,797) | 新增 | 工程 | Google 参数化人体模型与感知栈 |
| 2 | [OpenHack](https://github.com/openhackai/OpenHack) | 6,252 (+3,707) | 新增 | 工程 | 开源渗透测试 harness，agent 自动打靶 |
| 3 | [cinetic](https://github.com/Leonxlnx/cinetic) | 14,461 (+8,024) | 新增 | 设计 | 编码 agent 做产品发布动效片 |
| 4 | [Horizon](https://github.com/Thysrael/Horizon) | 21,222 (+4,365) | 新增 | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 5 | [3FS](https://github.com/deepseek-ai/3FS) | 12,973 (+2,004) | 新增 | 工程 | DeepSeek 分布式文件系统，服务训练推理 |
| 6 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 13,987 (+7,331) | 新增 | 工程 | 把任意网站逆向成带类型的 API 客户端 |
| 7 | [anarlog](https://github.com/fastrepl/anarlog) | 14,953 (+3,474) | 新增 | 工程 | 本地优先 AI 会议笔记，替代 Granola |
| 8 | [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 55,477 (+2,930) | 新增 | 工程 | 3823 个 agent 技能合集，带目录检索 |
| 9 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,327 (+3,217) | 新增 | 投资 | 港大开源个人交易 agent |
| 10 | [mlflow](https://github.com/mlflow/mlflow) | 30,648 (+1,320) | 新增 | 工程 | ML 与 LLM 实验追踪和部署平台 |
| 11 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 102,674 (+2,940) | 新增 | 设计 | 单图实时换脸，一键视频 deepfake |
| 12 | [garak](https://github.com/NVIDIA/garak) | 13,508 (+2,921) | 新增 | 工程 | NVIDIA 的 LLM 漏洞扫描器 |
| 13 | [immich](https://github.com/immich-app/immich) | 124,497 (+1,863) | 新增 | 工程 | 自托管照片视频管理，替代网盘 |
| 14 | [Argus](https://github.com/Ray-lea/Argus) | 40,100 (+11,111) |  |  | Rust 写的 Windows 任务管理器，在榜 4 期 |
| 15 | [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 8,388 (+1,326) | 新增 | 设计 | 66 个现成 UI 动效，配 agent 技能 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [photocraft](https://github.com/storytold/photocraft) | 86,345 |  | 2026-09-30 | Rust | 纯 Rust 从零写的照片编辑器 |
| 2 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 81,944 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,113 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 4 | [craft-anything](https://github.com/storytold/craft-anything) | 56,425 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 5 | [ARTEX](https://github.com/BaaRai/ARTEX) | 55,161 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 6 | [freefall](https://github.com/walidboulanouar/freefall) | 45,478 |  | 2026-12-15 | Python | macOS 语音加屏幕 agent，任意模型可接 |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 40,487 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模 |
| 8 | [Argus](https://github.com/Ray-lea/Argus) | 40,100 |  | 2026-10-12 | Rust | Rust 写的 Windows 任务管理器 |
| 9 | [unslop](https://github.com/heydamir/unslop) | 34,458 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 10 | [rattle](https://github.com/anthropics/rattle) | 33,851 |  | 2026-12-17 | Rust | Anthropic 形式化验证语言，研究预览 |
| 11 | [harness2](https://github.com/google-research/harness2) | 33,777 |  | 2026-10-06 | Python | Google 的 agent harness |
| 12 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,298 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 13 | [Arke](https://github.com/Koimsurai/Arke) | 28,822 | 新增 | 2026-11-08 | Rust | Rust 写的 Windows 文件管理器 |
| 14 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,267 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 15 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 27,570 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,817 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,578 |  | 2026-10-11 | TypeScript | 跨平台成人内容聚合客户端，注意版权 |
| 18 | [mitnc](https://github.com/the-shop/mitnc) | 25,549 | 新增 | 2026-12-19 | — | MIT 变体许可，排除特定 AI 实验室 |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,032 |  | 2026-10-18 | C | 解锁 20/30/40 系 AI 算力 |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 24,677 |  | 2026-09-30 | Rust | 纯 Rust 从零写的 PDF 阅读编辑器 |
| 21 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 24,539 | 新增 | 2026-11-07 | Rust | 不卡顿的 Rust 双栏文件管理器 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,223 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 23 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 22,443 |  | 2026-10-16 | JavaScript | DeepSeek Harness 管理工具 |
| 24 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,324 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 25 | [math](https://github.com/openai/math) | 22,225 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 26 | [iDroid](https://github.com/tiann/iDroid) | 22,112 | 新增 | 2026-12-09 | C++ | 安卓上原生运行未改动的 iOS |
| 27 | [agent_skills](https://github.com/janestreet/agent_skills) | 21,878 |  | 2026-11-03 | — | Jane Street 的 agent 技能集合 |
| 28 | [filmcraft](https://github.com/storytold/filmcraft) | 20,417 |  | 2026-09-30 | Rust | 纯 Rust 从零写的非线性视频编辑器 |
| 29 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,337 | 新增 | 2026-11-07 | JavaScript | 旧安卓手机改成桌面控制面板 |
| 30 | [wordcraft](https://github.com/storytold/wordcraft) | 19,747 | 新增 | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 512,796 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [skills](https://github.com/mattpocock/skills) | 358,662 |  | 2026-02-03 | Shell | Matt Pocock 的工程技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 330,482 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 301,228 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,479 |  | 2026-01-27 | — | Karpathy 观察的 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 220,606 |  | 2026-06-12 | JavaScript | 让 agent 像最懒工程师写码 |
| 7 | [orca](https://github.com/stablyai/orca) | 217,420 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,028 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 165,627 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 147,328 |  | 2026-03-31 | — | 各品牌设计系统整理成 DESIGN.md 合集 |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,090 |  | 2026-03-11 | TypeScript | 让 agent 代码可信：评审、QA、危险命令拦 |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 136,598 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 134,278 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,065 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,032 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 16 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 126,917 |  | 2026-02-24 | Python | 一个 CLI 读多平台社媒，零 API 费 |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 124,825 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 18 | [hyperframes](https://github.com/heygen-com/hyperframes) | 115,064 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 114,706 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 20 | [t3code](https://github.com/pingdotgg/t3code) | 114,383 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 113,745 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,046 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 研究 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 102,440 |  | 2026-09-24 | JavaScript | dsh 免登录调用前沿模型插件，授权未核验 |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 97,950 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱 |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,042 |  | 2026-02-13 | TypeScript | 一个端点接 540 家供应商 311 个免费模型 |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,575 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,289 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,463 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,401 |  | 2026-01-22 | Rust | 开发命令 token 降 60–90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,065 |  | 2026-04-04 | JavaScript | 求职 agent：筛岗并改 ATS 简历 |
