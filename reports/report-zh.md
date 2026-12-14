# GitHub 项目雷达（2026-12-14）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为今日抓取快照。「新增」标记相对上一期报告（12-11）首次进入该表格的项目。本期核实了 23 个仓库，README 抽检剔除了 3 个：`LOOSER113/gocryptotrader-bot` 的下载按钮指向作者自己的 github.io（exe 不在仓库里），附带 ETH/TRON/BTC 收款地址、伪造安装量徽章、无 license、0 fork；`Ryze-AI-Adgent/shopify-mcp` 与 `seo-skills` 全篇是 get-ryze.ai 的 utm 引流链接，技能只能吃 CSV、付费连接器在对方平台，0 fork、建仓当天后再没 push。这两类已写进脚本的 README 抽检规则，下期自动过滤。自称「TradingView 血统」的 jastxmarket 仍只有 2 fork、营销话术为主，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,583 |  | 竞品营销拆解工具（MIT）：给它一个网站或 App 链接，它去扒广告库、追踪像素、SEO 页面模板、社媒和创始人动态等公开证据，写出一份每条都有出处、查不到的列为 unknown 的营销打法报告；有 CLI、MCP server 和本地网页界面，跑在你已有的 Claude Code 或 Codex 订阅上。 | 终端跑 `npx reverse-engineer-marketing <竞品链接>`，等它收集完读报告，按证据仿照对方的 winning ads 和 SEO 模板。变现：给跨境卖家和独立站主做竞品营销拆解，一份报告报 500–2000 元或按月订阅。注意 README 内嵌作者自家 UGC 素材库（9 美元/条起）的推广，工具本身免费。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,058 |  | 32 个营销技能包（MIT，免费）：市场研究、定位、文案、落地页、SEO、AI 搜索、广告、邮件、内容，外加一个本地商家深度包；作者是营销出身，技能来自真实投放，不依赖付费工具。 | 任意 agent 里跑 `npx skills add boringmarketer/boring-marketing-skills`；装完输入 `/start-here` 加商家名，它读网站和评价写出品牌文件并指路下一个技能。变现：给本地商家做营销代理，用本地商家包批量做 SEO、评价管理和落地页，按月收服务费。 |
| [contentskills](https://github.com/blotato/contentskills) | 755 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库、口播配音和排期发布技能，全程本地运行、素材不上传。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg。变现：给本地商家按条做短视频，50–100 元/条起；或白标部署给代理公司按月收费，MIT 允许商用。 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 746 |  | 自托管 SEO 和 AI 可见性平台（AGPL-3.0）：部署在自己 Cloudflare 账号上（Workers + D1/KV/R2），用自己模型 key，查 Google 排名和 ChatGPT、Gemini、AI Overviews、Perplexity 四家 AI 回答里怎么提你，带 MCP server。 | 按 docs/SELF_HOSTING.md 部署，配搜索和模型 key，加一个站点开始追踪。变现：给客户网站做「AI 搜索可见性」月度监测，替代按人头收费的 SEO 工具订阅。注意 AGPL：改过代码对外提供服务须开源。 |
| [opengame](https://github.com/nexu-io/opengame) | 6,844 | 新增 | 游戏方向的 agent 技能包（Apache-2.0，1.8GB 仓库）：25 个可玩模板加 prompt 库，让 Claude Code、Codex、DeepSeek 在 Unity、Unreal 里出小游戏，再发布到 TapTap、微信小游戏、抖音、Telegram、itch.io，或转成 9 家广告网络的试玩广告素材。作者是 OpenDesign 团队（nexu-io，同门有 open-design 112k 星、openmotion 19.8k 星，均为 Apache-2.0 开源；GitHub 组织未做认证，README 挂自家模型订阅），不是个人坑。README 明确写了「协议、资质和最终审核提交由用户自己完成」——即打包上传它做，版号、开发者主体、平台协议这些它不碰。 | `npm` 装好后在项目里跑技能，先拿模板改一款 3D 或竖屏小游戏跑通链路，再接发布渠道。变现路径是小游戏广告分成与试玩广告投放。但国内渠道准入门槛在前面：微信、抖音、QQ 小游戏和 TapTap 都要企业主体加软著，付费或内购类还要版号，个人开发者拿不到；CrazyGames、Poki、itch.io、Telegram 和 9 家广告网络属于海外路径，基本不要版号，但开发者账号、收款和税务信息得自己备。没有资质就先走海外渠道。只看过 README 和目录结构，没跑过完整发布链路。 |
| [CV-Tailor](https://github.com/duyunzhoudyz/CV-Tailor) | 163 | 新增 | 本地优先的中文简历工作台（MIT）：一份母版按岗位 JD 定制，确定性规则引擎先跑六维 ATS 体检和 JD 缺口分析，再按需接自己的模型 key 做防编造改写和双语翻译，最后按 210×297mm 标尺导出矢量 PDF 和原生 docx；免注册，数据只存浏览器。 | 用官方托管站 cv-tailor.win 直接开，或自己 `git clone` 起来；导入母版、贴 JD、看体检报告逐条补。变现：给求职者做简历改写的按份服务。仓库 0 fork，只在浏览器里用过托管站的人无法验证自托管路径，重活前先本地跑一遍。 |
| [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 38,176 |  | 装进 Claude Code 的漏洞挖掘技能包（MIT）：85 个技能、16 个斜杠命令、681 个公开披露报告的漏洞模式，覆盖 24 类核心漏洞和企业身份、基础设施攻击矩阵，带 Burp MCP 集成。 | 只在授权范围（HackerOne/Bugcrowd 项目、DVWA、OWASP Juice Shop 练习靶场）里跑。变现：挖到的漏洞按严重级别换赏金。仅限授权测试，README 带第三方赞助商徽章。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,794 |  | 量化交易数学教学仓库（MIT）：10 个级别、50 个公式，每个配一句人话解释、适用场景和可运行的 Python 实现（README 标 152 个函数、226 项测试通过，只依赖 numpy 和 scipy），附量化面试题。作者同期还发了 [awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading)（课程 + 交易 agent 编排，3 天 997 星），两份内容有重叠，不必都看。 | clone 后先 `pytest` 跑一遍测试确认环境，按级别从估值、期权定价学到组合优化；求职向把面试题模块过一遍再配自己的小回测。定位是学习材料，不是可实盘的交易系统。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 645 |  | 本地部署的美股期权交易终端（PolyForm Noncommercial，禁商用）：持仓和希腊字母、盈亏与风险、离场提醒、模拟交易、选股器、四源财经新闻、SEC 文件和交易日志；接 tastytrade、Alpaca、Public 或任意券商 CSV，中英双语，上了 PyPI。 | `pip install zeus-options-terminal`（Python 3.10+）或 clone 跑文档里的快速启动，先接 CSV 或模拟交易熟悉界面，再决定是否挂真实账户。个人自用没问题，商用需另获授权。 |
| [Kronos](https://github.com/shiyu-coder/Kronos) | 49,120 | 新增 | 金融 K 线序列的开源基础模型（MIT）：配套 tokenizer 和预训练权重在 Hugging Face（NeoQuasar），有在线 demo 和微调脚本，用来做行情序列建模、预测和多模型对比。今日进日榜榜尾，但仓库 2025-07 建、最近一次 push 是 2026-04，代码已停更 8 个月。 | 按 README 装依赖、拉 HF 权重跑 demo 推理，再拿自己的分钟或日线数据微调。适合做量化研究里的序列建模基线，不要直接当信号源；停更项目依赖版本会老化，先固定环境。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 553 |  | 按新闻实际发布时间回放市场的美股回测工具：能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的 2020/2022/2026 历史市场数据。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。适合验证别人的「LLM 选股很准」说法。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 87,124 | 新增 | Cloudflare 官方放出的安全审计技能包（MIT）：审计整个代码库、在 CI 里按审计基线复查每个改动，需要深挖时走六阶段隔离 agent 在沙箱里复现漏洞；每条结论带攻击路径、影响、修法和第二路独立复核。README 说明这是他们内部漏洞挖掘流水线长出来的单仓库起点。 | 在要查的仓库里对 agent 说 `security audit this codebase` 或 `security review of this branch against main`，它会先说清跑几个 agent、多久、花多少钱，再开始。适合上线前的自查。只在授权范围内用。 |
| [shannon](https://github.com/KeygraphHQ/shannon) | 53,499 | 新增 | 自主 AI 渗透测试 agent（AGPL-3.0）：读源码找攻击路径，然后真的跑 exploit 证明漏洞，口号是「无利用不报告」；本地命令行跑，支持直接扫 git worktree。 | `npx @keygraph/shannon@latest`，按交互式引导配置后扫自己的 Web 应用或 API。仅限自己拥有或获得授权的资产。AGPL：改过代码对外提供服务须开源。 |
| [llmfit](https://github.com/AlexsJones/llmfit) | 40,284 | 新增 | Rust 写的本地模型适配器选型 CLI（MIT，已上 crates.io）：读本机 CPU、内存、GPU、显存和加速器配置，列出哪些开源模型、哪个量化档位真跑得动，新增多机 GPU 集群模式。 | `cargo install llmfit` 或从 Releases 拿二进制，直接跑就出推荐列表。买机器或接本地推理前先跑一遍，省掉「下完 20GB 权重才发现跑不动」的循环。 |
| [OpenCLI](https://github.com/jackwener/OpenCLI) | 33,347 | 新增 | 把网站变成命令行接口的工具（Apache-2.0）：170+ 内置站点适配器，加浏览器原语（打开、填表、点击、抽取），也能在已登录的 Chrome 里跑自动化，供 Claude Code、Cursor、MCP 调用。 | `npm` 装 CLI 和 Chrome 扩展，先在已登录的站点上跑只读抽取，再逐步加写操作。凡是能网页点的流程都能改成可重跑的命令，适合把日报、对账这类重复操作固化。注意：登录态下的自动化受目标站点条款约束。 |
| [libredesk](https://github.com/abhinavxd/libredesk) | 4,295 | 新增 | 自托管客服台（AGPL-3.0），Go 写的单二进制：邮件、网站实时聊天、WhatsApp 一个收件箱，带可搜索多语言知识库、按知识库答问的 AI 助手、宏、自动分派和报表；Zerodha 技术团队出品，Intercom / Zendesk 的轻量替代。 | 从 Releases 拿二进制或用 Docker 起，接邮箱和 IMAP，把网站聊天气泡嵌进去。变现：给中小商家搭客服工单系统收部署和运维费，替代按坐席收费的 SaaS；也可以自己开小店当客服后台。 |
| [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,732 |  | Nous Research 出品的自改进 agent（README 标 MIT）：内置学习循环——从使用经验里沉淀技能、用的时候改进技能、提醒自己持久化知识、能搜自己过去的对话，跨会话建立对你的理解。 | 按 hermes-agent.nousresearch.com 文档安装，接自己的模型；日常任务交它跑，让它把重复劳动固化成技能。体量大、迭代快，上手前先在小任务里试。 |
| [nod](https://github.com/n8n-io/nod) | 7,517 |  | n8n 出品的开源个人 agent（Apache-2.0），带一台自己的电脑：在真实网站上追发票、准备会议简报、取消试用订阅，动手前先问你；跑在自己机器上，模型自选。 | 从 nod.n8n.io 下载桌面端（macOS 14+ 或 Windows），选模型登录，把「帮我追这批发票」一类任务交给它，每步在界面上批准。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入日榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 39,258 |  | +1,059 | 工程 | 把工具输出挡在编码 agent 上下文之外的本地插件，沙箱加 SQLite FTS5 检索，官方称上下文里少 99% 字节；Claude Code、Codex、Pi、OpenCode 等十余个 harness 通用，无遥测。 |
| 2 | [ponytail](https://github.com/DietrichGebert/ponytail) | 212,176 | 新增 | +1,316 | 工程 | 让 agent 按「最懒的高级工程师」写码的技能包：能删就删，只写解决问题需要的那几行。 |
| 3 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 87,124 | 新增 | +820 | 工程 | Cloudflare 的安全审计技能包：整库审计、CI 复查每个改动、六阶段隔离 agent 沙箱复现，结论带独立复核。 |
| 4 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 12,191 | 新增 | +1,646 |  | 跨平台成人内容聚合客户端（AGPL-3.0）：图集、视频、音声、小说与游戏资源，聚合搜索、排行榜、订阅追更、离线下载。内容成人向，注意所在地合规与版权。 |
| 5 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,288 |  | +604 | 工程 | 开源全球实时情报仪表盘，带 REST API 和 MCP server：地缘政治、冲突、航运咽喉、市场、国家风险。 |
| 6 | [shannon](https://github.com/KeygraphHQ/shannon) | 53,499 | 新增 | +83 | 工程 | 自主 AI 渗透测试 agent：读源码找路径，真跑 exploit 证明漏洞，本地命令行执行。 |
| 7 | [llmfit](https://github.com/AlexsJones/llmfit) | 40,284 | 新增 | +202 | 工程 | Rust CLI：读本机 CPU 内存 GPU 显存，告诉你哪些开源模型和量化档位跑得动，支持多机集群模式。 |
| 8 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,732 |  | +576 | 工程 | Nous Research 的自改进 agent 运行时，从使用经验里沉淀技能，能搜自己的历史对话。 |
| 9 | [Kronos](https://github.com/shiyu-coder/Kronos) | 49,120 | 新增 | +67 | 投资 | 金融 K 线的基础模型（MIT），HF 上有权重和在线 demo；仓库已停更 8 个月。 |
| 10 | [PraisonAI](https://github.com/MervinPraison/PraisonAI) | 10,336 | 新增 | +31 | 工程 | Python agent 框架（MIT），主打完全离线的私有部署，面向受监管和自托管场景。 |
| 11 | [blackbird](https://github.com/antoniaci/blackbird) | 10,953 | 新增 | +67 |  | OSINT 账号搜索 CLI：按用户名或邮箱在 600+ 平台反查，带 PDF/CSV 导出和免费 AI 画像。此仓库是 p1ngul1n0/blackbird 的同源镜像且无 license，优先用上游。 |
| 12 | [libredesk](https://github.com/abhinavxd/libredesk) | 4,295 | 新增 | +134 | 工程 | 单二进制的自托管客服台：邮件、网页实时聊天、WhatsApp 汇成一个收件箱，带知识库、AI 助手、宏和自动分派。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，已与 GitHub 页面当下抓取结果逐条比对一致。本周新增来自页面的 `stars this week`。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入周榜的项目。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 19,098 |  | +8,800 | 工程 | 开源推理引擎，把模型摊到 GPU、内存和 SSD 上分层跑，普通 Mac 和 PC 也能跑大参数模型。 |
| 2 | [icm-architect](https://github.com/RinDig/icm-architect) | 12,047 | 新增 | +5,251 | 工程 | agent 技能：把流程、想法或问题设计成一套 ICM 工作区（用文件夹结构当 agent 架构），也能把现有目录重构成这种结构。 |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,491 | 新增 | +4,981 | 工程 | 多平台 IM 机器人开发平台：Discord、Slack、微信、飞书、钉钉、QQ、WhatsApp 等，编排 agent、知识库与插件。 |
| 4 | [context-mode](https://github.com/mksglu/context-mode) | 39,258 | 新增 | +3,596 | 工程 | 把工具输出挡在上下文之外的编码 agent 插件，官方称省 99% 字节，无遥测。 |
| 5 | [basalt](https://github.com/jesdga95/basalt) | 6,835 |  | +3,397 | 工程 | 针对 NVIDIA Blackwell 优化的本地推理引擎。 |
| 6 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 12,120 |  | +3,924 | 工程 | 红队方向的自主渗透 agent。 |
| 7 | [openui](https://github.com/thesysdev/openui) | 23,436 |  | +4,643 | 工程 | 生成式 UI 的开放标准，让 agent 生成并驱动界面。 |
| 8 | [Strata](https://github.com/Niko1221/Strata) | 62,719 |  | +9,653 | 工程 | 消费级硬件跑大模型的推理引擎，Windows/Linux/Mac 一键安装，覆盖 Intel、AMD、NVIDIA、Apple。 |
| 9 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,288 | 新增 | +2,340 | 工程 | 全球实时情报仪表盘，带 REST API 和 MCP server。 |
| 10 | [orca](https://github.com/stablyai/orca) | 180,261 |  | +19,830 | 工程 | 用自己的编码助手订阅并行跑一支 bot 舰队，桌面、手机、远程运行时都有。在榜 10 期。 |
| 11 | [openworker](https://github.com/andrewyng/openworker) | 23,486 |  | +2,385 | 工程 | Andrew Ng 团队的开源 agent 工作台，仓库暂无一句话简介。在榜 5 期。 |
| 12 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 8,646 | 新增 | +3,362 | 工程 | 桌面端一体化本地 AI 工作室：聊天、图像与视频生成加编码 agent，免 Docker 免终端。 |
| 13 | [infisical](https://github.com/Infisical/infisical) | 34,026 |  | +1,735 | 工程 | 开源密钥与证书管理平台，含面向 AI agent 的凭据管控。在榜 5 期。 |
| 14 | [unsloth](https://github.com/unslothai/unsloth) | 83,878 |  | +2,418 | 工程 | 跑和训练 LLM、扩散模型的本地界面，支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、Gemma 4、FLUX 等。 |
| 15 | [OpenCLI](https://github.com/jackwener/OpenCLI) | 33,347 | 新增 | +1,483 | 工程 | 把网站变成 CLI：170+ 站点适配器加浏览器原语，能在已登录的 Chrome 里跑自动化供 agent 调用。 |
| 16 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140,209 |  | +4,664 | 设计 | 把各品牌设计系统整理成 DESIGN.md 的合集，丢进项目让编码 agent 照着出界面。在榜 10 期。 |
| 17 | [hindsight](https://github.com/hindsightai/hindsight) | 72,624 | 新增 | +7,709 | 工程 | 让 agent 长期学习的记忆系统，附论文与基准。 |
| 18 | [omlx](https://github.com/jundot/omlx) | 25,681 |  | +1,041 | 工程 | Apple Silicon 上的 LLM 推理服务，带连续批处理和 SSD 缓存，从菜单栏管理。在榜 5 期。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,738 |  | +5,253 | 工程 | agent 技能：把想法、方案或代码库画成交互图或一页结论，10 种图型，带架构诊断和 PR 讲解。在榜 4 期。 |

## 四、季榜

GitHub 没有官方季榜，这是用 Search API 查的「近 90 天新建、star 最多的 30 个」，按 star 排序，非官方排行。「新增」标记相对上期首次进榜的项目。

| 排名 | 项目 | 星数 | 新增 | 新建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,017 |  | 2026-09-24 | JavaScript | DeepSeek Harness 插件：装上即可免登录、免注册、免 API Key 用前沿模型，作者称不限量。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,406 |  | 2026-09-30 | Rust | 用纯 Rust 从零写的开源照片编辑器。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,665 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV / Google TV 卸载预装，改成 Apple TV 风格的桌面。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 62,719 |  | 2026-09-24 | C++ | 消费级硬件跑大模型的推理引擎，一键安装覆盖四家硬件。 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 52,436 |  | 2026-10-31 | Rust | 拆解任意软件的工作原理，再照着做出自己的版本。 |
| 6 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 52,100 |  | 2026-10-25 | Dart | 把 DeepSeek Harness 装进口袋：手机本机运行，也能遥控电脑。 |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,467 |  | 2026-09-23 | Go | 把手上所有订阅（Claude、ChatGPT、Copilot、GLM、Kimi Code）汇成池子给任意 agent 用，一个用完接下一个。 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 40,479 |  | 2026-10-08 | Go | 自托管的自主渗透测试系统，模型无关，结论要带证据。 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,332 |  | 2026-09-18 | Python | 非自回归的决策引擎：一次前向就给带类型的选项、分数和是否判断，100+ 语言。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 36,004 |  | 2026-09-29 | C# | 离线文件转换器：拖拽换 300+ 格式，图片、PDF、Office、HWP、音视频、电子书、压缩包，不上传、不依赖 Office。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,422 |  | 2026-10-08 | JavaScript | agent 技能：给真实机械和复杂系统画可交互的等距插图，输出 SVG，可加 WebGL 和 3D 效果。 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 29,914 |  | 2026-10-29 | JavaScript | 把「一眼 AI」的界面改成有设计感的界面，技能形式。 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,459 |  | 2026-09-26 | JavaScript | 用代码做片的风格工具箱：99 种现成风格，每种是提示词加一部纯代码生成的样片，不用视频模型。 |
| 14 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,029 |  | 2026-10-16 | Python | DeepSeek 官方的规模化推理框架。 |
| 15 | [harness2](https://github.com/google-research/harness2) | 28,584 |  | 2026-10-06 | Python | Google Research 的 agent harness，仓库无一句话简介。 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,470 |  | 2026-10-31 | TypeScript | DeepSeek 关于更自主的 agent 系统的原型。 |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,052 |  | 2026-09-16 | Python | browser-use 团队的网页 agent，主打又快又便宜。 |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,723 |  | 2026-09-24 | Kotlin | 把 SteamOS 的体验搬到 Android。 |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 24,138 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器，Windows/Mac/Linux。 |
| 20 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,090 |  | 2026-09-30 | Rust | 纯 Rust 从零写的 PDF 阅读与编辑器。 |
| 21 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 23,931 |  | 2026-10-18 | C | 给 20/30/40 系 GeForce 解锁被限的 AI 算力，作者称 FP16/BF16/TF32 张量吞吐最高翻倍。 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,403 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD 应用，桌面、网页，可通过 MCP 自动化。 |
| 23 | [filmcraft](https://github.com/storytold/filmcraft) | 19,882 |  | 2026-09-30 | Rust | 纯 Rust 从零写的非线性视频编辑器。 |
| 24 | [wordcraft](https://github.com/storytold/wordcraft) | 19,295 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件。 |
| 25 | [math](https://github.com/openai/math) | 20,054 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无一句话简介。 |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19,177 |  | 2026-09-16 | Swift | 面向 Mac 的 Photoshop 替代品。 |
| 27 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,721 |  | 2026-11-03 |  | Jane Street 的 agent 技能集合。 |
| 28 | [rea-video](https://github.com/JuneYaooo/rea-video) | 18,865 |  | 2026-10-29 | Python | 逐镜头逆向任意视频：是拍的、AI 生成的还是代码做的，再给出复刻方法，输出 VIDEO.md。 |
| 29 | [sculta](https://github.com/wrong-nebula/sculta) | 23,894 |  | 2026-12-02 | Rust | 1.2MB 的纯 Rust 3D 建模引擎，面向 agent，带 CLI 和 MCP server，做无头 Blender 的替代。 |
| 30 | [Argus](https://github.com/Ray-lea/Argus) | 18,391 | 新增 | 2026-10-12 | Rust | Rust + GPUI 写的现代 Windows 任务管理器（AGPL-3.0）。 |

## 五、年榜

GitHub 没有官方年榜，这是用 Search API 查的「近 365 天新建、star 最多的 30 个」，按 star 排序，非官方排行。「新增」标记相对上期首次进榜的项目。

| 排名 | 项目 | 星数 | 新增 | 新建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 498,550 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 346,453 |  | 2026-02-03 | Shell | Matt Pocock 自己 .agents 目录里的工程技能集合。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 322,495 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系：技能、本能、记忆、安全和调研优先的开发流程。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 294,556 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness，一切皆插件。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 240,988 |  | 2026-01-27 |  | 一个 CLAUDE.md，按 Karpathy 对 LLM 写码坑点的观察改进 Claude Code 表现。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 212,176 |  | 2026-06-12 | JavaScript | 让 agent 像最懒的高级工程师那样写码，能删就删。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,524 |  | 2026-03-31 | Rust | 一个由 agent 自行开发维护的 Rust 博物馆展项，无人工介入。 |
| 8 | [orca](https://github.com/stablyai/orca) | 180,261 |  | 2026-03-17 | TypeScript | 用自己的订阅并行跑一支编码 bot 舰队，桌面、手机、远程运行时。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 160,651 |  | 2026-04-03 | Python | 把代码库连同文档、SQL、配置和 PDF 变成可查询的知识图谱，本地 AST 解析，不用向量库。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,905 |  | 2026-03-11 | TypeScript | 让 agent 写的代码可信：评审、QA、危险命令拦截、自带证据的 PR。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140,209 |  | 2026-03-31 |  | 各品牌设计系统整理成的 DESIGN.md 合集。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 129,006 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导、参考图和浏览器复查，替代千篇一律的 AI 页面。 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,595 |  | 2026-04-04 | Go | 让 agent 少说废话的本地代理和技能，答案变短、工具输出变小，原文可还原。 |
| 14 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 127,145 |  | 2026-04-09 | Python | 全本地的 ElevenLabs 替代：声音克隆、声音设计、视频配音、听写、转写和有声书，646 种语言。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,608 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包，面向生产级代码。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,632 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 120,094 |  | 2026-02-24 | Python | 给 agent 装上读全网的眼睛：Twitter、Reddit、YouTube、GitHub、B 站、小红书，一个 CLI，零 API 费。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,161 |  | 2026-04-28 | TypeScript | 本地优先的协作式 AI 设计工作区：动效、原型、网站、应用、仪表盘、演示、图片、视频。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,738 |  | 2026-04-15 | JavaScript | 把想法、方案或代码库变成交互图或一页结论的 agent 技能。 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,209 |  | 2026-03-06 | Python | 让 AI agent 在单卡上自动跑 nanochat 训练的研究循环。 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 102,148 |  | 2026-03-10 | TypeScript | HeyGen 的开源 AI 视频编辑器：剪自己的素材，或用 Claude Code、Codex、免费 Studio 生成和重做视频，写 HTML 渲染 MP4。 |
| 22 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 98,017 |  | 2026-09-24 | JavaScript | DeepSeek Harness 的免登录免费模型插件。 |
| 23 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,417 |  | 2026-05-31 | Python | 自托管的 AI 工作区。 |
| 24 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,344 |  | 2026-03-15 | TypeScript | 把任意代码变成可探索、可搜索、可提问的交互知识图谱，多家编码 agent 通用。 |
| 25 | [t3code](https://github.com/pingdotgg/t3code) | 99,481 |  | 2026-02-08 | TypeScript | 从任何电脑或手机控制 Claude Code、Codex 等编码 agent。 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,941 |  | 2026-02-13 | TypeScript | 一个 OpenAI 兼容端点接 423 家供应商、284 个免费模型，带路由、配额回退、缓存和 token 压缩。 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 94,288 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 REST API 和 MCP server。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,802 |  | 2026-01-22 | Rust | 单二进制 CLI 代理，常见开发命令的 token 消耗降 60–90%。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,304 |  | 2026-04-04 | JavaScript | 开源求职 agent：扫岗位、按简历打 1–5 分、定制 ATS 简历和求职信、面试准备和投递追踪，提交由你按。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,430 |  | 2026-03-29 | Python | 开源的 agent 化视频生产系统：12 条生产管线、100+ 工具、700+ 技能与生产知识文件。 |
