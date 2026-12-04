# GitHub 项目雷达（2026-12-04）

英文版：[report.md](report.md)。标签含义：工程 / 设计 / 副业 / 求职 / 投资。
方向：赚钱 + 提效并重。

本期新增 5 个：fast-anything、artex-global、FreeHand、CV-Tailor、china-multi-asset-quant。新面孔已逐个核实：都有代码和开源许可证，无盗版或广告空壳。

## 一、推荐榜单

分副业、投资、提效三个小节。每个都打开仓库核实过有代码、有开源许可证。同一项目不重复列。

### 副业

| 项目 | 星数 | 是什么 | 怎么用 |
|---|---|---|---|
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 961 | 32 个营销技能，装进 Claude Code 或 Codex 后能做调研、定位、文案、SEO、广告，有一包专门针对本地商家。319 个 fork | 变现路径最短的一个：用它给附近商家跑一遍营销体检，出报告，收 299 一次 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,391 | 贴一个网址，拆出对方整套营销打法：投放、社媒、SEO、漏斗，每条结论带证据 | 给商家做「竞品营销拆解」，499 一份。比营销体检客单价高 |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34k | Claude Code 的 SEO 插件：给一个网站，10 到 15 分钟跑完 SEO 审计并给出行动清单。4,220 个 fork | 自己的副业项目要流量时用它，不用请 SEO 顾问 |
| [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents) | 576 | 把 SaaS 增长的重复活交给 agent 每天跑：盯新搜索词、查竞品外链、提交目录站 | 副业做起来之后用它做增长 |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 66 | 从 Reddit 真实求助帖里整理的 194 个软件点子，每条带原帖链接 | 找副业方向时翻，看的是真实需求而不是空想 |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 409 | 从 Google Maps 抓本地商户，自动生成带店名的预览站，还能在 WhatsApp 上沟通、用 Pix 收款，面向巴西市场 | 思路可以搬到中文市场：抓大众点评商户，生成预览站后上门推销建站 |

### 投资

| 项目 | 星数 | 是什么 | 怎么用 |
|---|---|---|---|
| [trader-skill](https://github.com/Jakeschincariol/trader-skill) | 2,312 | 11 个 Claude 技能，模仿你信任的投资人：从 13F 持仓文件逆向出对方打法，盯持仓股的突发新闻和国会议员交易，按你的资金定仓位，下单前必须你点头。纯 Python 读公开数据（SEC EDGAR、众议院书记官、新闻源），MIT | 装进 Claude Code 后说一个想抄的投资人名字，它从最新 13F 生成对应技能；每笔建议带理由，你确认才执行 |
| [china-multi-asset-quant](https://github.com/DRiaton/china-multi-asset-quant) | 117 | 中文。「固收+」股债多资产量化投研平台：A股多因子选股、中债收益率曲线与久期轮动、Black-Litterman 配置加 Brinson 归因，2018 到 2026 全开源数据可复现。MIT | 克隆后按 notebook 顺序跑；想学「固收+」组合的工程化搭建，照它的模块拆开看 |
| [stock-skill](https://github.com/xiongcp/stock-skill) | 124 | 中文项目。给 Claude Code 用的技能，识别 A股、港股、美股的 K 线结构并做风控，带回测 | 在 Claude Code 里直接问某只股票的 K 线结构 |
| [wickline](https://github.com/keptaduona/wickline) | 364 | 桌面看盘软件：加密、股票、ETF、外汇、期货实时行情，能自己写 JS 指标并回测 | 替代 TradingView，数据在本地 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 472 | 美股期权终端：持仓、Greeks、盈亏、离场提醒、纸盘交易，支持 tastytrade、Alpaca、Public | 做美股期权时用它，一个窗口顶原来开的十个标签页 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 525 | LLM 交易 agent 的评测基准：新闻按发布的那一分钟回放，防止回测偷看未来 | 选交易 agent 之前先看它的榜单，别直接信任何机器人 |
| [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE) | 355 | 做市策略回测的回放台：用真实录制的币安订单簿，逐帧看引擎看到了什么、做了什么决定 | 验证做市策略用，它本身不下单 |
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 538 | 中文量化研究手册：从数据工程、因子挖掘、机器学习到指增实盘，带 Python 代码和离线测试。84 个 fork、MIT | 想系统学量化时按章节走，代码可以直接跑 |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 617 | 中文失业应对指南：N、N+1、2N 怎么算，失业金怎么领，社保公积金怎么办，每条附官方政策原文和核验日期 | 花一小时读一遍。按失业前、前 7 天、3 个月、6 个月、1 年分阶段写 |

### 提效

| 项目 | 星数 | 是什么 | 怎么用 |
|---|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | 121k | 给编码 agent 一套设计评审标准，让它写出的界面不再一眼看出是 AI 做的 | 写前端时装上。给商家做的落地页直接影响成交 |
| [fast-anything](https://github.com/EL4CTEO/fast-anything) | 5,840 | 别整个重写成 Rust：profile 出最慢的 5% 函数，让编码 agent 只移植这部分，并证明行为和原来一致。支持 Python、JS/TS、Go、Java 等 10 种语言。Apache-2.0，456 fork | 对慢的应用跑它的 profile，把热点函数清单交给 Claude Code 或 Codex 移植，再用它的对比测试验证 |
| [res](https://github.com/alextnetto/res) | 327 | 通过浏览器研究一个 SaaS 产品，记录它怎么工作，整理成可以直接重建的资料包，不碰生产数据 | 想做同类产品时，先用它把竞品拆清楚 |
| [open-code-review](https://github.com/alibaba/open-code-review) | 58k | 阿里的代码评审：规则引擎加 LLM，给到行级评论 | 日常代码评审 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 406 | 自托管平台：查你的网站在 Google 排第几、AI 搜索答案里怎么提到你，跑在自己的 Cloudflare 账号上 | 给小站做「AI 搜索可见度」诊断，也是一条服务变现的路 |
| [t3code](https://github.com/pingdotgg/t3code) | 88k | 用手机远程控制电脑上的 Claude Code 和 Codex | 人不在电脑前也能接任务 |

## 二、GitHub 日榜

来源：GitHub Trending 页面（`since=daily`）。条目和顺序照 GitHub 原样，带排名。标签是我加的方向标注，不影响排名。

| 排名 | 项目 | 星数 | 标签 | 是什么 |
|---|---|---|---|---|
| 1 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 34k | | 85 个漏洞挖掘和红队技能包 |
| 2 | [superpowers](https://github.com/obra/superpowers) | 332k | | agent 技能框架加软件开发方法论 |
| 3 | [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 70k | | 把所有软件变成 agent 能调用的命令行 |
| 4 | [minimind](https://github.com/jingyaogong/minimind) | 75k | | 两小时从零训练一个 64M 参数的小模型 |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 21k | | Cursor 插件规范和官方插件 |
| 6 | [firecrawl](https://github.com/firecrawl/firecrawl) | 216k | | 让 agent 能搜索和抓取网页的基础设施 |
| 7 | [nginx](https://github.com/nginx/nginx) | 34k | | NGINX 官方仓库 |
| 8 | [openvino](https://github.com/openvinotoolkit/openvino) | 14k | | Intel 的 AI 推理优化和部署工具包 |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 78k | 设计 | 54 种编辑级图表模板，agent 生成自包含的 HTML 加 SVG |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | | 跨 Reddit、X、YouTube、HN 调研任意主题，合成有据可查的摘要 |
| 11 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | | Google 官方 Agent Skills 库，配合 Stitch MCP 使用 |
| 12 | [app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 11k | | 避免 App Store 和 Google Play 拒审的手册，128 种拒审模式和修复 |
| 13 | [opensre](https://github.com/Tracer-Cloud/opensre) | 18k | 工程 | CI/CD 可靠性维护 agent，流水线挂了自己排查 |
| 14 | [AFFiNE](https://github.com/toeverything/AFFiNE) | 82k | | 知识库，Notion 加 Miro 的替代 |
| 15 | [Ghost-Downloader-3](https://github.com/XiaoYouChR/Ghost-Downloader-3) | 24k | | 下载器，中文项目 |
| 16 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 21k | | 开源 OpusClip 替代，长视频一键剪成带字幕的短视频 |

## 三、GitHub 周榜

来源：GitHub Trending 页面（`since=weekly`）。条目和顺序照 GitHub 原样，带排名。

| 排名 | 项目 | 星数 | 本周 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +1.2k | | agent 工作台：规划、标注、评审代码，反馈一键发回 agent |
| 2 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +2.9k | | Google 官方 Agent Skills 库 |
| 3 | [modern-web-guidance-src](https://github.com/GoogleChrome/modern-web-guidance-src) | 13k | +1.3k | | 让编码 agent 用上最新的 Web 最佳实践 |
| 4 | [nod](https://github.com/n8n-io/nod) | 6.6k | +2.7k | | n8n 出品的个人 agent，自带一台电脑：追发票、取消试用订阅 |
| 5 | [open-code-review](https://github.com/alibaba/open-code-review) | 58k | +1.5k | 工程 | 阿里代码评审，规则引擎加 LLM |
| 6 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | +4.6k | | 跨平台调研任意主题，合成有据摘要 |
| 7 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 60k | +933 | | 让编码 agent 操作 Chrome DevTools |
| 8 | [claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 9.7k | +1.1k | 投资 | 交易员技能包：行情分析、技术图表、选股器 |
| 9 | [ag-ui](https://github.com/ag-ui-protocol/ag-ui) | 23k | +753 | | Agent 与前端应用的交互协议 |
| 10 | [astryx](https://github.com/meta/astryx) | 35k | +1.4k | 设计 | Meta 开源设计系统，agent 可直接用 |
| 11 | [HermesEnabler](https://github.com/pookjw/HermesEnabler) | 2.8k | +248 | | 在任意 Apple Watch 上启用 Hermès 表盘 |
| 12 | [sure](https://github.com/we-promise/sure) | 19k | +929 | 投资 | 个人记账应用 |
| 13 | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | 56k | +2.2k | | Obsidian 官方：教 agent 用 Obsidian 和 Markdown |
| 14 | [univer](https://github.com/dream-num/univer) | 33k | +675 | | AI 办公 SDK：编辑、计算、协作 |
| 15 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +2.6k | | 给 agent 的本地视频剪辑，41 个 FFmpeg 工具 |
| 16 | [artex-global](https://github.com/jiwoochris/artex-global) | 5.8k | +658 | | LLM 多智能体渗透测试框架的全球版，四语可切，仅限授权防御用途 |

artex-global 本期新进周榜，已核实：Go、AGPL-3.0、4,322 个 fork，topics 全是防御检测方向。13 个项目已连续在榜 62 期，nod 和 obsidian-skills 在榜 28 期。

## 四、季榜

GitHub 没有官方季榜。下面是我用 GitHub Search API 查的「近 90 天内新建、star 最多的 30 个仓库」，按 star 数排序，带排名。

| 排名 | 项目 | 星数 | 建于 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh 插件，免登录免 API key 用 DeepSeek、Kimi 前沿模型 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83k | 09-30 | | 纯 Rust 写的照片编辑器 |
| 3 | [HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | 78k | 09-07 | 求职/投资 | 中文人生理财指南，每条带证据等级和出处 |
| 4 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63k | 10-17 | | 给 Android TV 去预装软件，换成 Apple TV 风格桌面 |
| 5 | [Strata](https://github.com/Niko1221/Strata) | 50k | 09-24 | | 消费级显卡一键本地跑 Qwen3.8，提供 OpenAI 兼容 API |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 48k | 10-31 | | 教你理解任意软件的原理并自己造一个 |
| 7 | [magpie](https://github.com/yetone/magpie) | 45k | 09-23 | | 把你付过费的多个模型订阅池化共用 |
| 8 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 37k | 10-25 | | 手机本机跑 DeepSeek Harness，也能遥控电脑 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36k | 09-18 | | 单次前向做选择、打分、是非判断的决策引擎 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 33k | 09-29 | | 离线转换 263 种文件格式，拖拽即用 |
| 11 | [ARTEX](https://github.com/BaaRai/ARTEX) | 31k | 10-08 | | AI 自主渗透测试，自托管，不绑定模型 |
| 12 | [anatomy](https://github.com/wheresryan22/anatomy) | 30k | 10-08 | | agent 技能：生成机器和复杂系统的交互式等距图解 |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28k | 10-16 | | DeepSeek 官方大规模推理框架 |
| 14 | [harness2](https://github.com/google-research/harness2) | 27k | 10-06 | | Google 项目，无描述 |
| 15 | [unslop](https://github.com/heydamir/unslop) | 25k | 10-29 | 设计 | 把已生成的 AI 味界面改造成设计过的样子 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25k | 10-31 | | DeepSeek 自主 agent 系统原型 |
| 17 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 25k | 09-26 | | Claude Code 代码做片的风格工具箱，99 种现成风格 |
| 18 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25k | 09-16 | | 主打最快最便宜的网页 agent |
| 19 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 25k | 09-13 | | Google 开源插件，用 agent 设计和评审软件 |
| 20 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23k | 09-24 | | 把 SteamOS 的体验带到 Android |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22k | 09-30 | | 纯 Rust 写的 PDF 阅读器和编辑器 |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22k | 10-18 | | 解锁 GeForce 20、30、40 系的 AI 算力，最高翻倍 |
| 23 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 21k | 10-29 | | 纯 Rust 写的下载管理器 |
| 24 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20k | 10-07 | | 纯 Rust 参数化 3D CAD，支持 MCP 自动化 |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19k | 09-30 | | 纯 Rust 写的非线性视频编辑器 |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19k | 09-16 | | Mac 上的 Photoshop 替代 |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19k | 10-07 | | 纯 Rust 写的字处理器 |
| 28 | [math](https://github.com/openai/math) | 19k | 10-06 | | OpenAI 的 Lean 项目，无描述 |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17k | 10-13 | | 让 Switch 游戏原生跑在 iPhone、iPad、Mac 上 |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17k | 09-27 | | Claude Opus 5.5 做的爆款视频合集，附 prompt |

## 五、年榜

GitHub 没有官方年榜。下面是我用 GitHub Search API 查的「近 365 天内新建、star 最多的 30 个仓库」，按 star 数排序，带排名。

| 排名 | 项目 | 星数 | 建于 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 488k | 04-14 | | 用 agent 逆向任意软件，从行为到原生二进制 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 338k | 02-03 | | Matt Pocock 开源的工程师技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 315k | 01-18 | | agent harness 性能优化：技能、记忆、安全 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 290k | 08-13 | | DeepSeek Harness，一切皆插件 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 238k | 01-27 | | 把 Karpathy 对 LLM 编码缺陷的观察做成一份 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 204k | 06-12 | | 让 agent 像最懒的资深开发那样思考（你在用） |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 195k | 03-31 | | agent 自己管理的 Rust 博物馆展品 |
| 8 | [graphify](https://github.com/Graphify-Labs/graphify) | 156k | 04-03 | | 把代码库、文档、SQL、PDF 变成可查询的知识图谱 |
| 9 | [orca](https://github.com/stablyai/orca) | 152k | 03-17 | | 用你自己的订阅跑一队 bot（你在用） |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143k | 03-11 | | Garry Tan 的 Claude Code 配置：评审、QA、发布等工具 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 132k | 03-31 | 设计 | 各大品牌设计系统的 DESIGN.md 分析合集 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 125k | 02-19 | 设计 | 给 agent 品味，配参考图和浏览器实测 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 125k | 04-04 | | 省词技能加本地代理，回答更短（你在用） |
| 14 | [agent-skills](https://github.com/addyosmani/agent-skills) | 122k | 02-15 | | 生产级工程技能 |
| 15 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 122k | 04-09 | | 完全本地的 ElevenLabs 替代 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 119k | 03-02 | | 管理工作中用的 agent 的应用 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 117k | 02-24 | | 让 agent 读到全互联网，含 B 站和小红书 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111k | 04-28 | 设计 | 本地优先的协作 AI 设计工作台 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 103k | 04-15 | | 把想法、计划、代码库变成交互式图表 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101k | 03-06 | | Karpathy：agent 在单 GPU 上自动跑 nanochat 训练研究 |
| 21 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96k | 05-31 | | 自托管 AI 工作区 |
| 22 | [hyperframes](https://github.com/heygen-com/hyperframes) | 95k | 03-10 | | HeyGen 开源视频编辑 |
| 23 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95k | 03-15 | | 把代码变成可探索的交互式知识图谱 |
| 24 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh 插件，免登录用前沿模型 |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 92k | 02-13 | | 免费 AI 网关：一个端点接 375 家供应商 |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91k | 01-08 | | 开源实时全球情报仪表盘 |
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 89k | 01-22 | | 命令行代理，常见开发命令省 60% 到 90% token |
| 28 | [t3code](https://github.com/pingdotgg/t3code) | 88k | 02-08 | 工程 | 手机远程控制 Claude Code |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | 04-04 | 求职 | AI 求职 agent：扫职位板、按简历给岗位打分 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 85k | 03-29 | | 开源 agentic 视频制作系统 |

---

2026-12-04。日榜、周榜来源是 GitHub Trending 页面，条目和顺序未改动。
