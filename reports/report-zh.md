# GitHub 项目雷达（2026-12-09）

[English edition](report.md)。本期大换血：合并去重后新增 17 个项目，日榜 21 个里 13 个是新面孔。其中 11 个是 Node、Prettier、Elasticsearch、Prometheus 这类成名多年的基础设施，单日增量只有十几到几十星，出现在日榜上并不常见，本报告照登 GitHub 原序，但不据此推荐。真正的新变量是 Meta 首次开源的内部设计系统 Astryx（周增 20,739 星，已核实），进了本期推荐。年榜新进 VoiceStudio（本机语音工作台，124,750 星）。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为抓取快照。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 563 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库（主题、特效、转场、音效）、口播配音和排期发布技能，全程本地运行、素材不上传。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg，完整版约 2.5GB（lite 约 1GB）。变现：给本地商家按条做抖音/Reels 短视频，试报 50–100 元/条含一次修改；或按 README 说的白标部署给代理公司按月收费，MIT 许可证允许商用。 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,517 |  | 命令行工具加 MCP 服务：粘贴一个公司链接，自动收集它的广告库投放、埋点像素、SEO 和 sitemap、Wayback 上的定位演变、应用商店与 HN 记录，输出每条结论带证据链接的竞品营销报告。 | `npx reverse-engineer-marketing demo` 零配置看示例；`npx reverse-engineer-marketing linear.app` 不用 key 跑基础版，报告落在 `rem-reports/` 目录。变现：给中小公司出竞品打法拆解报告，试报 500–800 元/份；广告库等深度数据要 ScrapeCreators key（每次约 25–50 credits）。注意 README 夹带作者自家 UGC 服务广告（5 美元/条起），工具本身与该服务无关。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 547 |  | A股量化投研教程手册（不是交易软件）：8 大模块 31 讲，覆盖 PIT 数据治理、因子评估、机器学习、Barra 风险模型到组合优化，配 31 个可运行的 Python 脚本和全套离线测试；README 明确声明合成数据只验证工程逻辑、不代表真实收益。 | clone 后按讲次跑脚本（Python 3.11+，uv 管理依赖），每讲自带离线单元测试。学习路径：先跑通因子评估和组合优化两讲，再换成自己的数据；想接实盘需自行对接合规行情柜台与交易接口。 |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 76,917 |  | 把自选股的行情、新闻和公告汇成每日观察报告，省去逐个网站查消息。 | 在 GitHub Actions 中配置 `STOCK_LIST`、模型和通知渠道。先选三只熟悉的股票，核对报告中的价格、公告日期和原文，再决定是否保留推送。免费数据源可能限流。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 546 |  | 按新闻实际发布时间回放市场的美股回测工具，能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的历史市场数据。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。部分新闻需另行授权。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [astryx](https://github.com/meta/astryx) | 35,593 | 新增 | Meta 开源的内部设计系统（Beta）：在 Meta 内部用了八年、支撑 13,000 多个应用，现提供 150 多个无障碍组件、品牌级主题、暗色模式和 CLI；样式用 StyleX 编写但对使用者不可见，可用 Tailwind 或纯 CSS 覆盖；API、文档和 CLI 按「人和 AI 助手用同一套工具」设计。MIT。 | `npm install @astryxdesign/core`（需 React 19+），文档和 Storybook 在 astryx.atmeta.com，Sandbox 页面可直接试用；做新界面时把同一份文档喂给 agent 生成页面。注意项目处于 Beta，API 可能变动。 |
| [icm-architect](https://github.com/RinDig/icm-architect) | 10,118 |  | 把流程、想法或问题整理成「文件夹即 agent 架构」的技能（ICM 方法论，配套 arXiv 论文）：编号文件夹管顺序、markdown 文件管状态、AGENTS.md 做入口，一个 agent 按需读文件完成原本要多 agent 框架的活；建完用无记忆 walk test 验证。MIT。 | 把 `icm-architect/` 文件夹放进 `~/.claude/skills/` 或 `~/.agents/skills/`，对 agent 说「ICM this」即可；已有目录用 restructure 模式先审计分类再提迁移方案。 |
| [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | Rust 推理引擎：把开源模型摊到 GPU、内存和 SSD 上分层运行，让普通 Mac 和 PC 不换显卡也能跑大参数模型；支持 Apple Silicon、NVIDIA、AMD、Intel 或纯 CPU，一键接入你已有的 agent（Pi、OpenCode、Codex 等）。 | 官网下载安装包（macOS/Windows/Linux 全平台都有），服务器场景用 `curl -fsSL https://magnitude.dev/install.sh \| sh` 只装 CLI；装完在本机起模型服务给编码 agent 当后端，省掉云 GPU 租金。 |
| [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,826 |  | 把任意网站变成命令行接口的浏览器自动化工具（Apache-2.0）：复用你已登录的 Chrome，内置 170 多个站点适配器（B站、知乎、小红书、Reddit 等），命令默认输出 JSON 供 agent 消费；也可装 opencli-browser 技能让 Claude Code 操作任何页面，零 cookie 导出、无内置 LLM 开销。 | `npm install -g @jackwener/opencli` 并装 Chrome 扩展，用 `opencli browser open <url> --session research` 试一个站点；把自己重复的网页操作（取自己账号的数据、定时发内容）写成适配器固化成命令。注意 README 顶部有赞助商 NiuProxy 广告位，工具本身免费。 |
| [archify](https://github.com/tt-a1i/archify) | 106,371 |  | 把想法、计划或代码库变成可交互图解的 agent 技能：10 种图型、4 种单页答案样式、架构诊断、1080p 故事视频和 PR 走查；项目开源免费（Apache-2.0），第三方托管的在线付费服务与项目本身分开运营。 | 对 agent 说「用 archify 把 X 画成图」，或按 README 装进 Claude Code、Codex、Cursor；接手老系统时用 Architecture Diagnosis 出现状图，向同事讲方案时用 PR walkthrough。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 62,309 |  | +398 | 工程 | 让编码助手通过 Chrome DevTools 查看浏览器里实际发生了什么。 |
| 2 | [helm](https://github.com/helm/helm) | 30,753 | 新增 | +23 | 工程 | Kubernetes 包管理器，用 Chart 打包、分享和发布应用。 |
| 3 | [icm-architect](https://github.com/RinDig/icm-architect) | 10,118 |  | +1,709 | 工程 | 把工作流程整理成助手可使用的文件夹结构，也能重整已有目录。 |
| 4 | [ruflo](https://github.com/ruvnet/ruflo) | 83,456 | 新增 | +129 | 工程 | 多 agent 编排框架，支持集群协作、自主工作流和对话式 AI 系统，兼容 Claude Code、Codex 等。 |
| 5 | [prettier](https://github.com/prettier/prettier) | 52,713 | 新增 | +19 | 工程 | 意见化的代码格式化工具，统一团队代码风格。 |
| 6 | [flux2](https://github.com/fluxcd/flux2) | 8,721 | 新增 | +13 | 工程 | Kubernetes 上的 GitOps 持续交付方案。 |
| 7 | [ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 82,475 | 新增 | +219 | 工程 | AI 工程教程仓库：从基础概念讲到构建和上线。 |
| 8 | [OpenUI](https://github.com/thesysdev/openui) | 21,635 |  | +1,187 | 设计 | 将模型的流式回答显示为应用预定义的界面组件。 |
| 9 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,118 | 新增 | +18 | 工程 | 分布式搜索与分析引擎。 |
| 10 | [node](https://github.com/nodejs/node) | 123,759 | 新增 | +45 | 工程 | Node.js JavaScript 运行时的开发仓库。 |
| 11 | [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | +1,409 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。 |
| 12 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 9,259 |  | +714 | 工程 | 面向红队评估的安全研究项目。此处仅记录排行。 |
| 13 | [Unsloth](https://github.com/unslothai/unsloth) | 82,583 |  | +465 | 工程 | 用本地图形界面运行或训练语言模型和图像模型。 |
| 14 | [rancher](https://github.com/rancher/rancher) | 26,233 | 新增 | +14 | 工程 | 容器管理平台。 |
| 15 | [harbor](https://github.com/goharbor/harbor) | 30,056 | 新增 | +24 | 工程 | CNCF 毕业的容器镜像仓库，带访问策略、漏洞扫描和签名。 |
| 16 | [meshoptimizer](https://github.com/zeux/meshoptimizer) | 9,332 | 新增 | +27 | 工程 | 网格优化库，让三维网格更小、渲染更快。 |
| 17 | [basalt](https://github.com/jesdga95/basalt) | 4,647 |  | +618 | 工程 | 针对 NVIDIA Blackwell 显卡优化的本地推理引擎。 |
| 18 | [prometheus](https://github.com/prometheus/prometheus) | 68,425 | 新增 | +43 | 工程 | 监控系统与时序数据库。 |
| 19 | [loki](https://github.com/grafana/loki) | 29,549 | 新增 | +29 | 工程 | 日志聚合系统，定位类似「Prometheus，但用于日志」。 |
| 20 | [OpenCLI](https://github.com/jackwener/OpenCLI) | 32,826 |  | +575 | 工程 | 把网站变成命令行接口，并驱动已登录的 Chrome 供 agent 自动化。 |
| 21 | [openworker](https://github.com/andrewyng/openworker) | 22,236 | 新增 | +247 | 工程 | 在指定权限下整理本地文件、处理桌面任务的助手。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量。期数表示本地累计多少次采样见到该项目上周榜，不是连续周数。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,616 |  | +7,273 | 设计 | 把品牌设计系统整理成 DESIGN.md，供制作界面时参考。在榜 6 期。 |
| 2 | [formal-math](https://github.com/anthropics/formal-math) | 2,327 |  | +804 | 工程 | 一组可按项目核验的 Lean 4 数学证明，不是通用解题器。在榜 6 期。 |
| 3 | [heretic](https://github.com/p-e-w/heretic) | 46,455 |  | +1,942 | 工程 | 无需再训练即可研究语言模型回答行为变化的工具。在榜 6 期。 |
| 4 | [basalt](https://github.com/jesdga95/basalt) | 4,647 |  | +1,879 | 工程 | 针对 NVIDIA Blackwell 显卡优化的本地推理引擎。在榜 4 期。 |
| 5 | [Orca](https://github.com/stablyai/orca) | 166,898 |  | +17,137 | 工程 | 用自己的编码助手并行处理任务，在工作区中查看结果、介入或评审。在榜 6 期。 |
| 6 | [openworker](https://github.com/andrewyng/openworker) | 22,236 | 新增 | +2,300 | 工程 | 在指定权限下整理本地文件、处理桌面任务的助手。 |
| 7 | [magnitude](https://github.com/magnitudedev/magnitude) | 13,292 |  | +3,172 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。 |
| 8 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,231 |  | +1,486 | 工程 | Bitcoin Core 节点软件的开发仓库。 |
| 9 | [oMLX](https://github.com/jundot/omlx) | 25,177 | 新增 | +1,007 | 工程 | 用 Apple Silicon 设备提供模型推理服务，用批处理和 SSD 缓存处理请求。 |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 82,451 |  | +3,692 | 工程 | 跨多个平台整理近期公开讨论，生成可回查来源的调研摘要。累计在榜 68 期。 |
| 11 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 12,809 |  | +2,514 | 工程 | 跨平台远程桌面软件，也可通过浏览器访问自己的电脑。在榜 6 期。 |
| 12 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 23,404 |  | +3,360 | 设计 | 把长视频剪成带字幕的短片，供作者挑选、发布。在榜 6 期。 |
| 13 | [plugins](https://github.com/cursor/plugins) | 22,580 |  | +1,782 | 工程 | Cursor 插件规范与示例，供开发者打包编辑器扩展。在榜 6 期。 |
| 14 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 80,844 |  | +3,943 | 设计 | 把说明材料做成可单独打开的 HTML 和 SVG 图解。在榜 6 期。 |
| 15 | [Infisical](https://github.com/Infisical/infisical) | 33,400 | 新增 | +2,408 | 工程 | 集中管理应用密钥、证书和访问权限，避免各服务各存一份凭据。 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序，不是按季内新增星数排序。各来源独立抓取，同一项目星数可能略有差别。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,129 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；本报告未核验服务授权或额度。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,748 |  | 2026-09-30 | 设计 | 用 Rust 编写的照片编辑器，可直接修图。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63,945 |  | 2026-10-17 | 工程 | 通过 Wi-Fi 整理 Android TV 预装应用和主屏。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 57,925 |  | 2026-09-24 | 工程 | 把个人电脑变成可供聊天或编码工具调用的本地模型服务。 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 50,628 |  | 2026-10-31 | 工程 | 帮开发者理解软件如何工作，并尝试编写自己的实现。 |
| 6 | [magpie](https://github.com/yetone/magpie) | 46,993 |  | 2026-09-23 | 工程 | 将已有的多个模型订阅接到同一个调用入口。 |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 41,006 |  | 2026-10-25 | 工程 | 在手机上使用 DeepSeek Harness 或连接电脑上的会话。 |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,257 |  | 2026-09-18 | 工程 | 把文本判断转成选项、分数或是非值，而不是生成一段自由文本。 |
| 9 | [ARTEX](https://github.com/BaaRai/ARTEX) | 34,955 |  | 2026-10-08 | 工程 | 面向安全评估的研究平台。此处仅记录排行。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 34,856 |  | 2026-09-29 | 工程 | 拖入文件即可在本机转换格式，不用上传到转换网站。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30,894 |  | 2026-10-08 | 设计 | 把机器或复杂系统画成可交互的等距示意图。 |
| 12 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,924 |  | 2026-10-16 | 工程 | 为大规模部署 DeepSeek 模型提供推理框架。 |
| 13 | [unslop](https://github.com/heydamir/unslop) | 27,841 |  | 2026-10-29 | 设计 | 针对已生成的界面做视觉修改，减少千篇一律的布局。 |
| 14 | [harness2](https://github.com/google-research/harness2) | 27,531 |  | 2026-10-06 | 工程 | 不改模型权重，通过任务反馈调整助手的提示、工具与执行方式。 |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 27,182 |  | 2026-09-26 | 设计 | 用风格提示和样片指导编码助手制作短片。 |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,225 |  | 2026-09-13 | 工程 | 让助手参与软件设计并评审方案的插件。 |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,329 |  | 2026-10-31 | 工程 | 用于研究助手如何自主完成多步任务的原型系统。 |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,915 |  | 2026-09-16 | 工程 | 让助手操作网页、处理浏览器任务。 |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,000 |  | 2026-09-24 | 设计 | 在 Android 设备上提供类似 SteamOS 的游戏界面。 |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,784 |  | 2026-09-30 | 工程 | 读取和编辑 PDF 文件的 Rust 应用。 |
| 21 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 22,563 |  | 2026-10-29 | 工程 | 在 Windows、macOS 和 Linux 上管理文件下载。 |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,252 |  | 2026-10-18 | 工程 | 为部分 GeForce 显卡调整张量运算限制的底层工具；未实测性能。 |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,603 |  | 2026-10-07 | 工程 | 纯 Rust 编写的参数化三维 CAD 应用，支持桌面、网页和 MCP 自动化。 |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,689 |  | 2026-09-30 | 设计 | 纯 Rust 编写的非线性视频编辑器。 |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,121 |  | 2026-10-07 | 工程 | 纯 Rust 编写的文字处理软件。 |
| 26 | [math](https://github.com/openai/math) | 19,097 |  | 2026-10-06 | 工程 | OpenAI 的数学相关公开仓库，暂无描述。 |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,093 |  | 2026-09-16 | 设计 | macOS 上的图像编辑应用，定位为 Photoshop 替代品。 |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 17,842 |  | 2026-11-03 | 工程 | Jane Street 公开的助手技能集，按任务拆分使用。 |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,466 |  | 2026-10-13 | 工程 | 探索 Switch 游戏在苹果设备上原生运行的兼容项目。 |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17,387 |  | 2026-09-27 | 设计 | 把生成的视频与对应提示词配对，供创作者对照学习。 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序，不是按年内新增星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 493,802 |  | 2026-04-14 | 工程 | 从应用行为到原生二进制的逆向分析工具。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 342,970 |  | 2026-02-03 | 工程 | 把日常软件工程任务打包成可复用的编码助手技能。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 319,614 |  | 2026-01-18 | 工程 | 为编码助手配置习惯、记忆与检查机制，避免每个项目重复设置。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 292,412 |  | 2026-08-13 | 工程 | DeepSeek 的助手运行时，通过插件组装能力。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,509 |  | 2026-01-27 | 工程 | 一份 CLAUDE.md，把常见编码误区转成助手指令。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 207,340 |  | 2026-06-12 | 工程 | 让编码助手找最小可用改动、少写不必要的代码。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,642 |  | 2026-03-31 | 工程 | Rust 编写的命令行助手运行时公开实现。 |
| 8 | [Orca](https://github.com/stablyai/orca) | 166,898 |  | 2026-03-17 | 工程 | 管理多个编码助手的工作区，查看与评审各自的产出。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 158,704 |  | 2026-04-03 | 工程 | 把代码、文档和数据库模式转成可查询的知识图谱。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 142,958 |  | 2026-03-11 | 工程 | 给编码助手的交付流程加上评审、QA 和变更证据。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 137,616 |  | 2026-03-31 | 设计 | 把品牌设计系统整理成项目可参考的 DESIGN.md 集合。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 127,235 |  | 2026-02-19 | 设计 | 用参考图和浏览器检查引导助手的网页设计决策。 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,664 |  | 2026-04-04 | 工程 | 缩短助手回复和工具输出，同时保留原文可恢复。 |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 124,750 | 新增 | 2026-04-09 | 工程 | 本机运行的开源语音工作台：声音克隆、音色设计、视频配音、听写、转写和有声书制作，支持 646 种语言；AGPL-3.0。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,598 |  | 2026-02-15 | 工程 | 把软件开发实践打包成可复用的编码助手技能。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,531 |  | 2026-03-02 | 工程 | 管理多个助手及其工作分配的应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 118,801 |  | 2026-02-24 | 工程 | 给助手一套跨平台读取和搜索公开内容的连接器。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,593 |  | 2026-04-28 | 设计 | 本地优先的协作设计工作区，覆盖原型、网页和演示。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 106,371 |  | 2026-04-15 | 设计 | 把想法、计划或代码库转成交互式图解，用于讲解设计。 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,699 |  | 2026-03-06 | 工程 | 用助手在单 GPU 上自动跑 nanochat 训练实验。 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 97,602 |  | 2026-03-10 | 设计 | 用 HTML 组织素材并渲染成 MP4 的视频编辑方式。 |
| 22 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,206 |  | 2026-05-31 | 工程 | 自托管的 AI 工作区，集中放入常用工具。 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,129 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；服务条款与额度未核验。 |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95,919 |  | 2026-03-15 | 工程 | 把代码关系转成可探索、可提问的交互式知识图谱。 |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 93,677 |  | 2026-02-08 | 工程 | 从手机或另一台电脑监控和控制编码助手会话。 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,033 |  | 2026-02-13 | 工程 | 经一个 OpenAI 兼容端点路由模型请求，按额度切换供应商。 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,702 |  | 2026-01-08 | 工程 | 把全球实时事件汇成一个仪表盘，并提供 API 供应用调用。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,216 |  | 2026-01-22 | 工程 | 压缩常见开发命令输出，让助手读更少的文本。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,437 |  | 2026-04-04 | 求职 | 投递前把职位与简历逐条比对打分，再定制投递材料。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,436 |  | 2026-03-29 | 设计 | 让助手组织素材和制作步骤，形成完整视频项目。 |
