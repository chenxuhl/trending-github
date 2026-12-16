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

## YouTube 频道审计与包装咨询（2026-12-16 首次调研）

- 具名顾问官方页标价：Koch Consulting 审计 $1,500、Business Channel Plan $3,000、Strategy & Packaging $4,000/月（最少 3 个月）、Channel Management $5,500/月（最少 3 个月）(kochconsulting.co/youtube-channel-audit)。Keep Uploading $149/月短信咨询、$350 含 1 小时 Zoom 加书面方案、$27 Playbook、免费 teardown 前 100 份之后 $99 (keepuploading.com)。均为官方页面标价。
- 二手汇总（Mark Studios 博客，含联盟链接，从业者自述/软文）：Nadine Sykora $247/$997、Collin Michael $499/$2,000+、Jen Hardy $500/$1,200/$2,500、grouphugs $750 审计/$1,500 月起（6 个月最低）、Branzly $299/月、Rare Social £497 审计/£1,500/£3,000 月费。未逐一核实原站。
- 收入口径：Mark Studios 自称 8,000+ 订单、4,500+ 客户、$1M+ Fiverr orders（厂商口径，无第三方验证）。其余带收入数字案例无来源。
- 低价带：Fiverr YouTube 审计搜索 2,600+ 结果，首页 gig $5–$50（Mark Studios 转引，Fiverr/Upwork 403 无法直核）。OverseerOS 规划区间：基础审计 $150–$500、增长 $500–$2,000、战略 $2,000–$7,500+（厂商内容，非成交价）。
- 工具成本：TubeLab Starter $29/月、Pro $39/月、Team $100/月；credits 200 枚 $0.15/枚、400/1,000 枚 $0.10/枚；搜索调用 1–5 credits，频道/视频/字幕/评论读取免费 (tubelab.net/pricing、tubelab.net/docs/skill.md，官方)。免费替代：YouTube Data API 默认每天 10,000 配额，search.list 每天 100 次 (developers.google.com/youtube/v3/determine_quota_cost)。
- TubeLab 联盟：20% 佣金、首 12 次付款、30 天结算 (tubelab.net/blog/affiliates-program，官方)。TubeLab 自身营收无来源；官网页脚有「10,000+ creators」「$500/Day」等证言（厂商口径）。
- 平台政策：YouTube 2025-07-15 把「重复性内容」更名为「不实内容」，写明通用或非原创模板生成的 AI 内容不符合创收条件 (support.google.com/youtube/answer/1311392，官方)。
- 获客可见打法：免费 teardown 引流再升月费、免费审计清单、MCP 目录分发。冷私信/评论区/社群获客无来源。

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

## 未调研（下期遇到再查）

- 小游戏出海（opengame 类）的分成数据与国内资质代办行情。
- 冷邮件之外的获客渠道实测（SEO 目录、社区发帖）在 2026 的有效性。
- teardown 类带收入数字案例（第 1、2 期均未找到）。
