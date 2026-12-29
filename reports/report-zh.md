# GitHub 项目雷达（2026-12-29）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。「新增」标记相对上一期报告首次进入该表格的项目。本日核实 15 个仓库，新识别 1 个推广仓库并已加进脚本黑名单：`elthinshorde6389/betflow-sports-betting-signals` 伪装成体育下注数据平台，仓库里是 DLL 和占位文件、README 下载按钮指向站外链接、带每两小时自动提交刷活跃的 workflow，topics 堆 kafka/snowflake 但与描述无关，license 标 NOASSERTION 绕过了旧规则；现在 NOASSERTION 视同无许可，并加了 selftest 正反例。核实后未推荐：`huifer/affiliate-to-cross-border-ecommerce` 是无许可的教程仓库，不是可运行工具；`open-net-worth-ai/open-net-worth` 的 AI 能直接改账本下单，自托管风险高；`zandy700/Ultimater` 描述说预测供应链冲击，README 实为新闻、持仓和分析三合一工作台。`MakeSomeFakeNews/lemon-ecom` 是真实开源跨境 ERP（GPL-3.0，33 fork，活跃），但 146 星规模小，留在副业调研候选。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,956 |  | LinkedIn 内容技能包：12 个技能写帖子、评论和回复，按你的语气起草，发布前等你确认（MIT）。 | `codex plugin marketplace add sergebulaev/linkedin-skills` 或 claude.ai 里装插件，先喂几篇旧帖定语气。变现：给 B2B 老板做 LinkedIn 代运营，按月收内容费。 |
| [contentskills](https://github.com/blotato/contentskills) | 1,295 | 新增 | AI agent 内容技能包：写脚本、剪竖屏视频、加音效字幕并排期发布，附白标模板，全本地跑（MIT）。 | `/plugin install contentskills --marketplace blotato/contentskills` 后说 set up，本地网页审片。变现：给本地商家做短视频代运营，白标模板交付；素材客户出，成片人工过。 |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 1,930 |  | 多租户知识图谱 SaaS：上传文档自动抽实体关系，Neo4j 加 Milvus 双检索，Docker 私有化（MIT）。 | clone 后跑 `./scripts/init.sh` 填 SiliconFlow Key，Docker Compose 起服务。变现：给企业私有化部署知识库问答收搭建费或年维护；基于上游 Yuxi，旧数据不自动升级。 |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,855 |  | AI 技能包：查 YouTube 冷门赛道、爆款拆解、标题缩略图，数据走 TubeLab MCP（MIT）。 | `npx skills add TubeLabHQ/youtube-research-skills`，接 TubeLab MCP。变现：给中小频道做选题和包装诊断；搜索和分析耗额度，读频道数据免费。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,626 |  | 港大开源个人交易 agent：因子研究、回测、模拟盘和影子账户，可接券商（MIT）。 | `pip install vibe-trading-ai` 后 `vibe-trading init` 选模型，先跑模拟盘。默认不下单；自动任务会耗模型费，实盘前先核对回测口径。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 839 | 新增 | 自托管美股期权终端：Greeks、盈亏风险、模拟盘、回测到 2005 年，只读券商（PolyForm 非商用）。 | `pipx install zeus-options-terminal && zeus`，设置里连券商或传 CSV。许可证只允许非商用，商用前读 LICENSE。 |
| [wickline](https://github.com/keptaduona/wickline) | 537 |  | 免费开源看盘终端：加密、股票、期货实时行情，100 个指标加期权链，可用 JS 写策略回测（MIT）。 | 从 Releases 装 Windows/macOS/Linux 客户端，先看行情再写 JS 策略回测。替代 TradingView 付费订阅；实盘前自行核对指标和回测口径。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 |  | 按新闻实际发布时间回放的美股回测器，查策略有没有偷看盘后消息；带 LLM 榜单（MIT）。 | `riskaware backtest --compare buy_and_hold,ema_bounce` 比较策略，再抽查一笔交易的新闻与成交时间。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 174,838 | 新增 | UI/UX 设计技能：80 种风格、194 类产品配色与字体规则，覆盖 22 个框架，带 BM25 检索（MIT）。 | `npm i -g ui-ux-pro-max-cli` 后 `uipro init --ai claude`。品牌 logo 等高级功能要付费。 |
| [context-mode](https://github.com/mksglu/context-mode) | 45,036 | 新增 | 本地插件：把工具输出存进本地 SQLite 沙箱，只把 agent 要的片段回传上下文（ELv2 源码可见）。 | `claude plugin marketplace add mksglu/context-mode` 后装插件。需 Node 24+；数据留本机，托管 Gateway 另收费。 |
| [Horizon](https://github.com/Thysrael/Horizon) | 22,689 |  | 自建 AI 新闻雷达：按主题抓全球新闻，每天生成中英双语简报，可推到飞书等渠道（MIT）。 | clone 后按 README 填模型 key 和订阅源，跑一次生成简报。替代付费新闻聚合订阅；简报质量取决于你选的源和模型。 |
| [cinetic](https://github.com/Leonxlnx/cinetic) | 15,217 |  | 编码 agent 的动效设计技能：给产品简报，写脚本、做动画、配乐并导出成片（MIT）。 | `npx skills add Leonxlnx/cinetic --skill cinetic-studio`，需 Python 3.10+ 和 FFmpeg 渲染，成片带源码。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 10,847 (+1,492) |  | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 2 | [Horizon](https://github.com/Thysrael/Horizon) | 22,689 (+1,853) |  | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 3 | [agent-wechat](https://github.com/thisnick/agent-wechat) | 3,609 (+841) | 新增 | 工程 | 开源微信客户端，带 CLI 和 agent 接口 |
| 4 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 28,326 (+1,546) | 新增 | 工程 | 红队自主渗透 agent，自动找漏洞并出证据 |
| 5 | [warp](https://github.com/NVIDIA/warp) | 8,713 (+680) |  | 工程 | NVIDIA 的 Python GPU 物理仿真库 |
| 6 | [lusor](https://github.com/lusor-ai/lusor) | 2,629 (+920) |  | 工程 | 云端批量跑真 iPhone 和安卓设备 |
| 7 | [or-tools](https://github.com/google/or-tools) | 16,561 (+605) |  | 工程 | Google 运筹优化工具库，解排班排程问题 |
| 8 | [Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 1,716 (+532) |  | 工程 | 改版 Chromium 指纹浏览器，多环境隔离 |
| 9 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 128,680 (+2,232) |  |  | 一个 CLI 读多平台社媒，零 API 费 |
| 10 | [MinerU](https://github.com/opendatalab/MinerU) | 88,366 (+1,071) |  | 工程 | PDF 和 Office 文档转 LLM 可读格式 |
| 11 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 8,956 (+910) |  | 副业 | 12 个技能写 LinkedIn 帖子评论和节奏 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 22,689 (+6,163) |  | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 2 | [GNM](https://github.com/google/GNM) | 11,052 (+5,340) |  | 工程 | Google 参数化人体模型与感知栈 |
| 3 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 14,719 (+7,825) |  | 工程 | 把任意网站逆向成带类型的 API 客户端 |
| 4 | [cinetic](https://github.com/Leonxlnx/cinetic) | 15,217 (+6,968) |  | 设计 | 编码 agent 做产品发布动效片 |
| 5 | [3FS](https://github.com/deepseek-ai/3FS) | 13,050 (+1,672) |  | 工程 | DeepSeek 分布式文件系统，服务训练推理 |
| 6 | [OpenHack](https://github.com/openhackai/OpenHack) | 6,487 (+2,828) |  | 工程 | 开源渗透测试 harness，agent 自动打靶 |
| 7 | [anarlog](https://github.com/fastrepl/anarlog) | 15,167 (+2,923) |  | 工程 | 本地优先 AI 会议笔记，替代 Granola |
| 8 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,626 (+3,228) |  | 投资 | 港大开源个人交易 agent |
| 9 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 102,973 (+2,978) |  | 设计 | 单图实时换脸，一键视频 deepfake |
| 10 | [mlflow](https://github.com/mlflow/mlflow) | 30,764 (+1,426) |  | 工程 | ML 与 LLM 实验追踪和部署平台 |
| 11 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 10,848 (+3,153) | 新增 | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 12 | [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 8,582 (+1,405) |  | 设计 | 66 个现成 UI 动效，配 agent 技能 |
| 13 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 174,838 (+8,272) | 新增 | 设计 | UI/UX 设计技能：80 种风格和 22 框架 |
| 14 | [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 55,754 (+2,473) |  | 工程 | 3823 个 agent 技能合集，带目录检索 |
| 15 | [garak](https://github.com/NVIDIA/garak) | 13,647 (+2,314) |  | 工程 | NVIDIA 的 LLM 漏洞扫描器 |
| 16 | [echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,395 (+1,556) | 新增 | 工程 | 旧 Echo 刷成本地语音助手 |
| 17 | [Argus](https://github.com/Ray-lea/Argus) | 41,897 (+10,904) |  |  | Rust 写的 Windows 任务管理器 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 83,436 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋 |
| 2 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,325 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 3 | [craft-anything](https://github.com/storytold/craft-anything) | 56,717 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 56,491 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 5 | [freefall](https://github.com/walidboulanouar/freefall) | 46,312 |  | 2026-12-15 | Python | macOS 语音加屏幕 agent，任意模型可接 |
| 6 | [Argus](https://github.com/Ray-lea/Argus) | 41,899 |  | 2026-10-12 | Rust | Rust 写的 Windows 任务管理器 |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 41,233 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模 |
| 8 | [unslop](https://github.com/heydamir/unslop) | 34,857 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 9 | [rattle](https://github.com/anthropics/rattle) | 34,126 |  | 2026-12-17 | Rust | Anthropic 形式化验证语言，研究预览 |
| 10 | [harness2](https://github.com/google-research/harness2) | 33,921 |  | 2026-10-06 | Python | Google 的 agent harness |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,379 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 12 | [Arke](https://github.com/Koimsurai/Arke) | 29,974 |  | 2026-11-08 | Rust | Rust 写的 Windows 文件管理器 |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,280 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 14 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 27,812 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 15 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,847 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 16 | [mitnc](https://github.com/the-shop/mitnc) | 25,845 |  | 2026-12-19 | — | MIT 变体许可，排除特定 AI 实验室 |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,713 |  | 2026-10-11 | TypeScript | 跨平台成人内容聚合客户端，注意版权 |
| 18 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 25,558 |  | 2026-11-07 | Rust | 不卡顿的 Rust 双栏文件管理器 |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,148 |  | 2026-10-18 | C | 解锁 20/30/40 系 AI 算力 |
| 20 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,324 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 21 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 22,749 |  | 2026-10-16 | JavaScript | DeepSeek Harness 管理工具 |
| 22 | [iDroid](https://github.com/tiann/iDroid) | 22,688 |  | 2026-12-09 | C++ | 安卓上原生运行未改动的 iOS |
| 23 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,590 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 24 | [math](https://github.com/openai/math) | 22,316 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 25 | [agent_skills](https://github.com/janestreet/agent_skills) | 22,111 |  | 2026-11-03 | — | Jane Street 的 agent 技能集合 |
| 26 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,659 |  | 2026-11-07 | JavaScript | 旧安卓手机改成桌面控制面板 |
| 27 | [blood](https://github.com/anomalyco/blood) | 20,156 | 新增 | 2026-12-12 | C | 主打编译速度的新编程语言，带精化类型 |
| 28 | [wordcraft](https://github.com/storytold/wordcraft) | 19,815 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |
| 29 | [learnharness](https://github.com/amosblomqvist/learnharness) | 19,680 | 新增 | 2026-10-16 | TypeScript | 用 agent harness 拆解难的知识 |
| 30 | [kiri](https://github.com/libracoder/kiri) | 19,580 | 新增 | 2026-11-02 | Rust | Rust 写的 Docker 兼容容器运行时 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排布。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 514,149 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [skills](https://github.com/mattpocock/skills) | 359,469 |  | 2026-02-03 | Shell | Matt Pocock 的工程技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 331,091 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 301,742 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,681 |  | 2026-01-27 | — | Karpathy 观察的 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 221,214 |  | 2026-06-12 | JavaScript | 让 agent 像最懒工程师写码 |
| 7 | [orca](https://github.com/stablyai/orca) | 220,171 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,005 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 166,028 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 147,973 |  | 2026-03-31 | — | 各品牌设计系统整理成 DESIGN.md 合集 |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,241 |  | 2026-03-11 | TypeScript | 让 agent 代码可信：评审、QA、危险命令拦 |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 137,214 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 134,635 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,248 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 15 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 128,683 |  | 2026-02-24 | Python | 一个 CLI 读多平台社媒，零 API 费 |
| 16 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,206 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 125,035 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 18 | [hyperframes](https://github.com/heygen-com/hyperframes) | 115,698 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 19 | [t3code](https://github.com/pingdotgg/t3code) | 115,628 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 20 | [archify](https://github.com/tt-a1i/archify) | 115,035 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 113,871 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,137 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 研究 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 102,674 |  | 2026-09-24 | JavaScript | dsh 免登录调用前沿模型插件，授权未核验 |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,106 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱 |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,387 |  | 2026-02-13 | TypeScript | 一个端点接 540 家供应商 311 个免费模型 |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,654 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,364 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,677 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,541 |  | 2026-01-22 | Rust | 开发命令 token 降 60–90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,367 |  | 2026-04-04 | JavaScript | 求职 agent：筛岗并改 ATS 简历 |
