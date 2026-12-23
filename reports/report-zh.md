# GitHub 项目雷达（2026-12-23）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为抓取快照。

本期核实后跳过：matheusmongarde/garimpo 有完整代码，但 README 顶部「Pedágio」要求关注 X、登记排行榜、给别的仓库点星并加 WhatsApp 群，判定为互推换量；bharinosha/stock-research、zeeekh35k/ai-trading-agent、yyexee/ai-stock-screener、nekt0/free-trading-apis 均 10 天内新建、共用「Open the analysis test system」外链且 fork 个位数到几十，其中 stock-research 免费安装但配额走付费账户，一并跳过。本期无新撤回。

## 一、推荐榜单

「新增」标记本期首次进入推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [k-graph-saas](https://github.com/KrisWuli006/k-graph-saas) | 947 | 新增 | 多租户知识图谱 SaaS：上传文档抽取实体关系建图谱，Docker 自托管（MIT，基于 Yuxi）。 | `docker compose up` 起服务，先导一份文档试问答；变现：企业知识库按项目交付，同类 FastGPT 托管 1 万元起/月。 |
| [contentskills](https://github.com/blotato/contentskills) | 1,026 | 新增 | agent 短视频技能包：写分镜、本地渲染、浏览器审片（MIT）。 | 让 agent 按仓库链接 setup，再出首版；变现：AI 短视频接单，直客 8 条/月 $1,500–4,000（Upwork 挂牌）。 |
| [youtube-research-skills](https://github.com/TubeLabHQ/youtube-research-skills) | 1,732 |  | YouTube 选题与竞品技能包：找爆款、拆竞品与变现缺口，部分需付费套餐（MIT）。 | `npx skills add TubeLabHQ/youtube-research-skills` 装进 agent，先给频道出报告。变现：选题调研 300–800 元/份，包月 1,000 元起。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,122 |  | 32 个营销技能：调研、定位、文案、SEO、广告与邮件，含本地商家包（MIT）。 | `npx skills add boringmarketer/boring-marketing-skills` 装进 agent，先筛选商家客户。变现：本地商家代运营 1,500–3,000 元/月。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 942 |  | 自托管 SEO 与 AI 可见性工具：查排名与引用（AGPL）。 | 按文档部署到自有 Cloudflare（pnpm 可本地起）；接自己 key 测一站。变现：AI 可见性月报 500–2,000 元/月/站。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 | 新增 | HKUDS 多 agent 交易研究框架：回测、数据源与 agent 编排（MIT）。 | 按 README 装 `vibe-trading-ai`，配模型 key 先跑示例回测；只当研究工具，不直接接实盘。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 777 |  | 期权终端：Greeks、风险提醒、模拟盘与 SEC 文件（PolyForm 非商用）。 | `./start.sh` 启动，先用样例组合过全部页面；模拟盘跑两周再接实盘；仅自用，不能做收费服务。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 572 |  | 按新闻真实发布时间回测美股，防前视偏差，带 LLM 榜单与冻结数据（MIT）。 | `riskaware backtest` 对比持有与均线策略；抽查一笔交易的新闻时间戳；部分新闻源需授权。 |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 50,189 |  | K 线基础模型：45 家交易所数据预训练，AAAI 2026，含推理与微调脚本（MIT）。 | 从 Hugging Face 拉权重，先在自选标的做样本外预测对比；只当研究模型，不直接用于实盘。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [open-code-review](https://github.com/alibaba/open-code-review) | 60,206 | 新增 | 阿里开源代码评审工具：确定性流水线加 LLM 出逐行意见（Apache-2.0）。 | `npx skills add alibaba/open-code-review` 接进 agent；没独立 key 选 delegation 模式走现有订阅。 |
| [res](https://github.com/alextnetto/res) | 342 | 新增 | agent 技能：把竞品 SaaS 逆向成重建知识库，含页面与数据模型（MIT）。 | `claude plugin marketplace add alextnetto/res`；用试用账号在独立 Chrome 配置跑，先出 REPORT.html。 |
| [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 7,698 | 新增 | CSS 转场片段库加 agent 技能，基础免费、Pro 需登录（自定义许可，禁再分发）。 | `npx skills add Jakubantalik/transitions.dev` 接入；Pro 转场需 `npx transitions-dev login`。 |
| [anarlog](https://github.com/fastrepl/anarlog) | 13,537 |  | 本地 AI 会议记事本：听设备音频转写，笔记存本机，Granola 替代（MIT）。 | macOS：`brew install --cask anarlog`；先跑例会看转写，再选本机 Whisper 或自备 key 开总结。 |
| [take-home-assignments](https://github.com/thita-ai/take-home-assignments) | 400 |  | 170 家科技公司 take-home 题：题型、时限、评分标准与练习题（MIT）。 | 按目标公司打开文件夹，读题型后限时做练习题；投真岗前对照评分点自查，日期需复核。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数列含今日新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 10,043 (+2,976) | 新增 | 工程 | NVIDIA 计算机操作 agent 研究工具 |
| 2 | [google/GNM](https://github.com/google/GNM) | 8,674 (+1,059) | 新增 |  | Google 参数化人体模型与感知栈 |
| 3 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 12,384 (+494) | 新增 | 工程 | DeepSeek 分布式文件系统，面向训练 |
| 4 | [google/skills](https://github.com/google/skills) | 26,957 (+430) | 新增 | 工程 | Google 产品与技术的 agent 技能 |
| 5 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 54,499 (+539) | 新增 | 工程 | 3,900+ 条可复用 agent 技能合集 |
| 6 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 (+744) | 新增 | 投资 | HKUDS 个人交易 agent 框架 |
| 7 | [NVIDIA/garak](https://github.com/NVIDIA/garak) | 12,733 (+508) | 新增 | 工程 | LLM 漏洞扫描器 |
| 8 | [google-research/harness2](https://github.com/google-research/harness2) | 32,779 (+839) | 新增 | 工程 | 不改权重，按任务反馈调整助手行为 |
| 9 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 60,206 (+419) | 新增 | 工程 | 阿里开源的代码评审工具，见推荐 |
| 10 | [openhackai/OpenHack](https://github.com/openhackai/OpenHack) | 5,396 (+821) | 新增 | 工程 | 开源渗透测试 agent 套件，仅记录 |
| 11 | [MengTo/Skills](https://github.com/MengTo/Skills) | 13,403 (+571) | 新增 | 设计 | 设计师与开发者的 agent 技能集 |
| 12 | [1jehuang/jcode](https://github.com/1jehuang/jcode) | 23,857 (+269) | 新增 | 工程 | Rust 写的高性能编码 agent |
| 13 | [twbs/bootstrap](https://github.com/twbs/bootstrap) | 175,533 (+310) | 新增 | 工程 | 最流行的前端 CSS 框架 |
| 14 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 167,916 (+1,255) | 新增 | 设计 | UI/UX 设计智能 agent 技能 |
| 15 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 13,537 (+648) |  | 工程 | 本地 AI 会议记事本，见推荐 |
| 16 | [earendil-works/pi](https://github.com/earendil-works/pi) | 128,772 (+534) | 新增 | 工程 | AI agent 工具包与编码 CLI |
| 17 | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 7,698 (+495) | 新增 | 设计 | CSS 转场片段库加技能，见推荐 |
| 18 | [vitejs/vite](https://github.com/vitejs/vite) | 84,918 (+291) | 新增 | 工程 | 前端构建与开发服务器 |
| 19 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 11,066 (+1,287) |  | 设计 | 用代码做发布片的动效技能 |
| 20 | [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 101,145 (+858) | 新增 |  | 实时换脸与一键深度伪造 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数列含本周新增。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 11,065 (+8,028) |  | 设计 | 用代码做发布片的动效技能 |
| 2 | [openai/plugins](https://github.com/openai/plugins) | 12,872 (+3,920) |  | 工程 | OpenAI 官方插件仓库 |
| 3 | [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 75,306 (+5,211) |  | 工程 | Claude Code 工程实践教程 |
| 4 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 22,881 (+7,614) |  | 工程 | 红队自主渗透测试 agent，仅记录排行 |
| 5 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 12,384 (+1,383) | 新增 | 工程 | DeepSeek 分布式文件系统，面向训练 |
| 6 | [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 3,811 (+2,253) | 新增 | 工程 | Rust 写的原生 Teams 聊天客户端 |
| 7 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 33,794 (+11,708) |  | 工程 | Rust 写的 Windows 任务管理器 |
| 8 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | 7,830 (+2,379) | 新增 | 工程 | Gemini API 与 SDK 技能包 |
| 9 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 24,722 (+7,768) |  |  | 成人内容聚合客户端，仅记录排行 |
| 10 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 13,536 (+2,823) | 新增 | 工程 | 本地 AI 会议记事本，见推荐 |
| 11 | [mattpocock/skills](https://github.com/mattpocock/skills) | 355,832 (+7,707) | 新增 | 工程 | 工程任务打包成可复用 agent 技能 |
| 12 | [commaai/openpilot](https://github.com/commaai/openpilot) | 66,614 (+2,160) | 新增 | 工程 | 给 300 多款车升级辅助驾驶 |
| 13 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 54,498 (+2,515) | 新增 | 工程 | 3,900+ 条可复用 agent 技能合集 |
| 14 | [horizon-rust/horizon](https://github.com/horizon-rust/horizon) | 15,866 (+2,217) | 新增 | 工程 | 用 Rust 重写 Minecraft 26.3 |
| 15 | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 16,491 (+1,867) | 新增 | 工程 | 带 150+ 安全工具的 MCP 渗透套件 |
| 16 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 42,812 (+2,103) | 新增 | 投资 | HKUDS 个人交易 agent 框架 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [storytold/photocraft](https://github.com/storytold/photocraft) | 85,654 |  | 2026-09-30 | Rust | Rust 写的照片编辑器 |
| 2 | [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 66,193 |  | 2026-10-17 | Python | Wi-Fi 清理 Android TV 预装应用 |
| 3 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | 55,150 |  | 2026-10-31 | Rust | 理解软件原理并试写自己的实现 |
| 4 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 50,321 |  | 2026-10-08 | Go | 安全评估研究平台，仅记录排行 |
| 5 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 41,014 |  | 2026-12-15 | Python | macOS 语音与屏幕 agent |
| 6 | [KnifeLemon/Filee](https://github.com/KnifeLemon/Filee) | 38,723 |  | 2026-09-29 | C# | 拖入文件本机转换格式，不上传 |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 36,491 |  | 2026-12-02 | Rust | 纯 Rust 无头 3D 建模引擎 |
| 8 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 33,799 |  | 2026-10-12 | Rust | Rust 写的 Windows 任务管理器 |
| 9 | [heydamir/unslop](https://github.com/heydamir/unslop) | 33,119 |  | 2026-10-29 | JavaScript | 修改已生成界面，去掉千篇一律观感 |
| 10 | [google-research/harness2](https://github.com/google-research/harness2) | 32,779 |  | 2026-10-06 | Python | 不改权重，按任务反馈调整助手行为 |
| 11 | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 32,777 |  | 2026-10-08 | JavaScript | 机器与系统画成可交互等距图 |
| 12 | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 32,336 |  | 2026-09-26 | JavaScript | 风格提示加样片，指导 agent 拍短片 |
| 13 | [anthropics/rattle](https://github.com/anthropics/rattle) | 31,965 | 新增 | 2026-12-17 | Rust | Anthropic 形式验证语言研究预览，不维护 |
| 14 | [deepseek-ai/DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,211 |  | 2026-10-16 | Python | DeepSeek 大规模部署推理框架 |
| 15 | [anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 26,684 |  | 2026-10-29 | Rust | 三平台的文件下载管理器 |
| 16 | [deepseek-ai/dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,693 |  | 2026-10-31 | TypeScript | 自主多步任务 agent 原型 |
| 17 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 24,722 |  | 2026-10-11 | TypeScript | 成人内容聚合客户端，仅记录排行 |
| 18 | [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | 24,720 | 新增 | 2026-11-08 | Rust | Rust 写的 Windows 文件资源管理器 |
| 19 | [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 24,655 |  | 2026-10-18 | C | GeForce 张量运算限制调整，未实测 |
| 20 | [storytold/pdfcraft](https://github.com/storytold/pdfcraft) | 24,279 |  | 2026-09-30 | Rust | Rust 的 PDF 读取编辑器 |
| 21 | [the-shop/mitnc](https://github.com/the-shop/mitnc) | 22,914 | 新增 | 2026-12-19 |  | MIT 改版许可文本，禁用 Anthropic |
| 22 | [tangency-labs/solidcraft](https://github.com/tangency-labs/solidcraft) | 22,672 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 23 | [openai/math](https://github.com/openai/math) | 21,983 |  | 2026-10-06 | Lean | OpenAI 数学相关仓库，无描述 |
| 24 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | 21,370 |  | 2026-11-03 |  | Jane Street 公开的助手技能集 |
| 25 | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 21,286 |  | 2026-10-16 | JavaScript | DSH 提示词与配置管理社区版 |
| 26 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 21,266 |  | 2026-10-29 | Python | 逐镜头拆解视频并给复刻方法 |
| 27 | [storytold/filmcraft](https://github.com/storytold/filmcraft) | 20,245 |  | 2026-09-30 | Rust | 纯 Rust 非线性视频编辑器 |
| 28 | [storytold/wordcraft](https://github.com/storytold/wordcraft) | 19,611 |  | 2026-10-07 | Rust | 纯 Rust 文字处理软件 |
| 29 | [tiann/iDroid](https://github.com/tiann/iDroid) | 19,504 | 新增 | 2026-12-09 | C++ | Android 上原生运行 iOS 系统 |
| 30 | [gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles) | 19,464 | 新增 | 2026-11-07 | Rust | Rust 文件管理器，双栏标签与预览 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [morluto/rea](https://github.com/morluto/rea) | 508,413 |  | 2026-04-14 | TypeScript | 应用行为到二进制的逆向分析工具 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 355,832 |  | 2026-02-03 | Shell | 工程任务打包成可复用 agent 技能 |
| 3 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 327,157 |  | 2026-01-18 | JavaScript | 给编码助手配习惯、记忆与检查机制 |
| 4 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 299,076 |  | 2026-08-13 | TypeScript | DeepSeek 助手运行时，插件组装 |
| 5 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 242,782 |  | 2026-01-27 |  | 一份 CLAUDE.md 纠常见编码误区 |
| 6 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 218,574 |  | 2026-06-12 | JavaScript | 引导助手找最小可用改动 |
| 7 | [stablyai/orca](https://github.com/stablyai/orca) | 206,714 |  | 2026-03-17 | TypeScript | 管理多个编码助手的工作区 |
| 8 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 194,156 |  | 2026-03-31 | Rust | Rust 命令行助手运行时公开实现 |
| 9 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 164,211 |  | 2026-04-03 | Python | 代码与文档转成可查询知识图谱 |
| 10 | [garrytan/gstack](https://github.com/garrytan/gstack) | 145,491 |  | 2026-03-11 | TypeScript | 给 agent 交付加评审、QA 与证据 |
| 11 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 144,681 |  | 2026-03-31 |  | 品牌设计系统的 DESIGN.md 集合 |
| 12 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 134,457 |  | 2026-04-09 | Python | 本机开源语音工作台，646 种语言 |
| 13 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 132,671 |  | 2026-02-19 | JavaScript | 用参考图和浏览器检查引导网页设计 |
| 14 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 128,357 |  | 2026-04-04 | Go | 缩短回复与工具输出，原文可恢复 |
| 15 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 126,380 |  | 2026-02-15 | JavaScript | 工程实践打包成 agent 技能 |
| 16 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 123,856 |  | 2026-03-02 | TypeScript | 管理多个助手与工作分配的应用 |
| 17 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 123,112 |  | 2026-02-24 | Python | 跨平台读取搜索公开内容的连接器 |
| 18 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 113,548 |  | 2026-04-15 | JavaScript | 想法或代码库转成交互图解 |
| 19 | [nexu-io/open-design](https://github.com/nexu-io/open-design) | 113,181 |  | 2026-04-28 | TypeScript | 本地优先协作设计工作区 |
| 20 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 112,532 |  | 2026-03-10 | TypeScript | HTML 组织素材渲染成 MP4 |
| 21 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 109,321 |  | 2026-02-08 | TypeScript | 手机或另一台电脑控制编码助手 |
| 22 | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 102,785 |  | 2026-03-06 | Python | 单 GPU 自动跑 nanochat 实验 |
| 23 | [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 101,144 |  | 2026-09-24 | JavaScript | dsh 内调用第三方模型，条款未核验 |
| 24 | [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 97,440 |  | 2026-03-15 | TypeScript | 代码转成可探索知识图谱，转入 KnowifyLab |
| 25 | [odysseus-dev/odysseus](https://github.com/odysseus-dev/odysseus) | 96,531 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 26 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 96,072 |  | 2026-01-08 | TypeScript | 全球实时事件仪表盘附 API |
| 27 | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 95,800 |  | 2026-02-13 | TypeScript | 一个端点路由模型请求，按额度切换 |
| 28 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | 90,885 |  | 2026-01-22 | Rust | 压缩开发命令输出省 token |
| 29 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 90,574 |  | 2026-03-29 | Python | 助手组织的视频生产全流程 |
| 30 | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 90,190 |  | 2026-04-04 | JavaScript | 职位与简历逐条打分再定制投递 |
