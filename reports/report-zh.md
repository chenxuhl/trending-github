# GitHub 项目雷达（2026-12-15 盘中刷新）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为今日午后抓取快照（同日盘中刷新，榜单已较早版变化）。「新增」标记相对上一期报告首次进入该表格的项目。本日核实 21 个仓库，剔除 1 个骗术仓库（`busygktrider92-lab/job-search-bot`，HTML 落地页空壳，安装按钮指向作者自家 github.io）；盘中刷新另核 7 个新面孔：`flectar/mail`、`rusty-teams`、`job-agent` 均为真项目，`Understand-Anything` 由 Egonex-AI 转移到 KnowifyLab（重定向确认，非新项目），Kronos 回榜但仓库停更。自称「TradingView 血统」的 jastxmarket 仍只有 2 fork，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,599 |  | 输入竞品链接，扒广告库、像素、SEO 模板、社媒证据，出每条带出处的营销拆解报告（MIT）。 | `npx reverse-engineer-marketing <网址>` 出首份报告。变现：给跨境卖家按份卖拆解，一页纸 500–2000 元，每条结论附出处对冲 AI 不信任。README 内嵌作者自家素材库推广，工具免费。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,060 |  | 32 个营销技能包：调研、定位、文案、SEO、广告、邮件，含本地商家深度包，营销人出自真实投放（MIT）。 | `npx skills add boringmarketer/boring-marketing-skills`，跑 `/start-here` 加商家名。变现：本地商家月度营销代运营，批量做评价管理和落地页。 |
| [sellbird](https://github.com/ethanplusai/sellbird) | 11,424 | 新增 | 开源外联平台：找决策人、验邮箱、逐个写冷邮件、发前过目，跑在已有 Claude/ChatGPT 订阅上（AGPL-3.0）。 | Claude Code 里 `sellbird connect`，建搜索画像后批准发送。变现：自用获客，或替 B2B 小团队代运营外联按月收费。冷邮件受收件国反垃圾法约束。 |
| [contentskills](https://github.com/blotato/contentskills) | 820 |  | 编码助手里的短视频流水线：agent 写分镜、本机渲染竖屏视频，素材不出本机（MIT）。 | 对 agent 说 setup 即装，开 localhost:3000 预览；需 Node 22+ 和 FFmpeg。变现：给商家按条做短视频，报 50–100 元/条；或白标给代理公司按月收费。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 791 |  | 自托管 SEO 和 AI 可见性平台，查 Google 排名和四家 AI 回答怎么提你，带 MCP（AGPL-3.0）。 | 按 docs/SELF_HOSTING.md 部署到自己的 Cloudflare。变现：给客户做「AI 搜索可见性」月度监测。AGPL 对外服务须开源。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,942 |  | 量化交易数学教学仓库：10 级 50 公式，各配人话解释和可跑 Python，附面试题（MIT）。 | clone 后先 `pytest` 验环境，按级别从估值学到组合优化。定位是学习材料，不是实盘系统。作者同期发的 awesome-chatgpt-trading 与之重叠，不必都看。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 669 |  | 本地部署的美股期权终端：持仓希腊字母、盈亏风险、模拟交易、2005 年起期权回测，接三家券商或 CSV（禁商用）。 | `pip install zeus-options-terminal`（Python 3.10+），先接 CSV 或模拟盘熟悉界面再挂真实账户。个人自用可以，商用需授权。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 555 |  | 按新闻实际发布时间回放的美股回测器，检查策略有没有偷看盘后消息；带 LLM 交易 agent 榜单。 | `riskaware backtest --compare buy_and_hold,ema_bounce` 比较策略，再抽查一笔交易的新闻时间和成交时间。适合验证「LLM 选股很准」的说法。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [shannon](https://github.com/KeygraphHQ/shannon) | 54,359 |  | 自主 AI 渗透 agent：读源码找攻击路径，真跑 exploit 证明漏洞，本地命令行执行（AGPL-3.0）。 | `npx @keygraph/shannon@latest`，交互式配置后扫自己的 Web 应用。仅限授权资产。变现：赏金，但 2026 平台已筑墙，当彩票。 |
| [llmfit](https://github.com/AlexsJones/llmfit) | 41,032 |  | Rust CLI：读本机 CPU 内存 GPU 显存，列出哪些开源模型和量化档位跑得动，支持集群模式（MIT）。 | `cargo install llmfit` 直接跑。买机器或下权重前先跑，省掉「下完 20GB 跑不动」的循环。 |
| [libredesk](https://github.com/abhinavxd/libredesk) | 5,262 |  | 单二进制自托管客服台：邮件、网页聊天、WhatsApp 一个收件箱，带知识库、AI 助手、自动分派（AGPL-3.0）。 | Releases 拿二进制或 Docker 起，接 IMAP 嵌聊天组件。变现：给中小商家部署运维收月费，替代按坐席计费的 SaaS。 |
| [xtool](https://github.com/xtool-org/xtool) | 18,403 | 新增 | 跨平台 Xcode 替代：Linux、Windows、macOS 上用 SwiftPM 构建签名部署 iOS 应用，2.0 beta 支持热重载（MIT）。 | 按 xtool.sh 装好后 `xtool new` 建工程、`xtool dev` 跑、`xtool devices` 装真机。签名需 Apple 开发者账号。没 Mac 也能做 iOS 外包，CI 搬 Linux。 |
| [learnharness](https://github.com/amosblomqvist/learnharness) | 18,029 | 新增 | 学习用 agent 工作台：先测理解边界，画依赖图，逐步教加变式练习，知识图谱跨会话续进度（AGPL-3.0）。 | 从 learnharness.ai 下载，告知目标和自评水平，照实答第一轮测量，之后跟计划走。适合系统补硬技能。只看过 README，教学效果没实测。 |
| [openfilm](https://github.com/openfilm/openfilm) | 10,738 | 新增 | 开源 AI 视频 agent：把编码 agent 变成视频 agent，边做片边看，再用自带编辑器手改任何一处（MIT）。 | `npm` 装后在 agent 里发起做片，产出后逐段改。变现：给商家做宣传片。与 hyperframes、OpenMontage 同赛道，选一个用熟。只看 README，未跑完整链路。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 14,667 (+1,689) | 新增 | 工程 | 红队自主渗透 agent |
| 2 | [hyperframes](https://github.com/heygen-com/hyperframes) | 105,779 (+3,188) |  | 工程 | HeyGen 开源 AI 视频编辑器，写 HTML 渲染 MP4 |
| 3 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,602 (+671) |  | 工程 | Nous Research 自改进 agent 运行时 |
| 4 | [horizon](https://github.com/horizon-rust/horizon) | 13,463 (+1,215) |  | 工程 | Rust 重写 Minecraft 26.3，Mojang IP 灰色地带 |
| 5 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 16,554 (+2,655) |  |  | 跨平台成人内容聚合客户端，注意合规与版权 |
| 6 | [superpowers](https://github.com/obra/superpowers) | 338,142 (+589) | 新增 | 工程 | obra 的 agent 技能框架与开发方法论 |
| 7 | [context-mode](https://github.com/mksglu/context-mode) | 40,807 (+970) |  | 工程 | 工具输出挡在上下文外的本地插件，在榜 2 期 |
| 8 | [Kronos](https://github.com/shiyu-coder/Kronos) | 49,307 (+321) | 新增 | 投资 | 金融 K 线基础模型，权重在 HF；仓库已停更 |
| 9 | [skills](https://github.com/mattpocock/skills) | 347,704 (+904) | 新增 | 工程 | Matt Pocock 的 .agents 工程技能集 |
| 10 | [rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 1,437 (+616) | 新增 | 工程 | Rust 原生 Teams 客户端，非官方，API 变即失效 |
| 11 | [plugins](https://github.com/openai/plugins) | 8,879 (+62) | 新增 | 工程 | OpenAI 官方插件目录 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 40,808 (+4,998) |  | 工程 | 工具输出挡在上下文外，省 99% 字节，在榜 2 期 |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 14,665 (+4,770) |  | 工程 | 红队自主渗透 agent，在榜 3 期 |
| 3 | [magnitude](https://github.com/magnitudedev/magnitude) | 20,098 (+8,440) |  | 工程 | 模型摊到 GPU、内存、SSD 分层跑的推理引擎，在榜 6 期 |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,936 (+5,089) |  | 工程 | 多平台 IM 机器人平台，在榜 3 期 |
| 5 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,892 (+3,140) |  | 工程 | 全球实时情报仪表盘，带 MCP，在榜 2 期 |
| 6 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,193 (+3,737) |  | 工程 | 桌面一体化本地 AI 工作室，在榜 2 期 |
| 7 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,566 (+4,326) |  | 工程 | 把问题设计成文件夹结构当 agent 架构的技能，在榜 2 期 |
| 8 | [orca](https://github.com/stablyai/orca) | 184,785 (+20,076) |  | 工程 | 自家订阅并行跑 bot 舰队，在榜 11 期 |
| 9 | [basalt](https://github.com/jesdga95/basalt) | 7,255 (+3,262) |  | 工程 | Blackwell 优化的本地推理引擎，在榜 9 期 |
| 10 | [hindsight](https://github.com/hindsightai/hindsight) | 73,502 (+8,313) |  | 工程 | 会学习的 agent 记忆系统，在榜 2 期 |
| 11 | [unsloth](https://github.com/unslothai/unsloth) | 84,119 (+2,133) |  | 工程 | 本地跑和训 LLM 的界面，在榜 3 期 |
| 12 | [sf-skills](https://github.com/forcedotcom/sf-skills) | 1,653 (+412) |  | 工程 | Salesforce 官方 agent 技能库 |
| 13 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,602 (+3,465) | 新增 | 工程 | Nous Research 自改进 agent 运行时 |
| 14 | [mail](https://github.com/flectar/mail) | 4,662 (+1,889) | 新增 | 工程 | Rust 原生邮件客户端，秒启动，空闲 20MB |
| 15 | [ponytail](https://github.com/DietrichGebert/ponytail) | 213,524 (+6,790) | 新增 | 工程 | 让 agent 像最懒高级工程师一样写码 |
| 16 | [Strata](https://github.com/Niko1221/Strata) | 63,916 (+7,858) |  | 工程 | 消费级硬件跑大模型，一键装，在榜 5 期 |
| 17 | [archify](https://github.com/tt-a1i/archify) | 110,665 (+5,274) |  | 工程 | 代码库变交互图的技能，在榜 5 期 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,585 |  | 2026-09-24 | JavaScript | dsh 内免登录调用前沿模型的插件，授权未核验 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,613 |  | 2026-09-30 | Rust | 纯 Rust 从零写的照片编辑器 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,901 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 63,916 |  | 2026-09-24 | C++ | 消费级硬件跑大模型的推理引擎 |
| 5 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 55,716 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋，手机遥控电脑 |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 52,895 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 7 | [magpie](https://github.com/yetone/magpie) | 49,012 |  | 2026-09-23 | Go | 多家订阅汇成池子给任意 agent 用 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 42,225 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 9 | [Filee](https://github.com/KnifeLemon/Filee) | 36,445 |  | 2026-09-29 | C# | 拖拽离线转换 300+ 格式，不依赖 Office |
| 10 | [laya](https://github.com/NandhaKishorM/laya) | 36,364 |  | 2026-09-18 | Python | 一次前向出带类型决策的非自回归引擎 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,541 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 30,380 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,894 |  | 2026-09-26 | JavaScript | 99 种纯代码做片的风格工具箱 |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,942 |  | 2026-10-06 | Python | Google Research 的 agent harness，无简介 |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,066 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 16 | [sculta](https://github.com/wrong-nebula/sculta) | 27,381 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模引擎，面向 agent |
| 17 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,526 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,877 |  | 2026-09-24 | Kotlin | 把 SteamOS 体验搬到 Android |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,679 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,014 |  | 2026-10-18 | C | 给 20/30/40 系 GeForce 解锁 AI 算力 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,337 |  | 2026-09-30 | Rust | 纯 Rust 从零写的 PDF 阅读编辑器 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,642 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 23 | [math](https://github.com/openai/math) | 21,067 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 24 | [Argus](https://github.com/Ray-lea/Argus) | 20,639 |  | 2026-10-12 | Rust | Rust + GPUI 写的现代 Windows 任务管理器 |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19,945 |  | 2026-09-30 | Rust | 纯 Rust 从零写的非线性视频编辑器 |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,336 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |
| 27 | [rea-video](https://github.com/JuneYaooo/rea-video) | 19,270 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 28 | [agent_skills](https://github.com/janestreet/agent_skills) | 19,047 |  | 2026-11-03 |  | Jane Street 的 agent 技能集合 |
| 29 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 18,478 | 新增 | 2026-10-16 | JavaScript | DeepSeek Harness 社区维护版管理工具 |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 18,029 | 新增 | 2026-10-16 | TypeScript | 测理解边界再逐步教的学习 agent 工作台 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 500,066 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [skills](https://github.com/mattpocock/skills) | 347,704 |  | 2026-02-03 | Shell | Matt Pocock 的 .agents 工程技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 323,143 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 295,414 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness，一切皆插件 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 241,342 |  | 2026-01-27 |  | 按 Karpathy 观察改进 Claude Code 的一个 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 213,525 |  | 2026-06-12 | JavaScript | 让 agent 像最懒高级工程师一样写码 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,470 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 8 | [orca](https://github.com/stablyai/orca) | 184,789 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 161,178 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 144,110 |  | 2026-03-11 | TypeScript | 让 agent 写的代码可信：评审、QA、危险命令拦截 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140,724 |  | 2026-03-31 |  | 各品牌设计系统整理成 DESIGN.md 合集 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,486 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 128,232 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,840 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,844 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 122,056 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,480 |  | 2026-02-24 | Python | 一个 CLI 读推特 Reddit B 站小红书，零 API 费 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,314 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 110,665 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 20 | [hyperframes](https://github.com/heygen-com/hyperframes) | 105,779 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 21 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,337 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 训练的研究 agent |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 101,265 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,585 |  | 2026-09-24 | JavaScript | dsh 免登录免费模型插件，授权未核验 |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 96,471 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱；本期组织转移到 KnowifyLab |
| 25 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,434 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,891 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 27 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 94,184 |  | 2026-02-13 | TypeScript | 一个端点接 516 家供应商 304 个免费模型 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,939 |  | 2026-01-22 | Rust | 开发命令 token 消耗降 60–90% 的 CLI 代理 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,665 |  | 2026-04-04 | JavaScript | 扫岗位按简历打分、定制 ATS 简历的求职 agent |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 88,280 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
