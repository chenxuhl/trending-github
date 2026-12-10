# GitHub 项目雷达（2026-12-10）

[English edition](report.md)。本期核实发现一个刷星工场克隆簇：三个同日新建的 Windows 加密货币应用（ai-crypto-signals、crypto-grid-bot、crypto-portfolio-tracker），forks 数完全相同（87）、体积约 100KB、无语言，README 徽章还指向别人的仓库。已按惯例把该模式写进脚本 `isScamware()` 并补 selftest 断言，本期数据已自动排除；另一自称「TradingView 血统」的量化平台 jastxmarket（2 fork、营销话术为主）未推荐。日榜 12 个项目里 6 个新面孔，其中 hindsight（agent 记忆）和 context-mode（上下文瘦身）都与 agent 日常强相关，进了推荐。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为抓取快照。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 616 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库（主题、特效、转场、音效）、口播配音和排期发布技能，全程本地运行、素材不上传。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg，完整版约 2.5GB（lite 约 1GB）。变现：给本地商家按条做抖音/Reels 短视频，试报 50–100 元/条含一次修改；或按 README 说的白标部署给代理公司按月收费，MIT 许可证允许商用。 |
| [sellbird](https://github.com/ethanplusai/sellbird) | 9,861 | 新增 | 跑在你自己机器上的开源获客平台（前身 Harvey）：用你已有的 Claude 或 ChatGPT 订阅，找目标公司和决策人、校验邮箱、写个性化冷邮件、发送并跟进回复，默认每封发出前要你批准。AGPL-3.0，Python 3.11+。 | clone 后装依赖（Python 3.11+），接自己的模型订阅与发信通道，先拿 20 人的小名单试跑、逐封批准。变现：给自己做冷邮件获客，或代本地商家运营外联；注意目标市场的反垃圾邮件法规，AGPL 修改后对外提供服务须开源。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 550 |  | A股量化投研教程手册（不是交易软件）：8 大模块 31 讲，覆盖 PIT 数据治理、因子评估、机器学习、Barra 风险模型到组合优化，配 31 个可运行的 Python 脚本和全套离线测试；README 明确声明合成数据只验证工程逻辑、不代表真实收益。 | clone 后按讲次跑脚本（Python 3.11+，uv 管理依赖），每讲自带离线单元测试。学习路径：先跑通因子评估和组合优化两讲，再换成自己的数据；想接实盘需自行对接合规行情柜台与交易接口。 |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 77,051 |  | 把自选股的行情、新闻和公告汇成每日观察报告，省去逐个网站查消息。 | 在 GitHub Actions 中配置 `STOCK_LIST`、模型和通知渠道。先选三只熟悉的股票，核对报告中的价格、公告日期和原文，再决定是否保留推送。免费数据源可能限流。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 548 |  | 按新闻实际发布时间回放市场的美股回测工具，能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的历史市场数据。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。部分新闻需另行授权。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 35,436 | 新增 | 本地插件，把编码 agent 的工具输出挡在上下文窗口外：输出先进本机沙箱和 SQLite 索引，agent 只取它要的部分，官方基准中 10KB 以上的输出中位数省 99.4% 字节；支持 Claude Code、Codex、Pi 等 11 个 agent，零遥测。插件按 ELv2 源可用许可永久免费，另有同品牌的付费托管 Gateway 服务。 | 按 README 装 `context-mode`（npm 包）并接入 agent 的钩子，数据存在 `~/.context-mode` 每项目一个库；装完离线可用。适合长调试会话：实测 28 万字节输出压到约 800 token 进上下文。注意付费的是云 Gateway，插件本身免费本地跑。 |
| [hindsight](https://github.com/hindsightai/hindsight) | 68,450 | 新增 | agent 记忆系统（MIT）：不止回溯对话历史，目标是让 agent 长期学习；自称在长期记忆基准上优于常规 RAG 和知识图谱方案，附 arXiv 论文。hindsight.ai（原 Vectorize）出品，提供 API 和客户端。 | `pip install hindsight-api` 起本地 API，按文档把 agent 的会话写入并查询记忆；Cookbook 和集成示例在 hindsight.ai/oss。适合要跨会话记住用户偏好和工作状态的 agent 项目。 |
| [openbot](https://github.com/nightly-labs/openbot) | 15,786 | 新增 | 本地优先的桌面工作台，给 AI 队友独立工作区：每个 agent 有独立会话和工作区，带任务队列、文件传输、内嵌浏览器和 agent 间消息；经 ACP 支持 Codex、Claude Code、Grok、Cursor、Cline 等 12 种 agent。PolyForm Noncommercial 许可（禁商用）。 | 下载桌面端安装，接入你已登录的 agent CLI；长任务挂队列自动跑。注意 README 警告：agent 以 full-access 模式运行、逐操作不再确认，只跑你信任的任务并做好备份；许可仅限非商业用途。 |
| [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | Rust 推理引擎：把开源模型摊到 GPU、内存和 SSD 上分层运行，让普通 Mac 和 PC 不换显卡也能跑大参数模型；支持 Apple Silicon、NVIDIA、AMD、Intel 或纯 CPU，一键接入你已有的 agent（Pi、OpenCode、Codex 等）。 | 官网下载安装包（macOS/Windows/Linux 全平台都有），服务器场景用 `curl -fsSL https://magnitude.dev/install.sh \| sh` 只装 CLI；装完在本机起模型服务给编码 agent 当后端，省掉云 GPU 租金。 |
| [astryx](https://github.com/meta/astryx) | 35,774 |  | Meta 开源的内部设计系统（Beta）：在 Meta 内部用了八年、支撑 13,000 多个应用，现提供 150 多个无障碍组件、品牌级主题、暗色模式和 CLI；样式用 StyleX 编写但对使用者不可见，可用 Tailwind 或纯 CSS 覆盖；API、文档和 CLI 按「人和 AI 助手用同一套工具」设计。MIT。 | `npm install @astryxdesign/core`（需 React 19+），文档和 Storybook 在 astryx.atmeta.com，Sandbox 页面可直接试用；做新界面时把同一份文档喂给 agent 生成页面。注意项目处于 Beta，API 可能变动。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | +1,598 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。 |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 10,025 |  | +601 | 工程 | 面向红队评估的安全研究项目。此处仅记录排行。 |
| 3 | [Unsloth](https://github.com/unslothai/unsloth) | 82,908 |  | +344 | 工程 | 用本地图形界面运行或训练语言模型和图像模型。 |
| 4 | [hindsight](https://github.com/hindsightai/hindsight) | 68,450 | 新增 | +1,573 | 工程 | 让 agent 长期学习的记忆系统，附论文与基准。 |
| 5 | [ruflo](https://github.com/ruvnet/ruflo) | 83,838 |  | +465 | 工程 | 多 agent 编排框架，支持集群协作、自主工作流和对话式 AI 系统，兼容 Claude Code、Codex 等。 |
| 6 | [context-mode](https://github.com/mksglu/context-mode) | 35,436 | 新增 | +114 | 工程 | 把工具输出挡在 agent 上下文窗口外的本地插件。 |
| 7 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 6,417 | 新增 | +504 | 工程 | 桌面端一体化本地 AI 工作室：聊天、图像与视频生成加编码 agent，免 Docker 免终端。 |
| 8 | [LangBot](https://github.com/langbot-app/LangBot) | 20,698 | 新增 | +265 | 工程 | 生产级多平台 IM 机器人开发平台：接 Discord、Slack、Telegram、微信、飞书、钉钉、QQ 等，编排 agent、知识库与插件。 |
| 9 | [sellbird](https://github.com/ethanplusai/sellbird) | 9,861 | 新增 | +264 | 副业 | 用自己的模型订阅跑的开源冷邮件获客平台，发送前逐封批准。 |
| 10 | [rancher](https://github.com/rancher/rancher) | 26,386 |  | +169 | 工程 | 容器管理平台。 |
| 11 | [ai-money-maker-handbook](https://github.com/XiaomingX/ai-money-maker-handbook) | 9,839 | 新增 | +232 | 副业 | AI 副业赚钱方法合集清单，中英双语；内容为方法论汇总，不是可运行软件。 |
| 12 | [elasticsearch](https://github.com/elastic/elasticsearch) | 79,239 |  | +202 | 工程 | 分布式搜索与分析引擎。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量。期数表示本地累计多少次采样见到该项目上周榜，不是连续周数。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [OpenUI](https://github.com/thesysdev/openui) | 22,110 |  | +6,157 | 设计 | 在对话界面中直接展示结果组件，而不是只输出文字。在榜 7 期。 |
| 2 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,209 |  | +7,360 | 设计 | 把品牌设计系统整理成 DESIGN.md，供制作界面时参考。在榜 8 期。 |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 14,956 |  | +4,609 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。 |
| 4 | [basalt](https://github.com/jesdga95/basalt) | 5,161 |  | +2,308 | 工程 | 针对 NVIDIA Blackwell 显卡优化的本地推理引擎。在榜 6 期。 |
| 5 | [openworker](https://github.com/andrewyng/openworker) | 22,586 |  | +2,660 | 工程 | 在指定权限下整理本地文件、处理桌面任务的助手。 |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 58,948 | 新增 | +8,593 | 工程 | 把个人电脑变成可供聊天或编码工具调用的本地模型服务。 |
| 7 | [Orca](https://github.com/stablyai/orca) | 169,751 |  | +17,969 | 工程 | 用自己的编码助手并行处理任务，在工作区中查看结果、介入或评审。在榜 8 期。 |
| 8 | [oMLX](https://github.com/jundot/omlx) | 25,289 |  | +1,097 | 工程 | 用 Apple Silicon 设备提供模型推理服务，用批处理和 SSD 缓存处理请求。 |
| 9 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,278 |  | +1,541 | 工程 | Bitcoin Core 节点软件的开发仓库。在榜 5 期。 |
| 10 | [Infisical](https://github.com/Infisical/infisical) | 33,534 |  | +2,562 | 工程 | 集中管理应用密钥、证书和访问权限，避免各服务各存一份凭据。 |
| 11 | [formal-math](https://github.com/anthropics/formal-math) | 2,384 |  | +750 | 工程 | 一组可按项目核验的 Lean 4 数学证明，不是通用解题器。在榜 8 期。 |
| 12 | [plugins](https://github.com/cursor/plugins) | 22,795 |  | +1,758 | 工程 | Cursor 插件规范与示例，供开发者打包编辑器扩展。在榜 8 期。 |
| 13 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,120 | 新增 | +1,118 | 副业 | 可自托管的 WhatsApp 客户管理模板，用于整理客户沟通。 |
| 14 | [archify](https://github.com/tt-a1i/archify) | 106,955 | 新增 | +4,378 | 设计 | 把想法、计划或代码库转成可交互图解的 agent 技能。 |
| 15 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 82,868 |  | +3,451 | 工程 | 跨多个平台整理近期公开讨论，生成可回查来源的调研摘要。累计在榜 70 期。 |
| 16 | [mcp-server-guide](https://github.com/figma/mcp-server-guide) | 2,530 | 新增 | +268 | 工程 | Figma 官方的 MCP 服务器使用指南。 |
| 17 | [agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) | 4,358 | 新增 | +654 | 工程 | 跨 harness 的 agent 自改进记忆层（Go）。 |
| 18 | [CrossDesk](https://github.com/kunkundi/crossdesk) | 13,116 |  | +2,241 | 工程 | 跨平台远程桌面软件，也可通过浏览器访问自己的电脑。在榜 8 期。 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序，不是按季内新增星数排序。各来源独立抓取，同一项目星数可能略有差别。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,485 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；本报告未核验服务授权或额度。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83,897 |  | 2026-09-30 | 设计 | 用 Rust 编写的照片编辑器，可直接修图。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,106 |  | 2026-10-17 | 工程 | 通过 Wi-Fi 整理 Android TV 预装应用和主屏。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 58,948 |  | 2026-09-24 | 工程 | 把个人电脑变成可供聊天或编码工具调用的本地模型服务。 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 51,101 |  | 2026-10-31 | 工程 | 帮开发者理解软件如何工作，并尝试编写自己的实现。 |
| 6 | [magpie](https://github.com/yetone/magpie) | 47,291 |  | 2026-09-23 | 工程 | 将已有的多个模型订阅接到同一个调用入口。 |
| 7 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 42,063 |  | 2026-10-25 | 工程 | 在手机上使用 DeepSeek Harness 或连接电脑上的会话。 |
| 8 | [laya](https://github.com/NandhaKishorM/laya) | 36,274 |  | 2026-09-18 | 工程 | 把文本判断转成选项、分数或是非值，而不是生成一段自由文本。 |
| 9 | [ARTEX](https://github.com/BaaRai/ARTEX) | 35,769 |  | 2026-10-08 | 工程 | 面向安全评估的研究平台。此处仅记录排行。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,154 |  | 2026-09-29 | 工程 | 拖入文件即可在本机转换格式，不用上传到转换网站。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,004 |  | 2026-10-08 | 设计 | 把机器或复杂系统画成可交互的等距示意图。 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 28,329 |  | 2026-10-29 | 设计 | 针对已生成的界面做视觉修改，减少千篇一律的布局。 |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 27,956 |  | 2026-10-16 | 工程 | 为大规模部署 DeepSeek 模型提供推理框架。 |
| 14 | [harness2](https://github.com/google-research/harness2) | 27,699 |  | 2026-10-06 | 工程 | 不改模型权重，通过任务反馈调整助手的提示、工具与执行方式。 |
| 15 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 27,543 |  | 2026-09-26 | 设计 | 用风格提示和样片指导编码助手制作短片。 |
| 16 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 26,429 |  | 2026-09-13 | 工程 | 让助手参与软件设计并评审方案的插件。 |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,362 |  | 2026-10-31 | 工程 | 用于研究助手如何自主完成多步任务的原型系统。 |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 24,958 |  | 2026-09-16 | 工程 | 让助手操作网页、处理浏览器任务。 |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,133 |  | 2026-09-24 | 设计 | 在 Android 设备上提供类似 SteamOS 的游戏界面。 |
| 20 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,047 |  | 2026-10-29 | 工程 | 在 Windows、macOS 和 Linux 上管理文件下载。 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22,845 |  | 2026-09-30 | 工程 | 读取和编辑 PDF 文件的 Rust 应用。 |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22,391 |  | 2026-10-18 | 工程 | 为部分 GeForce 显卡调整张量运算限制的底层工具；未实测性能。 |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20,773 |  | 2026-10-07 | 工程 | 纯 Rust 编写的参数化三维 CAD 应用，支持桌面、网页和 MCP 自动化。 |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,721 |  | 2026-09-30 | 设计 | 纯 Rust 编写的非线性视频编辑器。 |
| 25 | [wordcraft](https://github.com/storytold/wordcraft) | 19,146 |  | 2026-10-07 | 工程 | 纯 Rust 编写的文字处理软件。 |
| 26 | [math](https://github.com/openai/math) | 19,120 |  | 2026-10-06 | 工程 | OpenAI 的数学相关公开仓库，暂无描述。 |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,112 |  | 2026-09-16 | 设计 | macOS 上的图像编辑应用，定位为 Photoshop 替代品。 |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,106 |  | 2026-11-03 | 工程 | Jane Street 公开的助手技能集，按任务拆分使用。 |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17,509 |  | 2026-10-13 | 工程 | 探索 Switch 游戏在苹果设备上原生运行的兼容项目。 |
| 30 | [rea-video](https://github.com/JuneYaooo/rea-video) | 17,477 | 新增 | 2026-10-29 | 设计 | 逐镜头拆解任意视频是拍摄、AI 生成还是代码制作，并给出复刻方法，按 VIDEO.md 格式输出。 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序，不是按年内新增星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 494,835 |  | 2026-04-14 | 工程 | 从应用行为到原生二进制的逆向分析工具。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 343,699 |  | 2026-02-03 | 工程 | 把日常软件工程任务打包成可复用的编码助手技能。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 320,304 |  | 2026-01-18 | 工程 | 为编码助手配置习惯、记忆与检查机制，避免每个项目重复设置。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 292,764 |  | 2026-08-13 | 工程 | DeepSeek 的助手运行时，通过插件组装能力。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 239,729 |  | 2026-01-27 | 工程 | 一份 CLAUDE.md，把常见编码误区转成助手指令。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 207,940 |  | 2026-06-12 | 工程 | 让编码助手找最小可用改动、少写不必要的代码。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,639 |  | 2026-03-31 | 工程 | Rust 编写的命令行助手运行时公开实现。 |
| 8 | [Orca](https://github.com/stablyai/orca) | 169,752 |  | 2026-03-17 | 工程 | 管理多个编码助手的工作区，查看与评审各自的产出。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 159,143 |  | 2026-04-03 | 工程 | 把代码、文档和数据库模式转成可查询的知识图谱。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,113 |  | 2026-03-11 | 工程 | 给编码助手的交付流程加上评审、QA 和变更证据。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 138,209 |  | 2026-03-31 | 设计 | 把品牌设计系统整理成项目可参考的 DESIGN.md 集合。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 127,644 |  | 2026-02-19 | 设计 | 用参考图和浏览器检查引导助手的网页设计决策。 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125,854 |  | 2026-04-04 | 工程 | 缩短助手回复和工具输出，同时保留原文可恢复。 |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 125,247 |  | 2026-04-09 | 工程 | 本机运行的开源语音工作台：声音克隆、音色设计、视频配音、听写、转写和有声书制作，支持 646 种语言；AGPL-3.0。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 123,820 |  | 2026-02-15 | 工程 | 把软件开发实践打包成可复用的编码助手技能。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 120,752 |  | 2026-03-02 | 工程 | 管理多个助手及其工作分配的应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,105 |  | 2026-02-24 | 工程 | 给助手一套跨平台读取和搜索公开内容的连接器。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111,722 |  | 2026-04-28 | 设计 | 本地优先的协作设计工作区，覆盖原型、网页和演示。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 106,955 |  | 2026-04-15 | 设计 | 把想法、计划或代码库转成交互式图解，用于讲解设计。 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101,814 |  | 2026-03-06 | 工程 | 用助手在单 GPU 上自动跑 nanochat 训练实验。 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 98,015 |  | 2026-03-10 | 设计 | 用 HTML 组织素材并渲染成 MP4 的视频编辑方式。 |
| 22 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 96,485 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；服务条款与额度未核验。 |
| 23 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,224 |  | 2026-05-31 | 工程 | 自托管的 AI 工作区，集中放入常用工具。 |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,014 |  | 2026-03-15 | 工程 | 把代码关系转成可探索、可提问的交互式知识图谱。 |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 94,800 |  | 2026-02-08 | 工程 | 从手机或另一台电脑监控和控制编码助手会话。 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,247 |  | 2026-02-13 | 工程 | 经一个 OpenAI 兼容端点路由模型请求，按额度切换供应商。 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91,863 |  | 2026-01-08 | 工程 | 把全球实时事件汇成一个仪表盘，并提供 API 供应用调用。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,324 |  | 2026-01-22 | 工程 | 压缩常见开发命令输出，让助手读更少的文本。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 87,664 |  | 2026-04-04 | 求职 | 投递前把职位与简历逐条比对打分，再定制投递材料。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 86,671 |  | 2026-03-29 | 设计 | 让助手组织素材和制作步骤，形成完整视频项目。 |
