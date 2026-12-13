# GitHub 项目雷达（2026-12-13）

[English edition](report.md)。标签是编辑标注：副业、投资、求职是使用场景，工程、设计是提效方向。星数为抓取快照。

本期核实把两类新的刷星模式写进了脚本排除规则：一次性漏斗仓（Ryze-AI-Adgent 两个仓库同日两分钟内创建、创建当天即停更、0 fork、README 是指向自家付费服务的模板化引流头）和零 fork 的 HTML 安装器壳（job-search-bot，外站一键安装按钮加装饰徽章），均已按惯例补 selftest 断言。上期已核实的 jastxmarket（营销话术为主、2 fork）本期仍在精华候选高位，继续不推荐。

## 一、推荐榜单

「新增」标记本期新进推荐的项目。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [contentskills](https://github.com/blotato/contentskills) | 705 |  | 装进编码助手的短视频生产流水线：agent 写分镜、发网页预览链接，你批注确认后本机渲染成竖屏视频；自带素材库、口播配音和排期发布技能，全程本地运行、素材不上传。 | 对 agent 说 `setup https://github.com/blotato/contentskills`，装完开 `http://localhost:3000`；需 Node 22+ 和 FFmpeg，完整版约 2.5GB（lite 约 1GB）。变现：给本地商家按条做抖音/Reels 短视频，试报 50–100 元/条含一次修改；或按 README 说的白标部署给代理公司按月收费，MIT 许可证允许商用。 |
| [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | 1,568 | 新增 | 命令行工具加 MCP 服务：给一个网址或应用商店链接，收集对方投放过的广告素材、追踪像素、SEO 页面模板、社媒内容和落地页改动，产出一份每个结论都带出处的竞品营销报告，看不到的部分明确列为未知；用你已有的 Claude Code 或 Codex 订阅跑，MIT。注意：出品方 DansUGC 是 UGC 素材商，README 带自家素材库的购买引导，工具本身可独立使用。 | `npx reverse-engineer-marketing <url>` 出首份报告；先看广告库投放时长排序，投得久的素材是被验证过的卖点。变现：给客户做营销咨询时把报告当交付物按份收费，或自己投广告前先逆向同行的成稿素材。 |
| [boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | 1,048 | 新增 | 32 个营销技能包：调研、定位、文案、落地页、SEO、AI 搜索、广告、邮件和内容，每个都不依赖付费工具即可运行，另带一个本地商家深挖包；MIT，作者是从业者，自带轻量服务推广。 | `npx skills add boringmarketer/boring-marketing-skills` 装进 Claude Code/Codex；先用本地商家包筛出目标清单，再套 SEO 和广告技能出方案。变现：给本地商家做月度营销代运营，技能包当生产资料，按月收服务费。 |
| [app-ideas-from-reddit](https://github.com/theomarsoliman/app-ideas-from-reddit) | 74 | 新增 | 从 Reddit 真实求软件帖子里整理的点子清单，每条附原帖链接可回查；README 正文收录 194 个（仓库简介写 614，以 README 为准），按 SaaS、小型 SaaS、AI、移动应用分类，MIT。仓库自 9 月下旬未再更新，简介里「每月更新」已过时。 | 翻分类找「有人要但没人做」的方向，选中后进原帖看需求者的追问和预算；把它当选题池而不是项目清单。变现：照点子做小工具，先在原帖回帖验证付费意愿再动手写代码。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [quant-trading-math](https://github.com/51bodila/quant-trading-math) | 3,680 | 新增 | 量化交易数学教程仓库：10 个级别 50 个公式，每个配可导入的 Python 函数和单元测试（README 称 226 个测试通过、仅依赖 numpy/scipy），附量化面试题和 MCP 接入；MIT。12 月 9 日新建、4 天 3,680 星且 825 fork，增速异常高；内容结构已核对，测试未逐个运行验证。 | clone 后先跑 `pytest` 确认测试通过再读；按级别过公式，重点看每个公式的「钱在哪里算出来」一节；求职方向按面试题自测。只把它当学习材料，不当策略来源。 |
| [risk-aware-trading-agents](https://github.com/jackson-cmd/risk-aware-trading-agents) | 552 |  | 按新闻实际发布时间回放市场的美股回测工具，能检查策略是否把盘后消息当成盘中已知信息；带公开 LLM 交易 agent 榜单和冻结的历史市场数据。 | 用 `riskaware backtest --compare buy_and_hold,ema_bounce` 比较持有和均线策略，再抽查一笔交易的新闻时间与下一次开盘成交时间。部分新闻需另行授权。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 633 | 新增 | 本地部署的美股期权终端：持仓与 Greeks、盈亏风险、离场提醒、模拟盘、四源新闻、SEC 文件和交易日志，接 tastytrade、Alpaca、Public 或任意券商的 CSV；界面支持中文。PolyForm Noncommercial 许可，禁止商用。 | clone 后跑 `./start.sh`（Python 3.10+），先按「Load the sample」用样例组合把全部页面过一遍；接真实账户前在模拟盘跑两周；它不代替券商下单。仅自用，不能拿来做收费服务。 |
| [tradoor-terminal/tradoor](https://github.com/tradoor-terminal/tradoor) | 535 | 新增 | 浏览器里的开源加密货币交易终端：26 家交易所行情，K 线、订单簿热力图、DOM、足迹图、TPO 市场画像，自写指标、回测、交易日志和模拟盘；Rust 编译成 WebAssembly 在浏览器渲染，AGPL-3.0。 | 官网直接打开或按 README 自托管；先只接行情做盘面分析，要下单时 API key 用只读权限分步放行；回测结果当参考，不当收益承诺。 |

### 求职

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [zeqi](https://github.com/banbanzhige/zeqi) | 254 | 新增 | 本机运行的求职决策工作台（Tauri 桌面应用）：聚合 Boss直聘、智联、猎聘、51job、央国企与出海外聘网六个渠道，做薪资与技能对比、量化筛岗和好岗推送，再加 AI 背调、简历改写与谈薪参考；PolyForm Noncommercial 许可，禁止商用。 | 官方 Windows 桌面版双击即用；先只开岗位聚合与推送，自动沟通类功能逐个确认后再开；岗位数据抓自公开页面，投递前自己复核一遍职位真实性。 |
| [how-to-survive-unemployment](https://github.com/AIPMAndy/how-to-survive-unemployment) | 645 | 新增 | 中国语境的裁员自救手册：N+1/2N 计算、失业金申领、医保社保衔接、公积金和求职期现金流安排，每条附政策原文并标注核验日期。 | 没事时通读一遍存档；真被裁时按「先谈补偿、再办申领」的顺序执行；涉及金额的条款按当地最新政策复核，手册里的核验日期帮你判断要不要重查。 |
| [OfferHunter](https://github.com/LofiSu/OfferHunter) | 206 | 新增 | 面向 AI 岗位的 STAR 简历技能与模板集：中英双语范例、真实 JD 参照和 HTML/LaTeX 模板，供 Claude、ChatGPT、Codex 等调用，MIT。 | 把技能装进编码助手，贴目标 JD 生成定制简历；用 LaTeX 模板出 PDF 投递；每条项目经历对照情境、任务、行动、结果四要素自查一遍。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | 本地插件，把编码 agent 的工具输出挡在上下文窗口外：输出先进本机沙箱和 SQLite 索引，agent 只取它要的部分，官方基准中 10KB 以上的输出中位数省 99.4% 字节；支持 Claude Code、Codex、Pi 等 11 个 agent，零遥测。插件按 ELv2 源可用许可永久免费，另有同品牌的付费托管 Gateway 服务。 | 按 README 装 `context-mode`（npm 包）并接入 agent 的钩子，数据存在 `~/.context-mode` 每项目一个库；装完离线可用。适合长调试会话：实测 28 万字节输出压到约 800 token 进上下文。注意付费的是云 Gateway，插件本身免费本地跑。 |
| [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | Rust 推理引擎：把开源模型摊到 GPU、内存和 SSD 上分层运行，让普通 Mac 和 PC 不换显卡也能跑大参数模型；支持 Apple Silicon、NVIDIA、AMD、Intel 或纯 CPU，一键接入你已有的 agent（Pi、OpenCode、Codex 等）。 | 官网下载安装包（macOS/Windows/Linux 全平台都有），服务器场景用 `curl -fsSL https://magnitude.dev/install.sh \| sh` 只装 CLI；装完在本机起模型服务给编码 agent 当后端，省掉云 GPU 租金。 |
| [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | 新增 | Cloudflare 官方的安全审计编码技能：对整个代码库出一份审计结果，CI 里对照结果复查每次改动，还可用六阶段隔离 agent 工作流在沙箱里复现发现；配套 Cloudflare 博客的漏洞挖掘框架文章，MIT。 | 在目标仓库对 agent 说 `security audit this codebase`；先跑单仓库审计，再接 CI 做增量复查；agent 会在派发子任务和拉取依赖源前先征求确认，按需放行。 |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 20,679 | 新增 | 纯 Rust 的无头 3D 建模引擎（CLI、WASM 和 MCP 服务）：用声明式管道语言做布尔运算、倒角、抽壳等建模，替代 953MB 的 Blender 无头栈；内置零 GPU 渲染器和带尺寸标注的蓝图输出，GPL-3.0。 | 装 `sculta` CLI 或让编码 agent 走 MCP 调用；建模流程写成 Sculta-Pipe 管道（如 `box \| bevel \| shell \| cut`）；需要 STEP 或 GLB 交付时用它导出再进下游工具。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量。今日新增来自页面的 `stars today`；标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 今日新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 |  | +1,274 | 工程 | 把工具输出挡在 agent 上下文窗口外的本地插件。 |
| 2 | [gpui](https://github.com/zed-industries/gpui) | 6,137 | 新增 | +649 | 工程 | Zed 开源的 Rust GPU 加速 UI 框架，混合立即与保留两种渲染模式。 |
| 3 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 |  | +927 | 工程 | 多平台 IM 机器人开发平台：接 Discord、Slack、Telegram、微信、飞书、钉钉、QQ 等，编排 agent、知识库与插件。 |
| 4 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,485 | 新增 | +1,090 | 工程 | 面向安全评估的自主渗透测试平台。此处仅记录排行。 |
| 5 | [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 2,215 | 新增 | +108 | 工程 | 流放之路 2 的角色构筑规划工具（社区版），仓库暂无描述。 |
| 6 | [security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 86,422 | 新增 | +1,416 | 工程 | Cloudflare 官方的安全审计编码技能，见推荐榜单。 |
| 7 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 | 新增 | +607 | 工程 | 全球实时事件聚合仪表盘，附 API 和 MCP 服务。 |
| 8 | [OpenBot](https://github.com/CopilotKit/OpenBot) | 15,591 | 新增 | +229 | 工程 | CopilotKit 出品的可自托管开源 AI bot 框架。注意与上期推荐的 nightly-labs/openbot 同名，是两个不同项目。 |
| 9 | [hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,228 | 新增 | +342 | 工程 | NousResearch 的 agent 框架，自称「与你一起成长的 agent」。 |
| 10 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,854 | 新增 | +1,109 | 工程 | 让编码 agent 按最小改动思路写代码的提示词工具。 |
| 11 | [router](https://github.com/weave-os/router) | 6,355 | 新增 | +293 | 工程 | 面向 agent 系统的模型路由网关，按提示词在 50ms 内选模型，换端点即用。 |
| 12 | [Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 10,154 | 新增 | +1,618 | — | 跨平台成人内容聚合客户端。此处仅记录排行。 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量。期数表示本地累计多少次采样见到该项目上周榜，不是连续周数。标签是编辑标注，不影响排名。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 本周新增 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---:|---|---|
| 1 | [magnitude](https://github.com/magnitudedev/magnitude) | 18,527 |  | +8,325 | 工程 | 把模型摊到 GPU、内存和 SSD 上分层运行的开源推理引擎。 |
| 2 | [basalt](https://github.com/jesdga95/basalt) | 6,514 |  | +3,362 | 工程 | 针对 NVIDIA Blackwell 显卡优化的本地推理引擎。在榜 7 期。 |
| 3 | [Decepticon](https://github.com/BitterSecurity/Decepticon) | 11,327 | 新增 | +3,784 | 工程 | 面向红队评估的安全研究项目。此处仅记录排行。 |
| 4 | [LangBot](https://github.com/langbot-app/LangBot) | 24,074 | 新增 | +4,248 | 工程 | 多平台 IM 机器人开发平台，同日榜第 3。 |
| 5 | [OpenUI](https://github.com/thesysdev/openui) | 23,200 |  | +5,302 | 设计 | 在对话界面中直接展示结果组件，而不是只输出文字。在榜 8 期。 |
| 6 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | +9,798 | 工程 | 把个人电脑变成可供聊天或编码工具调用的本地模型服务。 |
| 7 | [openworker](https://github.com/andrewyng/openworker) | 23,363 |  | +2,656 | 工程 | 在指定权限下整理本地文件、处理桌面任务的助手。 |
| 8 | [Infisical](https://github.com/Infisical/infisical) | 33,924 |  | +2,254 | 工程 | 集中管理应用密钥、证书和访问权限，避免各服务各存一份凭据。 |
| 9 | [Orca](https://github.com/stablyai/orca) | 178,185 |  | +19,818 | 工程 | 用自己的编码助手并行处理任务，在工作区中查看结果、介入或评审。在榜 9 期。 |
| 10 | [context-mode](https://github.com/mksglu/context-mode) | 38,084 | 新增 | +2,655 | 工程 | 把工具输出挡在 agent 上下文窗口外的本地插件，见推荐榜单。 |
| 11 | [oMLX](https://github.com/jundot/omlx) | 25,602 |  | +1,245 | 工程 | 用 Apple Silicon 设备提供模型推理服务，用批处理和 SSD 缓存处理请求。 |
| 12 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | +5,515 | 设计 | 把品牌设计系统整理成 DESIGN.md，供制作界面时参考。在榜 9 期。 |
| 13 | [locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 8,244 | 新增 | +3,177 | 工程 | 桌面端一体化本地 AI 工作室：聊天、图像与视频生成加编码 agent，免 Docker 免终端。 |
| 14 | [unsloth](https://github.com/unslothai/unsloth) | 83,714 | 新增 | +2,659 | 工程 | 用本地图形界面运行或训练语言模型和图像模型。 |
| 15 | [bitcoin](https://github.com/bitcoin/bitcoin) | 92,403 |  | +1,291 | 工程 | Bitcoin Core 节点软件的开发仓库。在榜 6 期。 |
| 16 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 | 新增 | +1,817 | 工程 | 全球实时事件聚合仪表盘，同日榜第 7。 |
| 17 | [wacrm](https://github.com/ArnasDon/wacrm) | 4,607 |  | +1,389 | 副业 | 可自托管的 WhatsApp 客户管理模板，用于整理客户沟通。 |

## 四、季榜

GitHub 没有官方季榜。以下是用 GitHub Search API 查得的近 90 天内新建、star 最多的 30 个仓库，按总星数排序，不是按季内新增星数排序。各来源独立抓取，同一项目星数可能略有差别。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；本报告未核验服务授权或额度。 |
| 2 | [photocraft](https://github.com/storytold/photocraft) | 84,299 |  | 2026-09-30 | 设计 | 用 Rust 编写的照片编辑器，可直接修图。 |
| 3 | [cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 64,503 |  | 2026-10-17 | 工程 | 通过 Wi-Fi 整理 Android TV 预装应用和主屏。 |
| 4 | [Strata](https://github.com/Niko1221/Strata) | 61,793 |  | 2026-09-24 | 工程 | 把个人电脑变成可供聊天或编码工具调用的本地模型服务。 |
| 5 | [craft-anything](https://github.com/storytold/craft-anything) | 52,172 |  | 2026-10-31 | 工程 | 帮开发者理解软件如何工作，并尝试编写自己的实现。 |
| 6 | [dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 50,065 |  | 2026-10-25 | 工程 | 在手机上使用 DeepSeek Harness 或连接电脑上的会话。 |
| 7 | [magpie](https://github.com/yetone/magpie) | 48,187 |  | 2026-09-23 | 工程 | 将已有的多个模型订阅接到同一个调用入口。 |
| 8 | [ARTEX](https://github.com/BaaRai/ARTEX) | 39,482 |  | 2026-10-08 | 工程 | 面向安全评估的研究平台。此处仅记录排行。 |
| 9 | [laya](https://github.com/NandhaKishorM/laya) | 36,326 |  | 2026-09-18 | 工程 | 把文本判断转成选项、分数或是非值，而不是生成一段自由文本。 |
| 10 | [Filee](https://github.com/KnifeLemon/Filee) | 35,798 |  | 2026-09-29 | 工程 | 拖入文件即可在本机转换格式，不用上传到转换网站。 |
| 11 | [anatomy](https://github.com/wheresryan22/anatomy) | 31,345 |  | 2026-10-08 | 设计 | 把机器或复杂系统画成可交互的等距示意图。 |
| 12 | [unslop](https://github.com/heydamir/unslop) | 29,589 |  | 2026-10-29 | 设计 | 针对已生成的界面做视觉修改，减少千篇一律的布局。 |
| 13 | [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 29,024 |  | 2026-09-26 | 设计 | 用风格提示和样片指导编码助手制作短片。 |
| 14 | [harness2](https://github.com/google-research/harness2) | 28,337 |  | 2026-10-06 | 工程 | 不改模型权重，通过任务反馈调整助手的提示、工具与执行方式。 |
| 15 | [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,014 |  | 2026-10-16 | 工程 | 为大规模部署 DeepSeek 模型提供推理框架。 |
| 16 | [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,452 |  | 2026-10-31 | 工程 | 用于研究助手如何自主完成多步任务的原型系统。 |
| 17 | [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | 25,035 |  | 2026-09-16 | 工程 | 让助手操作网页、处理浏览器任务。 |
| 18 | [DroidDeck](https://github.com/Droid-Deck/DroidDeck) | 24,588 |  | 2026-09-24 | 设计 | 在 Android 设备上提供类似 SteamOS 的游戏界面。 |
| 19 | [misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 23,880 |  | 2026-10-29 | 工程 | 在 Windows、macOS 和 Linux 上管理文件下载。 |
| 20 | [gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 23,853 |  | 2026-10-18 | 工程 | 为部分 GeForce 显卡调整张量运算限制的底层工具；未实测性能。 |
| 21 | [pdfcraft](https://github.com/storytold/pdfcraft) | 23,028 |  | 2026-09-30 | 工程 | 读取和编辑 PDF 文件的 Rust 应用。 |
| 22 | [solidcraft](https://github.com/tangency-labs/solidcraft) | 21,254 |  | 2026-10-07 | 工程 | 纯 Rust 编写的参数化三维 CAD 应用，支持桌面、网页和 MCP 自动化。 |
| 23 | [sculta](https://github.com/wrong-nebula/sculta) | 20,663 | 新增 | 2026-12-02 | 工程 | 纯 Rust 的无头 3D 建模引擎，见推荐榜单。 |
| 24 | [filmcraft](https://github.com/storytold/filmcraft) | 19,837 |  | 2026-09-30 | 设计 | 纯 Rust 编写的非线性视频编辑器。 |
| 25 | [math](https://github.com/openai/math) | 19,596 |  | 2026-10-06 | 工程 | OpenAI 的数学相关公开仓库，暂无描述。 |
| 26 | [wordcraft](https://github.com/storytold/wordcraft) | 19,253 |  | 2026-10-07 | 工程 | 纯 Rust 编写的文字处理软件。 |
| 27 | [Compositor](https://github.com/robbietilton/Compositor) | 19,162 |  | 2026-09-16 | 设计 | macOS 上的图像编辑应用，定位为 Photoshop 替代品。 |
| 28 | [rea-video](https://github.com/JuneYaooo/rea-video) | 18,575 |  | 2026-10-29 | 设计 | 逐镜头拆解任意视频是拍摄、AI 生成还是代码制作，并给出复刻方法，按 VIDEO.md 格式输出。 |
| 29 | [agent_skills](https://github.com/janestreet/agent_skills) | 18,532 |  | 2026-11-03 | 工程 | Jane Street 公开的助手技能集，按任务拆分使用。 |
| 30 | [learnharness](https://github.com/amosblomqvist/learnharness) | 17,691 | 新增 | 2026-10-16 | 工程 | 用于学习困难知识的 agent 工具集。 |

## 五、年榜

GitHub 没有官方年榜。以下是用 GitHub Search API 查得的近 365 天内新建、star 最多的 30 个仓库，按总星数排序，不是按年内新增星数排序。「新增」标记相对上期首次进入该榜的项目。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 标签（编辑） | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [rea](https://github.com/morluto/rea) | 497,654 |  | 2026-04-14 | 工程 | 从应用行为到原生二进制的逆向分析工具。 |
| 2 | [skills](https://github.com/mattpocock/skills) | 345,797 |  | 2026-02-03 | 工程 | 把日常软件工程任务打包成可复用的编码助手技能。 |
| 3 | [ECC](https://github.com/affaan-m/ECC) | 321,952 |  | 2026-01-18 | 工程 | 为编码助手配置习惯、记忆与检查机制，避免每个项目重复设置。 |
| 4 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 294,139 |  | 2026-08-13 | 工程 | DeepSeek 的助手运行时，通过插件组装能力。 |
| 5 | [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 240,712 |  | 2026-01-27 | 工程 | 一份 CLAUDE.md，把常见编码误区转成助手指令。 |
| 6 | [ponytail](https://github.com/DietrichGebert/ponytail) | 210,847 |  | 2026-06-12 | 工程 | 让编码助手找最小可用改动、少写不必要的代码。 |
| 7 | [claw-code](https://github.com/ultraworkers/claw-code) | 194,568 |  | 2026-03-31 | 工程 | Rust 编写的命令行助手运行时公开实现。 |
| 8 | [Orca](https://github.com/stablyai/orca) | 178,178 |  | 2026-03-17 | 工程 | 管理多个编码助手的工作区，查看与评审各自的产出。 |
| 9 | [graphify](https://github.com/Graphify-Labs/graphify) | 160,332 |  | 2026-04-03 | 工程 | 把代码、文档和数据库模式转成可查询的知识图谱。 |
| 10 | [gstack](https://github.com/garrytan/gstack) | 143,806 |  | 2026-03-11 | 工程 | 给编码助手的交付流程加上评审、QA 和变更证据。 |
| 11 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 139,779 |  | 2026-03-31 | 设计 | 把品牌设计系统整理成项目可参考的 DESIGN.md 集合。 |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) | 128,762 |  | 2026-02-19 | 设计 | 用参考图和浏览器检查引导助手的网页设计决策。 |
| 13 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) | 126,547 |  | 2026-04-09 | 工程 | 本机运行的开源语音工作台：声音克隆、音色设计、视频配音、听写、转写和有声书制作，支持 646 种语言；AGPL-3.0。 |
| 14 | [caveman](https://github.com/JuliusBrussee/caveman) | 126,435 |  | 2026-04-04 | 工程 | 缩短助手回复和工具输出，同时保留原文可恢复。 |
| 15 | [agent-skills](https://github.com/addyosmani/agent-skills) | 124,419 |  | 2026-02-15 | 工程 | 把软件开发实践打包成可复用的编码助手技能。 |
| 16 | [paperclip](https://github.com/paperclipai/paperclip) | 121,377 |  | 2026-03-02 | 工程 | 管理多个助手及其工作分配的应用。 |
| 17 | [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 119,915 |  | 2026-02-24 | 工程 | 给助手一套跨平台读取和搜索公开内容的连接器。 |
| 18 | [open-design](https://github.com/nexu-io/open-design) | 112,083 |  | 2026-04-28 | 设计 | 本地优先的协作设计工作区，覆盖原型、网页和演示。 |
| 19 | [archify](https://github.com/tt-a1i/archify) | 109,137 |  | 2026-04-15 | 设计 | 把想法、计划或代码库转成交互式图解，用于讲解设计。 |
| 20 | [autoresearch](https://github.com/karpathy/autoresearch) | 102,128 |  | 2026-03-06 | 工程 | 用助手在单 GPU 上自动跑 nanochat 训练实验。 |
| 21 | [hyperframes](https://github.com/heygen-com/hyperframes) | 100,233 |  | 2026-03-10 | 设计 | 用 HTML 组织素材并渲染成 MP4 的视频编辑方式。 |
| 22 | [t3code](https://github.com/pingdotgg/t3code) | 98,383 |  | 2026-02-08 | 工程 | 从手机或另一台电脑监控和控制编码助手会话。 |
| 23 | [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 97,744 |  | 2026-09-24 | 工程 | 在 dsh 中调用第三方模型的插件；服务条款与额度未核验。 |
| 24 | [odysseus](https://github.com/odysseus-dev/odysseus) | 96,401 |  | 2026-05-31 | 工程 | 自托管的 AI 工作区，集中放入常用工具。 |
| 25 | [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96,290 |  | 2026-03-15 | 工程 | 把代码关系转成可探索、可提问的交互式知识图谱。 |
| 26 | [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 93,759 |  | 2026-02-13 | 工程 | 经一个 OpenAI 兼容端点路由模型请求，按额度切换供应商。 |
| 27 | [worldmonitor](https://github.com/koala73/worldmonitor) | 93,651 |  | 2026-01-08 | 工程 | 把全球实时事件汇成一个仪表盘，并提供 API 供应用调用。 |
| 28 | [rtk](https://github.com/rtk-ai/rtk) | 89,722 |  | 2026-01-22 | 工程 | 压缩常见开发命令输出，让助手读更少的文本。 |
| 29 | [career-ops](https://github.com/career-ops-hq/career-ops) | 88,151 |  | 2026-04-04 | 求职 | 投递前把职位与简历逐条比对打分，再定制投递材料。 |
| 30 | [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 87,249 |  | 2026-03-29 | 设计 | 让助手组织素材和制作步骤，形成完整视频项目。 |
