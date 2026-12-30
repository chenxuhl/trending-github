# GitHub 项目雷达（2026-12-30）

[English edition](report.md)。标签是编辑标注：「副业、投资、求职」是使用场景，「工程、设计」是提效方向。「新增」标记相对上一期同名表格首次入榜的项目。

更正：上期把 [superdesk-one/superdesk](https://github.com/superdesk-one/superdesk) 描述成只指向 closed beta 和定价页。当前 README 显示托管站点可免登录比价并可申请 beta；仓库只有 README、说明文档和截图，没有可运行源码。本期将它排除在开源工具候选外，脚本筛选规则把 NOASSERTION 视为无 SPDX license，并加真实元数据与完整 topics 自测；这不表示托管产品是恶意软件。

## 一、推荐榜单

「新增」标记本期新进推荐。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,414 |  | LinkedIn 写作技能包，按客户语气起草帖子、评论并人工审核（MIT）。 | 装好插件后喂旧帖定语气，客户逐篇确认并发布。可接 B2B 代写；Velora 挂牌 $650/月含 8 帖，非成交价。 |
| [contentskills](https://github.com/blotato/contentskills) | 1,330 |  | 本地 AI 内容技能包：做分镜、剪竖屏视频并人工审片（MIT）。 | 按 README 的 setup URL 安装，导入客户素材并人工审片；发布另接 Blotato。可接剪辑单，Fiverr AI 视频指南中位 $50/条。 |
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 1,942 |  | MIT 开源 GraphRAG SaaS，Docker 部署 Neo4j 与 Milvus，跨文档问答附出处。 | 运行 init.sh 并用 Docker Compose 启动，先验离线示例。可接私有化部署；猪八戒挂牌中段 ¥1,000-5,000，无成交量。 |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,869 |  | MIT 技能包用 TubeLab MCP 查 YouTube 赛道、爆款、评论与赞助机会。 | 运行 `npx skills add TubeLabHQ/youtube-research-skills` 并接 TubeLab MCP。可卖选题审计；行业文章引述 Playstack 挂牌 $500/单。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,862 |  | MIT 开源个人交易 agent，支持研究、回测、模拟盘和券商连接。 | 安装 `vibe-trading-ai` 后运行 `vibe-trading init`，先用模拟盘；实盘前复核回测与券商权限。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 849 |  | 自托管美股期权终端，含 Greeks、盈亏风险、模拟盘与回测（PolyForm 非商用）。 | 用 `pipx install zeus-options-terminal` 安装并连券商或导入 CSV；先跑模拟盘。许可证禁止商用。 |
| [wickline](https://github.com/keptaduona/wickline) | 540 |  | MIT 开源看盘终端，含多市场行情、100 个指标和 JS 策略回测。 | 从 Releases 安装 Windows、macOS 或 Linux 版，先看行情再回测；回测结果不是交易建议。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 576 |  | MIT 美股回测器按新闻发布时间回放，检查策略是否偷看未来数据。 | 运行 `riskaware backtest --compare buy_and_hold,ema_bounce`，抽查新闻时间与成交时间；实盘需自行验证。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | 133,049 | 新增 | Apache-2.0 设计技能包，帮编码 agent 产界面并做 critique 与 audit。 | 运行 `npx impeccable install`，重载编码 agent 后执行 `/impeccable init`；先用 critique 检查现有页面。 |
| [WinRust](https://github.com/HuhDept/WinRust) | 20,195 | 新增 | MIT 或 Apache-2.0 的 Rust Windows shell，替代任务栏、文件管理器等组件。 | 从 Releases 下载后先试 15 分钟临时模式；安装器未签名，README 建议先在 VM 测试。 |
| [tailremote](https://github.com/LewisOrton/tailremote) | 19,997 | 新增 | AGPL-3.0 远程桌面 host，经 Tailscale 或局域网让浏览器连接自有设备。 | 在自有主机安装后只通过自己的 Tailnet 或可信局域网连接；先限制账号与设备访问范围。 |
| [context-mode](https://github.com/mksglu/context-mode) | 45,216 |  | ELv2 本地 agent 插件，把工具输出存进 SQLite，只回传检索片段。 | 按 README 给对应 agent 安装插件；先用长输出任务观察上下文占用。托管 Gateway 另收费。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数含今日增量。标签不影响排名。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 13,096 (+2,086) |  | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 2 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 30,439 (+2,508) |  | 工程 | 红队自主渗透 agent，自动找漏洞并出证据 |
| 3 | [Horizon](https://github.com/Thysrael/Horizon) | 23,824 (+1,197) |  | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 4 | [agent-wechat](https://github.com/thisnick/agent-wechat) | 5,163 (+1,877) |  | 工程 | 开源微信客户端，带 CLI 和 agent 接口 |
| 5 | [raea](https://github.com/shinyobjectz/raea) | 7,854 (+295) | 新增 |  | 本地 GPU 渲染 React 动效与 3D |
| 6 | [ragflow](https://github.com/infiniflow/ragflow) | 96,690 (+280) | 新增 |  | 面向 agent 的 RAG 与上下文引擎 |
| 7 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,308 (+1,676) |  |  | 一个 CLI 读多平台社媒并搜索内容 |
| 8 | [skills](https://github.com/mattpocock/skills) | 360,851 (+1,134) | 新增 |  | Matt Pocock 的工程师技能集 |
| 9 | [impeccable](https://github.com/pbakaus/impeccable) | 133,049 (+561) | 新增 | 设计 | 给编码 agent 的界面设计与审查技能 |
| 10 | [everything](https://github.com/HeyPuter/everything) | 17,562 (+692) | 新增 |  | 从零重建并开源软件的项目 |
| 11 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 277,531 (+390) | 新增 |  | 会记住偏好的开源 AI agent |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数含本周增量。标签不影响排名。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Horizon](https://github.com/Thysrael/Horizon) | 23,828 (+7,285) |  | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 2 | [NOCA](https://github.com/NVIDIA/NOCA) | 14,517 (+7,007) | 新增 |  | 在隔离设备上运行桌面 agent 的 CLI |
| 3 | [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 15,417 (+8,120) |  | 工程 | 把任意网站逆向成带类型的 API 客户端 |
| 4 | [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 13,097 (+5,225) |  | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 5 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 103,246 (+2,906) |  | 设计 | 单图实时换脸，一键视频 deepfake |
| 6 | [cinetic](https://github.com/Leonxlnx/cinetic) | 15,789 (+5,743) |  | 设计 | 编码 agent 做产品发布动效片 |
| 7 | [GNM](https://github.com/google/GNM) | 11,397 (+3,589) |  | 工程 | Google 参数化人体模型与感知栈 |
| 8 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 175,811 (+8,920) |  | 设计 | UI/UX 设计技能：80 种风格和 22 框架 |
| 9 | [mlflow](https://github.com/mlflow/mlflow) | 30,861 (+1,505) |  | 工程 | ML 与 LLM 实验追踪和部署平台 |
| 10 | [anarlog](https://github.com/fastrepl/anarlog) | 15,352 (+2,379) |  | 工程 | 本地优先 AI 会议笔记，替代 Granola |
| 11 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,312 (+6,938) | 新增 |  | 一个 CLI 读多平台社媒并搜索内容 |
| 12 | [echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,560 (+1,641) |  | 工程 | 旧 Echo 刷成本地语音助手 |
| 13 | [linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,414 (+2,594) | 新增 | 副业 | 12 个 LinkedIn 内容撰写技能 |
| 14 | [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,862 (+2,686) |  | 投资 | 港大开源个人交易 agent |
| 15 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 30,447 (+7,201) | 新增 | 工程 | 红队自主渗透 agent，自动找漏洞并出证据 |
| 16 | [sandbox-runtime](https://github.com/anthropics/sandbox-runtime) | 8,747 (+1,075) | 新增 |  | 以操作系统限制进程文件和网络访问 |
| 17 | [or-tools](https://github.com/google/or-tools) | 16,899 (+2,132) | 新增 | 工程 | Google 的运筹优化与排程工具库 |
| 18 | [MinerU](https://github.com/opendatalab/MinerU) | 89,051 (+3,455) | 新增 | 工程 | 将复杂文档转成 LLM 可读格式 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查询的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 84,788 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋 |
| 2 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,538 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 3 | [ARTEX](https://github.com/BaaRai/ARTEX) | 58,294 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 4 | [craft-anything](https://github.com/storytold/craft-anything) | 57,206 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 5 | [freefall](https://github.com/walidboulanouar/freefall) | 47,048 |  | 2026-12-15 | Python | macOS 语音加屏幕 agent，任意模型可接 |
| 6 | [Argus](https://github.com/Ray-lea/Argus) | 43,705 |  | 2026-10-12 | Rust | Rust 写的 Windows 任务管理器 |
| 7 | [sculta](https://github.com/wrong-nebula/sculta) | 41,915 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模 |
| 8 | [unslop](https://github.com/heydamir/unslop) | 35,253 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 9 | [rattle](https://github.com/anthropics/rattle) | 34,362 |  | 2026-12-17 | Rust | Anthropic 形式化验证语言，研究预览 |
| 10 | [harness2](https://github.com/google-research/harness2) | 34,004 |  | 2026-10-06 | Python | Google 的 agent harness |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 33,473 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 12 | [Arke](https://github.com/Koimsurai/Arke) | 31,365 |  | 2026-11-08 | Rust | Rust 写的 Windows 文件管理器 |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,298 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 14 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 28,094 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 15 | [rustyfiles](https://github.com/gelenmedya/rustyfiles) | 26,583 |  | 2026-11-07 | Rust | 不卡顿的 Rust 双栏文件管理器 |
| 16 | [mitnc](https://github.com/the-shop/mitnc) | 26,116 |  | 2026-12-19 | - | MIT 变体许可，排除特定 AI 实验室 |
| 17 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 25,993 |  | 2026-10-11 | TypeScript | 跨平台成人内容聚合客户端，注意版权 |
| 18 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,874 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 19 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,252 |  | 2026-10-18 | C | 解锁 20/30/40 系 AI 算力 |
| 20 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 23,603 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 21 | [blood](https://github.com/anomalyco/blood) | 23,511 |  | 2026-12-12 | C | 主打编译速度的新编程语言，带精化类型 |
| 22 | [iDroid](https://github.com/tiann/iDroid) | 23,385 |  | 2026-12-09 | C++ | 安卓上原生运行未改动的 iOS |
| 23 | [dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 23,076 |  | 2026-10-16 | JavaScript | DeepSeek Harness 管理工具 |
| 24 | [rea-video](https://github.com/JuneYaooo/rea-video) | 22,835 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 25 | [math](https://github.com/openai/math) | 22,361 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 26 | [agent_skills](https://github.com/janestreet/agent_skills) | 22,220 |  | 2026-11-03 | - | Jane Street 的 agent 技能集合 |
| 27 | [phonebox](https://github.com/ersinkoc/phonebox) | 20,959 |  | 2026-11-07 | JavaScript | 旧安卓手机改成桌面控制面板 |
| 28 | [WinRust](https://github.com/HuhDept/WinRust) | 20,195 | 新增 | 2026-11-17 | Rust | Rust 重做 Windows 任务栏与文件工具 |
| 29 | [tailremote](https://github.com/LewisOrton/tailremote) | 19,997 | 新增 | 2026-12-02 | C | 走 Tailscale 或局域网的轻量远程桌面 |
| 30 | [wordcraft](https://github.com/storytold/wordcraft) | 19,896 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查询的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 515,694 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [skills](https://github.com/mattpocock/skills) | 360,852 |  | 2026-02-03 | Shell | Matt Pocock 的工程师技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 331,757 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 302,389 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 243,940 |  | 2026-01-27 | - | Karpathy 观察的 CLAUDE.md |
| 6 | [orca](https://github.com/stablyai/orca) | 223,120 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 7 | [ponytail](https://github.com/DietrichGebert/ponytail) | 221,929 |  | 2026-06-12 | JavaScript | 让 agent 像最懒工程师写码 |
| 8 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,018 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 166,526 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 148,803 |  | 2026-03-31 | - | 各品牌设计系统整理成 DESIGN.md 合集 |
| 11 | [gstack](https://github.com/garrytan/gstack) | 146,418 |  | 2026-03-11 | TypeScript | 让 agent 代码可信：评审、QA、危险命令拦 |
| 12 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 137,821 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 13 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 135,040 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 14 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,312 |  | 2026-02-24 | Python | 一个 CLI 读多平台社媒并搜索内容 |
| 15 | [caveman](https://github.com/JuliusBrussee/caveman) | 129,455 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 16 | [agent-skills](https://github.com/addyosmani/agent-skills) | 127,438 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 17 | [paperclip](https://github.com/paperclipai/paperclip) | 125,300 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 18 | [t3code](https://github.com/pingdotgg/t3code) | 117,175 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 19 | [hyperframes](https://github.com/heygen-com/hyperframes) | 116,381 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 20 | [archify](https://github.com/tt-a1i/archify) | 115,440 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 21 | [open-design](https://github.com/nexu-io/open-design) | 114,027 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 22 | [autoresearch](https://github.com/karpathy/autoresearch) | 103,337 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 研究 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 103,028 |  | 2026-09-24 | JavaScript | dsh 免登录调用前沿模型插件，授权未核验 |
| 24 | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,261 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱 |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 97,731 |  | 2026-02-13 | TypeScript | 一个端点接 540 家供应商 311 个免费模型 |
| 26 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,722 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 96,463 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 28 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 91,904 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
| 29 | [rtk](https://github.com/rtk-ai/rtk) | 91,716 |  | 2026-01-22 | Rust | 开发命令 token 降 60-90% |
| 30 | [career-ops](https://github.com/career-ops-hq/career-ops) | 91,596 |  | 2026-04-04 | JavaScript | 求职 agent：筛岗并改 ATS 简历 |
