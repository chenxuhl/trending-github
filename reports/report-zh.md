# GitHub 项目雷达（2026-12-15）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为今日抓取快照。「新增」标记相对上一期报告（12-14）首次进入该表格的项目。本期核实了 14 个仓库：剔除 `busygktrider92-lab/job-search-bot`——仓库里只有 README 和一个 73KB 的落地页，自称 Python bot，安装按钮指向作者自己的 github.io，徽章全是空链接，是 12-14 那个 gocryptotrader-bot 骗术的换皮（这次带了个 MIT LICENSE 当掩护）；「HTML 空壳落地页」规则已补进脚本，下期自动过滤。自称「TradingView 血统」的 jastxmarket 仍只有 2 fork、营销话术为主，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,599 |  | 竞品营销拆解工具（MIT）：给它一个网站或 App 链接，它去扒广告库、追踪像素、SEO 页面模板、社媒和创始人动态等公开证据，写出一份每条都有出处、查不到的列为 unknown 的营销打法报告；有 CLI、MCP server 和本地网页界面，跑在你已有的 Claude Code 或 Codex 订阅上。 | 终端跑 `npx reverse-engineer-marketing <竞品链接>`，等它收集完读报告，按证据仿照对方的 winning ads 和 SEO 模板。变现：给跨境卖家和独立站主做竞品营销拆解，一份报告报 500–2000 元或按月订阅。注意 README 内嵌作者自家 UGC 素材库（9 美元/条起）的推广，工具本身免费。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,061 |  | 32 个营销技能包（MIT，免费）：市场研究、定位、文案、落地页、SEO、AI 搜索、广告、邮件、内容，外加一个本地商家深度包；作者是营销出身，技能来自真实投放，不依赖付费工具。 | 任意 agent 里跑 `npx skills add boringmarketer/boring-marketing-skills`；装完输入 `/start-here` 加商家名，它读网站和评价写出品牌文件并指路下一个技能。变现：给本地商家做营销代理，用本地商家包批量做 SEO、评价管理和落地页，按月收服务费。 |
| [sellbird](https://github.com/ethanplusai/sellbird) | 11,315 | 新增 | 开源外联（outreach）平台（AGPL-3.0，Python 3.11+，前身叫 Harvey）：找目标公司和决策人、验证邮箱、逐个写个性化冷邮件、发送并处理回复，跑在自己机器上、用你已有的 Claude 或 ChatGPT 订阅，默认每封发出前先给你过目。 | 在 Claude Code、Claude desktop 或 Codex 里跑一次 `sellbird connect`，之后直接问 agent「What next?」；在仪表盘里建搜索画像（关键词、排除词），批准后发送。变现：自己拿它做获客，或替 B2B 小团队代运营外联按月收费。注意冷邮件受收件国反垃圾法规约束（CAN-SPAM、GDPR），发欧美前先查规则；官方托管版 sellbird.ai 在路上。 |
| [contentskills](https://github.com/blotato/contentskills) | 814 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库、口播配音和排期发布技能，全程本地运行、素材不上传。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg。变现：给本地商家按条做短视频，50–100 元/条起；或白标部署给代理公司按月收费，MIT 允许商用。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 776 |  | 自托管 SEO 和 AI 可见性平台（AGPL-3.0）：部署在自己 Cloudflare 账号上（Workers + D1/KV/R2），用自己模型 key，查 Google 排名和 ChatGPT、Gemini、AI Overviews、Perplexity 四家 AI 回答里怎么提你，带 MCP server。 | 按 docs/SELF_HOSTING.md 部署，配搜索和模型 key，加一个站点开始追踪。变现：给客户网站做「AI 搜索可见性」月度监测，替代按人头收费的 SEO 工具订阅。注意 AGPL：改过代码对外提供服务须开源。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,896 |  | 量化交易数学教学仓库（MIT）：10 个级别、50 个公式，每个配一句人话解释、适用场景和可运行的 Python 实现（README 标 152 个函数、226 项测试通过，只依赖 numpy 和 scipy），附量化面试题。作者同期还有 [awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading)（课程 + 交易 agent 编排，现 1,072 星），内容有重叠，不必都看。 | clone 后先 `pytest` 跑一遍测试确认环境，按级别从估值、期权定价学到组合优化；求职向把面试题模块过一遍再配自己的小回测。定位是学习材料，不是可实盘的交易系统。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 661 |  | 本地部署的美股期权交易终端（PolyForm Noncommercial，禁商用）：持仓和希腊字母、盈亏与风险、离场提醒、模拟交易、选股器、四源财经新闻、SEC 文件和交易日志；新加了回溯到 2005 年的期权日线回测；接 tastytrade、Alpaca、Public 或任意券商 CSV，中英双语，上了 PyPI。 | `pip install zeus-options-terminal`（Python 3.10+）或 clone 跑文档里的快速启动，先接 CSV 或模拟交易熟悉界面，再决定是否挂真实账户。个人自用没问题，商用需另获授权。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 555 |  | 按新闻实际发布时间回放市场的美股回测工具：能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的 2020/2022/2026 历史市场数据。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。适合验证别人的「LLM 选股很准」说法。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [shannon](https://github.com/KeygraphHQ/shannon) | 54,125 |  | 自主 AI 渗透测试 agent（AGPL-3.0）：读源码找攻击路径，然后真的跑 exploit 证明漏洞，口号是「无利用不报告」；本地命令行跑，支持直接扫 git worktree。 | `npx @keygraph/shannon@latest`，按交互式引导配置后扫自己的 Web 应用或 API。仅限自己拥有或获得授权的资产。AGPL：改过代码对外提供服务须开源。 |
| [llmfit](https://github.com/AlexsJones/llmfit) | 40,808 |  | Rust 写的本地模型适配器选型 CLI（MIT，已上 crates.io）：读本机 CPU、内存、GPU、显存和加速器配置，列出哪些开源模型、哪个量化档位真跑得动，带多机 GPU 集群模式。 | `cargo install llmfit` 或从 Releases 拿二进制，直接跑就出推荐列表。买机器或接本地推理前先跑一遍，省掉「下完 20GB 权重才发现跑不动」的循环。 |
| [libredesk](https://github.com/abhinavxd/libredesk) | 5,025 |  | 自托管客服台（AGPL-3.0），Go 写的单二进制：邮件、网站实时聊天、WhatsApp 一个收件箱，带可搜索多语言知识库、按知识库答问的 AI 助手、宏、自动分派和报表；Zerodha 技术团队出品，Intercom / Zendesk 的轻量替代。 | 从 Releases 拿二进制或用 Docker 起，接邮箱和 IMAP，把网站聊天气泡嵌进去。变现：给中小商家搭客服工单系统收部署和运维费，替代按坐席收费的 SaaS；也可以自己开小店当客服后台。 |
| [xtool](https://github.com/xtool-org/xtool) | 18,293 | 新增 | 跨平台 Xcode 替代品（MIT，Swift）：在 Linux、Windows、macOS（含 WSL）上用 SwiftPM 构建、签名并部署 iOS 应用，还能编程式对接 Apple 开发者服务；2.0 beta 加了热重载、直接构建 Xcode 工程和 macOS 应用编译。 | 按 xtool.sh 文档装好后 `xtool new` 建工程、`xtool dev` 构建运行、`xtool devices` 装到真机；签名需自己的 Apple 开发者账号。没有 Mac 也能写 iOS 应用，CI 可以放在 Linux 上跑。真机分发仍受苹果签名与审核规则约束。 |
| [learnharness](https://github.com/amosblomqvist/learnharness) | 17,983 | 新增 | 用来学东西的 agent 工作台（AGPL-3.0，TypeScript）：先测你在每个前置知识点上理解到哪、怎么推理，再画出从起点到目标的依赖图，逐步教、边教边修误区，另开练习会话变着花样出题；一个持久的知识图谱把进度带到跨会话。桌面端从 learnharness.ai 下载，有 Discord 社区。 | 装好后告诉它目标和自评水平，第一轮测量会问一堆「你是怎么想」的问题，照实答；之后每天跟它的计划和练习走。适合系统补硬技能（数学、系统、语言），不适合速查。只看过 README，教学效果没实测。 |
| [openfilm](https://github.com/openfilm/openfilm) | 10,786 | 新增 | 开源 AI 视频 agent（MIT，npm 包）：把编码 agent 变成视频 agent，让它边做片你边看，做完后用自带的编辑器手动改任何一处；支持 22 种语言的文档，有官网 openfilm.dev 和 Discord。 | `npm` 装上 openfilm 后在自己的 agent 里发起「做一支关于 X 的片子」，等它产出台词、画面和配音，再用编辑器逐段改。变现：给商家做宣传片和社媒短视频。与 hyperframes、OpenMontage 同赛道，选一个用熟即可。只看过 README，未跑完整渲染链路。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入日榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [hyperframes](https://github.com/heygen-com/hyperframes) | 104,539 | 新增 | +1,514 | 工程 | HeyGen 的开源 AI 视频编辑器：剪自己的素材，或用 Claude Code、Codex、免费 Studio 生成和重做视频，写 HTML 渲染 MP4。 |
| 2 | [context-mode](https://github.com/mksglu/context-mode) | 40,403 |  | +1,527 | 工程 | 把工具输出挡在编码 agent 上下文之外的本地插件，沙箱加 SQLite FTS5 检索，官方称上下文里少 99% 字节，无遥测。在榜 2 期。 |
| 3 | [libredesk](https://github.com/abhinavxd/libredesk) | 5,025 |  | +768 | 工程 | 单二进制的自托管客服台：邮件、网页实时聊天、WhatsApp 汇成一个收件箱，带知识库、AI 助手、宏和自动分派。 |
| 4 | [horizon](https://github.com/horizon-rust/horizon) | 13,022 | 新增 | +85 | 工程 | 用 Rust 重写的 Minecraft 26.3。注意：Minecraft 是 Mojang 的 IP，这类重实现项目长期处于法律灰色地带，商用有风险。 |
| 5 | [skills](https://github.com/openai/skills) | 29,920 | 新增 | +95 | 工程 | OpenAI 官方的 Codex 技能目录。 |
| 6 | [free-claude-code](https://github.com/Alishahryar1/free-claude-code) | 80,077 | 新增 | +496 | 工程 | 把 Claude Code、Codex、Pi、OpenCode 等 12 个 agent harness 路由到各家有免费额度的模型供应商（README 称累计 13 亿+ 免费 token）；AGPL-3.0，README 明确声明与 Anthropic 无关。本质是路由/代理层，与 magpie、OmniRoute 同赛道。 |
| 7 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 15,334 |  | +3,377 |  | 跨平台成人内容聚合客户端（AGPL-3.0）：图集、视频、音声、小说与游戏资源，聚合搜索、排行榜、订阅追更、离线下载。内容成人向，注意所在地合规与版权。 |
| 8 | [llmfit](https://github.com/AlexsJones/llmfit) | 40,808 |  | +547 | 工程 | Rust CLI：读本机 CPU 内存 GPU 显存，告诉你哪些开源模型和量化档位跑得动，支持多机集群模式。 |
| 9 | [shannon](https://github.com/KeygraphHQ/shannon) | 54,125 |  | +673 | 工程 | 自主 AI 渗透测试 agent：读源码找路径，真跑 exploit 证明漏洞，本地命令行执行。 |
| 10 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,366 |  | +671 | 工程 | Nous Research 的自改进 agent 运行时，从使用经验里沉淀技能，能搜自己的历史对话。 |
| 11 | [qBittorrent](https://github.com/qbittorrent/qBittorrent) | 42,640 | 新增 | +45 | 工程 | 老牌开源 BitTorrent 客户端。 |
| 12 | [openai-cookbook](https://github.com/openai/openai-cookbook) | 78,175 | 新增 | +61 | 工程 | OpenAI 官方的 API 用法示例与指南合集。 |
| 13 | [scrcpy](https://github.com/Genymobile/scrcpy) | 157,885 | 新增 | +174 | 工程 | 用电脑显示和控制 Android 设备的经典开源工具，免 root、低延迟。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。本周新增来自页面的 `stars this week`。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入周榜的项目；期数是本地累计采到该项目的周数。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 19,705 |  | +8,440 | 工程 | 开源推理引擎，把模型摊到 GPU、内存和 SSD 上分层跑，普通 Mac 和 PC 也能跑大参数模型。在榜 6 期。 |
| 2 | [context-mode](https://github.com/mksglu/context-mode) | 40,402 |  | +4,998 | 工程 | 把工具输出挡在上下文之外的编码 agent 插件，官方称省 99% 字节，无遥测。在榜 2 期。 |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,797 |  | +5,089 | 工程 | 多平台 IM 机器人开发平台：Discord、Slack、微信、飞书、钉钉、QQ、WhatsApp 等，编排 agent、知识库与插件。在榜 3 期。 |
| 4 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,431 |  | +4,326 | 工程 | agent 技能：把流程、想法或问题设计成一套 ICM 工作区（用文件夹结构当 agent 架构）。在榜 2 期。 |
| 5 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 14,071 |  | +4,770 | 工程 | 红队方向的自主渗透 agent。在榜 3 期。 |
| 6 | [basalt](https://github.com/jesdga95/basalt) | 7,141 |  | +3,262 | 工程 | 针对 NVIDIA Blackwell 优化的本地推理引擎。在榜 9 期。 |
| 7 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,799 |  | +3,140 | 工程 | 全球实时情报仪表盘，带 REST API 和 MCP server。在榜 2 期。 |
| 8 | [orca](https://github.com/stablyai/orca) | 183,316 |  | +20,076 | 工程 | 用自己的编码助手订阅并行跑一支 bot 舰队，桌面、手机、远程运行时都有。在榜 11 期。 |
| 9 | [Strata](https://github.com/Niko1221/Strata) | 63,603 |  | +7,858 | 工程 | 消费级硬件跑大模型的推理引擎，Windows/Linux/Mac 一键安装，覆盖 Intel、AMD、NVIDIA、Apple。在榜 5 期。 |
| 10 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,091 |  | +3,737 | 工程 | 桌面端一体化本地 AI 工作室：聊天、图像与视频生成加编码 agent，免 Docker 免终端。在榜 2 期。 |
| 11 | [openui](https://github.com/thesysdev/openui) | 23,737 |  | +3,628 | 工程 | 生成式 UI 的开放标准，让 agent 生成并驱动界面。在榜 10 期。 |
| 12 | [unsloth](https://github.com/unslothai/unsloth) | 84,048 |  | +2,133 | 工程 | 跑和训练 LLM、扩散模型的本地界面，支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、Gemma 4、FLUX 等。在榜 3 期。 |
| 13 | [openworker](https://github.com/andrewyng/openworker) | 23,583 |  | +1,799 | 工程 | Andrew Ng 团队的开源 agent 工作台，仓库暂无一句话简介。在榜 6 期。 |
| 14 | [hindsight](https://github.com/hindsightai/hindsight) | 73,309 |  | +8,313 | 工程 | 让 agent 长期学习的记忆系统，附论文与基准。在榜 2 期。 |
| 15 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,642 | 新增 | +412 | 工程 | Salesforce 官方的 agent 技能库：Lightning、Flow、Apex、SOQL、LWC 等开发技能，兼容各家 AI 工具。 |
| 16 | [archify](https://github.com/tt-a1i/archify) | 110,398 |  | +5,274 | 工程 | agent 技能：把想法、方案或代码库画成交互图或一页结论，10 种图型，带架构诊断和 PR 讲解。在榜 5 期。 |
| 17 | [sellbird](https://github.com/ethanplusai/sellbird) | 11,315 | 新增 | +2,250 | 副业 | 开源外联平台（AGPL-3.0）：找公司、找决策人、验证邮箱、写个性化冷邮件、发信并处理回复，跑在 Claude 或 ChatGPT 订阅上。 |
| 18 | [xtool](https://github.com/xtool-org/xtool) | 18,293 | 新增 | +1,687 | 工程 | 跨平台 Xcode 替代品（MIT）：在 Linux、Windows、macOS 上用 SwiftPM 构建、签名、部署 iOS 应用。 |

## 四、季榜

GitHub 没有官方季榜，这是用 Search API 查的「近 90 天新建、star 最多的 30 个」，按 star 排序，非官方排行。「新增」标记相对上期首次进榜的项目。

| 排名 | 项目 | 星数 | 新增 | 新建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,373 |  | 2026-09-24 | JavaScript | DeepSeek Harness 插件：装上即可免登录、免注册、免 API Key 用前沿模型，作者称不限量。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,541 |  | 2026-09-30 | Rust | 用纯 Rust 从零写的开源照片编辑器。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,838 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV / Google TV 卸载预装，改成 Apple TV 风格的桌面。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 63,605 |  | 2026-09-24 | C++ | 消费级硬件跑大模型的推理引擎，一键安装覆盖四家硬件。 |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 54,450 |  | 2026-10-25 | Dart | 把 DeepSeek Harness 装进口袋：手机本机运行，也能遥控电脑。 |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 52,746 |  | 2026-10-31 | Rust | 拆解任意软件的工作原理，再照着做出自己的版本。 |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,769 |  | 2026-09-23 | Go | 把手上所有订阅（Claude、ChatGPT、Copilot、GLM、Kimi Code）汇成池子给任意 agent 用，一个用完接下一个。 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 41,715 |  | 2026-10-08 | Go | 自托管的自主渗透测试系统，模型无关，结论要带证据。 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,354 |  | 2026-09-18 | Python | 非自回归的决策引擎：一次前向就给带类型的选项、分数和是否判断，100+ 语言。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 36,279 |  | 2026-09-29 | C# | 离线文件转换器：拖拽换 300+ 格式，图片、PDF、Office、HWP、音视频、电子书、压缩包，不上传、不依赖 Office。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,506 |  | 2026-10-08 | JavaScript | agent 技能：给真实机械和复杂系统画可交互的等距插图，输出 SVG，可加 WebGL 和 3D 效果。 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 30,255 |  | 2026-10-29 | JavaScript | 把「一眼 AI」的界面改成有设计感的界面，技能形式。 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,778 |  | 2026-09-26 | JavaScript | 用代码做片的风格工具箱：99 种现成风格，每种是提示词加一部纯代码生成的样片，不用视频模型。 |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,819 |  | 2026-10-06 | Python | Google Research 的 agent harness，仓库无一句话简介。 |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,059 |  | 2026-10-16 | Python | DeepSeek 官方的规模化推理框架。 |
| 16 | [sculta](https://github.com/wrong-nebula/sculta) | 26,426 |  | 2026-12-02 | Rust | 1.2MB 的纯 Rust 3D 建模引擎，面向 agent，带 CLI 和 MCP server，做无头 Blender 的替代。 |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,505 |  | 2026-10-31 | TypeScript | DeepSeek 关于更自主的 agent 系统的原型。 |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,834 |  | 2026-09-24 | Kotlin | 把 SteamOS 的体验搬到 Android。 |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,508 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器，Windows/Mac/Linux。 |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,002 |  | 2026-10-18 | C | 给 20/30/40 系 GeForce 解锁被限的 AI 算力，作者称 FP16/BF16/TF32 张量吞吐最高翻倍。 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,293 |  | 2026-09-30 | Rust | 纯 Rust 从零写的 PDF 阅读与编辑器。 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,584 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD 应用，桌面、网页，可通过 MCP 自动化。 |
| 23 | [math](https://github.com/openai/math) | 20,750 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无一句话简介。 |
| 24 | [Argus](https://github.com/Ray-lea/Argus) | 19,982 |  | 2026-10-12 | Rust | Rust + GPUI 写的现代 Windows 任务管理器（AGPL-3.0）。 |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19,925 |  | 2026-09-30 | Rust | 纯 Rust 从零写的非线性视频编辑器。 |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,326 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件。 |
| 27 | [rea-video](https://github.com/JuneYaooo/rea-video) | 19,175 |  | 2026-10-29 | Python | 逐镜头逆向任意视频：是拍的、AI 生成的还是代码做的，再给出复刻方法，输出 VIDEO.md。 |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,940 |  | 2026-11-03 |  | Jane Street 的 agent 技能集合。 |
| 29 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 18,142 | 新增 | 2026-10-16 | JavaScript | DeepSeek Harness 的社区维护版工具（MIT）：宿主兼容、状态诊断、提示词管理、更新与本机备份回滚，基于小杨 / YuJunZhiXue 的 dsh-purge。 |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 17,983 | 新增 | 2026-10-16 | TypeScript | 用来学东西的 agent 工作台（AGPL-3.0）：测量理解、规划依赖、逐步教学加变式练习，知识图谱跨会话续进度。 |

## 五、年榜

GitHub 没有官方年榜，这是用 Search API 查的「近 365 天新建、star 最多的 30 个」，按 star 排序，非官方排行。「新增」标记相对上期首次进榜的项目。

| 排名 | 项目 | 星数 | 新增 | 新建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 499,646 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 347,294 |  | 2026-02-03 | Shell | Matt Pocock 自己 .agents 目录里的工程技能集合。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 322,976 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系：技能、本能、记忆、安全和调研优先的开发流程。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 295,157 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness，一切皆插件。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,244 |  | 2026-01-27 |  | 一个 CLAUDE.md，按 Karpathy 对 LLM 写码坑点的观察改进 Claude Code 表现。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 213,247 |  | 2026-06-12 | JavaScript | 让 agent 像最懒的高级工程师那样写码，能删就删。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,484 |  | 2026-03-31 | Rust | 一个由 agent 自行开发维护的 Rust 博物馆展项，无人工介入。 |
| 8 | [orca](https://github.com/stablyai/orca) | 183,318 |  | 2026-03-17 | TypeScript | 用自己的订阅并行跑一支编码 bot 舰队，桌面、手机、远程运行时。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 161,010 |  | 2026-04-03 | Python | 把代码库连同文档、SQL、配置和 PDF 变成可查询的知识图谱，本地 AST 解析，不用向量库。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,059 |  | 2026-03-11 | TypeScript | 让 agent 写的代码可信：评审、QA、危险命令拦截、自带证据的 PR。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140,601 |  | 2026-03-31 |  | 各品牌设计系统整理成的 DESIGN.md 合集。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,345 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导、参考图和浏览器复查，替代千篇一律的 AI 页面。 |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 127,979 |  | 2026-04-09 | Python | 全本地的 ElevenLabs 替代：声音克隆、声音设计、视频配音、听写、转写和有声书，646 种语言。 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,790 |  | 2026-04-04 | Go | 让 agent 少说废话的本地代理和技能，答案变短、工具输出变小，原文可还原。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,789 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包，面向生产级代码。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,952 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,377 |  | 2026-02-24 | Python | 给 agent 装上读全网的眼睛：Twitter、Reddit、YouTube、GitHub、B 站、小红书，一个 CLI，零 API 费。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,269 |  | 2026-04-28 | TypeScript | 本地优先的协作式 AI 设计工作区：动效、原型、网站、应用、仪表盘、演示、图片、视频。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 110,399 |  | 2026-04-15 | JavaScript | 把想法、方案或代码库变成交互图或一页结论的 agent 技能。 |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 104,539 |  | 2026-03-10 | TypeScript | HeyGen 的开源 AI 视频编辑器：剪自己的素材，或用 Claude Code、Codex、免费 Studio 生成和重做视频，写 HTML 渲染 MP4。 |
| 21 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,304 |  | 2026-03-06 | Python | 让 AI agent 在单卡上自动跑 nanochat 训练的研究循环。 |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 100,785 |  | 2026-02-08 | TypeScript | 从任何电脑或手机控制 Claude Code、Codex 等编码 agent。 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,373 |  | 2026-09-24 | JavaScript | DeepSeek Harness 的免登录免费模型插件。 |
| 24 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,435 |  | 2026-05-31 | Python | 自托管的 AI 工作区。 |
| 25 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,425 |  | 2026-03-15 | TypeScript | 把任意代码变成可探索、可搜索、可提问的交互知识图谱，多家编码 agent 通用。 |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,799 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 REST API 和 MCP server。 |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,112 |  | 2026-02-13 | TypeScript | 一个 OpenAI 兼容端点接 516 家供应商、304 个免费模型（README 称每月约 118 亿免费 token），带路由、配额回退、缓存和 token 压缩。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,903 |  | 2026-01-22 | Rust | 单二进制 CLI 代理，常见开发命令的 token 消耗降 60–90%。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,575 |  | 2026-04-04 | JavaScript | 开源求职 agent：扫岗位、按简历打 1–5 分、定制 ATS 简历和求职信、面试准备和投递追踪，提交由你按。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,756 |  | 2026-03-29 | Python | 用自然语言提示产出完整视频的开源 agent 化视频生产系统，覆盖脚本、动画、配音、剪辑到渲染。 |
