# GitHub 项目雷达（2026-12-16）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。「新增」标记相对上一期报告首次进入该表格的项目。本日核实 21 个仓库，无新增骗术仓库。`nazribenla/jastxmarket` 仍只有 2 fork，继续不推荐；`11charts/11charts-app` 仓库只有 README、截图和发行版二进制、无源码，未推荐；`hqzhon/opc-opportunity-wiki` 是 8 星内容库，未推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,463 | 新增 | AI 技能包：查 YouTube 冷门赛道、爆款拆解、标题缩略图，数据走 TubeLab MCP（MIT）。 | `npx skills add TubeLabHQ/youtube-research-skills`，接 TubeLab MCP。变现：给中小频道做选题和包装诊断；搜索和分析耗额度，读频道数据免费。 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,609 |  | 输竞品链接，扒广告、SEO、社媒证据，出带出处的营销拆解报告（MIT）。 | `npx reverse-engineer-marketing <网址>` 出报告。变现：给跨境卖家按份卖一页纸拆解，500–2000 元；每条带出处对冲 AI 不信任。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,064 |  | 32 个营销技能包：调研、文案、SEO、广告、邮件，含本地商家包（MIT）。 | `npx skills add boringmarketer/boring-marketing-skills`，跑 `/start-here` 加商家名。变现：本地商家月度营销代运营，批量做评价管理和落地页。 |
| [contentskills](https://github.com/blotato/contentskills) | 838 |  | 编码助手里的短视频流水线：agent 写分镜、本机渲染竖屏视频（MIT）。 | 对 agent 说 setup 即装，开 localhost:3000 预览；需 Node 22+ 和 FFmpeg。变现：给商家按条做短视频，50–100 元/条，或白标按月收费。 |
| [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) | 587 | 新增 | SaaS 增长技能包：新关键词雷达、建站机会、外链、目录提交，数据走 AIsa 按次计费（MIT）。 | 按 bootstrap.md 让 agent 自装，填 AIsa key。变现：给独立 SaaS 做目录提交和月度 SEO 代运营。README 含推广链接，数据按调用付费。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 4,007 |  | 量化交易数学教学仓库：10 级 50 公式，各配解释和可跑 Python，附面试题（MIT）。 | clone 后先 `pytest` 验环境，按级别从估值学到组合优化。学习材料，不是实盘系统。与 awesome-chatgpt-trading 同作者，内容重叠。 |
| [awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading) | 1,134 | 新增 | 量化学习库：44 策略、13 个可跑回测、100 条提示词、AI 交易 agent 桌面（MIT+CC BY 4.0）。 | ChatGPT/Codex 里跟学习地图走，或 `./install.sh` 装交易台先跑模拟盘。与 quant-trading-math 同作者，别重复装；默认模拟盘。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 685 |  | 本地部署的美股期权终端：希腊字母、盈亏风险、模拟盘、2005 年起回测（禁商用）。 | `pip install zeus-options-terminal`，先接 CSV 或模拟盘熟悉界面再挂真实账户。个人自用可以，商用需授权。 |
| [open-net-worth](https://github.com/open-net-worth-ai/open-net-worth) | 1,042 | 新增 | 自托管个人财务账本：多币种资产、预算、投资，AI 能改账并通过券商下单（AGPL-3.0）。 | 从 opennetworth.ai 装桌面版或 Docker 起，先接报表或邮件导入，再按需连券商。AI 实盘下单默认要审批；Windows 安装包未签名。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 557 |  | 按新闻实际发布时间回放的美股回测器，查策略有没有偷看盘后消息；带 LLM 榜单。 | `riskaware backtest --compare buy_and_hold,ema_bounce` 比较策略，再抽查一笔交易的新闻与成交时间。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [PiBot](https://github.com/w01fb0ss/PiBot) | 990 | 新增 | 本机 AI agent 团队桌面：沙箱跑、每步审批、手机可批，Claude Code 当 bot（Apache-2.0） | 从 pibot.space 装桌面版，加自己的模型或订阅，组群聊派活。Windows 安装包未签名；Android 端走端到端加密连电脑。 |
| [freefall](https://github.com/walidboulanouar/freefall) | 10,219 | 新增 | macOS 语音加屏幕 agent：边说话边截屏操作，任意模型可接，本机跑（MIT）。 | 下载 DMG 或一行 curl 装，需 macOS 14+，先接自己的模型 key。Windows/Linux 仅预览；创建次日即破万星，未实测。 |
| [learnharness](https://github.com/amosblomqvist/learnharness) | 18,122 |  | 学习用 agent 工作台：先测理解边界，画依赖图，逐步教加变式练习（AGPL-3.0）。 | 从 learnharness.ai 下载，告知目标和水平，照实答第一轮测量，之后跟计划走。适合系统补硬技能，效果未实测。 |
| [zeqi](https://github.com/banbanzhige/zeqi) | 267 | 新增 | 本地 AI 求职工作台：聚合 6 个招聘平台，查薪资、筛岗、改简历、准备面试（禁商用）。 | 从 Releases 下载 Windows 便携包，装好即用，先填目标岗位和城市再筛岗。个人求职永久免费；抓平台数据有条款风险，非商用许可。 |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 212 | 新增 | 求职简历写作技能：用 STAR 法则把项目经历改写成可追问的简历，中英双语（MIT）。 | 把 `skills/resume-engineering` 拷进 `.claude/skills/` 或上传 SKILL.md，附项目和 JD 让 agent 改写。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 16,658 (+1,685) |  | 工程 | 红队自主渗透 agent |
| 2 | [hyperframes](https://github.com/heygen-com/hyperframes) | 107,280 (+3,193) |  | 工程 | HeyGen 开源 AI 视频编辑器，HTML 渲染 MP4 |
| 3 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,190 (+672) |  | 工程 | Nous Research 自改进 agent 运行时 |
| 4 | [horizon](https://github.com/horizon-rust/horizon) | 14,228 (+1,216) |  | 工程 | Rust 重写 Minecraft 26.3，IP 灰色地带 |
| 5 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 17,795 (+2,654) |  |  | 跨平台成人内容聚合客户端，注意合规版权 |
| 6 | [superpowers](https://github.com/obra/superpowers) | 338,729 (+588) |  | 工程 | obra 的 agent 技能框架与开发方法论 |
| 7 | [context-mode](https://github.com/mksglu/context-mode) | 41,388 (+968) |  | 工程 | 工具输出挡在上下文外，在榜 3 期 |
| 8 | [Kronos](https://github.com/shiyu-coder/Kronos) | 49,553 (+76) |  | 投资 | 金融 K 线基础模型，仓库已停更 |
| 9 | [skills](https://github.com/mattpocock/skills) | 348,633 (+953) |  | 工程 | Matt Pocock 的 .agents 工程技能集 |
| 10 | [rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 2,038 (+621) |  | 工程 | Rust 原生 Teams 客户端，非官方 |
| 11 | [plugins](https://github.com/openai/plugins) | 9,360 (+106) |  | 工程 | OpenAI 官方插件目录 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 41,388 (+5,826) |  | 工程 | 工具输出挡在上下文外，省 99% 字节，在榜 3 期 |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 16,658 (+5,745) |  | 工程 | 红队自主渗透 agent，在榜 4 期 |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 20,703 (+7,804) |  | 工程 | GPU/内存/SSD 分层推理引擎，在榜 7 期 |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 25,130 (+5,036) |  | 工程 | 多平台 IM 机器人平台，在榜 4 期 |
| 5 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,070 (+3,337) |  | 工程 | 全球实时情报仪表盘，带 MCP，在榜 3 期 |
| 6 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,435 (+3,996) |  | 工程 | 桌面一体化本地 AI 工作室，在榜 3 期 |
| 7 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,826 (+3,050) |  | 工程 | 把问题设计成文件夹结构的技能，在榜 3 期 |
| 8 | [orca](https://github.com/stablyai/orca) | 186,915 (+19,879) |  | 工程 | 自家订阅并行跑 bot 舰队，在榜 12 期 |
| 9 | [basalt](https://github.com/jesdga95/basalt) | 7,482 (+2,937) |  | 工程 | Blackwell 优化的本地推理引擎，在榜 10 期 |
| 10 | [hindsight](https://github.com/hindsightai/hindsight) | 73,796 (+8,856) |  | 工程 | 会学习的 agent 记忆系统，在榜 3 期 |
| 11 | [unsloth](https://github.com/unslothai/unsloth) | 84,265 (+1,846) |  | 工程 | 本地跑和训 LLM 的界面，在榜 4 期 |
| 12 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,681 (+446) |  | 工程 | Salesforce 官方 agent 技能库，在榜 2 期 |
| 13 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,190 (+3,788) |  | 工程 | Nous Research 自改进 agent 运行时 |
| 14 | [mail](https://github.com/flectar/mail) | 4,871 (+1,251) |  | 工程 | Rust 原生邮件客户端，秒启动，空闲 20MB |
| 15 | [ponytail](https://github.com/DietrichGebert/ponytail) | 214,117 (+6,805) |  | 工程 | 让 agent 像最懒高级工程师一样写码 |
| 16 | [Strata](https://github.com/Niko1221/Strata) | 64,425 (+6,857) |  | 工程 | 消费级硬件跑大模型，一键装，在榜 6 期 |
| 17 | [archify](https://github.com/tt-a1i/archify) | 111,115 (+4,680) |  | 工程 | 代码库变交互图的技能，在榜 6 期 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,809 |  | 2026-09-24 | JavaScript | dsh 内免登录调用前沿模型的插件，授权未核验 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,708 |  | 2026-09-30 | Rust | 纯 Rust 从零写的照片编辑器 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 65,044 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 64,427 |  | 2026-09-24 | C++ | 消费级硬件跑大模型的推理引擎 |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 57,533 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋，手机遥控电脑 |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 53,113 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 7 | [magpie](https://github.com/yetone/magpie) | 49,254 |  | 2026-09-23 | Go | 多家订阅汇成池子给任意 agent 用 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 43,167 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 36,794 |  | 2026-09-29 | C# | 拖拽离线转换 300+ 格式，不依赖 Office |
| 10 | [laya](https://github.com/NandhaKishorM/laya) | 36,380 |  | 2026-09-18 | Python | 一次前向出带类型决策的非自回归引擎 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,593 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 30,593 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 30,103 |  | 2026-09-26 | JavaScript | 99 种纯代码做片的风格工具箱 |
| 14 | [harness2](https://github.com/google-research/harness2) | 29,053 |  | 2026-10-06 | Python | Google Research 的 agent harness，无简介 |
| 15 | [sculta](https://github.com/wrong-nebula/sculta) | 28,801 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模引擎，面向 agent |
| 16 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,092 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,543 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 18 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,965 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 19 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,955 |  | 2026-09-24 | Kotlin | 把 SteamOS 体验搬到 Android |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,067 |  | 2026-10-18 | C | 给 20/30/40 系 GeForce 解锁 AI 算力 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,486 |  | 2026-09-30 | Rust | 纯 Rust 从零写的 PDF 阅读编辑器 |
| 22 | [Argus](https://github.com/Ray-lea/Argus) | 21,886 |  | 2026-10-12 | Rust | Rust + GPUI 写的现代 Windows 任务管理器 |
| 23 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,784 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 24 | [math](https://github.com/openai/math) | 21,245 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19,972 |  | 2026-09-30 | Rust | 纯 Rust 从零写的非线性视频编辑器 |
| 26 | [rea-video](https://github.com/JuneYaooo/rea-video) | 19,457 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19,367 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 19,199 |  | 2026-11-03 |  | Jane Street 的 agent 技能集合 |
| 29 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 18,825 |  | 2026-10-16 | JavaScript | DeepSeek Harness 社区维护版管理工具 |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 18,122 |  | 2026-10-16 | TypeScript | 测理解边界再逐步教的学习 agent 工作台 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 500,894 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [skills](https://github.com/mattpocock/skills) | 348,637 |  | 2026-02-03 | Shell | Matt Pocock 的 .agents 工程技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 323,627 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 295,733 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness，一切皆插件 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,447 |  | 2026-01-27 |  | 按 Karpathy 观察改进 Claude Code 的一个 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 214,121 |  | 2026-06-12 | JavaScript | 让 agent 像最懒高级工程师一样写码 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,448 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 8 | [orca](https://github.com/stablyai/orca) | 186,923 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 161,479 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,262 |  | 2026-03-11 | TypeScript | 让 agent 写的代码可信：评审、QA、危险命令拦截 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 141,138 |  | 2026-03-31 |  | 各品牌设计系统整理成 DESIGN.md 合集 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,757 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 128,604 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,950 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 125,099 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 122,247 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,908 |  | 2026-02-24 | Python | 一个 CLI 读推特 Reddit B 站小红书，零 API 费 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,388 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 111,117 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 107,284 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 21 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,399 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 训练的研究 agent |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 102,134 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,809 |  | 2026-09-24 | JavaScript | dsh 免登录免费模型插件，授权未核验 |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 96,617 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱 |
| 25 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,455 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 95,070 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,337 |  | 2026-02-13 | TypeScript | 一个端点接 516 家供应商 304 个免费模型 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 90,032 |  | 2026-01-22 | Rust | 开发命令 token 消耗降 60–90% 的 CLI 代理 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,819 |  | 2026-04-04 | JavaScript | 扫岗位按简历打分、定制 ATS 简历的求职 agent |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 88,781 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
