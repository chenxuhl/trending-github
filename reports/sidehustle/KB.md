# 副业调研知识库（跨期累积）

每期的耐用结论沉淀在这里：价格带、平台规则、合规底线、已证实的失败模式。每条带来源 URL 和可信度标注（官方 / 厂商口径 / 从业者轶事 / 软文）。副业报告写作前先读本文件，已有结论直接引用，不重复调研。

## 冷邮件外联（2026-12-15 首次调研）

- 发信基础设施共识：绝不从主品牌域名发；买相邻 .com 域名 301 跳主站；3 邮箱挂 1 域名；每邮箱每天 20–30 封起步、上限 ~50；SPF/DKIM/DMARC 必配；新邮箱养 7–10 天只收不发再阶梯加量。来源：za-zu.com/docs/handbook/cold-email/the-infrastructure（作者自营 agency，从业者口径）、reddit.com/r/coldemail/comments/1tqu7qw
- 回复率现实：Smartlead 850M 封平台数据中位 0.74%、前 10% 2.63%（厂商口径，有筛选偏差）；Belkins 剔自动回复后 0.45%（厂商）；Instantly 称平均 3.43%（厂商，与 Smartlead 差近 5 倍）。按人肉真回复 1–3% 预期，积极回复 ≈ 回复的 1/3–1/2。来源：smartlead.ai/benchmarks/state-of-cold-email、lemlist.com/blog/cold-email-benchmarks
- 个性化有效性：AI 恭维开场白（"noticed how X is innovating"式）已被从业者公认一眼假、伤送达；有效的是锚定对方正在发生的触发器——重开岗位、扩张、招聘广告、融资信号。紧细分 + 高意图触发器的 agency 自称 8% 回复率（轶事）。来源：reddit.com/r/coldemail/comments/1p8p16q、1qnmlw2、1qon7ur
- 文案：<50–75 词、一个观察一个理由、首封纯文本零链接零附件（链接和追踪像素触发垃圾过滤）。来源：reddit.com/r/coldemail/comments/1r9p538、za-zu.com/docs/how-to-get-out-of-spam
- 代运营市场价（美元区，r/coldemail 从业者报价）：混合制 $1k setup + $2k/月 retainer + $200/合格会议；纯按会议 $250–400/个；意向线索 $100/条；retainer 区间 $2k–$10k+/月。无案例时先做纯绩效分成，有案例后转 retainer。来源：reddit.com/r/coldemail/comments/1nv2kfg、1q81yro、1q0zppe。注意：这是美元区口径，国内 B2B 小团队能否承受同价位无数据；折成人民币就是「推算，无来源」。
- 工具能力边界：触发器（招聘/扩张/融资）是个性化有效的来源，但 sellbird 的 README 只承诺找公司、决策人、验证邮箱，没说能抓触发器；实际操作 = sellbird 出名单 + 人工上 LinkedIn/招聘站补触发器。
- 法律底线：US CAN-SPAM——B2B 合法，须真实物理地址 + 可用退订 + 10 个工作日内停发（law.cornell.edu/uscode/text/15/7704）；EU GDPR——B2B 靠 legitimate interest 可发，罚款上限 €10M 或全球营收 2%（quickmail.com/avoiding-gdpr-fines-with-cold-emails）；UK PECR——企业法人可发，sole trader 须同意（ico.org.uk）。欧盟成员国 ePrivacy 执行不一，进前按目标国再查。
- 投诉红线：垃圾投诉率 <0.3%（Google sender guidelines）、bounce <2%（Smartlead 数据典型 1.54%）。
- 爬坡周期口径：养号 7–10 天只收不发是硬共识；之后低量爬坡「几周内阶梯加到 ~100/天」（r/coldemail 1tqu7qw）。「60 天起步」是我方第 1 期的笼统说法，无来源，不再用。
- 排序方法教训（第 1 期二次评审）：月费制路径算盈利率必须把获客工时计入分母，只算运维工时会把它排到按份制前面；修正后按份制（拆解报告）每小时产出更高，月费制终局总量更大但爬坡慢。

## 赏金 / 渗透（2026-12-15 首次调研）

- 收入分布极度右偏：HackerOne 全年付 $89.1M / 92,194 份有效报告，算术均值 ~$966/份（自行除得，非官方口径）；累计仅 30 人超 $1M（2023 官方）。来源：hackerone.com/report/hacker-powered-security、hackerone.com/press-release/hackers-surpass-300-million-all-time-earnings-hackerone-platform
- 2026 年平台已筑墙：AI 报告量同比 +130%（Q3 创纪录），平台强制身份验证（IDv）才能提交，AI 自动关闭约 50% 报告（重复/垃圾）；Elastic 半年收到的报告超此前两年总和。纯 AI 批量低质报告 ≈ 零收入 + 封号风险。来源：hackerone.com/blog/ai-driven-report-volume-insights-and-actions、elastic.co/security-labs/blog/ai-vulnerability-triage-bug-bounty-hackerone
- 新人现实：社区常态是数月到一年+颗粒无收（轶事级，无硬统计）。判定：当彩票，不当收入来源。

## 产品化服务（卖报告/打包服务，2026-12-15 首次调研）

- 可抄的卖点结构：「一页纸 + 48 小时交付 + 不满意退款」，已有在售产品用这个口号（indiehackers.com/product/competitor-teardown）。**注意来源限制**：该页面被 Cloudflare 挡，口号取自搜索摘要，未看到销量和收入。
- 谁在靠同类赚钱：第 1 期未找到带收入数字的 teardown 类案例。仅有定性佐证（均非 teardown 类）：logo 服务打包年入 $80k+，作者结论是打包后客户体验也更顺（HN 13829906，评论自述）；单人培训产品化 $3k/天（HN 13832881，同帖）。下期必须补带数字的 teardown 类案例。
- 免费/付费分层：免费摘要+目录当获客层、全文收费（TeardownHQ，news.ycombinator.com/item?id=48440749）；免费案例库聚流量再卖订阅/课程（growth.design）。
- 三大死法：AI 信任墙——AI slop 太多，买方默认不信 AI 报告，必须证明人工核过（48440749）；获客不会——产品化只解决交付不解决流量，多个作者卡死在「只有熟人网络」（13830123、13830847）；单人交付瓶颈——低单价×手工交付天花板极低（13830017）。
- 范围纪律：窄到能写进一句话再卖（13830222）。
- 跨类类比警示：UserflowPro（竞品**监控**订阅）不足 $1k/月（HN 13830093）常被拿来论证拆解报告付费意愿低——那是监控订阅不是一次性报告，只能作参考不能作同类证据。

## 本地商家代运营（2026-12-15 首次调研）

- 国内价格带（来源多为从业者软文，方向可信、绝对值面谈验证）：美团代运营单店基础 3,000–8,000 元/月，含投流 8,000–20,000（chasyi.com/article_detail/5851318）；大众点评代运营报价单基础版 18,000/月（百度文库样例）；公众号代运营 2,000–8,000/月（zhuanlan.zhihu.com/p/702831636）。
- 失败模式：老板觉得「没效果」，2–3 个月停付（多个避坑文一致指向，硬流失率无数据）；行业软文称超 50% 餐饮代运营效果不达标（轶事）。对策：低价轻托管卡位（评价回复+资料维护）+ 合同按季收 + 每周可见的交付动作。
- 本路径必须有线下腿：不做销售/客服的人不适合。
- 海外价格带（2026-12-19 补，厂商/指南口径）：GBP 纯管理 $149–299/月/店（部分 agency $450–650）；本地 SEO 起 $500/月；本地 AI 搜索 GEO $1,300–3,000/月；软件 $40–100/月。来源：firstfoundagency.com/guides/google-business-profile-management-cost（逐项标卖家页面，2026-12-15 更新）；Kairo 2026-12-07 逐家核查：OneUp $15–25、BrightLocal $54、Merchynt $99、Kairo $195、HOTH $275、managed SEO $499+（kairo.so/blog/google-business-profile-management-services-costs，厂商博客）。
- 打包结论（2026-12-19）：纯 GBP 是低价引流品，钱在「本地 SEO + AI 可见性」打包；实例：Hook Agency 本地 SEO + AEO $3,750/月、12 个月合约（geoagencyreviews.com/geo-agency-pricing 表，agency 挂牌）；AgenticInbound 德国屋顶工 €1,500/月、12 个月含建站（agenticinbound.com/blog/aeo-agency-cost，agency 自报价）；Opteamus GBP $295 起、SEO $595 起、AI 可见性 $995 起 + $1,500 setup、3 个月起（opteamus.net/how-to-choose-an-aeo-agency，厂商口径）。
- 国内外口径不能直接比价：国内美团/点评 3,000–8,000 元/月常含投流/内容/到店运营；海外 $149–299/月只是资料维护。纯 GBP 单卖容易 2–3 个月流失（沿用 KB 失败模式）。

## YouTube 频道审计 / 选题服务（2026-12-19 首次调研）

- 挂牌价跨度：免费检查 → Mark Studios AI 单视频审计 $49、频道策略 $149/$250、含 60 分钟通话 $499（页面写明 AI 生成、无人复核）→ Playstack $500（20 分钟以上 Loom + 20 项评分 + 模板，2–3 个工作日）→ Menno Kater Proof Sprint €950 一次性（14 天，3 个选题 + 1 个脚本 + 频道设置 + 30 天检查）→ Humble&Brag 审计+策略 €5,000–15,000。Menno 月费：Growth €2,000/月；done-for-you retainer €3,500/月起。来源：mennokater.nl/articles/youtube-channel-audit-cost（从业者自报价，2026-11 复核；Mark Studios、Playstack、Humble&Brag 价格由该文汇总）。可信度：厂商/从业者口径，非成交数据。
- 工具成本：TubeLab Starter $29/月 200 credits、Pro $39/月（原价 $49）400 credits、Team $100/月 1,000 credits；MCP 搜索 2–5 credits/次，读频道/转录/评论免费；一份审计约 10–20 次搜索。来源：tubelab.net/pricing（官方，2026-12 复核）。
- 交付边界：公开数据审计只能看标题/缩略图/描述/竞品；看留存和订阅来源需 YouTube Studio 经理权限。AI 生成报告已被压到 $49，人工判断和「替客户改」才是溢价点。来源：mennokater.nl 同上。

## AI 搜索可见性 / GEO 服务（2026-12-19 首次调研）

- Agency 挂牌价：58 家 GEO agency 中 21 家公开价格，美元入门 $2,500–10,000/月，中位 $4,950；37 家不公开。来源：geoagencyreviews.com/geo-agency-pricing（第三方汇总，逐家链官网，2026-11 核查）。
- 214 家 agency 报价报告（First Page Sage，2026-10，agency 自发布，有利益冲突）：Starter $1,800–4,200/月（中位 $2,950）、Growth $4,500–11,000（中位 $7,400）、Advanced $11,000–22,000（中位 $14,600）；定制 retainer $3,000–15,000（中位 $7,200）；一次性审计 $1,500–12,000（中位 $4,300）；小时价 $125–325。来源：agenticinbound.com/blog/aeo-agency-cost 转引。
- 本地商家打包价见「本地商家代运营」（AI 搜索 GEO $1,300–3,000/月，SEO+AEO 打包 $3,750/月实例）。
- 工具价：Otterly $29/$189/$489、Peec $95/$245/$495（industrycontents.com/ai-visibility-tool-pricing，二手对比）；Caldrin Team $19/月 400 credits、Agency $49/月 800 credits + 25 个只读客户账号 + 白标报告、Solo BYOK $0、自托管单项目。来源：caldrin.co/search#pricing（官方，2026-11-29 核查）。按 10 个问题 × 3 引擎 × 每周 4 次 ≈ 120 credits/客户/月，800 credits 约够 6 个客户；25 是只读账号数不是额度。工具只负责测量；卖月报要把改页面/拿引用算进交付。
- 归因风险：AI 回答每次采样不同；Caldrin 自己也有 citation tracking noise 研究（caldrin.co/research/ai-citation-tracking-measurement-noise，厂商研究）。卖效果前约定「监测口径 + 基线 + 90 天」，不承诺排名式结果。国内做 GEO 要面对 ChatGPT/Perplexity 不可直接用，换本地 AI 搜索又缺定价证据（缺口）。

## AI 短视频接单（2026-12-19 首次调研）

- 平台价：Fiverr AI 视频项目中位 $50，多数 $20–115，典型 3 天交付；30 秒以内 $120/分钟，3 分钟以上 $13/分钟（fiverr.com/resources/guides/costs/ai-video-production-cost，平台指南）。Upwork AI 视频专才 $15–50/小时；5 条 15–30 秒社交广告包 $300–800；8 条/月 retainer $1,500–4,000；单条 AI UGC 15–60 秒 $75–300（upwork.com/hire/ai-generated-video-specialists、upwork.com/hire/ai-ugc-creators，平台官方）。
- 第三方周报：AI 视频生成/AI UGC 广告一周 544 个岗位，中位固定预算 $60，时薪 $10–27；只有 8% 对新手开放（fastergig.com/upwork-video-editing-niches-2026，一周样本）。结论：平台是红海，直客/本地商家才有利差。
- 报价卡（vendor/agency 口径，原文明确不是 survey data）：15–30 秒 AI UGC 中带 $75–150；单人成品 $150–350；加字幕/多钩子/第二比例 $250–600；agency $400–900；8 条/月 retainer $1,500–4,000。来源：guides.aicreativeos.com/guides/rates 转引 Anglr（2026-10 更新）。
- 国内公开报价（厂商指南/软文口径，口径混杂）：电商商品短视频 200–800 元/条；信息流 800–3,000 元/条；品牌短片 3,000–10,000 元/条；平台按秒 20–200 元/秒；月度代运营 6,000–15,000 元。来源：lmylab.com/guides/ai-video-production-cost（2026-12 更新）。
- 成本：一条 15–30 秒 AI 广告的生成 credits 约 $3–24（按 Kling/Veo 公开价估算，含 2 倍重 roll，不含人工；guides.aicreativeos.com/guides/rates，个人估算非官方）；$10 的 Upwork 单会亏。

## 价格口径（2026-12-19 补充）

- 挂牌价 ≠ 成交价：本期 GEO、YouTube 审计、AI 视频价格来自卖家官网、平台指南或第三方汇总，没看到成交数据；首年可收价按低于挂牌价估，报告里标「情景」。
- Agency 自报价有利益冲突：First Page Sage、AgenticInbound、FirstFound、Kairo、Menno Kater 都在卖服务/工具；引用保留「厂商/从业者口径」，不当中立统计。
- 平台中位价与直客价差 3–10 倍：Fiverr AI 视频中位 $50，直客报价卡 $150–600；不要用平台中位价判断直客市场，也不要用 agency 挂牌价判断新人能收的价。
- 月费制不是原罪：上期教训是获客工时必须计入分母；本期补：低单价 + 高流失的月费制才输给按份制，高单价 GEO 月报在 $800+/月时单位产出仍高于一次性审计。

## YouTube 频道审计与包装咨询（2026-12-16 首次调研）

- 具名顾问官方页标价：Koch Consulting 审计 $1,500、Business Channel Plan $3,000、Strategy & Packaging $4,000/月（最少 3 个月）、Channel Management $5,500/月（最少 3 个月）(kochconsulting.co/youtube-channel-audit)。Keep Uploading $149/月短信咨询、$350 含 1 小时 Zoom 加书面方案、$27 Playbook、免费 teardown 前 100 份之后 $99 (keepuploading.com)。均为官方页面标价。
- 二手汇总（Mark Studios 博客，含联盟链接，从业者自述/软文）：Nadine Sykora $247/$997、Collin Michael $499/$2,000+、Jen Hardy $500/$1,200/$2,500、grouphugs $750 审计/$1,500 月起（6 个月最低）、Branzly $299/月、Rare Social £497 审计/£1,500/£3,000 月费。未逐一核实原站。
- 收入口径：Mark Studios 自称 8,000+ 订单、4,500+ 客户、$1M+ Fiverr orders（厂商口径，无第三方验证）。其余带收入数字案例无来源。
- 低价带：Fiverr YouTube 审计搜索 2,600+ 结果，首页 gig $5–$50（Mark Studios 转引，Fiverr/Upwork 403 无法直核）。OverseerOS 规划区间：基础审计 $150–$500、增长 $500–$2,000、战略 $2,000–$7,500+（厂商内容，非成交价）。
- 工具成本：TubeLab Starter $29/月、Pro $39/月、Team $100/月；credits 200 枚 $0.15/枚、400/1,000 枚 $0.10/枚；搜索调用 1–5 credits，频道/视频/字幕/评论读取免费 (tubelab.net/pricing、tubelab.net/docs/skill.md，官方)。免费替代：YouTube Data API 默认每天 10,000 配额，search.list 每天 100 次 (developers.google.com/youtube/v3/determine_quota_cost)。
- TubeLab 联盟：20% 佣金、首 12 次付款、30 天结算 (tubelab.net/blog/affiliates-program，官方)。TubeLab 自身营收无来源；官网页脚有「10,000+ creators」「$500/Day」等证言（厂商口径）。
- 平台政策：YouTube 2025-07-15 把「重复性内容」更名为「不实内容」，写明通用或非原创模板生成的 AI 内容不符合创收条件 (support.google.com/youtube/answer/1311392，官方)。
- 获客可见打法：免费 teardown 引流再升月费、免费审计清单、MCP 目录分发。冷私信/评论区/社群获客无来源。
- 2026-12-30 复核：TubeLab MCP 文档称频道、视频、字幕和评论读取免费，搜索与细分市场分析消耗 1-5 credits (tubelab.net/docs/api/mcp-server，官方)。当前 pricing 页面可见 Starter/Pro/Team 分别为 200 credits × $0.15、400/1,000 credits × $0.10，页面抽取未显示月费；KB 中 $29/$39/$100 月费是旧核查值，不应当作当前报价 (tubelab.net/pricing)。
- 2026-12-30 补充：Mark Studios 创始人页面自述一人经营并有 $1M+ Fiverr orders、8,000+ delivered projects (markstudios.com/about，卖家自述)。金额是其全部 Fiverr 服务订单，不拆分 YouTube 审计收入，也没有独立审计，不能当作 YouTube Research Skills 的直接营收案例。

## AI 搜索可见性（2026-12-16 补第 1 期缺口）

- 同类付费证据成立：Caldrin 自己卖 Managed AI SEO $2,500–$6,000/月（Growth 承诺 12 个月、Sprint $3,500/月 3 个月），开源仓库明确不含白标、多客户、结账 (caldrin.co/pricing、仓库 README，官方)。
- 自助 SaaS 标价：Knowatoa $99/$199/$399 月付（年付 $990/$1,990/$3,990，含每月 20 次白标审计 PDF）、Peec 品牌版 $95–$495/月、机构版 $245–$795/月、Rankscale €99–€780/月、Ahrefs Brand Radar Prompt Tracking 起价 $50/月、AI Visibility Index 起价 $199/月（平台/官方标价）。Profound 2026-09 下线 $399/$499 档，只保留 Enterprise 定制 (tryprofound.com/pricing，官方)。
- 成本：开源同类追踪器自述 OpenAI API + GitHub Actions 每月 $10 以内 (llm-visibility-tracker README，从业者自述)；Caldrin 自托管 BYOK，无金额口径。
- 指标不稳：Caldrin 自家论文（48 prompts、同日重复采集）指出不同计数口径报出的可见度不同；播客单集标题「19% or 51%: Which AI Report Do You Believe?」(caldrin.co/research，厂商自家研究)。
- 挤压：免费层（Ahrefs 免费 checker、Peec 免费 GEO Report、Knowatoa 免费审计）+ 多个 MIT/AGPL 开源同类 + Apify 现成 Actor；小企业一次性审计挂牌价无来源（Upwork/Fiverr 403、Reddit 403）。带收入数字的案例研究未找到。

## 短视频代做（2026-12-16 补第 1 期缺口）

- 国内平台标价（猪八戒，zbj.com/fuwu/jianji/，平台标价）：口播剪辑 ¥58–¥60/条、医美口播 ¥50、门店宣传片 ¥88、服装推销 ¥100、专业成片 ¥500、中学片 ¥1000。
- 从业者口头报价（小红书/知乎经 smzdm 二手汇编，轶事，未直接核实）：批量信息流 5–8 元/条；常规口播 30–50 元/条；IP 口播 40–80 元/30 秒；私单 200–2000 元/条（第二篇自称单一信源）。
- 代运营月费：国内 8,000–15,000 元/月（8–12 条）至 25,000–30,000+ 元/月（givegroup.cn，厂商口径）。
- 台湾：屿屿创意纯剪辑 1,500–3,000 TWD/支、企划+剪辑 3,500–8,000 TWD/支、代操月费 15,000–50,000+ TWD/月（厂商自述）；自述单支 3,500 TWD、一年 200+ 支破 50 万流量短片。
- 海外：Freelancer.com 实时项目 $21–$427；单个 $87–$118 项目 57–146 人竞标（平台数据 2026-12-16）→ 供给远密于需求。美元区 agency 月费无来源。
- 成本与合规：剪映 SVIP 官方 758 元/年、连续包年 599 元/年、单月 79 元（媒体转述）；抖音企业号蓝 V 600 元/年（搜索摘要，未打开原页）；AI 生成视频 2025-09-01 起须加显著显式标识 (cac.gov.cn/2025-03/14/c_1743654684782215.htm，官方)。
- 失败模式：改稿返工（一单改四版、4 小时时薪不到 12 元，知乎亲历二手转述）、试剪白嫖/收钱失联（轶事汇编）；平台竞标价格被压到 $20–200。国内具名带真实收入的个人/机构未找到。

## 独立 SaaS 目录提交与增长代运营（2026-12-16 首次调研）

- 产品化标价：ListingBott $299 首 100 用户、$399 首 1k、$499 首 2k、$999 beta 后；$99/月 20 目录；$999 加购 10 条 DR30–77 DoFollow。页面自称 2,500+ 客户、1,000+ 创始人（厂商口径/平台标价，listingbott.com）。
- 其他平台：TinyLaunch Premium Launch $39/次、Feedback $249、Public Review $399、Combo $550、Featured Spot $30/周 (tinylaunch.com/pricing，平台标价)；Launching Next 免费提交+$99 加急。The HOTH Managed SEO 起价 $275/月、Link Building 起价 $99/单 (thehoth.com，厂商口径)；WebFX 起价 $2,900/月 (webfx.com/seo/pricing/，厂商口径)；WebFX 长文自述小团队/freelancer $500–$1,500/月（厂商内容营销，非成交价）。
- 低价地板：SEOClerks 同类百条链接包 $1–$5，单量 10,629（平台数据）。
- 风险：Google 官方把自动程序创建链接、劣质目录/书签站链接列为垃圾链接 (developers.google.com/search/docs/essentials/spam-policies)；ListingBott FAQ 只保证 DR 0–15 两个月内，承认 DR 40+ 站提交 100 个目录难显著涨 DR（厂商自我披露）。
- 工具成本：AIsa 免费档每月 $1 余额、Developer 最低充 $10、结果从 $0.001/次计费 (aisa.one/pricing，官方)；仓库只用免费目录，作者估算若全买付费目录可省 $441；README 明示 AIsa 链接是作者推荐链接。
- 独立个人靠此月入数字未找到；Upwork/Fiverr 被拦。

## 巴西本地商家建站与 WhatsApp 获客（2026-12-17 首次调研）

- 建站价格带（巴西，vendor 指南 alta7.com.br/quanto-custa-um-site；方向可信、绝对值面谈验证）：landing page R$1,200–5,000、简站 R$1,500–7,000、机构站 R$5,000–15,000、freelancer R$800–3,500；.com.br 域名约 R$40/年、主机约 R$60/月、月维护 R$150–350/月；商家自报价 R$497.90 建站、R$1,297.90 含 Google Meu Negócio。
- 冷发失败模式及收入轶事（blog.mazyos.com.br/vender-sites，课程社区自述/软文，未核实）：首单 Pix 常见 R$300–3,000；有学员冷发 493 家 0 成交；卖方已把群发功能从产品移除；其他自述 R$4,500 实施 + R$200/月、R$10,000、R$2,000/月。CrazyStack 软文（crazystack.com.br/blog/ganhar-dinheiro-com-ia-pratico）：AI 做站 R$500 交付 + R$30–40/月托管，自认不快不自动。
- 成本：Google Maps Places 官方每 1000 次 Text Search Pro $32、Nearby Search Pro $32、Place Details Pro $17、Essentials $5，各 SKU 每月 5,000–10,000 次免费（developers.google.com/maps/billing-and-pricing/pricing）；Evolution API 托管 R$14.90–29.90/月起（vendor 广告）；WhatsApp 营销消息巴西约 $0.0625/条（第三方转引 Meta，官方页未打开）。
- 合规红线：WhatsApp 禁止群发/自动化/垃圾信息及非官方客户端（faq.whatsapp.com/717472490411581）；Google Maps Platform 条款禁止抓取/导出 Maps 内容（cloud.google.com/maps-platform/terms）；LGPD B2B 用公开 CNPJ 可援引正当利益，但 MEI/个人联系人仍属个人数据（advcarvalho.com.br 律所文章，摘要）。
- 工具边界：garimpo README 自带每日上限、冷消息间隔、黑名单闸门，不自动冷发；需自备 Google/Serper key 或 Playwright（有 Captcha 风险）、WhatsApp 和支付账号；Pedágio 是互推链接不是付费墙。

## WhatsApp CRM 部署/白标（2026-12-17 首次调研）

- Meta 定价（官方页直抓 ECONNRESET，取搜索摘要并与第三方页交叉一致；2026-10-01 起按条）：Brazil marketing $0.0625、utility=auth=service $0.0068；India $0.0118/$0.0014；Indonesia $0.0411/$0.025；US-CA $0.025/$0.0034；每号每月 1,000 条 service 免费；2027-01-01 起 India/Indonesia 再降、Colombia utility 升（developers.facebook.com/docs/whatsapp/pricing、voltade.com/resources/guides/whatsapp/whatsapp-business-api-pricing）。
- 竞品月费（官方页）：Kommo $25/$35/$45 每用户/月（6 个月计费，kommo.com/pricing）；Trengo €119/€299/€499/月（trengo.com/pricing）；Chatwoot $0/$19/$39/$99 每 agent/月、自托管免费（chatwoot.com/pricing）；Wati Growth $64/月（3 用户，季付）、Pro $135/5 用户（wati.io/pricing）；respond.io 年付 $79/$159/$279/月起（respond.io/pricing）；360dialog Regular €49/号/月、Premium €99、Scale €500 + Meta 消息费（360dialog.com/whatsapp-business-api-pricing）。
- 白标/实施/代理价（服务商挂价）：Wachamp $999 一次性 + $10/$25/$75 每客户；leadsbaker Agency Scale ₹11,999/月（40 工作区）；edesy 白标 ₹25,000/月（10 工作区）；Botsense ₹1,20,000/3 年 55 席；印度接单报价（搜索摘要未打开原页）：iSharp ₹9,999/$190 一次性、Mecverse ₹15,000 + ₹3,000/月、btechwaletech ₹40,000/$600、edesy ₹15,000、Novamind AED 8,000 起。
- 案例：Zatten 白标 WhatsApp CRM $2.5K MRR，TrustMRR 经 Stripe API 验证截至 2026-09-30（1m.chat/cases/zatten）；wacrm 作者靠 README Hostinger 推荐码 `REFERRALCODE=WACRMHOST` 返佣，Managed Fabula CRM beta 2027 初上线无价格（fabulacrm.tech）；Wazzap 自称 200+ agencies reselling（供应方自证）。
- 成本：Hostinger Web Apps 促销 $3.99/月（48 个月预付 $191.52）、续费 $16.99/月；Pro $7.99/月、续费 $25.99/月（官网；fabulacrm 写 $2.99/续费 $10.99 与官网不一致）；Supabase Free $0（闲置一周暂停、2 项目）、Pro $25/月起；Vercel Hobby $0、Pro $20/月 + 超额。
- 风险/规则：模板必须 APPROVED 才能发，被拒不能发；质量 RED 自动暂停——第 1 次 3h、第 2 次 6h、第 3 次禁用（developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pausing）；违规先警告后 1/3 天、5/7/30 天封禁（policy-enforcement）；MIT 允许改名转售须保留版权声明，注意 Meta 商标。

## AI logo/品牌设计接单（2026-12-17 首次调研）

- 价格带：99designs logo 竞赛官方 SGD Bronze S$409 / Silver S$679 / Gold S$1,199 / Platinum S$1,799（99designs.com/pricing）；Upwork 官方 2025 USD：简单概念 $150–500、完整 logo 包 $500–1,500、品牌识别 $1,500–5,000；时薪 $15–30、资深 $100+，展示设计师 $3/hr（$10K+ 收入）到 $29/hr（$100K+ 收入）（upwork.com/hire/logo-designers/）；AI logo SaaS 官方 Brandmark $35/$95/$195 一次性（brandmark.io/pricing），LOGO.com Brand $15/月（年付 $180）、Business $50/月（$600）、Enterprise $500+（logo.com/pricing）；Fiverr 被拦，仅二手 48 gig $5–290、中位 $32.50（brandize.me 博客，未核实）；Looka 抓取失败、报价矛盾不采信。
- 案例：本期未找到使用 logo-design-skill 的具名盈利案例；ryandoser 自述 Claude Skills 合集 50 天 $5,000+、累计 $30,000+（自述兼软广，非 logo 专用）；MakeLogo AI 创始人自述销售额 $26,000、项目 $65,000 出售（二手）；唯一直接 AI logo 一手记录：YouTube 小号自述 84 触达→29 回复→14 通话→6 成交（28 天 $2,180），沙龙 $650 品牌包、烘焙店首测 $120（从业者轶事，未审计）。
- 获客/工具边界：skill 只有生产流程，不含获客；上游作者免费送 skill 导流 Designway 订阅 Pro $7/月、Studio $15/月（designway.md/pricing）；冷触达回复率 34.5%、触达→成交 7.1%（单一轶事）；市场平台/作品集无真实转化数据。
- 成本：Claude Pro 官方 $17/月（年付 $200）或 $20/月，Max $100/月、Ultra $200/月（claude.com/pricing）；API 官方价未取；参考库 1,400+ logo 是他人商标仅学习用、不在 MIT 内（TRADEMARKS.md）；字体授权未声明。
- 风险：Upwork 展示 $3/hr 设计师，Fiverr 二手中位 $32.50 低价内卷；纯 AI 生成图版权/商标风险、prompt 不构成作者（律师博客对 Thaler v. Perlmutter 2026-03 拒审的解读，厂商口径），skill 作者自认不是法律检索；客户拿设计喂 AI 自改；流程 checkpoint 改稿多。

## 电子签/电子印章与 Heto（2026-12-17 首次调研）

- 市场价：e签宝官方 100 份/年 650 元（6.5 元/份）、500 份/年 3,000 元（6 元/份）、1,000 份/年 5,500 元（5 元/份），版本费+份数计费，私有化询价（esign.cn/site/campaign/price）；契约锁青云市场「私有化配套实施服务」4,000 元/次（marketplace.qingcloud.com/details/prod-5thbxtr6）、华为云私有化 WeLink 版 12,800 元/月、开放平台 22,800 元/次、100 用户云资源约 23,816 元/年（marketplace.huaweicloud.com）；法大大开放版订阅 50,000 元/年、签署包 12,500 元/年/5,000 份、套餐包 2,998 元/500 份/年（36kr 企服第三方，中可信 36dianping.com/price/4746601113）；私有化 30–100 万元仅软文低可信。
- 渠道/案例：代理商上饶万云自述四大电子签全年综合销量破 1 亿人民币、单法大大每年 2,000 万、50 员工、10 万客户、代理拿货 5–8 折（广告软文，低可信 wanyuna.com/post/982.html）；独立实施商/个人真实收入数字本期未找到；heto.cc 仅 SPA 无定价，README 无付费托管档。
- 法律红线：可靠电子签名须同时满足制作数据专有、签署时由签名人控制、签名改动可发现、内容改动可发现，才与手写签名/盖章同等效力（《电子签名法》第 13、14 条，npc.gov.cn）；CA 证书由持牌电子认证服务机构签发（第 16 条）；《电子印章管理办法》（国办发〔2025〕33 号）要求有效认证证书、向制作管理单位备案，谁所有谁控制、谁签章谁负责（gov.cn/zhengce/content/202510/content_7043696.htm）。Heto README 无 CA/数字证书/时间戳/TSA/实名/短信/印章备案，仅可视化盖章与不可变审计，未声称具备法律效力。等保/数据安全/销售周期无量化官方来源。

## 企业知识库 / 知识图谱私有化部署（2026-12-20 首次调研）

- 同类官方定价：MaxKB 社区版免费、专业版 4.8 万元/套永久授权、第二年起维保 9,600 元/年 (maxkb.cn/price，官方)；FastGPT 云服务 ¥0/¥99/¥599 月，私有部署 Sealos 全托管 10,000 元起/月（3 个月起）或 120,000 元起/年 (fastgpt.cn/price，官方)；Dify Cloud Professional $590/工作区/年、Team $1,590/年 (dify.ai/pricing，官方)；RAGFlow Starter $29/月、Pro $129/月 (ragflow.io，官方)；AnythingLLM 自托管免费、Cloud $50/$99 月 (anythingllm.com/cloud，官方)。
- 外包挂牌：猪八戒「知识库私有化部署」¥105–¥68,800，中段 ¥1,000–¥5,000 (zbj.com/fw/?kw=知识库私有化部署，平台标价，无成交量)；阿里云/腾讯云市场 JS 空壳未取价。
- 案例：未找到可核实实名个人/小工作室收入案例；duckdblab 虚构「李明」月入 8,000–12,000 元（软文，不作依据）。
- 合规：等保 2.0 (GB/T 22239-2019，openstd.samr.gov.cn，官方)、网络安全法要求网络日志留存不少于六个月、《数据安全法》《个人信息保护法》委托处理义务 (cac.gov.cn，官方)。
- 成本：SiliconFlow DeepSeek-V4.1-Flash 输入 ¥2 / 输出 ¥8 每百万 tokens (siliconflow.cn/pricing，官方)。
- 失败模式：20+ 客户复盘——文档噪声、分块不当、纯向量检索、无溯源用户不敢用、无权限隔离、无成本归因、上线后无持续优化 (cloud.tencent.com/developer/article/2655268，从业者自述)。
- 2026-12-30 补充：Agentic Giants 报称 GraphRAG pilot 通常 $150,000-$400,000，多季度项目 $500,000+/年，discovery 1-2 周、production pilot 4-6 周 (agenticgiants.com/graphrag-consulting，厂商报价与日历周期，不是成交或个人收入证据)。Lettria 称银行合作项目处理 45 份报告、15,000+ 页、共同建设 4 个月 (lettria.com/case-study/graphrag-for-complex-financial-esg-reports，厂商案例，指标未独立审计)。本期仍未找到具名个人/小团队同类收入数据。

## AI 求职辅导（简历优化 / 面试辅导，2026-12-20 首次调研）

- 价格带：猪八戒「简历优化」¥9–¥200、主流 ¥19–¥99，多标当天/24h/48h 交付 (zbj.com/fw/?kw=简历优化，平台标价)；央视网调查简历 70–300 元、面试指导起步 298/398 元、一条龙几百至上千 (news.cctv.com/2024/03/18，官方媒体)；澎湃调查企业类线上套餐 300–1,500 元、个案 1,500 元/小时、公考一对一 35–250 元、机构协议班 9,800–58,800 元 (thepaper.cn，官方媒体)。
- 案例：未找到可核实收入数字；搜狐 2024-06-04 软文标题「卖简历优化赚了十多万」正文 403；zeqi README 声明永久免费、禁止商用。
- 风险：大部分商家不支持退款、差评被删（央视网）；退费纠纷（南都）；闲鱼 2026-12-11 公告禁售境外大模型账号、禁 AI 代写等学术不端服务 (21jingji 转述官方公告)；BOSS 直聘协议禁插件/脚本接入（二手转述）；伪造实习证明诈骗 2,400 余万元、50 余人获刑（最高检，官方）。
- 供给拥挤：记者发帖求推荐半小时内 6 家机构私信（澎湃，官方媒体）；需求随春招/秋招季节性波动。
- 成本：DeepSeek API deepseek-flash 输入 $0.3 / 输出 $1.2 每百万 tokens（高峰价，api-docs.deepseek.com，官方）。

## 小游戏出海（opengame，2026-12-20 首次调研）

- 分成（官方）：微信小游戏 IAP 现金激励 60%、IAA 50%，首发新游首 1000 万流水不分成 (developers.weixin.qq.com/minigame/introduction/commercialization/)；抖音小游戏 2026-11-01 起一般内购开发者得 60%，减免版投广 90%/非投广 80% 需满足侧边栏复访 DAU 渗透≥15%、8 个搜索词、开通钻石能力，不达标回落 60% (developer.open-douyin.com)；TapTap 零分成 (developer.taptap.cn/store/)；itch.io 默认 10% 分成（二手，官方文档抓取失败）。Telegram/AppLovin/Meta/TikTok 开发者分成条款未取到。
- 合规（官方）：微信 IAP 必填版号 + 软著；IAA 仅名称含英文/「软件」、涉品牌或公众人物时需软著，不需版号 (developers.weixin.qq.com/minigame/introduction/guide/zzsh-iap.html、zzsh-iaa.html)。软著登记费自 2017-04-01 停征、60 日内审查 (ccopyright.com.cn，官方)；代办 500–3,000 元（厂商口径）；版号代办 21,500 元/个（顺企网 listing，平台标价），纯授权年费 8–15 万元（厂商口径）。微信认证 300 元/年（厂商口径）。
- 案例：自述「用 AI 做小游戏上架微信赚了 1 块，自估成本 1 万元」「多数人广告只赚几块钱」（从业者自述，什么值得买 2026-08-23）；Catfly.ai 两人团队 5 个月盈利近百万、单月量产 1000+ 款海外轻量小游戏（厂商口径，未核实）。
- 风险：IAP 要版号个人主体基本走不通，只剩 IAA；产品同质化、毛利率下滑（从业者自述）。

## AI 建站与 SaaS 复刻（res / 模板，2026-12-20 首次调研）

- 价格带：猪八戒「网站建设」¥100–¥8,800，首屏 7 条在 ¥100–¥150 (zbj.com/fw/?kw=网站建设，平台标价)；小程序定制热销榜 ¥150–¥4,800 (zbj.com，平台标价)；ThemeForest 畅销 WordPress 主题 $59–$69 (themeforest.net，平台标价)；Gumroad 抓取失败。
- 案例：未找到个人或小工作室收入案例；res 340 星、awesome-vibe-coding-websites 544 星，均无营收信息。
- 法律：著作权法第五十条把反向工程研究列为可不经许可情形，第五十二/五十三条约束剽窃复制，违法经营额 5 万元以上可罚 1–5 倍，赔偿 500 元–500 万元 (gov.cn/guoqing/2021-10/29/content_5647633.htm，官方)；res 仓库自述「many forbid reverse engineering or competing use」。
- 成本与合规：腾讯云轻量 2 核 2GB ¥45/月、¥459/年，域名 ¥10 起/首年 (cloud.tencent.com，厂商口径)；国内服务器需 ICP 备案，阿里云初审 1–2 工作日、管局 20 工作日内，备案免费，备案管家 ¥600/件起 (beian.aliyun.com，厂商口径)；DeepSeek API 低谷 $0.15/$0.6、高峰 $0.3/$1.2 每百万 tokens (api-docs.deepseek.com，官方)。
- 失败模式：价格差 88 倍、平台承诺「修改到满意为止」意味着持续维护、模板供给过剩（单仓库 750+ 模板）。

## LinkedIn 内容代运营（2026-12-28 首次调研）

- 中文区挂牌价（平台标价，无成交量）：TZ-BY LinkedIn 主页月度代运营 ¥1,800 起/月；老板/业务员领英个人 IP ¥3,000/人·月；整合套餐 ¥3,980 / ¥6,980 / ¥12,800 每月；评论私信代管 ¥1,500 起/月 (tz-by.com)。中文区单篇报价无来源。
- 美元区价格带：Underdog 自家价格指南写 freelancer $150–$600/篇、budget retainer $500–$1,500/月、specialist 约 $2,000/月起、white-glove $8,000–$15,000+/月，原文自注「不是调研，只是本站在用的区间」(underdog-ghostwriting.com/pricing/linkedin-ghostwriting-pricing-2026，厂商口径)；Velora $650/$1,150/$2,200 每月 8/12/16 篇 (veloracontent.com，平台标价)；Blessed Pirate €169/月 8 篇、€259/月 12 篇 (blessedpirate.com，平台标价)；Windmill Growth Founder OS $3,999/月 (windmillgrowth.com，平台标价)。
- 获客基准：Expandi H2 2026 平台自有数据（13,302 账号、1,322 万条邀请、673 万条消息）：连接请求通过率 28.5%、站内消息回复率 10.4%、带附言邀请回复率 3.0%；3 条序列回复率 9.8%，5 条以上 5.0%；151–200 字符消息峰值 8.5%；邀请回复率 3.5%（2025-05）→ 2.2%（2026-04）(expandi.io/state-of-linkedin-outreach-h2-2026，厂商口径，作者注相关性非因果)。
- 条款红线：LinkedIn 用户协议 8.2 禁脚本/机器人抓取与未授权自动化操作、禁不真实互动；3.4 保留限制或终止账号权利；3.6 AI 生成内容由用户负责 (linkedin.com/legal/user-agreement，2025-11-03 生效，官方)。
- 信任逆风：Windmill Growth 首屏「Without the AI accent」列 AI slop 破绽（厂商口径）；Underdog 称 2026 年通用 AI 内容价格已崩（厂商口径）；Expandi 称 AI 超个性化消息接受率比人工模板低 12%（厂商口径）；Velora 零案例就挂价，说明赛道门槛低（平台标价）。可核实营收数字未找到（Justin Welsh 8 位数自述，无明细）。
- 成本：Claude Pro $20/月（年付 $17）、ChatGPT Plus SGD 30/月（官方）；Taplio $39/$69 月，Expandi Solo $99/月（平台标价）；LinkedIn Premium Business 约 $59.99/月（第三方转引，官方页需登录）。
- 中国团队收款/网络链路无来源，待验证。
- 2026-12-30 补充：LinkedIn Services 官方页称服务商可免费创建 Service Page，买家可提交需求并收到最多 5 份提案；LinkedIn 内部数据称 82% 的服务采购者认为职业网络推荐是找服务商的最佳方式 (linkedin.com/services)。页面未披露该统计样本与方法；82% 不是回复率或成交率。Velora 标价 $650/月含 8 帖、$1,150/月含 12 帖、$2,200/月含 16 帖，且称首批客户结果将后续发布 (veloracontent.com，卖家挂牌价，无公开案例)。LinkedIn Skills 默认起草、由客户审核后发布，可选 Publora 集成；README 不证明自动发布合规或不会触发账号限制 (github.com/sergebulaev/linkedin-skills)。

## 自托管跨境 ERP 部署与实施（2026-12-28 首次调研）

- 竞品标价（官方）：通途云部署版（独享私有云）¥20,000/年不限单量、部署费 ¥2,000（仅首年）、服务器另算，培训现场 ¥1,000/人天、线上 ¥150/小时，在线版 ¥299/月含 6,000 单 (tongtool.com/price.html)；店小秘 VIP1 ¥168/月起、VIP2 ¥6,000/年、至尊 ¥19,800/年 (dianxiaomi.com/user/vipDetail.htm)；妙手按店铺低至 ¥4.5/店/月、VIP1 ¥480/季起 (erp.91miaoshou.com/price.html)；领星官方只写免费版 ≤3,000 单/月，第三方整理包年版 12 万单 ¥1 万至 1000 万单 ¥30 万 (chdh.me，第三方)；马帮官网无价，2022 年官文实施费约 ¥2,500/¥3,500，维护费约合同价 15–20%（厂商口径，过时）。
- 实施商挂牌：Odoo 实施按模块五档 ¥12,500 / ¥25,000 / ¥50,000 / ¥100,000 (mikorou.cn，平台标价)；售前咨询 ¥2,800/人天 (sunpop.cn，平台标价)。
- 获客：店小秘/妙手官网均导流知乎、小红书、抖音、B 站与官方卖家社群（官方）；CCBEC 深圳跨境电商展服务商展位 ¥15,741/9㎡、光地 ¥1,590/㎡（36㎡ 起）(ccbec-expo.cn，平台标价)。转化率/线索成本无来源。
- 成本：腾讯云轻量 2核2G ¥35/月、2核4G ¥65/月（官方）；DeepSeek API deepseek-flash 输入 $0.15–$0.3 / 输出 $0.6–$1.2 每百万 tokens（官方）；海外仓/物流 API 对接 $500–2,000（服务商软文，低可信）；等保二级 ¥3–8 万、三级 ¥5–20 万（测评机构软文）。
- 风险：数据出境——向境外提供个人信息当年累计 10 万–100 万人须标准合同或认证，超 100 万人或敏感 1 万人须安全评估 (cac.gov.cn，官方)；Amazon 公共开发者须上架 Selling Partner Appstore、有公开官网并通过架构审查 (developer.amazonservices.com，官方)；GPL-3.0 无网络条款，但把修改版交付部署给客户属分发须给源码 (gnu.org FAQ，官方)；lemon-ecom README 自承连接器仅本地 mock 验证，提交记录大量「fix: 平台接口」（作者自述）。
- 案例：未找到具名个人/小团队公开收入；上游作者自己在仓库挂付费部署/定制（厂商口径）。lemon-ecom 仓库核实：63 次提交、Gradle 多模块、Docker、演示站，是真实代码库非壳。

## 企业知识库/RAG 私有化部署（2026-12-23 首次调研）

- 官方标品价：FastGPT 托管（Sealos）1 万元起/月（3 个月起）或 12 万元起/年，多节点 2.2 万元起/月（fastgpt.cn 官方）；Dify Professional $590/年、Team $1,590/年（dify.ai 官方）。开源定制软文口径 5–15 万元/4–8 周、大型私有化 25 万元起（shushangyun.com，软文）；百度摘要另有 1.8–4 万一次性、包装开源模型 3,800–2.8 万（未见原文）。来源：fastgpt.cn/reference/fastgpt-commercial-pricing-deployment、fastgpt.cn/price、dify.ai/zh/pricing、shushangyun.com/article-40929.html
- 海外实施/月维护报价本期未找到（Clutch、Upwork 被 Cloudflare 拦截）；带收入数字的同类案例本期未找到。
- 工时与成本：装完 1–2 天，调到答得准要几周，数据整理常是最大成本项（netenginedata.com 服务商口径）；FastGPT 官方容量 100 万向量 4c8g/50GB（doc.fastgpt.cn 官方）。k-graph-saas 需 Neo4j+Milvus+LLM API，8c16g 起步为推算无来源。
- 合规：仅向境内公众提供生成式 AI 服务需安全评估/算法备案，企业内部自用不适用（cac.gov.cn/2023-07/13/c_1690898327029107.htm，官方）。Dify 自 2026 改版协议，多租户运营需商业授权（服务商转引 LICENSE，未核原文）。
- 失败模式：软文引二手报告称私有化项目落地率 41%、59% 停滞（sohu.com/a/1021892562_122547685，软文，不可核）。

## 建站 + WhatsApp 外呼（2026-12-23 首次调研）

- 建站挂牌价：国内模板站 1,999 元一口价、自助 500–3,000 元/年、入门定制 2,000–8,000 元（niushe.cc/website-price）；巴西 freelancer R$3,000–15,000、WordPress 定制 R$2,000–20,000+（solucoessoftlab.com）；美国 freelancer $500–5,000+、agency $5,000–15,000+（wpengine.com 指南 2026-10）。均为挂牌价，无成交数据。
- 合规红线：Meta 只允许联系已 opt-in 者，24 小时窗口外只能发审核模板（business.whatsapp.com/policy）；从 Google Maps 抓号冷发违反该政策。Evolution API 的 Baileys 模式是逆向模拟 WhatsApp Web，冷号群发被举报会限流/封号，大批量须走官方 Cloud API（cubosuite.com.br 厂商博客）。
- 工具与费率：Evolution API 免费（Apache-2.0），VPS R$20–36/月（resenhasaas.com.br，二手）；Z-API $29/号/月（z-api 官方）；Mercado Pago Pix 0.99%（nacao.digital 二手）、Stripe 巴西卡 3.99%+R$0.39、Pix 1.19%（stripe.com/br 官方）。
- 回复率：冷 WhatsApp 1–5%、通用群发 2–8%，屏蔽率 >2–3% 触发 Meta 处置（sbl.so 二手博客）。中文区不用 WhatsApp，换微信/本地渠道。
- 案例：中文区自媒体投稿单人海外小镇餐厅 demo→联系，首单 £600、峰值月 20–30 单（jxxy.net，轶事）；巴西/拉美带收入数字案例未找到。

## 作者/仓库自曝的 ToS 风险（2026-12-23 补）

- res（竞品 SaaS 逆向技能）示例文档记录 ClickUp ToS 1.5 禁逆向、3.9/4.13 禁抓取/竞品用途，Pipedrive s.4.1 禁逆向与 competitive analysis（alextnetto/res examples/*/00-charter.md，原条款链官网）。hiQ v LinkedIn（2022）：公开数据不违 CFAA，但违反用户协议仍可民事和解（维基条目）。
- 结论：拆竞品路径应改成客户自有/授权产品上的重建评估；带收入数字的 teardown 案例两期均未找到。
- contentskills（2026-12-23 调研）：MIT 免费本地视频管线（Node 22+/FFmpeg/uv，lite ~1 GB、全量 ~2.5 GB）；只覆盖剪辑/图形，不是 AI 数字人 UGC，不能套 $75–300 单条 UGC 报价；成品需人工 Approve；唯一付费依赖 Blotato 无免费档，Solo $29/月、Team $97、Agency $197（blotato.com/pricing 官方）。YouTube 2025-07-15 起将批量重复内容列为不可变现（support.google.com/youtube/answer/1311392）。

## 微信私域自动化与代运营（2026-12-29 首次调研）

- 官方红线：《腾讯微信软件许可及服务协议》8.2.1.6 禁止通过非腾讯授权的第三方软件自动化操作，也禁止制作/发布/传播此类工具；8.5.1 可警告、限功能直至封号、回收账号（weixin.qq.com/agreement/service_agreement，官方）。《微信个人账号使用规范》1.2.6、1.2.9 点名微信多开、一键转发等（weixin.qq.com/agreement/personal_account，2026-10-15 生效，官方）。2026-12-03 微信安全中心打击公告点名自动回复、批量管理聊天记录、批量添加好友、账号托管（news.qq.com/rain/a/20261203A0FBR900，官方政策媒体转述，原公告页 JS 渲染未抓到）。
- agent-wechat 能力边界：私聊/群聊、@、接龙、朋友圈、标签、群管理、转发 1–100 条、HTTP/WebSocket API、SSE、OpenClaw 21 个工具；README 自认「非腾讯开发、未获腾讯认可、微信可能限制使用非官方客户端的账号、不提供担保」，OpenClaw 白名单默认禁用（仓库 README，官方）。无防封号或频率控制保证。
- 价格带：企微代运营半代 2 万元/年起、全代 5 万元/年起，认证 300 元/年，会话存档办公版 400 / 服务版 900 / 企业版 1,800 元每账号每年（zggzmc.vip/articles/wecom-daikan-fee，企微服务商口径转述）；私域代运营 5.8 / 9.8 / 18.8 万元档、托管普遍 5 万元/年（kuaishang.cn/scrm/18252.html，2022 软文）；探马 SCRM 公有云 1,080 元/账号/年、私有化 10 万元起（csdn.net/article/2026-08-14/163762623，软文）；公众号代运营服务号 600–1,000 / 订阅号 1,500–3,500 / 普通号 3,000–20,000 元/月、原创 200–500 元/篇（sohu.com/a/897448960_379209，软文）。猪八戒微信代运营报价被验证拦截未取到。
- 官方成本：企微接口调用许可基础账号 5 元/账号/年（1–5 个档）递减到 1 元、互通账号 50 元递减到 10 元/账号/年（open.work.weixin.qq.com/wwopen/appStore/detail/license/price，官方）；外部联系人每企业免费 2,000 位（work.weixin.qq.com，官方）。
- 案例与格局：头部是企服公司不是个人——微盛称 15 万家企业、3 万多家付费（厂商宣传/软文）、探马 22 万+ 企业（软文）、尘锋 10,000+ 合作企业（官网厂商说法）、微盟 350 万服务商家 1,600+ 服务商（厂商说法）。具名个人/小团队营收数字未找到。行业侧 2024 年私域外包需求显著下降、技术公司造血不足（21jingji.com 转千际投行，自媒体研报）。

## 跨境独立站建站与代运营（2026-12-29 首次调研）

- huifer/affiliate-to-cross-border-ecommerce 是全 Markdown 教程（00–06 章 + 07 收款 08 税务 09 履约 + content-quality-check skill），无代码工具、无 LICENSE、明确写「验证 ≠ 盈利」，作者变现是自营 SEO × GEO 站点改造，案例只报曝光点击并声明不含转化（仓库 zh/README.md、zh/services.md，作者自述）。
- 国内挂牌（厂商口径）：Baoea 标准版 ¥5,800（成熟主题 + 13–20 页），建议 MVP ¥3,000–10,000（shopify.baoea.com/advanced/independent-site-pricing-expectations）；Shopple 跨境 Starter ¥10,000–32,000、Pro ¥25,000–85,000、Enterprise ¥100,000–350,000+（shopple.cn/pricing）；恩斯「基础服务费 ¥2,000–8,000/月 + 提成 3–15%」、纯佣 15–30%、单次 SEO 项目 1–5 万元（esmy.cn/article/15842.html）；广州大麦 基础托管 2,500–8,000/月、半托管 4,000–13,000/月 + 3–8%、全案 8,000–50,000/月 + 5–15%（sohu.com/a/1069973902_190194，软文，页面含 AI 生成声明）。
- 海外平台标价：Storetasker 项目制 $150–$50k、兼职 from $500/月、全职 from $6k/月、Shopify 主题改起 $475（storetasker.com/pricing）。Upwork/Fiverr 403、猪八戒 429、淘宝服务市场未打开，站内价未取到。
- 官方成本：Shopify Basic $39/月（年付 $29）、Grow $105/$79、Advanced $399/$299、Plus $2,300/月起，3 天试用后前 3 个月 $1/月（shopify.com/pricing，官方）；付费主题 $100–$500、域名 $9/年起；Shopify Payments 2.9% + 30¢ 起、第三方交易费 2%（Basic）（官方）。
- 合规/风险：Shopify 可任意理由拒绝或取消账号，单店只关联一个 Store Owner，Owner 对员工/代理/分包违规负责（shopify.com/legal/terms，官方）；联盟推广须按 FTC 16 CFR 255.5 披露（ecfr.gov，官方）。广告亏损量化数据未找到。
- 获客：CCBEC 深圳跨境电商展 2026 展馆 8 万㎡、近 1,500 展商、到场 71,454 人次（ccbecexpo.com，主办方口径）；Shopify 官方 Hire a Partner / Partners 为服务承接入口（shopify.com/partners）。小红书/知乎/社群转化数据无来源。
- 案例：Shopify 官方称 2025 年向 partners 支付 $13 亿、10 万+ partners、affiliate 每合格推荐最高 $150（shopify.com/partners、/affiliates，官方）；恩斯自称 18 年建站、6,000+ 客户（esmy.cn，厂商口径）；具名个人/公司营收数字未找到。

## 中小企业营销物料一次性外包（boring-marketing-skills，2026-12-29 首次调研）

- 能力边界：32 skills、MIT、`npx skills add boringmarketer/boring-marketing-skills`；产出调研/定位/文案/服务地区页/SEO 文章/站点技术审计/单文件 HTML 落地页/lead magnet/邮件序列；find-local-clients 按行业×城镇取 40–120 家商家排队但不代发，pitch-the-fix 只写邮件草稿；落地页默认单文件 HTML，仅当装了 Vercel CLI 时才可选预览部署，生产发布仍是人工；meta-ads 只建 PAUSED 广告，开户、付款、点开启都要人做（仓库 README 与 skills/*/SKILL.md，官方）。
- 挂牌价：猪八戒 落地单页 ¥800、五页展示 ¥2,500、企业官网 ¥4,500（含源码与 2 次修改，域名服务器另计）、专题页 ¥900/个；AI 文案 ¥100/800 字、¥300/2,000 字、¥500/3 篇（百度摘要转平台标价，2026-12）；海外 SEO 完整审计 $500–$7,500（seoproposalaudit.com，从业者/工具站口径）；WebFX SEO 项目制 $500–$5,000、月费 $1,000–$5,000、建站 $1,000–$30,000、文案 $60–$300/页（webfx.com，厂商口径）。「落地页+文案+邮件」打包一次性报价未找到。
- 成本：Claude Pro $20/月（年付 $17）、Max $100、Ultra $200（claude.com/pricing，官方）；Cloudflare Pages/Workers Free $0、Paid $5/月起（官方）；Firecrawl 免费 1,000 credits/月（项目文档）。
- 风险：Google 垃圾政策 scaled content abuse 把「生成式 AI 批量产出无增益页面」列为违规，可降权或消失（developers.google.com/search/docs/essentials/spam-policies，官方）；AI 内容幻觉需人工核查；返工常见（猪八戒问答菜单文案 2,000 元改到 3,500 元，从业者轶事）；低价模板化外包打价格战（自媒体称猪八戒营收下滑，未独立核实）。
- 案例：直接靠该 skill 接单并带收入数字的具名个人/机构未找到；相邻 SEO 代运营：GR0 2021 预计约 $18M、Hennessey Digital $20M 年营收 run rate（starterstory.com/ideas/seo-agency，访谈整理口径）；作者 James Dickerson 另有付费社群与 boringfunnels，无营收数字（README，厂商口径）。

## 未调研（下期遇到再查）

- 冷邮件之外的获客渠道实测（SEO 目录、社区发帖、合作伙伴）在 2026 的有效性。
- teardown 类带收入数字案例（第 1–5 期均未找到）。
- LinkedIn：中文区单篇报价、中国团队收款/网络链路、Upwork/Fiverr 实时挂单。
- 跨境 ERP：卖家对私人服务器存店铺数据的态度调研、社群获客转化率。
- AI 可见性：国内小企业一次性审计挂牌价（自第 2 期起未补上）。
- 国内 GEO / AI 可见度服务的真实成交价（本期只有海外 agency 挂牌价）。
- YouTube 审计的国内成交价与复购率。
- AI 短视频在国内本地商家中的复购率与交付时长。
- 小游戏出海（opengame 类）的分成数据与国内资质代办行情。
- 微信私域：细分冷启动成交率与回复率基准、猪八戒微信代运营实际报价、2026 年企微会话存档官方价目页、具名个人案例。
- 跨境独立站：Upwork/Fiverr/猪八戒站内实时价、广告 ROAS 与亏损量化数据、小红书/知乎/社群转化率。
- 营销物料：落地页+文案+邮件打包一次性报价、本地商家冷触达回复率、英文挂单价。

## 电商商品图与 A+ 详情页设计（2026-12-31 首次调研）

- 海外挂牌价（工作室/厂商自报）：F5 Design Studio 单图 $65（1–2 张）、$55（3–5 张）、$35（6–9 张）、$30（10+），5 张套 $295、7 张套 $365，A+ 模块 $45/个、7 模块 $245，项目下限 $295，加急 +25%/+50%（f5designstudio.com/pricing，厂商 rate card）。Evolve Media 汇总（页面自述也卖该服务）：Fiverr 一个 gig $20/1 张、$50/3 张、$120/7 张，Upwork $35–120/小时，7 张全套 $120–900，代理 $225–2,500+/ASIN（evolveamz.com/amazon-listing-image-design-cost-2026，2026-10 抓价，二手汇总）。Cueball 对比表：自由职业者 $50–1,000+/listing，其自家订阅 Starter $449/月、Growth $799/月、Scale $1,199/月（cueballcreatives.com/blog/best-amazon-listing-design-services，厂商口径）。
- 国内挂牌（百度结果摘要可见，猪八戒原页 2026-12-31 被安全验证拦截）：「网店装修/亚马逊主图 A+ 详情页设计」¥10/个（销量 121，疑为引流价）、「详情页+精修+主图全套」¥32.5 起、某店 A+ 主图 ¥98/张起、标准版 ¥388；淘宝服务市场依赖 JS 未取到价。
- 收入案例：未找到可核实的具名个人/小团队营收。F5 官网自述 3,000 条 Fiverr 评价、400+ 品牌，Fiverr 403 无法核实；所有价格与排名来自厂商或利益相关方。
- 平台规则（亚马逊 Seller Central 官方页需登录未直抓，以下为中文二手转述）：主图纯白 RGB(255,255,255)、产品占画面约 85%、主图不得含文字/Logo/水印/边框，最长边 ≥500px；2026 年有「上传即时合规检查、不通过阻断发布」说法（雨果跨境，未核官方原文）。Cueball 自述有人花 $300 做的套图因规格违规被拒。
- 工具成本：稿定设计官方页智能图像 2K 3 豆/次（AI 创作会员 300 豆/月，1 豆 0.09 元）≈0.27 元/张，AI 作品不在「正版内容保障永久商用授权」内（gaoding.com/pricing，厂商页）。ecommerce-product-image-skill 本身 MIT、Python 3.9+、离线只出分镜和提示词，出图需另接图像工具（README）。
- 来源限制：Fiverr/Upwork/Canva/Adobe/知乎 403 或 Cloudflare，猪八戒验证码，亚马逊官方规则页需登录。

## 国内 GEO / AI 搜索可见度服务（2026-12-31 补国内报价与处罚案例）

- 国内厂商口径：互橙 3 万–15 万元/年（基础 3–5 万、标准 5–10 万、深度 10–15 万+）（givegroup.cn/knowledge/ai-optimization-guide/geo-optimization-pricing-guide/，厂商博客）；森辰 GEO 5000–5 万/年、3000–15,000 元/月、1.5 万–5 万/月、20 万–100 万+/年（senchengeo.cn/sc/news/189.html，厂商博客）。猪八戒 GEO 代理招募基础版 ¥19,800、标准版 ¥39,800、高级版 ¥59,800（百度摘要转述，原页拦截；代理加盟价非终端客户价）。
- 处罚案例：深圳分晰牛科技宝安分公司因 GEO 服务帮助虚假宣传，认定收费 43,994.94 元（服务 4 个品牌）、罚 5 万元，2026-12-01 深圳商报·读创报道（news.163.com/dy/article/LEUU2PAK0552N10P.html，转述）；北京百付科技买假牌匾、虚构「综合评分 99.6/市占率 49%」罚 5 万元（2026-07，百家号转述）。事件证明有客户付费，也证明虚假宣传会被处罚。
- 行业数字（厂商/媒体口径）：智推时代 ARR 超 1 亿元、约 160 人（2026-06，二手）；盖立克思 1000 万美元天使轮、300+ 企业客户、续费率约 97%（企业自述）；虎博科技 500+ 客户（媒体转引「公开资料」）。未找到具名个人/小团队可核实营收。
- 标准与验收：T/CAAAD 047-2026 要求 ≥3 个时间窗、单指标 ≥30 次观测，046 列不得承诺首位/见效时效（研究报告转述，未直抓标准全文）。国内 AI 搜索入口：2026-06 MAU 豆包 3.82 亿、通义 1.67 亿、DeepSeek 1.30 亿、元宝 4984 万、Kimi 729 万（QuestMobile 经地方媒体转引，二手）。
- robots：doubao.com Disallow /thread/、/bot/、/article/；yuanbao.tencent.com Disallow /chat/、/s/；chat.baidu.com 全站 Disallow /（2026-12-31 抓取，官方）。DeepSeek Search API、Fetch API 均 5 元/1000 次，deepseek-flash 高峰输入 2 元/百万 tokens、输出 8 元/百万，空闲半价（api-docs.deepseek.com，官方）。
- 仓库核实：Albert-Weasker/awesome-geo-benchmarks 是 NiubiGEO 自发布的基准与工具对比（README 标题即「NiubiGEO Open AI Visibility Benchmark Dataset」，带 utm_source=github，工具表把 NiubiGEO 排第一；LICENSE 为 Apache-2.0、Copyright NiubiGEO）。属厂商营销物料，不作独立研究或中性基准。

## 中小企业 SEO 审计与网页文案（2026-12-31 补充价格）

- 机构挂牌价：Loganix SEO 审计 Mini $500、Full $750，10 天交付（loganix.com/seo-audits/）；The HOTH Web Copy $30/页起、内容刷新 $40/页、博客 $50/篇、Pro $80/篇（thehoth.com/content-services/）。
- 厂商博客/调研：WebFX 调研 250 家美国企业，43% 审计支出在 $101–750，大型综合审计 $12,001–15,000（webfx.com/seo/pricing/how-much-does-seo-audit-cost/）；SEO Sherpa 称常见 SEO 月费 $1,500–5,000/月、企业级 $20,000+/月（seosherpa.com/seo-pricing/）。
- 工具官方价：Ahrefs Lite $129/月、Standard $249/月、Advanced $449/月（ahrefs.com/pricing）；Semrush SEO $139/月（年付 $117.33/月）、Starter $199/月（年付 $165.17/月）（semrush.com/pricing）。
- 机构收入均为自报：WebFX 称累计 $14.6B+ 收入、750+ 专家；The HOTH 称 100,000+ 客户；SplitBase 称 10,000+ A/B 测试及客户证言；SEO Sherpa 列 +908% 转化率案例。未找到可核实的个人/小团队营收，Upwork/Fiverr 403。
