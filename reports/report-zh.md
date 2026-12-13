# GitHub 项目雷达（2026-12-13）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为抓取快照。

本期核实把两类新的刷星模式写进了脚本排除规则：一次性漏斗仓（Ryze-AI-Adgent 两个仓库同日两分钟内创建、创建当天即停更、0 fork、README 是指向自家付费服务的模板化引流头）和零 fork 的 HTML 安装器壳（job-search-bot，外站一键安装按钮加装饰徽章），均已补 selftest 断言。上期已核实的 jastxmarket（营销话术为主、2 fork）本期仍在精华候选高位，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 705 |  | 编码助手里的短视频流水线：agent 写分镜、本机渲染竖屏视频，素材不出本机（MIT）。 | 对 agent 说 setup 即装，开 localhost:3000 预览；需 Node 22+ 和 FFmpeg。变现：给商家按条做短视频，报 50–100 元/条；或白标给代理公司按月收费。 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,568 | 新增 | 输入竞品链接，收集广告、SEO、社媒证据，出带出处的营销分析报告（MIT；出品方顺带推广自家素材库）。 | `npx reverse-engineer-marketing <网址>` 出首份报告，优先看投放最久的广告。变现：按份卖给投放客户，或投广告前先逆向同行。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,048 | 新增 | 32 个营销技能包：调研、文案、SEO、广告、邮件等，不依赖付费工具，含本地商家包（MIT）。 | `npx skills add boringmarketer/boring-marketing-skills` 装进 agent；先跑本地商家包筛客户，再出方案。变现：本地商家月度代运营。 |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 74 | 新增 | Reddit 真实求软件帖整理的 194 个点子（简介写 614，以 README 为准），每条附原帖链接；9 月起未更新。 | 翻分类找「有人要没人做」的方向，进原帖看追问验证需求。变现：选点子做小工具，先回帖测付费意愿。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,680 | 新增 | 量化数学教程：10 级 50 公式配可导入 Python 函数与测试，附面试题（MIT）；4 天 3,680 星增速异常，测试未逐个验证。 | 先跑 pytest 确认通过再读；按级别过公式，求职方向刷面试题。只当学习材料，不当策略来源。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 552 |  | 按新闻真实发布时间回测美股，防前视偏差，带 LLM 交易员榜单与冻结历史数据。 | `riskaware backtest` 对比持有与均线策略；抽查一笔交易的新闻时间戳；部分新闻源需另授权。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 633 | 新增 | 本地部署期权终端：持仓 Greeks、风险提醒、模拟盘、新闻与 SEC 文件，中文界面可选（PolyForm 非商用）。 | `./start.sh` 启动，先用样例组合过全部页面；模拟盘跑两周再接实盘；仅自用，不能做成收费服务。 |
| [tradoor-terminal/tradoor](https://github.com/tradoor-terminal/tradoor) | 535 | 新增 | 浏览器加密交易终端：26 所行情、订单簿热力图、DOM、自写指标与回测（Rust/WASM，AGPL）。 | 官网直接用或自托管；先只读行情，要下单时 API key 用只读权限分步放开。 |

### 求职

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [zeqi](https://github.com/banbanzhige/zeqi) | 254 | 新增 | 本机求职决策台：聚合 Boss、智联、猎聘、51job 等六渠道岗位，量化筛岗与推送（PolyForm 非商用）。 | Windows 桌面版双击即用；先只开聚合推送，自动沟通逐个确认；投递前自行复核职位。 |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 645 | 新增 | 中国裁员自救手册：N+1/2N、失业金、社保衔接、现金流，逐条附政策原文与核验日期。 | 平时通读存档；被裁按「先谈补偿再办申领」执行；金额条款按当地最新政策复核。 |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 206 | 新增 | AI 岗位 STAR 简历技能：双语范例、真实 JD 参照、HTML/LaTeX 模板（MIT）。 | 装进编码助手贴 JD 出定制简历，LaTeX 模板导 PDF；每条经历按四要素自查。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | 本地插件把 agent 工具输出挡在上下文外，10KB 以上输出中位数省 99.4% 字节，支持 11 个 agent（插件免费，云网关付费）。 | npm 装 context-mode 接 agent 钩子，数据在本机；长调试会话收益最大。 |
| [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | Rust 推理引擎，把模型分层摊到 GPU、内存、SSD，普通电脑跑大模型，接 Pi、Codex 等现成 agent。 | 官网装全平台客户端，或 curl 装 CLI；本机起服务当 agent 后端，省云 GPU 租金。 |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | 新增 | Cloudflare 官方安全审计技能：整库审计、CI 增量复查、六阶段沙箱复现（MIT）。 | 对 agent 说 `security audit this codebase`；先单库审计再接 CI；子任务与依赖拉取前会先征求确认。 |
| [sculta](https://github.com/wrong-nebula/sculta) | 20,679 | 新增 | 纯 Rust 无头 3D 建模引擎：声明式管道语言做布尔、倒角、抽壳，替代 953MB 的 Blender 栈（GPL）。 | 装 CLI 或走 MCP；模型写成 Sculta-Pipe 管道；STEP/GLB 导出交下游。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 (+1,274) |  | 工程 | 工具输出挡在上下文外的本地插件，见推荐 |
| 2 | [gpui](https://github.com/zed-industries/gpui) | 6,137 (+649) | 新增 | 工程 | Zed 开源的 GPU 加速 Rust UI 框架 |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 (+927) |  | 工程 | 多平台 IM 机器人开发平台 |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,485 (+1,090) | 新增 | 工程 | 自主渗透测试平台，仅记录排行 |
| 5 | [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 2,215 (+108) | 新增 | 工程 | 流放之路 2 构筑规划工具，无描述 |
| 6 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 (+1,416) | 新增 | 工程 | Cloudflare 官方安全审计技能，见推荐 |
| 7 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 (+607) | 新增 | 工程 | 全球实时事件仪表盘 |
| 8 | [OpenBot](https://github.com/CopilotKit/OpenBot) | 15,591 (+229) | 新增 | 工程 | CopilotKit 的自托管 bot 框架；与上期推荐的 nightly-labs/openbot 同名不同项目 |
| 9 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,228 (+342) | 新增 | 工程 | NousResearch 的 agent 框架 |
| 10 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,854 (+1,109) | 新增 | 工程 | 让 agent 按最小改动写代码的提示词工具 |
| 11 | [router](https://github.com/weave-os/router) | 6,355 (+293) | 新增 | 工程 | 按提示词路由模型的网关，换端点即用 |
| 12 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 10,154 (+1,618) | 新增 | — | 成人内容聚合客户端，仅记录排行 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。期数是本地累计采样见到该项目在榜的次数。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 (+8,325) |  | 工程 | 模型分层摊到 GPU、内存、SSD 的推理引擎 |
| 2 | [basalt](https://github.com/jesdga95/basalt) | 6,514 (+3,362) |  | 工程 | Blackwell 显卡优化的本地推理引擎，在榜 7 期 |
| 3 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 11,327 (+3,784) | 新增 | 工程 | 红队安全研究项目，仅记录排行 |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 (+4,248) | 新增 | 工程 | 同日榜第 3 |
| 5 | [openui](https://github.com/thesysdev/openui) | 23,200 (+5,302) |  | 设计 | 对话内直接展示结果组件，在榜 8 期 |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 61,793 (+9,798) |  | 工程 | 把个人电脑变成本地模型服务 |
| 7 | [openworker](https://github.com/andrewyng/openworker) | 23,363 (+2,656) |  | 工程 | 按权限整理本地文件与桌面任务 |
| 8 | [infisical](https://github.com/Infisical/infisical) | 33,924 (+2,254) |  | 工程 | 集中管理密钥、证书与访问权限 |
| 9 | [orca](https://github.com/stablyai/orca) | 178,185 (+19,818) |  | 工程 | 用自己的编码助手并行跑任务的工作区，在榜 9 期 |
| 10 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 (+2,655) | 新增 | 工程 | 同推荐榜单 |
| 11 | [omlx](https://github.com/jundot/omlx) | 25,602 (+1,245) |  | 工程 | Apple Silicon 推理服务，带批处理与 SSD 缓存 |
| 12 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 (+5,515) |  | 设计 | 品牌设计系统整理成 DESIGN.md，在榜 9 期 |
| 13 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 8,244 (+3,177) | 新增 | 工程 | 桌面一体化本地 AI 工作室 |
| 14 | [unsloth](https://github.com/unslothai/unsloth) | 83,714 (+2,659) | 新增 | 工程 | 本地 GUI 运行或训练语言模型 |
| 15 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,403 (+1,291) |  | 工程 | Bitcoin Core 开发仓库，在榜 6 期 |
| 16 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 (+1,817) | 新增 | 工程 | 同日榜第 7 |
| 17 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,607 (+1,389) |  | 副业 | WhatsApp 客户管理自托管模板 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | 工程 | dsh 内调用第三方模型的插件，授权未核验 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,299 |  | 2026-09-30 | 设计 | Rust 写的照片编辑器 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,503 |  | 2026-10-17 | 工程 | Wi-Fi 整理 Android TV 预装应用 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | 2026-09-24 | 工程 | 把个人电脑变成本地模型服务 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 52,172 |  | 2026-10-31 | 工程 | 理解软件原理并试写自己的实现 |
| 6 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 50,065 |  | 2026-10-25 | 工程 | 手机用 DeepSeek Harness 或遥控电脑 |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,187 |  | 2026-09-23 | 工程 | 多个模型订阅并作一个调用入口 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,482 |  | 2026-10-08 | 工程 | 安全评估研究平台，仅记录排行 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,326 |  | 2026-09-18 | 工程 | 把文本判断转成选项、分数或是否值 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,798 |  | 2026-09-29 | 工程 | 拖入文件本机转换格式，不上传 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,345 |  | 2026-10-08 | 设计 | 机器与系统画成可交互等距图 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 29,589 |  | 2026-10-29 | 设计 | 修改已生成界面，去掉千篇一律观感 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,024 |  | 2026-09-26 | 设计 | 风格提示加样片，指导 agent 拍短片 |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,337 |  | 2026-10-06 | 工程 | 不改权重，按任务反馈调整助手行为 |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,014 |  | 2026-10-16 | 工程 | DeepSeek 大规模部署推理框架 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,452 |  | 2026-10-31 | 工程 | 自主多步任务 agent 原型 |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,035 |  | 2026-09-16 | 工程 | agent 操作网页与浏览器任务 |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,588 |  | 2026-09-24 | 设计 | Android 上的 SteamOS 式游戏界面 |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,880 |  | 2026-10-29 | 工程 | 三平台的文件下载管理器 |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 23,853 |  | 2026-10-18 | 工程 | GeForce 张量运算限制调整，未实测 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,028 |  | 2026-09-30 | 工程 | Rust 的 PDF 读取编辑器 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,254 |  | 2026-10-07 | 工程 | 纯 Rust 参数化 3D CAD，支持 MCP |
| 23 | [sculta](https://github.com/wrong-nebula/sculta) | 20,663 | 新增 | 2026-12-02 | 工程 | 纯 Rust 无头 3D 建模引擎，见推荐 |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,837 |  | 2026-09-30 | 设计 | 纯 Rust 非线性视频编辑器 |
| 25 | [math](https://github.com/openai/math) | 19,596 |  | 2026-10-06 | 工程 | OpenAI 数学相关仓库，无描述 |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,253 |  | 2026-10-07 | 工程 | 纯 Rust 文字处理软件 |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,162 |  | 2026-09-16 | 设计 | macOS 图像编辑，定位 Photoshop 替代 |
| 28 | [rea-video](https://github.com/JuneYaooo/rea-video) | 18,575 |  | 2026-10-29 | 设计 | 逐镜头拆解视频并给复刻方法 |
| 29 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,532 |  | 2026-11-03 | 工程 | Jane Street 公开的助手技能集 |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 17,691 | 新增 | 2026-10-16 | 工程 | 学习困难知识的 agent 工具集 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 497,654 |  | 2026-04-14 | 工程 | 应用行为到二进制的逆向分析工具 |
| 2 | [skills](https://github.com/mattpocock/skills) | 345,797 |  | 2026-02-03 | 工程 | 工程任务打包成可复用 agent 技能 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 321,952 |  | 2026-01-18 | 工程 | 给编码助手配习惯、记忆与检查机制 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 294,139 |  | 2026-08-13 | 工程 | DeepSeek 助手运行时，插件组装 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 240,712 |  | 2026-01-27 | 工程 | 一份 CLAUDE.md 纠常见编码误区 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,847 |  | 2026-06-12 | 工程 | 引导助手找最小可用改动 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,568 |  | 2026-03-31 | 工程 | Rust 命令行助手运行时公开实现 |
| 8 | [orca](https://github.com/stablyai/orca) | 178,178 |  | 2026-03-17 | 工程 | 管理多个编码助手的工作区 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 160,332 |  | 2026-04-03 | 工程 | 代码与文档转成可查询知识图谱 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,806 |  | 2026-03-11 | 工程 | 给 agent 交付加评审、QA 与证据 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | 2026-03-31 | 设计 | 品牌设计系统的 DESIGN.md 集合 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,762 |  | 2026-02-19 | 设计 | 用参考图和浏览器检查引导网页设计 |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 126,547 |  | 2026-04-09 | 工程 | 本机开源语音工作台，646 种语言 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,435 |  | 2026-04-04 | 工程 | 缩短回复与工具输出，原文可恢复 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,419 |  | 2026-02-15 | 工程 | 工程实践打包成 agent 技能 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,377 |  | 2026-03-02 | 工程 | 管理多个助手与工作分配的应用 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,915 |  | 2026-02-24 | 工程 | 跨平台读取搜索公开内容的连接器 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,083 |  | 2026-04-28 | 设计 | 本地优先协作设计工作区 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,137 |  | 2026-04-15 | 设计 | 想法或代码库转成交互图解 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,128 |  | 2026-03-06 | 工程 | 单 GPU 自动跑 nanochat 实验 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 100,233 |  | 2026-03-10 | 设计 | HTML 组织素材渲染成 MP4 |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 98,383 |  | 2026-02-08 | 工程 | 手机或另一台电脑控制编码助手 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | 工程 | dsh 内调用第三方模型，条款未核验 |
| 24 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,401 |  | 2026-05-31 | 工程 | 自托管 AI 工作区 |
| 25 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,290 |  | 2026-03-15 | 工程 | 代码转成可探索知识图谱 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,759 |  | 2026-02-13 | 工程 | 一个端点路由模型请求，按额度切换 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 |  | 2026-01-08 | 工程 | 全球实时事件仪表盘附 API |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,722 |  | 2026-01-22 | 工程 | 压缩开发命令输出省 token |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,151 |  | 2026-04-04 | 求职 | 职位与简历逐条打分再定制投递 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,249 |  | 2026-03-29 | 设计 | 助手组织的视频生产全流程 |
