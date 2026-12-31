# GitHub 项目雷达（2026-12-31）

[English edition](report.md)。标签是编辑标注：「副业、投资、求职」是使用场景，「工程、设计」是提效方向。「新增」标记相对上一期同名表格首次入榜的项目。

## 一、推荐榜单

「新增」标记本期新进推荐。

### 副业

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [marketingskills](https://github.com/coreyhaines31/marketingskills) | 69,951 | 新增 | MIT 营销技能包：给 agent 装文案、SEO、CRO 与增长技能，可改落地页和邮件。 | 运行 `npx skills add coreyhaines31/marketingskills --all`，先拿 copywriting 或 cro 审现有页面。可接中小企业落地页与文案单。 |
| [ecommerce-product-image-skill](https://github.com/KrisWuli006/ecommerce-product-image-skill) | 104 | 新增 | MIT 电商商品图技能：按商品资料出主图、场景图与详情页分镜和生图提示词。 | 克隆到 agent 技能目录后运行 `python3 scripts/storyboard.py references/example.json` 看离线样例，再接图像工具出图；可接亚马逊 listing 图外包单。 |
| [the-shape-of-income](https://github.com/Usertreej/the-shape-of-income) | 135 | 新增 | 《收入的结构》9 万字手册：254 条按场景讲劳动定价、议价与副业算账，CC BY-NC-SA。 | 不用装环境，按当前处境翻到对应条目照做；附法条与红线编号，可当副业报价和谈薪参考，法律细节自行核对。 |

### 投资

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [apilot](https://github.com/AlphaPilotHQ/apilot) | 305 | 新增 | Apache-2.0 量化引擎：带含退市股的免费美股、A 股与加密数据，可从研究做到实盘。 | `pip install apilot` 后用免费数据做回测，实盘再接 Hyperliquid 或 Binance；回测不代表未来收益，先用小额验证。 |
| [zeus-options-terminal](https://github.com/jackson-cmd/zeus-options-terminal) | 857 |  | 自托管美股期权终端：Greeks、盈亏风险、模拟盘与 2005 年起回测（PolyForm 非商用）。 | `pipx install zeus-options-terminal` 安装并接券商或导入 CSV；先跑模拟盘，许可证禁止商用。 |
| [wickline](https://github.com/keptaduona/wickline) | 542 |  | MIT 开源看盘终端：多市场行情、100 个指标、期权链与 JS 策略回测。 | 从 Releases 装桌面版，先看行情再写 JS 策略回测；回测结果不是交易建议。 |

### 提效

| 项目 | 星数 | 新增 | 是什么 | 怎么用 |
|---|---:|---|---|---|
| [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,815 | 新增 | MIT 技能包：一句需求生成 2D 角色、动作、地图素材，也能做成可玩小游戏。 | `claude plugin install agent-sprite-forge@agent-sprite-forge` 装上，先做一个角色试流程。 |
| [MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | 1,138 | 新增 | GPL-3.0 Chrome 扩展，把 Gemini 网页与 AI Studio 接成本地编码 agent。 | 从 Releases 下载 zip 解压后在 Chrome 加载扩展，按 README 接本地 MCP；借用网页订阅额度可能违反 Google 条款，先确认。 |
| [ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh) | 13,388 | 新增 | MIT 角色参考库：7000 多条角色、姿势、服装与人像，带 MCP 与 ComfyUI 节点。 | 在线画廊直接查，或把 `/mcp` 端点接进 agent；含成人向素体，商用前核图片与角色版权。 |
| [cursor/plugins](https://github.com/cursor/plugins) | 32,729 | 新增 | Cursor 官方插件仓库：插件规范、官方插件与社区插件示例。 | 按仓库的 `.cursor-plugin/plugin.json` 规范写插件，或直接用官方插件；先看 create-plugin 脚手架。 |

## 二、GitHub 日榜

[GitHub Trending 日榜](https://github.com/trending?since=daily)原序全量，星数含今日增量。标签不影响排名。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数（今日） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [cursor/plugins](https://github.com/cursor/plugins) | 32,729 (+2,574) | 新增 | 工程 | Cursor 官方插件规范与官方插件集 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,815 (+2,326) |  | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 3 | [mattpocock/skills](https://github.com/mattpocock/skills) | 362,427 (+1,689) |  |  | Matt Pocock 的工程师技能集 |
| 4 | [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | 46,736 (+495) | 新增 | 工程 | 多语言无分词 TTS，可设计音色并克隆 |
| 5 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 134,035 (+1,065) |  | 设计 | 给编码 agent 的界面设计与审查技能 |
| 6 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 32,144 (+2,052) |  | 工程 | 红队自主渗透 agent，自动找漏洞并出证据 |
| 7 | [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 97,232 (+635) |  |  | 面向 agent 的 RAG 与上下文引擎 |
| 8 | [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | 5,780 (+1,024) |  | 工程 | 开源微信客户端，带 CLI 和 agent 接口 |
| 9 | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 69,951 (+313) | 新增 | 副业 | 营销技能包：文案、SEO、转化与增长 |
| 10 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 89,767 (+403) | 新增 | 工程 | 将复杂文档转成 LLM 可读格式 |
| 11 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 226,428 (+515) | 新增 | 工程 | 把网页抓成 LLM 可用数据的抓取平台 |
| 12 | [obra/superpowers](https://github.com/obra/superpowers) | 346,149 (+541) | 新增 | 工程 | agent 技能框架与软件开发方法论 |
| 13 | [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) | 5,938 (+1,170) | 新增 | 工程 | UEFI 层解锁 NVIDIA 显卡算力与通道 |
| 14 | [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | 2,826 (+520) | 新增 | 工程 | 反检测浏览器，隔离环境并配代理 |
| 15 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 278,241 (+776) |  |  | 会记住偏好的开源 AI agent |
| 16 | [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) | 32,998 (+1,164) | 新增 |  | 越狱提示词清单，无代码 |

## 三、GitHub 周榜

[GitHub Trending 周榜](https://github.com/trending?since=weekly)原序全量，星数含本周增量。标签不影响排名。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数（本周） | 新增 | 标签 | 是什么 |
|---:|---|---:|---|---|---|
| 1 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 24,580 (+8,288) |  | 工程 | 自建 AI 新闻雷达，每天生成中英双语简报 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 14,812 (+7,338) |  | 设计 | 一句需求生成 2D 游戏美术和可玩小游戏 |
| 3 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 16,118 (+7,506) |  | 工程 | 把任意网站逆向成带类型的 API 客户端 |
| 4 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 14,980 (+4,788) |  |  | 在隔离设备上运行桌面 agent 的 CLI |
| 5 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 176,672 (+8,594) |  | 设计 | UI/UX 设计技能：80 种风格和 22 框架 |
| 6 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 131,264 (+8,092) |  |  | 一个 CLI 读多平台社媒并搜索内容 |
| 7 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 89,763 (+3,770) |  | 工程 | 将复杂文档转成 LLM 可读格式 |
| 8 | [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 9,622 (+2,790) |  | 副业 | 12 个 LinkedIn 内容撰写技能 |
| 9 | [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 103,564 (+2,399) |  | 设计 | 单图实时换脸，一键视频 deepfake |
| 10 | [anhao/ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh) | 13,388 (+2,377) | 新增 | 设计 | 角色参考图库，带 MCP 与 ComfyUI 节点 |
| 11 | [Gamer92000/echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 4,706 (+1,662) |  | 工程 | 旧 Echo 刷成本地语音助手 |
| 12 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 32,140 (+8,483) |  | 工程 | 红队自主渗透 agent，自动找漏洞并出证据 |
| 13 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 16,389 (+5,078) |  | 设计 | 编码 agent 做产品发布动效片 |

## 四、季榜

GitHub 没有官方季榜。以下是用 Search API 查询的近 90 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 86,085 |  | 2026-10-25 | Dart | DeepSeek Harness 装进口袋 |
| 2 | [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv) | 67,767 |  | 2026-10-17 | Python | 走 Wi-Fi 给 Android TV 卸预装 |
| 3 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 59,836 |  | 2026-10-08 | Go | 自托管自主渗透系统，结论带证据 |
| 4 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | 57,579 |  | 2026-10-31 | Rust | 拆解任意软件原理再照着做自己的 |
| 5 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 47,782 |  | 2026-12-15 | Python | macOS 语音加屏幕 agent，任意模型可接 |
| 6 | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 45,392 |  | 2026-10-12 | Rust | Rust 写的 Windows 任务管理器 |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 42,546 |  | 2026-12-02 | Rust | 1.2MB 纯 Rust 3D 建模 |
| 8 | [heydamir/unslop](https://github.com/heydamir/unslop) | 35,626 |  | 2026-10-29 | JavaScript | 把一眼 AI 的界面改成有设计感 |
| 9 | [anthropics/rattle](https://github.com/anthropics/rattle) | 34,594 |  | 2026-12-17 | Rust | Anthropic 形式化验证语言，研究预览 |
| 10 | [google-research/harness2](https://github.com/google-research/harness2) | 34,236 |  | 2026-10-06 | Python | Google 的 agent harness |
| 11 | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 33,565 |  | 2026-10-08 | JavaScript | 给机械和系统画可交互等距插图的技能 |
| 12 | [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | 32,810 |  | 2026-11-08 | Rust | Rust 写的 Windows 文件管理器 |
| 13 | [anomalyco/blood](https://github.com/anomalyco/blood) | 29,000 |  | 2026-12-12 | C | 主打编译速度的新编程语言，带精化类型 |
| 14 | [anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 28,358 |  | 2026-10-29 | Rust | 纯 Rust 从零写的下载管理器 |
| 15 | [deepseek-ai/DeepInfer](https://github.com/deepseek-ai/DeepInfer) | 28,309 |  | 2026-10-16 | Python | DeepSeek 官方规模化推理框架 |
| 16 | [gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles) | 27,600 |  | 2026-11-07 | Rust | 不卡顿的 Rust 双栏文件管理器 |
| 17 | [the-shop/mitnc](https://github.com/the-shop/mitnc) | 26,373 |  | 2026-12-19 | - | MIT 变体许可，排除特定 AI 实验室 |
| 18 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 26,296 |  | 2026-10-11 | TypeScript | 跨平台成人内容聚合客户端，注意版权 |
| 19 | [deepseek-ai/dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | 25,887 |  | 2026-10-31 | TypeScript | DeepSeek 更自主 agent 系统的原型 |
| 20 | [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,338 |  | 2026-10-18 | C | 解锁 20/30/40 系 AI 算力 |
| 21 | [tiann/iDroid](https://github.com/tiann/iDroid) | 24,162 |  | 2026-12-09 | C++ | 安卓上原生运行未改动的 iOS |
| 22 | [tangency-labs/solidcraft](https://github.com/tangency-labs/solidcraft) | 23,740 |  | 2026-10-07 | Rust | 纯 Rust 参数化 3D CAD，支持 MCP |
| 23 | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 23,418 |  | 2026-10-16 | JavaScript | DeepSeek Harness 管理工具 |
| 24 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 23,102 |  | 2026-10-29 | Python | 逐镜头逆向任意视频，输出 VIDEO.md |
| 25 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | 22,444 |  | 2026-11-03 | - | Jane Street 的 agent 技能集合 |
| 26 | [openai/math](https://github.com/openai/math) | 22,390 |  | 2026-10-06 | Lean | OpenAI 的数学形式化仓库，无简介 |
| 27 | [ersinkoc/phonebox](https://github.com/ersinkoc/phonebox) | 21,269 |  | 2026-11-07 | JavaScript | 旧安卓手机改成桌面控制面板 |
| 28 | [HuhDept/WinRust](https://github.com/HuhDept/WinRust) | 21,011 |  | 2026-11-17 | Rust | Rust 重做 Windows 任务栏与文件工具 |
| 29 | [LewisOrton/tailremote](https://github.com/LewisOrton/tailremote) | 20,525 |  | 2026-12-02 | C | 走 Tailscale 或局域网的轻量远程桌面 |
| 30 | [storytold/wordcraft](https://github.com/storytold/wordcraft) | 19,942 |  | 2026-10-07 | Rust | 纯 Rust 从零写的文字处理软件 |

## 五、年榜

GitHub 没有官方年榜。以下是用 Search API 查询的近 365 天内新建、star 最多的 30 个仓库，按总星数排序。「新增」按同名表格与上一期对比。

| 排名 | 项目 | 星数 | 新增 | 创建日期 | 语言 | 是什么 |
|---:|---|---:|---|---|---|---|
| 1 | [morluto/rea](https://github.com/morluto/rea) | 517,249 |  | 2026-04-14 | TypeScript | 逆向一切：从应用行为到原生二进制 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 362,429 |  | 2026-02-03 | Shell | Matt Pocock 的工程师技能集 |
| 3 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 332,276 |  | 2026-01-18 | JavaScript | agent harness 性能优化体系 |
| 4 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 303,012 |  | 2026-08-13 | TypeScript | DeepSeek 的 agent harness |
| 5 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 244,144 |  | 2026-01-27 | - | Karpathy 观察的 CLAUDE.md |
| 6 | [stablyai/orca](https://github.com/stablyai/orca) | 226,024 |  | 2026-03-17 | TypeScript | 自家订阅并行跑 bot 舰队 |
| 7 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 222,702 |  | 2026-06-12 | JavaScript | 让 agent 像最懒工程师写码 |
| 8 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 194,023 |  | 2026-03-31 | Rust | agent 自行开发维护的 Rust 展项 |
| 9 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 167,193 |  | 2026-04-03 | Python | 代码库连同文档变知识图谱，不用向量库 |
| 10 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 149,388 |  | 2026-03-31 | - | 各品牌设计系统整理成 DESIGN.md 合集 |
| 11 | [garrytan/gstack](https://github.com/garrytan/gstack) | 146,592 |  | 2026-03-11 | TypeScript | 让 agent 代码可信：评审、QA、危险命令拦 |
| 12 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 138,390 |  | 2026-04-09 | Python | 全本地 ElevenLabs 替代，646 种语言 |
| 13 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 135,503 |  | 2026-02-19 | JavaScript | 给编码 agent 审美：艺术指导加浏览器复查 |
| 14 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 131,264 |  | 2026-02-24 | Python | 一个 CLI 读多平台社媒并搜索内容 |
| 15 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 129,618 |  | 2026-04-04 | Go | 让 agent 少说废话的代理和技能 |
| 16 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 127,596 |  | 2026-02-15 | JavaScript | Addy Osmani 的工程技能包 |
| 17 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 125,731 |  | 2026-03-02 | TypeScript | 团队里管理 agent 的开源应用 |
| 18 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 118,506 |  | 2026-02-08 | TypeScript | 从任何设备控制 Claude Code、Codex |
| 19 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 117,079 |  | 2026-03-10 | TypeScript | HeyGen 开源 AI 视频编辑器 |
| 20 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 115,922 |  | 2026-04-15 | JavaScript | 代码库变交互图或一页结论的技能 |
| 21 | [nexu-io/open-design](https://github.com/nexu-io/open-design) | 114,154 |  | 2026-04-28 | TypeScript | 本地优先协作式 AI 设计工作区 |
| 22 | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 103,563 |  | 2026-03-06 | Python | 单卡自动跑 nanochat 研究 |
| 23 | [Ebony-Vinyl/dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model) | 103,465 |  | 2026-09-24 | JavaScript | dsh 免登录调用前沿模型插件，授权未核验 |
| 24 | [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 98,432 |  | 2026-03-15 | TypeScript | 代码变可提问知识图谱 |
| 25 | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute) | 98,098 |  | 2026-02-13 | TypeScript | 一个端点接 540 家供应商 311 个免费模型 |
| 26 | [odysseus-dev/odysseus](https://github.com/odysseus-dev/odysseus) | 96,784 |  | 2026-05-31 | Python | 自托管 AI 工作区 |
| 27 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 96,583 |  | 2026-01-08 | TypeScript | 全球实时情报仪表盘，带 MCP |
| 28 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 92,095 |  | 2026-03-29 | Python | 自然语言提示产出完整视频的 agent 化生产系统 |
| 29 | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | 91,897 |  | 2026-01-22 | Rust | 开发命令 token 降 60-90% |
| 30 | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 91,797 |  | 2026-04-04 | JavaScript | 求职 agent：筛岗并改 ATS 简历 |
