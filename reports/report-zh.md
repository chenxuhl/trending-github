# GitHub 项目雷达（2026-12-03，第二期）

英文版：[report.md](report.md)。标签含义：工程 / 设计 / 副业 / 求职 / 投资。
方向：赚钱 + 提效并重。

本期有两处更正。

第一，日榜、周榜、月榜现在严格照 GitHub Trending 页面的原始顺序和条目全量列出，不再剔除与短周期重复的项目，也不再按增量重排。GitHub 官方只有这三个时间范围，没有季榜和年榜，之前报告里的「季榜」「年榜」是我用 Search API 自建的清单，本期改名为「自建清单」并放在三榜之后。

第二，撤回对「CoreGold 虚拟卡引擎」的推荐。它连续多期排在精华第一，我核实后发现整个仓库只有一个 README，没有代码，README 里是带推荐码的注册链接。它是广告，不是工具。之前写的「出海刚需」「管海外订阅」是我根据广告文案的描述，没有代码依据，请忽略。

## 工具横评：简历与求职技能（求职）

| 工具 | 星数 | 定位 |
|---|---|---|
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 173，建于 11-18 | Claude / Codex 技能：按 STAR 法则把你的经历改写成 AI 岗简历，附中英双语范例和 HTML/LaTeX 模板 |
| [dossier](https://github.com/AienTech/dossier) | 5.6k | 自托管求职应用：按职位描述生成定制简历和求职信，数据留在本地 |
| [ghost-job](https://github.com/InfernalAzazel/ghost-job) | 212 | BOSS直聘自动投递桌面软件：AI 筛岗、简历匹配打分、自动打招呼和回复 HR |
| [jobradar](https://github.com/suvamneog/jobradar) | 201 | 盯公司招聘页，按简历给新岗位打分，有值得投的就发邮件 |
| [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | AI 求职 agent：扫职位板、按简历给岗位打 1-5 分、生成 ATS 友好简历 |

只改简历用 OfferHunter；要自动投递加 ghost-job；全流程托管用 career-ops。

## 早期机会（按日均涨星排序）

| 项目 | 星数 | 增速 | 是什么 | 变现 |
|---|---|---|---|---|
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 956，17 天 | +41/天 | 32 个营销技能：定位、文案、SEO、广告、本地商家专项 | 卖服务：给本地商家做 AI 营销体检，299/次 |
| [garimpo](https://github.com/matheusmongarde/garimpo) | 388，9 天 | +33/天 | 从 Google Maps 抓本地商户，自动生成带商户名的预览站（葡语市场） | 思路可抄：中文市场做「大众点评商户建站推销」，一单 299 |
| [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | 371，8 天 | +33/天 | 自托管平台：查你的站在 Google 和 AI 搜索里的可见度，类似自建版 Ahrefs | 卖服务：帮小站做「AI 搜索可见度」诊断 |
| [trader-skill](https://github.com/Jakeschincariol/trader-skill) | 2,277，50 天 | +33/天 | Claude 技能：复制你信任的投资者的交易，盯新闻和国会交易 | 自用；50 天，窗口接近尾声 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 522，21 天 | +31/天 | 美股交易 agent 框架，回测防未来函数，附公开评测榜 | 自用：选交易 agent 前先看它的榜单 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 450，21 天 | +27/天 | 本地美股期权终端：持仓、Greeks、盈亏、离场提醒 | 自用 |
| [Ultimater](https://github.com/zandy700/Ultimater)（原 supply-chain-shock-map） | 521，28 天 | +27/天 | 预测新闻驱动的供应链冲击如何传导到 S&P500 个股 | 事件驱动交易的信息源 |
| [calibrain-harness](https://github.com/zadescoxp/calibrain-harness) | 628，23 天 | +25/天 | 加密永续合约的前向测试框架，防回测过拟合 | 自用 |
| [AI-Cross-Border-Ecommerce-Toolkit](https://github.com/heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit) | 1,529，51 天 | +22/天 | 跨境电商运营 SOP，拆成 7 个 AI 工作流（中文） | 卖服务：AI 运营代管，月费 1500 |
| [wickline](https://github.com/keptaduona/wickline) | 355，20 天 | +22/天 | 跨市场桌面看盘软件：加密/股票/外汇/期货，可写 JS 指标并回测 | 自用 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,361，46 天 | +22/天 | 贴一个链接，拆解对方整个营销机器：投放、社媒、SEO、漏斗 | 卖服务：竞品营销拆解，499/份 |
| [tradoor](https://github.com/tradoor-terminal/tradoor) | 449，40 天 | +21/天 | 网页版加密行情终端：订单簿、订单流足迹、爆仓数据 | 自用 |
| [awesome-vibe-coding-websites](https://github.com/liyupi/awesome-vibe-coding-websites) | 425，38 天 | +21/天 | 340 多个 AI 模型生成的网站模板合集，720 多个在线示例 | 引流品，不解决付费痛，不建议 |
| [quant-handbook](https://github.com/QuantMLResearch/quant-handbook) | 538，37 天 | +18/天 | 中文量化研究手册：从数据工程、因子挖掘、机器学习到指增实盘，带 Python 代码和离线测试 | 自学量化；84 fork、MIT，已核实有代码 |

不合格，仅记录：infosec-cert-black-friday（促销品清单，已过期）。

## 精华（脚本价值分排序）

| 分 | 项目 | 用途 |
|---|---|---|
| 66 | [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents)（522，投资） | 美股交易 agent 框架，附公开评测榜：想知道哪个 LLM 交易策略靠谱，先看它的榜单 |
| 66 | [res](https://github.com/alextnetto/res)（327，副业/设计） | Claude 技能：浏览竞品网站提取界面结构、规则、数据模型，输出可照着重建的知识库 |
| 66 | [claude-seo](https://github.com/AgriciDaniel/claude-seo)（34k，月增 +8.5k） | Claude Code 的 SEO 技能包：技术审计、关键词、外链一整套，给自己的站做优化不用请顾问 |
| 64 | [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal)（450，投资） | 本地美股期权终端，纸盘和实盘都支持 |
| 64 | [free-backlink-sources](https://github.com/sherotree/free-backlink-sources)（55，副业） | 产品上线时照着提交的免费渠道清单，每条带权重和流量数据 |
| 63 | [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment)（614，中文） | 中国裁员应对手册：N+1 怎么算、失业金怎么领、社保怎么办，每条附政策原文 |
| 62 | [stock-skill](https://github.com/xiongcp/stock-skill)（124，投资，中文） | Claude Code 技能：对 A股/港股/美股做 K 线形态分析 |
| 62 | [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit)（65，副业） | 从 Reddit 真实求助帖整理的 614 个软件点子，每条带原帖链接 |
| 61 | [wickline](https://github.com/keptaduona/wickline)（355，投资） | 跨市场桌面看盘软件，可写 JS 指标并回测 |
| 60 | [open-net-worth](https://github.com/open-net-worth-ai/open-net-worth)（785，投资） | 自托管个人财务助手：管预算、算净资产、能代下单 |
| 59 | [HFTENGINE](https://github.com/mirkovicdev/HFTENGINE)（354，投资） | 回测工具：用真实历史订单簿逐单回放做市策略 |
| 58 | [OfferHunter](https://github.com/LofiSu/OfferHunter)（173，求职，中文） | 按 STAR 法则改写 AI 岗简历的技能 |
| 58 | [saas-growth-agents](https://github.com/Pluviobyte/saas-growth-agents)（570，副业） | 给独立开发者的增长外包：agent 盯新词、找外链、提交目录 |
| 57 | [tradoor](https://github.com/tradoor-terminal/tradoor)（449，投资） | 网页版加密行情终端 |
| 56 | [alpha-harness](https://github.com/residual-lab/alpha-harness)（143，投资） | 量化策略研究工作台：数据接入、回测、管理一站式 |
| 56 | [aurelio-finance](https://github.com/LosaLosSantos/aurelio-finance)（338，投资） | 开源个人财务 app，带 AI 顾问 |
| 56 | [impeccable](https://github.com/pbakaus/impeccable)（121k，月增 +21k，设计） | Claude Code 技能：给 agent 一套设计评审标准，产出的界面不再一股 AI 味 |
| 55 | [bytex](https://github.com/BYTEX-TRADE/bytex)（323，投资） | .NET 量化引擎：策略写一次，回测、模拟、实盘不改代码 |
| 52 | [hallmark](https://github.com/Nutlope/hallmark)（65k，月增 +20k，设计） | 反 AI 味设计技能，impeccable 的轻量替代 |
| 32 | [t3code](https://github.com/pingdotgg/t3code)（88k，月增 +48k，工程） | 手机远程控制 Claude Code 和 Codex |

## 增速异常对照

高增速但不在精华的项目。本期无漏判：有方向标签的高增速项目已全部进精华，下面 7 个没有方向标签，属方向不符。

| 项目 | 月增量 | 落榜原因 |
|---|---|---|
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model)（93k） | +38,831 | 种子信号已在跟踪 dsh 生态 |
| [sherlock](https://github.com/sherlock-project/sherlock)（120k） | +25,298 | OSINT，方向不符 |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill)（82k） | +24,957 | 安全审计，方向低频 |
| [OpenMausBot](https://github.com/milind-soni/OpenMausBot)（30k） | +19,211 | Grok Bot 替代，方向不符 |
| [anthropics/skills](https://github.com/anthropics/skills)（204k） | +17,562 | 通用技能库，无具体场景 |
| [hyperframes](https://github.com/heygen-com/hyperframes)（95k） | +17,451 | 视频编辑，方向不符 |
| [magpie](https://github.com/yetone/magpie)（45k） | +17,005 | 种子信号已在跟踪 |

其余淘汰：superpowers（332k）、ECC（315k）只命中弱词。

## 本期清除的可疑项目

以下 8 个仓库曾进入早期机会或精华候选，经核实不是可用的开源工具，已加入永久排除规则。请不要下载或运行其中的可执行文件。

| 项目 | 曾到达位置 | 识别依据 |
|---|---|---|
| CoreGold 虚拟卡引擎（120 星） | 精华第 1，连续多期 | 整个仓库只有一个 README，没有代码；README 里是带推荐码的注册链接。是广告 |
| coregold-saas-pass（121 星） | 本期新增 | 同一产品的第二篇推广文，3KB，无代码，0 fork |
| toggl-track-premium（328 星） | 早期机会第 1 | 付费产品名加 Premium 放进仓库名，破解版分发 |
| wealth-lab-8-pro（323 星） | 早期机会第 1 | 付费软件名加版本号加 Pro for Windows |
| hyperliquid-trading-bot-mev-x64（217 星） | 精华第 6 | 描述是同一短语重复堆砌的关键词 |
| jito-mev-shredstream-bot（230 星） | 种子信号 | 描述含 Download Free、Portable Setup |
| nexusswitch-auto-profit-switcher（163 星） | 早期机会 | 描述说「利润切换器」，topics 全是挖矿程序；0 fork、无 license，疑似木马 |
| youtube-seo-generator（163 星） | 早期机会 | 描述说 SEO，topics 多数是 mp3 下载器；0 fork、无 license |

识别规则在脚本 `isScamware()` 里，覆盖早期机会、精华和种子信号。有一处限制：trending 页面不提供仓库体积，「只有 README」这条规则对日榜、周榜、月榜里的项目不生效。

## GitHub Trending 三榜

以下三榜严格照 GitHub Trending 页面的原始顺序和条目列出，不删不改。排名由 GitHub 决定，我没有重排。标签（工程 / 设计 / 副业 / 求职 / 投资）是我加的方向标注，不影响排名。

### 周榜（15 个，GitHub 原序）

| 排名 | 项目 | 星数 | 本周 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +1.2k | | agent 工作台：规划、标注、评审代码，反馈一键发回 agent |
| 2 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +2.7k | | Google 官方 Agent Skills 库，配合 Stitch MCP 用 |
| 3 | [modern-web-guidance-src](https://github.com/GoogleChrome/modern-web-guidance-src) | 12k | +1.4k | | 让编码 agent 用上最新的 Web 最佳实践 |
| 4 | [nod](https://github.com/n8n-io/nod) | 6.3k | +2.7k | | n8n 出品的个人 agent，自带电脑：追发票、取消试用订阅 |
| 5 | [open-code-review](https://github.com/alibaba/open-code-review) | 58k | +1.7k | 工程 | 阿里代码评审：规则引擎加 LLM，行级评论 |
| 6 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | +4.7k | | 跨 Reddit、X、YouTube、HN 调研任意主题，合成有据摘要 |
| 7 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 60k | +922 | | 让编码 agent 操作 Chrome DevTools |
| 8 | [claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 9.5k | +1.1k | 投资 | 交易员技能包：行情分析、技术图表、选股器 |
| 9 | [ag-ui](https://github.com/ag-ui-protocol/ag-ui) | 23k | +808 | | Agent 与前端应用的交互协议 |
| 10 | [astryx](https://github.com/meta/astryx) | 35k | +1.4k | 设计 | Meta 开源设计系统，agent 可直接用 |
| 11 | [HermesEnabler](https://github.com/pookjw/HermesEnabler) | 2.8k | +251 | | 在任意 Apple Watch 上启用 Hermès 表盘 |
| 12 | [sure](https://github.com/we-promise/sure) | 19k | +945 | 投资 | 个人记账应用 |
| 13 | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | 56k | +2.1k | | Obsidian 官方：教 agent 用 Obsidian 和 Markdown |
| 14 | [univer](https://github.com/dream-num/univer) | 32k | +731 | | AI 办公 SDK：编辑、计算、协作 |
| 15 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +2.7k | | 给 agent 的本地视频剪辑，42 个 FFmpeg 工具 |

周榜 15 个项目里有 13 个已连续在榜 59 期，nod 和 obsidian-skills 在榜 25 期。

### 月榜（19 个，GitHub 原序）

| 排名 | 项目 | 星数 | 本月 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [hallmark](https://github.com/Nutlope/hallmark) | 65k | +20k | 设计 | 反 AI 味设计技能，impeccable 的轻量替代 |
| 2 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 82k | +25k | | Cloudflare 多阶段安全审计技能，发现项独立验证 |
| 3 | [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | 30k | +19k | | 开源 Grok Bot 替代，bot 带自己的虚拟机 |
| 4 | [t3code](https://github.com/pingdotgg/t3code) | 88k | +48k | 工程 | 手机远程控制 Claude Code 和 Codex |
| 5 | [anthropics/skills](https://github.com/anthropics/skills) | 204k | +18k | | Anthropic 官方 Agent Skills 仓库 |
| 6 | [claude-mem](https://github.com/thedotmack/claude-mem) | 121k | +12k | | agent 会话持久记忆，跨会话注入上下文 |
| 7 | [instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | 11k | +6.8k | | 13 个技能运营 Instagram 账号 |
| 8 | [plannotator](https://github.com/backnotprop/plannotator) | 16k | +6.4k | | agent 工作台：规划、标注、评审代码 |
| 9 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | +39k | | dsh 插件，免登录免 API key 用 DeepSeek、Kimi 前沿模型 |
| 10 | [DeepTutor](https://github.com/HKUDS/DeepTutor) | 65k | +11k | | 终身个性化辅导 |
| 11 | [magpie](https://github.com/yetone/magpie) | 45k | +17k | | 把你付过费的多个模型订阅池化共用 |
| 12 | [impeccable](https://github.com/pbakaus/impeccable) | 121k | +21k | 设计 | 给 agent 设计评审标准，防 AI slop |
| 13 | [sherlock](https://github.com/sherlock-project/sherlock) | 120k | +25k | | 按用户名跨社交网络查同一个人的账号 |
| 14 | [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34k | +8.5k | 副业 | Claude Code 的 SEO 技能包，给自己的站做优化不用请顾问 |
| 15 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | +6.9k | | Google 官方 Agent Skills 库 |
| 16 | [hyperframes](https://github.com/heygen-com/hyperframes) | 95k | +17k | | HeyGen 开源视频编辑：写 HTML 渲染 MP4 |
| 17 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 33k | +27k | | 85 个漏洞挖掘和红队技能包 |
| 18 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 14k | +9.3k | | 给 agent 的本地视频剪辑 |
| 19 | [agent-browser](https://github.com/vercel-labs/agent-browser) | 55k | +10k | | Vercel 浏览器自动化 CLI |

### 日榜（16 个，GitHub 原序）

| 排名 | 项目 | 星数 | 标签 | 是什么 |
|---|---|---|---|---|
| 1 | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 33k | | 85 个漏洞挖掘和红队技能包 |
| 2 | [superpowers](https://github.com/obra/superpowers) | 332k | | agent 技能框架加软件开发方法论 |
| 3 | [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 70k | | 把所有软件变成 agent 可调用的 CLI |
| 4 | [minimind](https://github.com/jingyaogong/minimind) | 75k | | 两小时从零训练一个 64M 参数的小模型 |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 21k | | Cursor 插件规范和官方插件 |
| 6 | [firecrawl](https://github.com/firecrawl/firecrawl) | 216k | | 让 agent 能搜索和抓取网页的知识基础设施 |
| 7 | [nginx](https://github.com/nginx/nginx) | 34k | | NGINX 官方仓库 |
| 8 | [openvino](https://github.com/openvinotoolkit/openvino) | 14k | | Intel 的 AI 推理优化和部署工具包 |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) | 78k | 设计 | 52 种编辑级图表模板，agent 生成自包含 HTML+SVG |
| 10 | [last30days-skill](https://github.com/mvanhorn/last30days-skill) | 80k | | 跨平台调研任意主题，合成有据摘要 |
| 11 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16k | | Google 官方 Agent Skills 库 |
| 12 | [app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 11k | | 避免 App Store 和 Google Play 拒审的手册，125 种拒审模式 |
| 13 | [opensre](https://github.com/Tracer-Cloud/opensre) | 18k | 工程 | CI/CD 可靠性维护 agent，流水线挂了自己排查 |
| 14 | [AFFiNE](https://github.com/toeverything/AFFiNE) | 82k | | 知识库，Notion 加 Miro 的替代 |
| 15 | [Ghost-Downloader-3](https://github.com/XiaoYouChR/Ghost-Downloader-3) | 24k | | 下载器，中文项目 |
| 16 | [autoclip](https://github.com/zhouxiaoka/autoclip) | 21k | | 开源 OpusClip 替代，长视频一键剪成短视频带字幕 |

## 自建清单

这两份清单不是 GitHub 排行榜。GitHub 没有季榜和年榜，这里是我用 Search API 查的「某个时间范围内新建、star 最多的 30 个仓库」，按 star 数排序，用途是补上三榜覆盖不到的长周期项目。

### 近 90 天新建、star 最多的 30 个

| 排名 | 项目 | 星数 | 建于 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh 插件，免登录用前沿模型 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 83k | 09-30 | | 纯 Rust 写的照片编辑器 |
| 3 | [HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | 78k | 09-07 | 求职/投资 | 中文人生理财指南，每条带证据等级和出处 |
| 4 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 63k | 10-17 | | 给 Android TV 去预装软件，换成 Apple TV 风格桌面 |
| 5 | [Strata](https://github.com/Niko1221/Strata) | 50k | 09-24 | | 消费级显卡一键本地跑 Qwen3.8，提供 OpenAI 兼容 API |
| 6 | [craft-anything](https://github.com/storytold/craft-anything) | 48k | 10-31 | | 教你理解任意软件的原理并自己造一个 |
| 7 | [magpie](https://github.com/yetone/magpie) | 45k | 09-23 | | 多个模型订阅池化共用 |
| 8 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 37k | 10-25 | | 手机本机跑 DeepSeek Harness，也能遥控电脑 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36k | 09-18 | | 单次前向做选择、打分、是非判断的决策引擎 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 33k | 09-29 | | 离线转换 263 种文件格式，拖拽即用 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 30k | 10-08 | | agent 技能：生成机器和复杂系统的交互式等距图解 |
| 12 | [ARTEX](https://github.com/BaaRai/ARTEX) | 30k | 10-08 | | AI 自主渗透测试，自托管，不绑定模型 |
| 13 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28k | 10-16 | | DeepSeek 官方大规模推理框架 |
| 14 | [harness2](https://github.com/google-research/harness2) | 27k | 10-06 | | Google 项目，无描述 |
| 15 | [unslop](https://github.com/heydamir/unslop) | 25k | 10-29 | 设计 | 把已生成的 AI 味界面改造成设计过的样子 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25k | 10-31 | | DeepSeek 自主 agent 系统原型 |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25k | 09-16 | | 主打最快最便宜的网页 agent |
| 18 | [elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 25k | 09-13 | | Google 开源插件，用 agent 设计和评审软件 |
| 19 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 24k | 09-26 | | Claude Code 代码做片的风格工具箱，99 种现成风格 |
| 20 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 23k | 09-24 | | 把 SteamOS 的体验带到 Android |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 22k | 09-30 | | 纯 Rust 写的 PDF 阅读器和编辑器 |
| 22 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 22k | 10-18 | | 解锁 GeForce 20/30/40 系的 AI 算力，最高翻倍 |
| 23 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 21k | 10-29 | | 纯 Rust 写的下载管理器 |
| 24 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 20k | 10-07 | | 纯 Rust 参数化 3D CAD，支持 MCP 自动化 |
| 25 | [filmcraft](https://github.com/storytold/filmcraft) | 19k | 09-30 | | 纯 Rust 写的非线性视频编辑器 |
| 26 | [Compositor](https://github.com/robbietilton/Compositor) | 19k | 09-16 | | Mac 上的 Photoshop 替代 |
| 27 | [wordcraft](https://github.com/storytold/wordcraft) | 19k | 10-07 | | 纯 Rust 写的字处理器 |
| 28 | [math](https://github.com/openai/math) | 19k | 10-06 | | OpenAI 的 Lean 项目，无描述 |
| 29 | [nxnative](https://github.com/seedds/nxnative) | 17k | 10-13 | | 让 Switch 游戏原生跑在 iPhone、iPad、Mac 上 |
| 30 | [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 17k | 09-27 | | Claude Opus 5.5 做的爆款视频合集，附 prompt |

### 近 365 天新建、star 最多的 30 个

| 排名 | 项目 | 星数 | 建于 | 标签 | 是什么 |
|---|---|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 487k | 04-14 | | 用 agent 逆向任意软件，从行为到原生二进制 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 338k | 02-03 | | Matt Pocock 开源的工程师技能集 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 315k | 01-18 | | agent harness 性能优化：技能、记忆、安全 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 290k | 08-13 | | DeepSeek Harness，一切皆插件 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 238k | 01-27 | | 把 Karpathy 对 LLM 编码缺陷的观察做成一份 CLAUDE.md |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 204k | 06-12 | | 让 agent 像最懒的资深开发那样思考（你在用） |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 195k | 03-31 | | agent 自己管理的 Rust 博物馆展品 |
| 8 | [graphify](https://github.com/Graphify-Labs/graphify) | 156k | 04-03 | | 把代码库、文档、SQL、PDF 变成可查询的知识图谱 |
| 9 | [orca](https://github.com/stablyai/orca) | 152k | 03-17 | | 用你自己的订阅跑一队 bot（你在用） |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143k | 03-11 | | Garry Tan 的 Claude Code 配置：评审、QA、发布等工具 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 131k | 03-31 | 设计 | 各大品牌设计系统的 DESIGN.md 分析合集 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 125k | 02-19 | 设计 | 给 agent 品味，配参考图和浏览器实测 |
| 13 | [caveman](https://github.com/JuliusBrussee/caveman) | 124k | 04-04 | | 省词技能加本地代理，回答更短（你在用） |
| 14 | [agent-skills](https://github.com/addyosmani/agent-skills) | 122k | 02-15 | | 生产级工程技能 |
| 15 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 122k | 04-09 | | 完全本地的 ElevenLabs 替代 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 119k | 03-02 | | 管理工作中用的 agent 的应用 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 117k | 02-24 | | 让 agent 读到全互联网，含 B 站和小红书 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 111k | 04-28 | 设计 | 本地优先的协作 AI 设计工作台 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 103k | 04-15 | | 把想法、计划、代码库变成交互式图表 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 101k | 03-06 | | Karpathy：agent 在单 GPU 上自动跑 nanochat 训练研究 |
| 21 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96k | 05-31 | | 自托管 AI 工作区 |
| 22 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 95k | 03-15 | | 把代码变成可探索的交互式知识图谱 |
| 23 | [hyperframes](https://github.com/heygen-com/hyperframes) | 95k | 03-10 | | HeyGen 开源视频编辑 |
| 24 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 93k | 09-24 | | dsh 插件，免登录用前沿模型 |
| 25 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 92k | 02-13 | | 免费 AI 网关：一个端点接 375 家供应商 |
| 26 | [worldmonitor](https://github.com/koala73/worldmonitor) | 91k | 01-08 | | 开源实时全球情报仪表盘 |
| 27 | [rtk](https://github.com/rtk-ai/rtk) | 89k | 01-22 | | CLI 代理，常见开发命令省 60-90% token |
| 28 | [t3code](https://github.com/pingdotgg/t3code) | 88k | 02-08 | 工程 | 手机远程控制 Claude Code |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 86k | 04-04 | 求职 | AI 求职 agent，扫职位板、按简历打分 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 85k | 03-29 | | 开源 agentic 视频制作系统 |

---

2026-12-03。底稿 `raw.md`（未入库）。三榜来源：GitHub Trending 页面。
