# GitHub 项目雷达（2026-12-11）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为今日抓取快照。「新增」标记相对上期报告（12-10）首次进榜的项目。本期核实了 22 个仓库，未发现新骗术模式；自称「TradingView 血统」的 jastxmarket 仍只有 2 fork、营销话术为主，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,553 | 新增 | 竞品营销拆解工具（MIT）：给它一个网站或 App 链接，它去扒广告库、追踪像素、SEO 页面模板、社媒和创始人动态等公开证据，写出一份每条都有出处、查不到的列为 unknown 的营销打法报告；有 CLI、MCP server 和本地网页界面，跑在你已有的 Claude Code 或 Codex 订阅上。 | 终端跑 `npx reverse-engineer-marketing <竞品链接>`，等它收集完读报告，按证据仿照对方的 winning ads 和 SEO 模板。变现：给跨境卖家和独立站主做竞品营销拆解，一份报告报 500–2000 元或按月订阅。注意 README 内嵌作者自家 UGC 素材库（9 美元/条起）的推广，工具本身免费。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,029 | 新增 | 32 个营销技能包（MIT，免费）：市场研究、定位、文案、落地页、SEO、AI 搜索、广告、邮件、内容，外加一个本地商家深度包；作者 @boringmarketer 是营销出身，技能来自真实投放，全部不依赖付费工具。 | 任意 agent 里跑 `npx skills add boringmarketer/boring-marketing-skills`，Claude Code 也可 `/plugin marketplace add boringmarketer/boring-marketing-skills`；装完输入 `/start-here` 加商家名，它读网站和评价写出品牌文件并指路下一个技能，首跑约 3 分钟。变现：给本地商家做营销代理，用本地商家包批量做 SEO、评价管理和落地页，按月收服务费。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 684 | 新增 | 自托管 SEO 和 AI 可见性平台（AGPL-3.0）：在自己 Cloudflare 账号上部署（Workers + D1/KV/R2），用自己的模型 key，查 Google 排名和 ChatGPT、Gemini、AI Overviews、Perplexity 四家 AI 回答里怎么提你，带 MCP server，官方托管版在 search.caldrin.co。 | 按 docs/SELF_HOSTING.md 部署到自己的 Cloudflare，配搜索和模型 key，加一个站点开始追踪。变现：给客户网站做「AI 搜索可见性」月度监测服务，替代按人头收费的 SEO 工具订阅。注意 AGPL：改过代码对外提供服务须开源。 |
| [contentskills](https://github.com/blotato/contentskills) | 651 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库、口播配音和排期发布技能，全程本地运行、素材不上传。在榜 3 期。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg。变现：给本地商家按条做短视频，50–100 元/条起；或白标部署给代理公司按月收费，MIT 允许商用。 |
| [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 37,396 | 新增 | 装进 Claude Code 的漏洞挖掘技能包（MIT）：85 个技能、16 个斜杠命令、681 个公开披露报告的漏洞模式，覆盖 24 类核心漏洞和企业身份、基础设施攻击矩阵，带 Burp MCP 集成；定位是授权红队和 bug bounty 场景。 | 把技能包装进 Claude Code，只在授权范围（HackerOne/Bugcrowd 项目、DVWA、OWASP Juice Shop 等练习靶场）里跑。变现：挖到的漏洞按严重级别换赏金，各平台从几十到上万美元不等。注意：仅限授权测试，README 带第三方赞助商徽章。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,054 | 新增 | 量化交易数学教学仓库（MIT）：10 个级别、50 个公式，每个配一句人话解释、适用场景和可运行的 Python 实现（README 徽章标 152 个函数、226 项测试通过，只依赖 numpy 和 scipy），附量化面试题。新建两天冲到 3 千星。 | clone 后用 pytest 跑一遍测试确认环境，按级别从估值、期权定价学到组合优化；求职向：把面试题模块过一遍再配自己的小回测。定位是学习材料，不是可实盘的交易系统。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 615 | 新增 | 本地部署的美股期权交易终端（PolyForm Noncommercial，禁商用）：持仓和希腊字母、盈亏与风险、离场提醒、模拟交易、选股器、四源财经新闻、SEC 文件和交易日志，一个界面收齐；接 tastytrade、Alpaca、Public 或任意券商 CSV，中英双语，上了 PyPI。 | `pip install zeus-options-terminal`（Python 3.10+）或 clone 跑文档里的快速启动，先接 CSV 或模拟交易熟悉界面，再决定是否挂真实账户；文档在仓库 docs/ 下有用户手册。个人自用没问题，商用需另获授权。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 550 |  | 按新闻实际发布时间回放市场的美股回测工具，能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的历史市场数据。在榜 3 期。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。部分新闻需另行授权。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [hermes-agent](https://github.com/NousResearch/hermes-agent) | 270,320 | 新增 | Nous Research 出品的自改进 agent（README 标 MIT）：内置学习循环——从使用经验里沉淀技能、用的时候改进技能、提醒自己持久化知识、能搜自己过去的对话，跨会话建立对你的理解；官方称可跑在 5 美元档 VPS 到 GPU 集群上。 | 按 hermes-agent.nousresearch.com 文档安装，接自己的模型；日常任务交它跑，让它把重复劳动固化成技能，下次自动复用。适合当长期个人 agent 养。本项目体量大、迭代快，只看过 README，上手前先在小任务里试。 |
| [nod](https://github.com/n8n-io/nod) | 7,357 | 新增 | n8n 出品的开源个人 agent（Apache-2.0），带一台自己的电脑：它在真实网站上追发票、准备会议简报、取消试用订阅，动手前先问你；跑在你自己的机器上，模型自选。 | 从 nod.n8n.io 下载桌面端（macOS 14+ 或 Windows），选模型登录，把「帮我追这批发票」一类任务交给它，每步操作在界面上批准；文档在 nod.n8n.io/docs。适合把琐碎网络事务外包出去。 |
| [PiBot](https://github.com/w01fb0ss/PiBot) | 950 | 新增 | 本地优先的 AI agent 团队桌面应用（Apache-2.0，基于 pi 内核）：一群 Bot 在你自己电脑上规划并执行任务，命令跑沙箱、所有工具调用过同一策略引擎、每个改动列出待审，Android 端端到端加密连回来让你在手机上批准；Claude Code、Codex 等可以作为 Bot 进群聊，无遥测。 | 从 GitHub Releases 下载桌面端（macOS/Windows/Linux），接入你已登录的编码 agent，建群发任务，风险步骤会停下来等你点确认，手机装 Android 端后随处批准。适合想要多 agent 干活但每步可控的人。 |
| [gpui](https://github.com/zed-industries/gpui) | 4,687 | 新增 | Zed 编辑器团队开源的 Rust GPU 加速 UI 框架（Apache-2.0），立即模式加保留模式混合：直接调各平台图形 API（Metal、DirectX、wgpu、WASM），布局写法像 Tailwind，状态更新像 React 但没有虚拟 DOM；Zed 和 Delta 在生产环境用着它。 | `cargo add gpui` 起步，教程在 gpui.rs；macOS、Windows、Linux 原生跑，浏览器走 WASM。注意 pre-1.0，API 随 Zed 演进会有破坏性变更。适合用 Rust 写桌面应用的团队。 |
| [blender-skills](https://github.com/arjun988/blender-skills) | 6,705 | 新增 | 95 个专业 Blender 技能包（MIT）：把 Cursor、Claude Code、Kiro、Codex 变成技术美术团队，配 Blender MCP 执行，从 blockout 到引擎导出的生产管线。README 说明 Marketplace 上架审核中，目前从 GitHub 直接装。 | `git clone` 后把 `.claude/skills/` 拷进项目技能目录（Cursor、Kiro 各有对应命令），装好 Blender MCP 后对 agent 说建模任务即可。适合独立游戏和小团队把 3D 资产管线交给 agent。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [LangBot](https://github.com/langbot-app/LangBot) | 22,016 |  | +832 | 工程 | 多平台 IM 机器人开发平台，接 Discord、Slack、微信、飞书、钉钉、QQ 等，编排 agent、知识库与插件。在榜 2 期。 |
| 2 | [magnitude](https://github.com/magnitudedev/magnitude) | 16,659 |  | +1,741 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎，普通电脑也能跑大参数模型。在榜 4 期。 |
| 3 | [context-mode](https://github.com/mksglu/context-mode) | 35,920 |  | +438 | 工程 | 把编码 agent 的工具输出挡在上下文窗口外的本地插件，官方基准称 99% 字节节省。在榜 2 期。 |
| 4 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,382 | 新增 | +6 | 工程 | Salesforce 官方的 agent 技能库：Lightning、Flow、Apex、SOQL、LWC 等开发技能与插件，兼容各家 AI 工具。 |
| 5 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 270,320 | 新增 | +384 | 工程 | Nous Research 的自改进 agent 运行时，从经验里沉淀技能。 |
| 6 | [hindsight](https://github.com/hindsightai/hindsight) | 69,768 |  | +2,235 | 工程 | 让 agent 长期学习的记忆系统，附论文与基准。在榜 2 期。 |
| 7 | [ai-money-maker-handbook](https://github.com/XiaomingX/ai-money-maker-handbook) | 11,235 |  | +1,184 | 副业 | AI 副业赚钱方法合集清单，中英双语；内容为方法论汇总，不是可运行软件。在榜 2 期。 |
| 8 | [gpui](https://github.com/zed-industries/gpui) | 4,687 | 新增 | +948 | 工程 | Zed 团队开源的 Rust GPU 加速 UI 框架。 |
| 9 | [worldmonitor](https://github.com/koala73/worldmonitor) | 92,380 | 新增 | +239 | 工程 | 开源全球实时情报仪表盘，带 REST API 和 MCP server，聚合地缘政治、冲突、航运、市场数据。 |
| 10 | [minimax-code](https://github.com/MiniMax-AI/minimax-code) | 3,059 | 新增 | +201 | 工程 | MiniMax 开源的编码 agent 运行时：终端 TUI、无头 CLI、SDK 和多工作流协调器，附技术报告。 |
| 11 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,448 |  | +238 | 工程 | 分布式搜索与分析引擎。 |
| 12 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 7,507 |  | +1,102 | 工程 | 桌面端一体化本地 AI 工作室：聊天、图像与视频生成加编码 agent，免 Docker 免终端。在榜 2 期。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。期数表示本地累计多少次采样见到该项目上周榜。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [openui](https://github.com/thesysdev/openui) | 22,484 |  | +5,893 | 设计 | 生成式 UI 开放标准，对话界面直接出结果组件。在榜 8 期。 |
| 2 | [magnitude](https://github.com/magnitudedev/magnitude) | 16,659 |  | +6,347 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。在榜 4 期。 |
| 3 | [basalt](https://github.com/jesdga95/basalt) | 5,713 |  | +2,859 | 工程 | 针对 NVIDIA Blackwell 显卡优化的本地推理引擎。在榜 7 期。 |
| 4 | [openworker](https://github.com/andrewyng/openworker) | 22,940 |  | +2,909 | 工程 | 吴恩达团队的开源工作 agent，在指定权限下处理本地与桌面任务。在榜 4 期。 |
| 5 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,767 |  | +6,790 | 设计 | 把品牌设计系统整理成 DESIGN.md 合集，丢进项目让 agent 生成匹配界面。在榜 9 期。 |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 59,928 |  | +9,398 | 工程 | 消费级硬件上一键跑大模型的推理引擎，支持 Intel、AMD、Nvidia、Apple 全家。 |
| 7 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,326 |  | +1,566 | 工程 | Bitcoin Core 节点软件的开发仓库。在榜 6 期。 |
| 8 | [orca](https://github.com/stablyai/orca) | 173,327 |  | +18,651 | 工程 | 用自己的编码助手订阅并行跑一支 bot 舰队，桌面、手机、远程运行时都有。在榜 9 期。 |
| 9 | [omlx](https://github.com/jundot/omlx) | 25,398 |  | +1,179 | 工程 | Apple Silicon 推理服务器，连续批处理加 SSD 缓存，macOS 菜单栏管理。在榜 4 期。 |
| 10 | [infisical](https://github.com/Infisical/infisical) | 33,672 |  | +2,610 | 工程 | 开源密钥、证书和访问权限管理平台。在榜 4 期。 |
| 11 | [laravel/rust](https://github.com/laravel/rust) | 3,140 | 新增 | +945 | 工程 | Laravel 全栈框架的 Rust 版应用骨架仓库：路由、ORM、队列、任务调度等开箱即用。 |
| 12 | [laravel/rust-framework](https://github.com/laravel/rust-framework) | 1,244 | 新增 | +349 | 工程 | Laravel Rust 版的框架核心实现仓库。 |
| 13 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,326 |  | +1,372 | 副业 | 可自托管的 WhatsApp 客户管理模板：共享收件箱、销售管道、群发和无代码自动化，fork 后贴牌即可交付。 |
| 14 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 10,685 | 新增 | +3,337 | 工程 | 面向红队评估的自主攻击 agent。安全研究项目，此处仅记录排行。 |
| 15 | [plugins](https://github.com/cursor/plugins) | 23,125 |  | +1,756 | 工程 | Cursor 插件规范与官方插件仓库。在榜 9 期。 |
| 16 | [unsloth](https://github.com/unslothai/unsloth) | 83,205 | 新增 | +2,496 | 工程 | 本地图形界面运行和训练 LLM 与图像模型，支持 GGUF、MLX 等格式。 |
| 17 | [archify](https://github.com/tt-a1i/archify) | 107,520 |  | +4,584 | 设计 | 把想法、计划或代码库转成可交互图解的 agent 技能，10 种图型。 |
| 18 | [mcp-server-guide](https://github.com/figma/mcp-server-guide) | 2,575 |  | +304 | 工程 | Figma 官方的 MCP 服务器使用指南。 |
| 19 | [LangBot](https://github.com/langbot-app/LangBot) | 22,016 | 新增 | +1,916 | 工程 | 多平台 IM 机器人开发平台。 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序，不是按季内新增星数排序。各来源独立抓取，同一项目星数可能略有差别。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,910 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；本报告未核验服务授权或额度。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,030 |  | 2026-09-30 | 设计 | 用 Rust 编写的照片编辑器，可直接修图。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,218 |  | 2026-10-17 | 工程 | 通过 Wi-Fi 整理 Android TV 预装应用和主屏。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 59,928 |  | 2026-09-24 | 工程 | 消费级硬件上一键跑大模型的推理引擎。 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 51,484 |  | 2026-10-31 | 工程 | 帮开发者理解软件如何工作，并尝试编写自己的实现。 |
| 6 | [magpie](https://github.com/yetone/magpie) | 47,673 |  | 2026-09-23 | 工程 | 将已有的多个模型订阅接到同一个调用入口，额度用完自动切换。 |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 44,669 |  | 2026-10-25 | 工程 | 在手机上使用 DeepSeek Harness 或连接电脑上的会话。 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 36,814 |  | 2026-10-08 | 工程 | 面向安全评估的自主渗透测试系统。此处仅记录排行。 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,298 |  | 2026-09-18 | 工程 | 把文本判断转成选项、分数或是非值，单次前向完成。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,397 |  | 2026-09-29 | 工程 | 拖入文件即可在本机转换 300 多种格式，不用上传。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,136 |  | 2026-10-08 | 设计 | 把机器或复杂系统画成可交互的等距示意图。 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 28,810 |  | 2026-10-29 | 设计 | 把 AI 生成的千篇一律界面改成有设计感的样式。 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 28,008 |  | 2026-09-26 | 设计 | 用风格提示和样片指导编码助手制作短片，99 种现成风格。 |
| 14 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,978 |  | 2026-10-16 | 工程 | DeepSeek 大规模部署的推理框架。 |
| 15 | [harness2](https://github.com/google-research/harness2) | 27,945 |  | 2026-10-06 | 工程 | Google Research 的助手运行时研究项目，暂无描述。 |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,625 |  | 2026-09-13 | 工程 | 让助手参与软件设计并评审方案的插件。 |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,396 |  | 2026-10-31 | 工程 | DeepSeek 面向更自主 agent 的原型系统。 |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,000 |  | 2026-09-16 | 工程 | 主打速度和成本的网页 agent。 |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,281 |  | 2026-09-24 | 设计 | 在 Android 设备上提供类似 SteamOS 的游戏界面。 |
| 20 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,307 |  | 2026-10-29 | 工程 | 纯 Rust 从零写的下载管理器，三平台可用。 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,891 |  | 2026-09-30 | 工程 | 读取和编辑 PDF 文件的 Rust 应用。 |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,877 |  | 2026-10-18 | 工程 | 为部分 GeForce 显卡调整张量运算限制的底层工具；未实测性能。 |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,920 |  | 2026-10-07 | 工程 | 纯 Rust 编写的参数化三维 CAD 应用，支持桌面、网页和 MCP 自动化。 |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,750 |  | 2026-09-30 | 设计 | 纯 Rust 编写的非线性视频编辑器。 |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,187 |  | 2026-10-07 | 工程 | 纯 Rust 编写的文字处理软件。 |
| 26 | [math](https://github.com/openai/math) | 19,133 |  | 2026-10-06 | 工程 | OpenAI 的数学相关公开仓库，暂无描述。 |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,131 |  | 2026-09-16 | 设计 | macOS 上的图像编辑应用，定位为 Photoshop 替代品。 |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,231 |  | 2026-11-03 | 工程 | Jane Street 公开的助手技能集。 |
| 29 | [rea-video](https://github.com/JuneYaooo/rea-video) | 17,849 |  | 2026-10-29 | 设计 | 逐镜头拆解任意视频是拍摄、AI 生成还是代码制作，按 VIDEO.md 格式输出复刻方法。 |
| 30 | [sculta](https://github.com/wrong-nebula/sculta) | 17,592 | 新增 | 2026-12-02 | 工程 | 1.2 MB 纯 Rust 的 3D 建模引擎，给 AI agent 当无头 Blender 的独立替代，带 B-rep 建模、CLI 和 MCP server。 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序，不是按年内新增星数排序。「新增」标记相对上期首次进入该榜的项目。本期名单与上期相同，无新增。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 495,858 |  | 2026-04-14 | 工程 | 从应用行为到原生二进制的逆向分析工具。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 344,513 |  | 2026-02-03 | 工程 | 把日常软件工程任务打包成可复用的编码助手技能。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 320,933 |  | 2026-01-18 | 工程 | 为编码助手配置习惯、记忆与检查机制，避免每个项目重复设置。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 293,223 |  | 2026-08-13 | 工程 | DeepSeek 的助手运行时，通过插件组装能力。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,958 |  | 2026-01-27 | 工程 | 一份 CLAUDE.md，把常见编码误区转成助手指令。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 208,596 |  | 2026-06-12 | 工程 | 让编码助手找最小可用改动、少写不必要的代码。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,628 |  | 2026-03-31 | 工程 | Rust 编写的命令行助手运行时公开实现。 |
| 8 | [orca](https://github.com/stablyai/orca) | 173,327 |  | 2026-03-17 | 工程 | 管理多个编码助手的工作区，查看与评审各自的产出。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 159,570 |  | 2026-04-03 | 工程 | 把代码、文档和数据库模式转成可查询的知识图谱。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,445 |  | 2026-03-11 | 工程 | 给编码助手的交付流程加上评审、QA 和变更证据。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,767 |  | 2026-03-31 | 设计 | 把品牌设计系统整理成项目可参考的 DESIGN.md 集合。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,041 |  | 2026-02-19 | 设计 | 用参考图和浏览器检查引导助手的网页设计决策。 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,070 |  | 2026-04-04 | 工程 | 缩短助手回复和工具输出，同时保留原文可恢复。 |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 125,724 |  | 2026-04-09 | 工程 | 本机运行的开源语音工作台：声音克隆、音色设计、视频配音、听写、转写和有声书制作，支持 646 种语言；AGPL-3.0。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,031 |  | 2026-02-15 | 工程 | 把软件开发实践打包成可复用的编码助手技能。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,970 |  | 2026-03-02 | 工程 | 管理多个助手及其工作分配的应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,426 |  | 2026-02-24 | 工程 | 给助手一套跨平台读取和搜索公开内容的连接器。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,866 |  | 2026-04-28 | 设计 | 本地优先的协作设计工作区，覆盖原型、网页和演示。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 107,520 |  | 2026-04-15 | 设计 | 把想法、计划或代码库转成交互式图解，用于讲解设计。 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,909 |  | 2026-03-06 | 工程 | 用助手在单 GPU 上自动跑 nanochat 训练实验。 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 98,430 |  | 2026-03-10 | 设计 | 用 HTML 组织素材并渲染成 MP4 的视频编辑方式。 |
| 22 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,910 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；服务条款与额度未核验。 |
| 23 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,286 |  | 2026-05-31 | 工程 | 自托管的 AI 工作区，集中放入常用工具。 |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,126 |  | 2026-03-15 | 工程 | 把代码关系转成可探索、可提问的交互式知识图谱。 |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 96,040 |  | 2026-02-08 | 工程 | 从手机或另一台电脑监控和控制编码助手会话。 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,438 |  | 2026-02-13 | 工程 | 经一个 OpenAI 兼容端点路由模型请求，按额度切换供应商。 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 92,381 |  | 2026-01-08 | 工程 | 把全球实时事件汇成一个仪表盘，并提供 API 供应用调用。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,449 |  | 2026-01-22 | 工程 | 压缩常见开发命令输出，让助手读更少的文本。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,847 |  | 2026-04-04 | 求职 | 投递前把职位与简历逐条比对打分，再定制投递材料。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,895 |  | 2026-03-29 | 设计 | 让助手组织素材和制作步骤，形成完整视频项目。 |
