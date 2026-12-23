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

## 未调研（下期遇到再查）

- 国内 GEO / AI 可见性服务的真实成交价（本期只有海外 agency 挂牌价；主报告 500–2,000 元/月/站是推算）。
- YouTube 审计的国内成交价与复购率（本期只有海外挂牌价）。
- AI 短视频在国内本地商家中的复购率与交付时长（本期只有平台挂牌价和厂商报价）。
- 小游戏出海（opengame 类）的分成数据与国内资质代办行情。
- 冷邮件之外的获客渠道实测（SEO 目录、社区发帖、合作伙伴）在 2026 的有效性。
