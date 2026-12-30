#!/usr/bin/env node
// trending-github: 抓 GitHub trending（weekly），对比 history.json 找新晋/长热项目。
// 用法: node trending.js [--since=daily|weekly|monthly] [--out=report.md]
// 无依赖，Node 18+（内置 fetch）。

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';

// 认证 token：gh 已登录则取，无则匿名（匿名 Search API 采样不稳 + 10 req/min）
let TOKEN = '';
try { TOKEN = execSync('gh auth token', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
const authHeaders = { 'User-Agent': 'trending-tracker', 'Accept': 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

const ROOT = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const m = a.match(/^--([^=]+)=(.*)$/);
  return m ? [m[1], m[2]] : [a.replace(/^--/, ''), true];
}));
const SINCE = args.since || 'weekly';
const OUT = join(ROOT, args.out || 'reports/raw.md');
const HISTORY = join(ROOT, 'data/history.json');
const SEEN = join(ROOT, 'data/seen.json');

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
}

// shortcut: 正则解析 GitHub HTML，页面改版会失效，届时重跑看报错即可
function parseTrending(html) {
  const repos = [];
  const blocks = html.split(/<article[^>]*class="[^"]*Box-row[^"]*"/).slice(1);
  for (const b of blocks) {
    const href = b.match(/href="\/([\w.-]+\/[\w.-]+)\/stargazers"/) // 任意 stargazers 链接锚定 repo
      || b.match(/<h2[^>]*>[\s\S]*?href="\/([\w.-]+\/[\w.-]+)"/);
    if (!href) continue;
    const full = href[1];
    const desc = decodeEntities((b.match(/<p[^>]*class="[^"]*col-9[^"]*"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '').trim().replace(/\s+/g, ' ');
    const starLink = b.match(/href="\/[\w.-]+\/[\w.-]+\/stargazers"[\s\S]*?<\/svg>\s*([\d,]+)\s*<\/a>/);
    const stars = starLink ? parseInt(starLink[1].replace(/,/g, ''), 10) : 0;
    const lang = (b.match(/itemprop="programmingLanguage">([^<]+)</) || [])[1] || '';
    const delta = parseInt((((b.match(/([\d,]+)\s+stars?\s+(?:today|this\s+(?:week|day|month))/) || [])[1]) || '0').replace(/,/g, ''), 10);
    repos.push({ repo: full, desc, stars, lang, delta });
  }
  return repos;
}

// 关注方向打分。2026 年「agent/skill」几乎人人都有，不再是信号，只作弱加分。
// 强词 = 直接对应用户的具体场景（能赚钱/能省时间的具体动作），弱词 = 领域背景噪音。
// 所有词用 \b 词边界：否则 formats→ats(求职)、optional→option(投资)、directory(副业) 等子串假阳性。
const STRONG = {
  '副业': /\b(saas|side.?hustle|side.?project|indie.?(hacker|maker)s?|monetiz\w*|revenue|stripe|paywall|subscription.?(revenue|billing)|ecommerce|shopify|dropship\w*|affiliate|seo|backlinks?|product.?hunt|micro.?saas|app.?ideas?|startup.?ideas?|freelanc\w*)\b|接单|变现|副业/i,
  '求职': /\b(resume|cv.?builder|cover.?letter|job.?(search|board|appl\w*|hunt\w*)|interview.?(prep|question)s?|ats.?(friendly|optimiz\w*|resume)|career.?(ops|coach|path)|leetcode|hiring|layoffs?|unemploy\w*)\b|面试|简历|求职|裁员|失业/i,
  '投资': /\b(trading(?! card)|trade.?(bot|agent|engine|journal)|backtest\w*|quant\w*|portfolio.?(track\w*|manag\w*)|stocks?|equit\w*|options?.?(trading|terminal|chain|greeks)|futures|forex|crypto|defi|net.?worth|personal.?finance|budget\w*|brokerage|market.?(data|maker|making)|candlestick|indicators?)\b|交易|投资|理财|量化|炒股/i,
  // 提效拆两域：工程域 + 设计域（2026-11-27 hallmark 审查发现：设计类工具全部漏标，
  // design system/UI/slop 等词一个没进正则，impeccable/hallmark/unslop 全 NO TAG）
  '设计': /\b(design.?(system|vocabulary|skill|tool|intelligence)|anti.?slop|slop|ui.?ux|ui.?design|ux.?design|design.?review|visual.?design|typography|layout|design.?tokens|illustration|diagram.?design|brand.?design|logo.?design|art.?direction|ai.?looking.?ui|designed.?(interface|ui)|ui.?into)\b|设计/i,
  '工程': /\b(code.?review|refactor\w*|debugg\w*|test.?(gen\w*|coverage)|ci.?cd|devops|linter|token.?(cost|saving|reduc\w*)|context.?(manag\w*|window)|prompt.?(optimi\w*|engineer\w*)|observability|profil(er|ing)|doc(umentation)?.?gen\w*|boilerplate|scaffold\w*|codegen|remote.?(control|access)|from.?(any|your).?(phone|mobile|computer|device)|ssh|terminal.?emulator)\b|自动化|提效/i,
};
// 弱词：命中只在已有强标签时加一分权重，自己不单独产生标签
const WEAK = /\b(agents?|skills?|mcp|cli|automat\w*|llm|ai)\b/i;

function classify(r) {
  const text = `${r.repo} ${r.desc}`;
  return Object.keys(STRONG).filter(k => STRONG[k].test(text));
}

// 价值分：用于精华排序与「备查」降级。不是星数排序——星多未必对你有用。
function score(r, history) {
  const tags = classify(r);
  if (!tags.length) return 0;                       // 无强标签 = 不进精华
  const text = `${r.repo} ${r.desc}`;
  // 排除类：镜像/构建产物/目录索引本身无使用价值
  if (/\b(mirror|read-only|nightly|hourly build|daily build|adhoc build|not a source repo)\b/i.test(text)) return 0;
  if (isScamware(r)) return 0;                        // 盗版/恶意软件分发，全榜排除
  let s = 10 * tags.length;
  if (tags.some(t => /副业|求职|投资|设计/.test(t))) s += 15;   // 赚钱+设计类优先：设计也算正交价值（副业产品转化靠设计）
  // 强词密度：命中越多说明越是这个领域的正主，不是蹭词
  const density = Object.values(STRONG).reduce((n, re) => n + (text.match(new RegExp(re.source, 'gi')) || []).length, 0);
  s += Math.min(density * 2, 16);
  if (WEAK.test(text)) s += 3;                       // AI 生态内，工具链契合
  // 早期窗口：新建且星少 = 机会；但 0 星无人验证反而风险
  const ageDays = r.created ? (Date.now() - new Date(r.created)) / 864e5 : 999;
  if (ageDays < 90 && r.stars >= 50 && r.stars < 5000) s += 20;
  if (r.stars < 50) s -= 12;                         // 几乎没人用过，无法判断质量
  // 大热降权已删（hallmark 审查）：>50k 星只惩罚有标签的成熟工具——恰好是值得用的。
  // 「你早知道了」的判断交给在榜衰减（weeks）承担，不用星数。
  // 增速信号：trending 榜上的周/月增量说明正在起势——对数缩放，头部项目也能拉开差距
  if (r.delta && r.delta !== r.stars) s += Math.min(Math.round(Math.log10(r.delta) * 5), 20);
  // 衰减：长期在榜说明你早有机会看到
  const weeks = history?.[r.repo]?.weeks || 0;
  if (weeks >= 4) s -= Math.min(weeks, 20);
  // 描述质量：没描述无法判断价值
  if (!r.desc || r.desc.length < 20) s -= 10;
  if (r.desc && r.desc.length > 80) s += 4;          // 说得清自己做什么
  return s;
}

async function fetchTrending(since) {
  const res = await fetch(`https://github.com/trending?since=${since}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 trending-tracker', 'Accept': 'text/html' },
  });
  if (!res.ok) throw new Error(`github trending(${since}) returned ${res.status}`);
  const repos = parseTrending(await res.text());
  if (repos.length < 10) throw new Error(`trending(${since}): only parsed ${repos.length} repos, HTML likely changed`);
  return repos;
}

// 季度/半年/一年：无 trending 页，用 Search API 取「窗口期内新建 + star 最多」
// shortcut: 匿名 Search API 结果不稳定（索引分片近似）；本机 gh 已登录则走认证请求（30 req/min，结果稳定），否则匿名
async function fetchCreatedSince(days) {
  const since = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
  const res = await fetch(
    `https://api.github.com/search/repositories?q=created:%3E${since}&sort=stars&order=desc&per_page=30`,
    { headers: authHeaders },
  );
  if (res.status === 403) { // rate limit：等一分钟后重试一次
    await new Promise(s => setTimeout(s, 65000));
    const retry = await fetch(
      `https://api.github.com/search/repositories?q=created:%3E${since}&sort=stars&order=desc&per_page=30`,
      { headers: authHeaders },
    );
    if (!retry.ok) throw new Error(`search(${since}) retry returned ${retry.status}`);
    return mapItems(await retry.json());
  }
  if (!res.ok) throw new Error(`search(${since}) returned ${res.status}`);
  return mapItems(await res.json());
}
function mapItems(data) {
  return (data.items || []).map(i => ({
    repo: i.full_name, desc: (i.description || '').trim(), stars: i.stargazers_count,
    lang: i.language || '', delta: i.stargazers_count, created: i.created_at.slice(0, 10),
    pushed: (i.pushed_at || '').slice(0, 10),
    forks: i.forks_count || 0, license: i.license && i.license.spdx_id || '', topics: i.topics || [], size: i.size,
  }));
}

// 盗版/恶意软件分发识别（2026-12-03 实测：toggl-track-premium、wealth-lab-8-pro、
// hyperliquid-trading-bot-mev-x64 等靠刷星冲进早期机会前二）。特征：
//  - 把别人的付费产品名 + Premium/Pro/Crack/Portable 放在仓库名里
//  - 描述是关键词堆砌（同一个短语重复 2 次以上）或 "X for Windows 10/11 ... Download ... Setup"
// 这类项目一律排除，对全部榜单生效。
// ===== README 抽检：元数据看不出的骗术只能读 README =====
// 2026-12-14 实测两种：
//  1) offrepo-installer — LOOSER113/gocryptotrader-bot（110 星，蹭 GoCryptoTrader 的名字）：仓库里只有 HTML 和图片，
//     语言标成 HTML，README 的下载按钮指向作者自己的 github.io 页面（真正的 exe 不在仓库里），附 ETH/TRON/BTC 收款地址、
//     伪造的 Total Installs 徽章、无 license、0 fork。判定：无 license + 0 fork + 收款地址 + 站外下载页 + 打赏话术。
//  2) utm-funnel — Ryze-AI-Adgent/shopify-mcp、seo-skills：技能只能吃 CSV 离线数据，README 里多个带 utm_source 的链接
//     全指向同一家付费产品（get-ryze.ai），0 fork、0 topic、建仓当天之后再没 push。仓库本身是引流页不是工具。
const OFFSITE = /(github\.io|gitlab\.io|pages\.dev|vercel\.app|netlify\.app|bit\.ly|tinyurl\.com|cutt\.ly|is\.gd)/i;
const WALLET = /\b(0x[a-f0-9]{40}|bc1[a-z0-9]{25,62}|T[1-9A-HJ-NP-Za-km-z]{33})\b/i;
function readmeVerdict(md, r) {
  if (!md) return null;
  if (!r.license && r.forks <= 1 && WALLET.test(md) && OFFSITE.test(md)
      && /(leave a (little )?tip|donate|donation)/i.test(md)
      && /(download|installer|setup|\.exe)/i.test(md) && /windows/i.test(md)) return 'offrepo-installer';
  const utm = (md.match(/https?:\/\/[^\s)"'<>\]]+/g) || []).filter(u => /[?&]utm_source=/i.test(u));
  // 按主域名归组（同一付费产品常把 www./help./docs. 分开挂）
  const base = u => u.replace(/^https?:\/\//i, '').split(/[/?#]/)[0].toLowerCase().split('.').slice(-2).join('.');
  const hosts = new Set(utm.map(base));
  if (utm.length >= 3 && hosts.size === 1 && r.forks === 0 && r.created && r.pushed === r.created) return 'utm-funnel';
  return null;
}
// 只抽检 Search API 结果（有 forks/created/pushed 字段）；trending 页没有这些字段，跳过。
async function guardScams(list) {
  for (const r of list) {
    if (r.forks !== 0 || r.risk) continue;
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${r.repo}/HEAD/README.md`,
        { headers: { 'User-Agent': 'Mozilla/5.0 trending-tracker' } });
      if (res.ok) r.risk = readmeVerdict((await res.text()).slice(0, 20000), r);
    } catch { /* 网络失败不阻断主流程，下一期还会再抽到 */ }
  }
  return list;
}

function isScamware(r) {
  const text = `${r.repo} ${r.desc}`;
  const name = r.repo.split('/')[1] || '';
  if (r.risk) return true;                            // README 抽检已判定的（见 readmeVerdict）
  // 空壳推广仓库（2026-12-03 核实：「CoreGold 虚拟卡引擎」连续多期占精华榜首，实际整个仓库只有一个 README，
  // 无代码，README 里是带推荐码的注册链接）。判定：没有语言 + 体积 <= 10KB + 0 fork。
  // GitHub 搜索 API 的 size 单位是 KB；trending 页不提供该字段，所以只对 Search API 来源生效。
  // 2026-12-08：同一广告换新仓库名再来，带 1 个 fork 漏网；fork 可以刷，所以放宽到 <=1。
  if (r.size !== undefined && r.size <= 10 && !r.lang && r.forks <= 1) return true;
  // 刷星工场克隆（2026-12-10 实测：三个 12-05 同日新建的 Windows 加密货币应用（ai-crypto-signals、
  // crypto-grid-bot、crypto-portfolio-tracker），forks 全是 87，体积 ~100KB，无语言，README 徽章指向
  // 别人的仓库（nordbyte/...）。判定：无语言 + 体积 <= 200KB + 新建 <= 14 天 + fork >= 5——
  // 空壳仓库两周内被 fork 5 次以上只能靠互刷。
  if (r.size !== undefined && r.size <= 200 && !r.lang && r.forks >= 5
      && r.created && Date.now() - new Date(r.created) < 14 * 864e5) return true;
  // 一次性漏斗仓（2026-12-13 实测：Ryze-AI-Adgent/seo-skills 与 shopify-mcp 同日 2 分钟内创建，
  // 创建当天即最后一次 push，0 fork，各约 600KB，README 是带 UTM 参数的模板化品牌漏斗头
  // （「ryze-readme-header-v7」，指回自家付费服务 get-ryze.ai）。判定：Search API 来源 + 新建 30 天内
  // + 创建 1 天内就停更 + 0 fork + 体积 <= 1MB——正常仓库几天内总会再改 README 或出现 fork。
  if (r.size !== undefined && r.forks === 0 && r.size <= 1024 && r.created && r.pushed
      && Date.now() - new Date(r.created) < 30 * 864e5
      && new Date(r.pushed) - new Date(r.created) <= 864e5) return true;
  // 伪商业软件「Setup Guide」农场（2026-12-28 实测：JORDANLAB19/thermo-scientific-amira、Bozkurt2002/hedge、
  // L3iborisov07/goose-ai 同一模板：盗用商业软件名或编名字，Rust 占位，0 fork 无真实 license，描述带 Windows，
  // topics 给同一个名字批量堆 -pc/-pro/-desktop/-portable/-review/-tutorial/-windows-11，README 的下载按钮指向
  // <owner>.github.io。判定：fork<=1 + 描述含 Windows + 这类后缀 topic >= 3。
  const SPAM_TOPIC = /-(pc|pro|desktop|portable|review|tutorial|windows|windows-11|guide|download)$/;
  if (r.forks <= 1 && /\bwindows\b/i.test(r.desc || '') && r.topics
      && r.topics.filter(t => SPAM_TOPIC.test(t)).length >= 3) return true;
  // 无源码的产品推广仓库（2026-12-30 复核 superdesk-one/superdesk：README、说明文档和截图，未发布可运行源码；站点本身可用，属闭源产品推广页，不等同恶意软件）。
  // Search API 来源 + 无语言 + fork<=1 + 无 SPDX license（NOASSERTION 也视同无）+ 星 >= 100 + 新建 60 天内。
  if (r.size !== undefined && !r.lang && r.forks <= 1 && (!r.license || r.license === 'NOASSERTION') && r.stars >= 100
      && r.created && Date.now() - new Date(r.created) < 60 * 864e5) return true;
  // 无 fork 的 HTML 安装器壳（2026-12-13 实测：busygktrider92-lab/job-search-bot，纯 HTML 仓库 414KB、
  // 0 fork、163 星，README 是「PowerShell 一键安装」大按钮指向自家 github.io 安装页，
  // 徽章全部无链接装饰（SETUP-2.8K / TESTS-GREEN），描述末尾被截断）。判定：HTML 唯一语言 + 0 fork
  // + 体积 <= 1MB + 星 >= 100——真实项目到 100 星不会一个 fork 都没有。
  // 2026-12-15 另一台机器独立写了一条更宽的 HTML 空壳规则（fork<=1、不限星数），两套同目标，都保留：
  // 元数据规则先走（便宜），下面 readmeVerdict 抽检兜底。
  if (r.lang === 'HTML' && r.forks === 0 && r.size !== undefined && r.size <= 1024 && r.stars >= 100) return true;
  if (r.size !== undefined && r.size <= 500 && r.lang === 'HTML' && r.forks <= 1) return true;
  // 交易模板刷星农场（2026-12-19 实测：51bodila/awesome-chatgpt-trading、maxdeg0/awesome-astra-trading、
  // Carm1ne6/quant-strategies、DipperPol/quant-formulas-trading 与上期 quant-trading-math 同批：
  // 新建 30 天内冲到百星、forks >= 40（多数 fork/star >15%），创建后 4 天内最后一次 push 且此后停更 5 天以上，
  // 描述是 GPT-6.3 Astra / quant trading 类模板，多个账号共用 X 关注徽章与同套数字（44 策略、13 回测、100 提示词）。
  // 判定：Search API 来源 + 描述模板 + 上述全部条件；活跃仓库、低 fork、老仓不算。
  if (r.size !== undefined && r.stars >= 100 && r.forks >= 40 && r.created && r.pushed
      && /\b(?:GPT-?6\.3\s*Astra|quant[\s-]*(?:trading|strategies|formulas|playbook)|trading\s+agent)\b/i.test(r.desc || '')
      && Date.now() - new Date(r.created) < 30 * 864e5
      && new Date(r.pushed) - new Date(r.created) <= 4 * 864e5
      && Date.now() - new Date(r.pushed) >= 5 * 864e5) return true;
  // 仓库名本身是某产品的推广文案后缀，且无 fork 无 license
  if (/-(pass|promo|coupon|deal)s?$/i.test(name) && r.forks === 0 && !r.license) return true;
  if (/\b(premium|crack|cracked|portable|keygen|activator|license[- ]key|full[- ]version|mev[- ]x64)\b/i.test(name)
      && !/^(premium-|premiumize)/i.test(name)) return true;
  if (/\b(download free|free download|setup studio edition|portable setup|serial key|patched)\b/i.test(text)) return true;
  // 盗版商业软件：「知名付费产品名 + 版本号 + (Pro|Premium) for Windows」
  if (/\b\w+(?: \w+){0,3} \d+ (pro|premium)\b/i.test(r.desc) && /\bfor windows\b/i.test(r.desc)) return true;
  // 挂羊头卖狗肉（2026-12-03 实测：nexusswitch 描述是「利润切换器」topics 全是 xmrig/cuda/挖矿；
  // youtube-seo-generator 描述是 SEO，topics 全是 mp3 下载器）。
  // 判定：描述与 topics 基本无关 + 0 fork + 无 license。三项同时成立才排除，避免误杀。
  // 注意：平台/品牌词（youtube、telegram、windows、python…）不算重叠——钓鱼项目就是靠品牌词混进搜索的。
  // 钓鱼项目会在 topics 里撒 1~2 个与描述相关的词做掩护，所以看「相关的 topic 占比」：低于一半即判无关。
  // 2026-12-29：NOASSERTION 不是真许可（elthinshorde6389/betflow-sports-betting-signals 把一个 Rust 仓库的
  // topics 堆成 kafka/snowflake/spark-streaming 数据栈，license 标 NOASSERTION 就绕过了这条）。按无 license 处理。
  if (r.topics && r.topics.length >= 5 && r.forks === 0 && (!r.license || r.license === 'NOASSERTION')) {
    const GENERIC = new Set(['youtube', 'telegram', 'discord', 'windows', 'python', 'javascript', 'typescript', 'node', 'linux', 'macos', 'android', 'iphone', 'open', 'source', 'free', 'the', 'and', 'for', 'with', 'using', 'via', 'tool', 'bot', 'app', 'api', 'data', 'ai', 'auto', 'rich', 'community', 'features', 'recommendations', 'v3']);
    const d = r.desc.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2 && !GENERIC.has(w));
    const related = r.topics.filter(t => {
      const parts = t.split('-').filter(p => p.length > 2 && !GENERIC.has(p));
      return parts.some(p => d.some(w => w === p || (p.length >= 4 && w.includes(p)) || (w.length >= 4 && p.includes(w))));
    }).length;
    if (related / r.topics.length < 0.5) return true;
  }
  // 关键词堆砌：描述里某个 3 词短语重复出现
  const words = r.desc.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2);
  const seen = new Map();
  for (let i = 0; i + 3 <= words.length; i++) {
    const phrase = words.slice(i, i + 3).join(' ');
    seen.set(phrase, (seen.get(phrase) || 0) + 1);
    if (seen.get(phrase) >= 2) return true;
  }
  return false;
}

// ===== 🫰 早期机会：赚钱门路的窗口期在项目 2~8 周、星数还低、增速已起飞时 =====
// 逻辑：60 天内新建 + 星 30~3000 + 钱关键词（副业/求职/投资）+ 质量闸门。
// 候选池：探针词 + sort=stars（修正：sort=updated 拿到的是「最近 push 的」，大量当天新建项目混入，
// 真正起飞的项目反而不在。stars 排序保证池子里的都是已验证有增长的）。
// 排序按日均涨星（stars/age）+ 近期活跃加权（pushed<7d）。
const EARLY_PROBES = [
  // 副业
  'saas', 'side project', 'monetize', 'stripe', 'freelance', 'passive income',
  'newsletter', 'directory', 'seo', 'affiliate', 'shopify', 'ecommerce', 'micro saas',
  // 投资
  'trading', 'backtest', 'quantitative', 'options trading', 'crypto bot', 'portfolio tracker',
  // 求职
  'resume builder', 'job search', 'interview prep', 'cover letter',
];
async function fetchEarlyOpportunities() {
  const since = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
  const moneyTag = Object.keys(STRONG).filter(t => /副业|求职|投资/.test(t));
  const all = new Map();
  for (const p of EARLY_PROBES) {
    const res = await fetch(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(p)}+created:%3E${since}+stars:%3E30&sort=stars&order=desc&per_page=15`,
      { headers: authHeaders },
    );
    if (!res.ok) continue;
    for (const i of (await res.json()).items || []) {
      all.set(i.full_name, {
        repo: i.full_name, desc: (i.description || '').trim(), stars: i.stargazers_count,
        lang: i.language || '', delta: i.stargazers_count, created: i.created_at.slice(0, 10),
        pushed: i.pushed_at.slice(0, 10),
        forks: i.forks_count || 0, license: i.license && i.license.spdx_id || '', topics: i.topics || [], size: i.size,
      });
    }
    await new Promise(s => setTimeout(s, 2500)); // 认证 30 req/min
  }
  const top = [...all.values()].filter(r => {
    if (isScamware(r)) return false;                             // 盗版/恶意软件分发（见 isScamware）
    const tags = classify(r);
    if (!tags.some(t => moneyTag.includes(t))) return false;  // 必须命中钱方向
    if (r.stars > 3000) return false;                          // 已挤满人
    if (!r.desc || r.desc.length < 15) return false;
    if (/\b(mirror|fork|read-only|nightly|weekly? build)\b/i.test(`${r.repo} ${r.desc}`)) return false;
    const ageDays = (Date.now() - new Date(r.created)) / 864e5;
    if (ageDays < 5) return false;                              // 太新可能是纯炒作
    if (/\b(community-driven|discord and telegram|discord telegram)\b/i.test(r.desc) && r.stars < 300) return false;
    // 复合增速：日均涨星 70% + 近期活跃 30%（还在 push 的项目，窗口才真开着）
    const activeDays = (Date.now() - new Date(r.pushed)) / 864e5;
    r.vel = 0.7 * (r.stars / ageDays) + 0.3 * (r.stars / Math.max(activeDays, 1) / 10);
    return true;
  }).sort((a, b) => b.vel - a.vel).slice(0, 15);
  await guardScams(top);
  return top.filter(r => !r.risk);
}

function main() { return mainAsync(); }

// ===== 种子信号：seeds.json 里的作者新 repo、topic 新项目 =====
async function searchRepo(q, per = 10) {
  const res = await fetch(
    `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=${per}`,
    { headers: authHeaders },
  );
  if (!res.ok) return [];
  return mapItems(await res.json());
}
async function listAuthorRepos(author) {
  const res = await fetch(`https://api.github.com/users/${author}/repos?sort=pushed&per_page=10`, { headers: authHeaders });
  if (!res.ok) return [];
  return (await res.json()).map(i => ({
    repo: i.full_name, desc: (i.description || '').trim(), stars: i.stargazers_count,
    lang: i.language || '', delta: i.stargazers_count, created: i.created_at.slice(0, 10), pushed: i.pushed_at.slice(0, 10),
  }));
}

async function mainAsync() {
  const today = new Date().toISOString().slice(0, 10);
  const history = existsSync(HISTORY) ? JSON.parse(readFileSync(HISTORY, 'utf8')) : {};
  const seeds = JSON.parse(readFileSync(join(ROOT, 'data/seeds.json'), 'utf8'));
  const seedRepos = new Set(seeds.repos || []);
  const prevSeen = existsSync(SEEN) ? JSON.parse(readFileSync(SEEN, 'utf8')) : null;
  const seenBefore = prevSeen ? new Set(prevSeen.repos) : null;
  const seenDate = prevSeen ? prevSeen.date : '';
  const dedupeBy = rs => { const s = new Set(); return rs.filter(r => !s.has(r.repo) && (s.add(r.repo), true)); };

  // 种子信号收紧：只保留「近 90 天新建」或「命中方向标签」的项目，砍掉常年不变的老 repo 和无关长尾
  // 盗版/恶意软件分发一律排除（种子 topic 探到过的 jito-mev-shredstream 等）
  const seedKeep = r => !isScamware(r) && ((r.created && Date.now() - new Date(r.created) < 90 * 864e5) || classify(r).length > 0);

  // 1) 种子信号：作者近 30 天有 push 的 repo（再过 created/标签筛选）
  const authorSignals = [];
  for (const a of (seeds.authors || [])) {
    const repos = await listAuthorRepos(a);
    authorSignals.push(...repos.filter(r => !seedRepos.has(r.repo) && seedKeep(r) && Date.now() - new Date(r.pushed) < 30 * 864e5));
  }
  // 2) 种子 topic 近 90 天新项目（再过标签筛选）
  const topicSince = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
  const topicSignals = [];
  for (const t of (seeds.topics || [])) {
    const repos = await searchRepo(`topic:${t} created:>${topicSince}`);
    topicSignals.push(...repos.filter(r => !seedRepos.has(r.repo) && seedKeep(r)));
  }

  // 3) 常规五窗口：日/周/月(trending) + 季/年(Search API)
  const daily = await fetchTrending('daily');
  const weekly = await fetchTrending('weekly');
  const newOnes = [];
  for (const r of weekly) {
    const h = history[r.repo];
    if (!h) { history[r.repo] = { firstSeen: today, lastSeen: today, weeks: 1, maxDelta: r.delta }; newOnes.push(r); }
    else { h.lastSeen = today; h.weeks += 1; h.maxDelta = Math.max(h.maxDelta, r.delta); }
  }
  // history 写盘延后到 anomalyStreak 更新完（否则连击计数每期丢失）
  const monthly = await fetchTrending('monthly');
  const quarter = await fetchCreatedSince(90);
  const year = await fetchCreatedSince(365);

  const fmt = r => {
    const tags = classify(r);
    const extra = r.created ? ` _${r.created} 新建_` : '';
    const isNew = seenBefore && !seenBefore.has(r.repo) ? ' **本期新增**' : '';
    return `- [${r.repo}](https://github.com/${r.repo}) ⭐${r.stars.toLocaleString()}${r.delta !== r.stars ? ` (+${r.delta.toLocaleString()})` : ''}${r.lang ? ` \`${r.lang}\`` : ''}${tags.length ? ` ${tags.join(' ')}` : ''}${extra}${isNew} — ${r.desc || '(no description)'}`;
  };
  const fmtScored = r => `${fmt(r)} _[${score(r, history)}分]_`;
  // 注意：日/周/月榜是 GitHub 官方排行，报告里原序全量照登，不删不排（用户 2026-12-03 要求）。
  // 下面的筛选、去重、打分只作用于「本期新增 / 精华 / 异常对照」这几个自建节，不回写三榜。
  // 季/年没有官方榜（GitHub trending 只支持 daily/weekly/monthly），对应的是 Search API 自建清单，不是排行榜。

  // 早期机会：60 天内 + 星 30~3000 + 钱方向命中，按日均涨星排序
  const early = await fetchEarlyOpportunities();

  // 本期新增判定：和上期 seen.json 比跨榜统一标出。所有来源原样入池，由 dedupeBy 统一去重——
  // 不再按「与周榜重复」剔除，否则月榜新面孔若恰在周榜就不会被标为新项目。
  const pooled = dedupeBy([...authorSignals, ...topicSignals, ...early, ...daily, ...weekly, ...monthly, ...quarter, ...year]);
  await guardScams(pooled);
  const allNow = pooled.filter(r => !r.risk);
  const freshList = seenBefore ? allNow.filter(r => !seenBefore.has(r.repo)) : [];
  writeFileSync(SEEN, JSON.stringify({ date: today, repos: [...new Set(allNow.map(r => r.repo))] }, null, 2));

  // 精华候选：按价值分排序（非星数），只取有强方向标签的。分数逻辑见 score()。
  // 数据源公平化：所有项目进精华池前，统一从「带 created 字段的来源」回填 created——
  // 否则同一项目从早期机会进来 +20 早期分、从周榜进来没有，排序被数据源而非价值决定。
  const createdAt = new Map();
  for (const r of allNow) {
    if (r.created && !createdAt.has(r.repo)) createdAt.set(r.repo, r.created);
  }
  const backfill = r => { if (!r.created && createdAt.has(r.repo)) r.created = createdAt.get(r.repo); return r; };
  const essence = allNow.map(backfill).map(r => ({ r, s: score(r, history) }))
    .filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 18);

  // 异常检测（hallmark 审查补）：增速榜（日/周/月 delta）Top 项目若不在精华，显式列出——
  // 筛选标签漏域时这里是报警器，报告每期可见，不再依赖人肉抽查发现。
  // 闭环规则（2026-11-30 精进）：同一项目连续 3 期出现在异常对照即自动「转正」——
  // 3 期都挡不住它说明正则漏了这个场景，比无限「观察中」诚实。转正 = 直接进精华尾部。
  const essenceSet = new Set(essence.map(x => x.r.repo));
  const byDelta = dedupeBy([...daily, ...weekly, ...monthly]).filter(r => r.delta > 1000 && r.delta !== r.stars)
    .sort((a, b) => b.delta - a.delta).slice(0, 10);
  // 追踪异常项目的连续出现次数（history 里记 anomalyStreak）
  for (const r of byDelta) {
    const h = history[r.repo] = history[r.repo] || {};
    h.anomalyStreak = essenceSet.has(r.repo) ? 0 : (h.anomalyStreak || 0) + 1;
  }
  // 连续 3 期落榜的高增速项目：强制进精华——但有闸门：
  // 只转正「有方向标签但分数不够」的（正则漏了场景），无标签的是方向不符不是漏域，继续留在异常对照
  for (const r of byDelta) {
    if ((history[r.repo].anomalyStreak || 0) >= 3 && !essenceSet.has(r.repo) && essence.length < 22) {
      const tags = classify(r);
      if (tags.length) {
        essence.push({ r, s: score(r, history) || 30, forced: true });
        essenceSet.add(r.repo);
      } else {
        history[r.repo].anomalyStreak = 0; // 无标签重置连击：方向不符项目不该被转正机制处理
      }
    }
  }
  essence.sort((a, b) => b.s - a.s);
  const anomalies = byDelta.filter(r => !essenceSet.has(r.repo));
  writeFileSync(HISTORY, JSON.stringify(history, null, 2));

  const fmtEarly = r => `- [${r.repo}](https://github.com/${r.repo}) ⭐${r.stars.toLocaleString()} _${r.created} 新建，日均 +${r.vel.toFixed(1)}星（${Math.round((Date.now() - new Date(r.created)) / 864e5)} 天）_ ${classify(r).join(' ')} — ${r.desc}`;

  const longBurn = weekly.filter(r => history[r.repo].weeks >= 4)
    .sort((a, b) => history[b.repo].weeks - history[a.repo].weeks);
  const report = [
    `# GitHub Trending 全窗口（${today}）`,
    ``,
    `## 早期机会（60 天内新建，星 30~3000，钱方向命中，按日均涨星排序）`,
    `_排序依据：stars 除以项目年龄。增速起飞但星数还低，说明关注的人还少，窗口期内。_`,
    ...early.map(fmtEarly),
    ``,
    `## 精华候选（按价值分排序，top ${essence.length}）`,
    `_分数 = 强方向标签 + 赚钱/设计类优先 + 强词密度 + 早期窗口(新建且<5k星) - 大热降权 - 长期在榜衰减 - 无描述扣分_`,
    ...essence.map(x => fmtScored(x.r)),
    ``,
    `## 增速异常对照（高增速但不在精华——每期自检筛选是否漏域）`,
    ...(anomalies.length ? anomalies.map(r => `${fmt(r)} _增量 +${r.delta.toLocaleString()}，分数 ${score(r, history)}_`)
      : ['_无异常：增速 Top 全在精华或已合理降级_']),
    ``,
    seenBefore
      ? `## 本期新增（相对上期 ${seenDate}，${dedupeBy(freshList).length} 个）\n${dedupeBy(freshList).length ? dedupeBy(freshList).sort((a, b) => b.stars - a.stars).map(fmt).join('\n') : '_无新增_'}`
      : `## 本期新增\n_首次运行，无对比基线_`,
    ``,
    `## 种子信号（你在用/关注的人和主题）`,
    `### 种子作者近 30 天活跃（${dedupeBy(authorSignals).length}）`,
    ...dedupeBy(authorSignals).sort((a, b) => b.stars - a.stars).map(fmt),
    ``,
    `### 种子 topic 近 90 天新项目（${dedupeBy(topicSignals).length}）`,
    ...dedupeBy(topicSignals).sort((a, b) => b.stars - a.stars).map(fmt),
    ``,
    `## 日榜（GitHub Trending 原序，${daily.length} 个）`,
    ...daily.map(fmt),
    ``,
    `## 周榜（GitHub Trending 原序，${weekly.length} 个）`,
    ...weekly.map(fmt),
    ``,
    `## 持续在榜 ≥4 期（${longBurn.length}）`,
    ...longBurn.map(r => `${fmt(r)} _在榜 ${history[r.repo].weeks} 期_`),
    ``,
    `## 月榜（GitHub Trending 原序，${monthly.length} 个）`,
    ...monthly.map(fmt),
    ``,
    `## 自建清单：近 90 天新建、star 最多的 30 个（非 GitHub 排行榜）`,
    ...quarter.map(fmt),
    ``,
    `## 自建清单：近 365 天新建、star 最多的 30 个（非 GitHub 排行榜）`,
    ...year.map(fmt),
    ``,
  ].join('\n');
  writeFileSync(OUT, report);
  console.log(`新增 ${dedupeBy(freshList).length} 个（vs ${seenDate || '首次'}）; seeds ${dedupeBy(authorSignals).length}+${dedupeBy(topicSignals).length}, daily ${daily.length}, weekly ${weekly.length}, monthly ${monthly.length} -> ${OUT}`);
}
// self-test: 固定 HTML/数据验证解析器与新增 diff，不发网络请求
if (args.selftest) {
  const html = `<article class="Box-row">
    <h2 class="h3"><a href="/aaa/bbb"></a></h2>
    <p class="col-9 color-fg-muted my-1 pr-4">A &amp; B trading tool</p>
    <span itemprop="programmingLanguage">Rust</span>
    <a href="/aaa/bbb/stargazers" class="Link--muted d-inline-block mr-3"><svg octicon-star width="16"></svg> 12,345</a>
    <span class="d-inline-block float-sm-right">2,300 stars this week</span>
  </article>`;
  const r = parseTrending(html);
  console.assert(r.length === 1, 'count');
  console.assert(r[0].repo === 'aaa/bbb', 'repo');
  console.assert(r[0].desc === 'A & B trading tool', 'desc');
  console.assert(r[0].stars === 12345, `stars got ${r[0].stars}`);
  console.assert(r[0].lang === 'Rust', 'lang');
  console.assert(r[0].delta === 2300, 'delta');
  console.assert(parseTrending(html.replace('this week', 'today'))[0].delta === 2300, 'daily delta: stars today');
  console.assert(classify(r[0]).includes('投资'), 'classify trading');
  // 弱词不再单独产标签：纯 agent/skill 项目不该有 ⚡
  console.assert(classify({ repo: 'x/y', desc: 'An agent skill framework with MCP' }).length === 0, 'weak words make no tag');
  console.assert(classify({ repo: 'x/y', desc: 'Automated code review and refactor tool' }).includes('工程'), 'strong engineering word');
  // 设计域（hallmark 审查补）：这批之前全 NO TAG
  console.assert(classify({ repo: 'Nutlope/hallmark', desc: 'Anti-AI-slop design skill for Claude Code, Cursor, and Codex.' }).includes('设计'), 'hallmark: anti-slop design');
  console.assert(classify({ repo: 'pbakaus/impeccable', desc: 'The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit.' }).includes('设计'), 'impeccable: design vocabulary');
  console.assert(classify({ repo: 'x/astryx', desc: 'An open source design system that is fully customizable and agent ready' }).includes('设计'), 'astryx: design system');
  console.assert(classify({ repo: 'x/unslop', desc: 'A Claude skill that turns vibecoded, AI-looking UI into a designed interface' }).includes('设计'), 'unslop: UI slop fix');
  // 设计词不得误伤普通项目
  console.assert(classify({ repo: 'x/nginx', desc: 'The official NGINX Open Source repository' }).length === 0, 'nginx stays untagged');
  // 价值分：新+小+赚钱类 > 老+大热
  const small = { repo: 'a/a', desc: 'Side hustle SaaS revenue tracker with stripe billing and subscription management', stars: 300, created: new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10) };
  const huge = { repo: 'b/b', desc: 'Automated code review for agents', stars: 90000, created: '2026-01-01' };
  console.assert(score(small, {}) > score(huge, {}), `small-new should outrank huge-old: ${score(small, {})} vs ${score(huge, {})}`);
  console.assert(score({ repo: 'c/c', desc: 'A generic agent harness', stars: 1000 }, {}) === 0, 'no strong tag = 0 score');
  // 镜像/构建产物直接排除
  console.assert(score({ repo: 'x/m', desc: 'Read-only mirror of plugin marketplace releases for stripe billing', stars: 0 }, {}) === 0, 'mirror excluded');
  // 0 星项目扣分：同描述下星少的不该赢
  const zero = { ...small, repo: 'z/z', stars: 2 };
  console.assert(score(zero, {}) < score(small, {}), 'zero-star penalized');
  // 长期在榜衰减
  const base = { repo: 'd/d', desc: 'Stock trading backtest engine for quant portfolio management', stars: 400 };
  console.assert(score(base, { 'd/d': { weeks: 20 } }) < score(base, {}), 'streak decay');
  // 词边界：子串不该产生假阳性（实测踩过的四个）
  console.assert(!classify({ repo: 'a/Filee', desc: 'Convert 263 formats offline by drag & drop' }).length, 'formats != ats');
  console.assert(!classify({ repo: 'a/Strata', desc: 'one-click install, optional image input' }).length, 'optional != option');
  console.assert(!classify({ repo: 'a/skills', desc: 'Straight from my .agents directory.' }).length, 'directory != side-hustle');
  console.assert(!classify({ repo: 'a/worldmonitor', desc: 'Geopolitical monitoring dashboard' }).length, 'monitoring != productivity');
  // 新增 diff：上期有 a/a，本期 a/a + b/b → 只有 b/b 是新增
  const before = new Set(['a/a']);
  const fresh = [{ repo: 'a/a' }, { repo: 'b/b' }].filter(x => !before.has(x.repo));
  console.assert(fresh.length === 1 && fresh[0].repo === 'b/b', 'fresh diff');
  // 2026-12-03：官方三榜必须原序全量，不被下游排序/去重污染。
  // 用两段 HTML 模拟「GitHub 原序 A 在前、但 B 增量更大」，解析后必须仍是 A 在前。
  const row = (name, stars, d) => `<article class="Box-row"><h2 class="h3"><a href="/${name}"></a></h2><p class="col-9 color-fg-muted my-1 pr-4">x</p><a href="/${name}/stargazers" class="Link--muted"><svg width="16"></svg> ${stars}</a><span class="d-inline-block float-sm-right">${d} stars this week</span></article>`;
  const tier = parseTrending(row('o/aaa', '500', '100') + row('o/zzz', '9000', '8000'));
  console.assert(tier.length === 2 && tier[0].repo === 'o/aaa' && tier[1].repo === 'o/zzz', 'trending tier keeps GitHub order, all rows');
  // 排序要拿副本，不能原地改官方榜
  const sortedCopy = [...tier].sort((a, b) => b.delta - a.delta);
  console.assert(sortedCopy[0].repo === 'o/zzz' && tier[0].repo === 'o/aaa', 'sorting a copy leaves the official tier untouched');
  // 2026-12-03：盗版/恶意软件分发识别
  console.assert(isScamware({ repo: 'tylerpolat/toggl-track-premium', desc: 'Toggl Track Premium for Windows 10/11. Tracks billable hours across projects and clients with one-click timers.' }), 'premium crack name');
  console.assert(isScamware({ repo: 'erwinmccray956/hyperliquid-trading-bot-mev-x64', desc: 'Hyperliquid Trading Bot, Hyperliquid Trading Bot Trading Bot, Hyperliquid Trading Bot Sniper Bot Copy Trade MEV CLI' }), 'keyword-stuffed desc');
  console.assert(isScamware({ repo: 'x/jito-mev-shredstream-bot-trading', desc: 'Jito MEV Shredstream Bot, Jito MEV Shredstream Bot Download Free Windows x64, Jito MEV Shredstream Bot Pro Portable Setup Studio Edition' }), 'download-free setup edition');
  console.assert(isScamware({ repo: 'SYNCBLUEBEST/wealth-lab-8-pro', desc: 'Wealth Lab 8 Pro for Windows 10/11. Backtests trading strategies on historical stock, forex and crypto data, then refines rules and ranks results before moving a system to live paper trading.' }), 'pirated commercial software name+version+pro for windows');
  // 挂羊头卖狗肉：描述与 topics 不重叠 + 0 fork + 无 license
  console.assert(isScamware({ repo: 'muhrifandi/nexusswitch-auto-profit-switcher', desc: 'NexusSwitch: Community Crypto Profit Switcher with Telegram Bot and Rich Features', forks: 0, license: '', topics: ['argon2id', 'cuda', 'hiveos', 'opencl', 'sha3', 'solo-mining', 'xmrig'] }), 'desc/topics mismatch, mining disguised');
  console.assert(isScamware({ repo: 'gaurang1512/youtube-seo-generator', desc: 'Python automation for YouTube SEO recommendations via the Data API', forks: 0, license: '', topics: ['lyrics', 'lyrics-fetcher', 'mp3', 'mp3-converter', 'mp3-download', 'mp3-downloader', 'mp3-player', 'video-player', 'youtube-chatbot', 'youtube-converter', 'youtube-data-api-v3', 'youtube-dlp', 'youtube-music', 'youtube-seo', 'youtube-seo-tool', 'youtube-video-optimization', 'yt-dlp'] }), 'desc/topics mismatch, mp3 downloader disguised (real topics)');
  // 2026-12-29：伪装成数据工程平台的下注推广仓（真实元数据：lib 里是 dll + 占位大文件，README 下载按钮指向 share.google，
  // 每 2 小时自动提交刷活跃，topics 是 kafka/snowflake/dbt 齐全但与描述无关，license 写 NOASSERTION）
  console.assert(isScamware({ repo: 'elthinshorde6389/betflow-sports-betting-signals', desc: 'BetFlow Sports Betting Signals is an analytics platform that delivers real-time odds comparisons, line-movement alerts, and value-betting signals across global sportsbooks and leagues. Bettors and quantitative analysts use it to identify pricing discrepancies, track sharp market action, and manage wagering strategies efficiently.', forks: 0, license: 'NOASSERTION', lang: 'Rust', size: 359, stars: 67, topics: ['airflow', 'analytics-engineering', 'aws', 'betflow', 'cdc', 'data-engineering', 'dbt', 'druid', 'grafana', 'kafka', 'lambda-architecture', 'olap-database', 'snowflake', 'spark-streaming', 'sports-betting'] }), 'NOASSERTION license does not exempt a desc/topics mismatch shell');
  console.assert(!isScamware({ repo: 'acme/etl-notes', desc: 'Airflow and dbt pipelines for snowflake warehouse analytics', forks: 0, license: 'NOASSERTION', topics: ['airflow', 'dbt', 'snowflake', 'kafka', 'analytics-engineering'] }), 'custom-license repo whose topics match the description is not flagged');
  // 2026-12-03：空壳推广仓库——只有 README、无代码、带推荐码链接
  console.assert(isScamware({ repo: 'tankfnmb-droid/CoreGold---Virtual-Card-Engine', desc: '专为独立开发者打造的虚拟信用卡管理中枢。', lang: null, size: 5, forks: 0, license: null, topics: ['coregold', 'saas', 'vcc'] }), 'README-only promo repo');
  console.assert(isScamware({ repo: 'dsolobalani-bot/-coregold-saas-pass', desc: '玩转海外 SaaS 试用：用 CoreGold 虚拟卡卡死所有流氓扣费', lang: null, size: 3, forks: 0, license: null, topics: ['ai', 'canva', 'coregold', 'saas'] }), 'promo suffix repo');
  console.assert(isScamware({ repo: 'MarchelloBruckman875170/virtual-card-usdt-cross-border-ai-ecommerce-saas-applepay', desc: '面向 2026 跨境电商独立站与 AI 自动化选品/客服/广告投放团队，剖析 Shopify/Stripe 海外生态多店铺与多 AI 工具矩阵的支付防关联痛点，提供 CoreGold 商业虚拟卡（VCC）+ Apple Pay 硬件级防关联方案。', lang: null, size: 4, forks: 1, license: null, topics: ['applepay', 'coregold', 'saas', 'ustd'] }), 'README-only promo repo with 1 farmed fork');
  // 刷星工场克隆（2026-12-10）：三仓库同日创建、forks 全 87、体积 ~100KB、无语言，字段取自真实 API 返回
  console.assert(isScamware({ repo: 'Oiltheexemplify/ai-crypto-signals', desc: 'AI crypto signal bot for Windows. Real time entries, take profit and stop loss for BTC, ETH and top altcoins. Works as a desktop app or Telegram bot.', lang: '', size: 103, forks: 87, license: 'MIT', created: new Date(Date.now() - 5 * 864e5).toISOString() }), 'farm-cluster clone: tiny shell, no lang, 87 same-day forks');
  console.assert(isScamware({ repo: 'ObsidianPacker/crypto-grid-bot', desc: 'Free grid trading bot for Binance, Bybit and OKX. Simple Windows app with backtesting, auto compounding and Telegram alerts. No subscription.', lang: '', size: 119, forks: 87, license: 'MIT', created: new Date(Date.now() - 5 * 864e5).toISOString() }), 'farm-cluster clone #2');
  // 落地页空壳（2026-12-15）：HTML + 小体积 + 无社区，字段取自真实 API 返回
  console.assert(isScamware({ repo: 'busygktrider92-lab/job-search-bot', desc: 'Community-driven job search bot for Telegram with smart filters, instant alerts, and resume tailorin', lang: 'HTML', size: 420, forks: 1, license: 'MIT', created: '2026-11-26' }), 'HTML landing-page shell posing as a Python bot');
  console.assert(!isScamware({ repo: 'acme/landing-page', desc: 'Marketing site for our product, plain HTML', lang: 'HTML', size: 450, forks: 14, license: 'MIT' }), 'HTML site with real forks is not a shell');
  // 一次性漏斗仓（2026-12-13）：同日批量创建、创建当天即停更、0 fork、小体积、README 带品牌 UTM 漏斗
  console.assert(isScamware({ repo: 'Ryze-AI-Adgent/seo-skills', desc: 'Claude skills for Google Search Console audits, traffic drops, indexing, and keyword research, with optional Ryze AI access.', lang: 'Python', size: 587, forks: 0, stars: 285, license: 'MIT', created: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10), pushed: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10) }), 'set-and-forget funnel repo (Ryze seo-skills)');
  console.assert(isScamware({ repo: 'Ryze-AI-Adgent/shopify-mcp', desc: 'Claude skills to analyze Shopify orders, refunds, customer cohorts and product performance, with an offline CSV path.', lang: 'Python', size: 680, forks: 0, stars: 272, license: 'MIT', created: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10), pushed: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10) }), 'set-and-forget funnel repo (Ryze shopify-mcp)');
  console.assert(!isScamware({ repo: 'alice/active-tool', desc: 'A small utility that renames photo files by date.', lang: 'Python', size: 900, forks: 0, stars: 120, license: 'MIT', created: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10), pushed: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10) }), 'small repo still receiving pushes is not a funnel repo');
  // 无 fork 的 HTML 安装器壳（2026-12-13）：job-search-bot，外站一键安装按钮 + 装饰徽章
  console.assert(isScamware({ repo: 'busygktrider92-lab/job-search-bot', desc: 'Community-driven job search bot for Telegram with smart filters, instant alerts, and resume tailorin', lang: 'HTML', size: 414, forks: 0, stars: 163, license: 'MIT' }), 'HTML-only zero-fork installer shell');
  console.assert(!isScamware({ repo: 'bob/docs-site', desc: 'Documentation site generator with search built in.', lang: 'HTML', size: 800, forks: 12, stars: 300, license: 'MIT' }), 'HTML repo with forks is not flagged');
  // 交易模板刷星农场（2026-12-19）：新建即爆星、创建后几天内停更、forks 比例异常、描述是同一套 GPT-6.3 Astra / quant 模板
  const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  console.assert(isScamware({ repo: 'maxdeg0/awesome-astra-trading', desc: 'Turn GPT-6.3 Astra into a 24/7 autonomous quant trader — 44 strategies, 13 runnable Python backtests, 100 Astra prompts & risk guardrails.', lang: 'Python', size: 1058, forks: 88, stars: 235, license: 'NOASSERTION', created: daysAgo(8), pushed: daysAgo(8) }), 'template trading farm: single-day repo, 37% fork ratio');
  console.assert(isScamware({ repo: 'Carm1ne6/quant-strategies', desc: 'The quant playbook your AI runs: a GPT-6.3 Astra agent that works the desk alone, 14 strategies AQR, Bridgewater & WorldQuant published, 10 bots on SEC 13F & CFTC hedge fund data and 10 desks. Codex, Claude Code & Grok Bot.', lang: 'Python', size: 3033, forks: 66, stars: 382, license: 'MIT', created: daysAgo(9), pushed: daysAgo(8) }), 'template trading farm #2');
  console.assert(isScamware({ repo: 'DipperPol/quant-formulas-trading', desc: 'Quant formulas for trading, plug into Claude Code, Grok & any AI: Kelly, Black-Scholes, Avellaneda-Stoikov, Almgren-Chriss, Deflated Sharpe, risk parity. 49 functions, 42 tests, 1-command install.', lang: 'Python', size: 932, forks: 46, stars: 190, license: 'MIT', created: daysAgo(9), pushed: daysAgo(9) }), 'template trading farm #3');
  console.assert(isScamware({ repo: '51bodila/awesome-chatgpt-trading', desc: 'Two paths in one repo: learn quant trading from zero, or trade now with a team of AI trading agents (Vibe-Trading, TradingAgents, OpenAI Agents SDK) and GPT-6.3 Astra as the brain. Backtests, a bull vs bear committee, paper and live trading on Alpaca. Works with ChatGPT and Codex.', lang: 'Python', size: 7907, forks: 141, stars: 1185, license: 'NOASSERTION', created: daysAgo(8), pushed: daysAgo(5) }), 'template trading farm: pushed for 3 days then stopped');
  console.assert(isScamware({ repo: '51bodila/quant-trading-math', desc: 'The math behind quant trading bots: 10 levels, 50 formulas, 148 tested Python functions for any trading system. Interview questions included.', lang: 'Python', size: 12000, forks: 892, stars: 4100, license: 'MIT', created: daysAgo(10), pushed: daysAgo(9) }), 'template trading farm: same-account prior repo');
  console.assert(!isScamware({ repo: 'walidboulanouar/freefall', desc: 'The #1 open-source alternative to OpenAI Skydive. Talk, it clicks. Voice + screen agent for macOS that works with any model.', lang: 'Python', size: 11100, forks: 5477, stars: 31635, license: 'MIT', created: daysAgo(4), pushed: daysAgo(1) }), 'active high-fork launch is not a dormant farm');
  console.assert(!isScamware({ repo: 'alice/quant-trading-agent', desc: 'AI trading agent for US stocks with a stock scanner and backtests.', lang: 'Python', size: 1200, forks: 80, stars: 500, license: 'MIT', created: daysAgo(10), pushed: daysAgo(2) }), 'active quant repo not flagged');
  console.assert(!isScamware({ repo: 'alice/quant-trading-agent-old', desc: 'AI trading agent for US stocks with a stock scanner and backtests.', lang: 'Python', size: 1200, forks: 80, stars: 500, license: 'MIT', created: daysAgo(60), pushed: daysAgo(55) }), 'old dormant repo beyond 30 days not flagged');
  console.assert(!isScamware({ repo: 'alice/quant-strategies-small', desc: 'Quant strategies and backtests for ETFs.', lang: 'Python', size: 900, forks: 10, stars: 150, license: 'MIT', created: daysAgo(8), pushed: daysAgo(8) }), 'low-fork quant repo not flagged');
  console.assert(!isScamware({ repo: 'thita-ai/take-home-assignments', desc: 'Real take-home assessments from Anthropic, OpenAI, Stripe and 170 top tech companies.', lang: 'Python', size: 513, forks: 24, stars: 297, license: 'MIT', created: daysAgo(6), pushed: daysAgo(6) }), 'recent repo below fork threshold not flagged');
  console.assert(!isScamware({ repo: 'Linus-Ma/CryptoPerpML', desc: 'Deep learning CTA system for cryptocurrency perpetual futures. Quantitative research and systematic trading with PyTorch, walk-forward validation, event-driven backtesting, portfolio risk controls and autonomous cloud paper trading.', lang: 'Python', size: 2627, forks: 11, stars: 355, license: '', created: daysAgo(5), pushed: daysAgo(5) }), 'new research repo below fork threshold not flagged');
  console.assert(!isScamware({ repo: 'alice/tiny-new-script', desc: 'A small utility that renames photo files by date.', lang: 'Python', size: 45, forks: 6, license: 'MIT', created: new Date(Date.now() - 5 * 864e5).toISOString() }), 'small new script with a language is not scamware');
  console.assert(!isScamware({ repo: 'bob/growing-tool', desc: 'CLI that converts CSV invoices into ledger entries.', lang: 'Go', size: 180, forks: 9, license: 'Apache-2.0', created: new Date(Date.now() - 3 * 864e5).toISOString() }), 'small but coded and lang-declared is not scamware');
  // 反例：真项目有代码体积，不误杀
  // 2026-12-28：伪商业软件 Setup Guide 农场（三个仓库真实元数据）
  const farmTopics = n => [n + '-review', n + '-tutorial', n + '-windows-11', n + '-pc', n + '-pro', n + '-desktop'];
  console.assert(isScamware({ repo: 'JORDANLAB19/thermo-scientific-amira', desc: 'Thermo Scientific Amira; 3D visualization and analysis software for scientific imaging on Windows desktop', lang: 'Rust', size: 601, forks: 0, license: 'NOASSERTION', stars: 626, topics: farmTopics('thermo-scientific-amira') }), 'fake commercial software farm: thermo-scientific-amira');
  console.assert(isScamware({ repo: 'Bozkurt2002/hedge', desc: 'Hedge; file integrity and backup tool for Windows desktop', lang: 'Rust', size: 697, forks: 0, license: 'NOASSERTION', stars: 621, topics: farmTopics('hedge') }), 'fake commercial software farm: hedge');
  console.assert(isScamware({ repo: 'L3iborisov07/goose-ai', desc: 'Goose AI provides a local agent for Windows developers', lang: 'Rust', size: 1311, forks: 0, license: 'NOASSERTION', stars: 430, topics: farmTopics('goose-ai') }), 'fake commercial software farm: goose-ai');
  console.assert(!isScamware({ repo: 'acme/win-tool', desc: 'A Windows tray tool for clipboard history.', lang: 'C#', size: 400, forks: 20, license: 'MIT', topics: ['windows', 'clipboard', 'tray'] }), 'real Windows tool with forks not flagged');
  // 2026-12-30：无源码产品推广仓（superdesk 真实元数据与完整 topics；NOASSERTION 被视同无 SPDX license）
  console.assert(isScamware({ repo: 'superdesk-one/superdesk', desc: 'Tokenized stocks next to the real share price, and 22 market radars for crypto and stocks. Runs in the browser, with an MCP server for AI agents.', lang: null, size: 9546, forks: 1, license: 'NOASSERTION', stars: 2050, created: '2026-12-20', topics: ['ai-agents', 'claude-skills', 'crypto', 'crypto-screener', 'funding-rates', 'hyperliquid', 'market-data', 'mcp-server', 'pre-ipo', 'real-world-assets', 'rwa', 'tokenized-stocks', 'trading', 'trading-terminal', 'xstocks'] }), 'no-code product promo repo with NOASSERTION and full topics');
  console.assert(!isScamware({ repo: 'acme/awesome-data', desc: 'Curated datasets for retail demand forecasting', lang: null, size: 600, forks: 12, license: 'NOASSERTION', stars: 900, created: new Date(Date.now() - 20 * 864e5).toISOString().slice(0, 10), topics: ['data', 'retail', 'demand-forecasting', 'datasets'] }), 'recent data list with real forks not flagged');
  console.assert(!isScamware({ repo: 'simonro/edge-scanner', desc: 'Real-time intraday stock scanner for US equities with a browser dashboard', lang: 'Python', size: 3975, forks: 65, license: 'MIT', topics: ['alpaca', 'day-trading', 'finance'] }), 'real repo with code not flagged');
  console.assert(!isScamware({ repo: 'sherotree/free-backlink-sources', desc: 'Free backlink sources for SEO', lang: 'TypeScript', size: 40, forks: 0, license: null, topics: ['seo', 'backlinks'] }), 'small repo with a language not flagged');
  // 反例：正常项目不得误杀
  console.assert(!isScamware({ repo: 'LofiSu/OfferHunter', desc: 'Open-source STAR resume skill for AI jobs. Use with Claude, ChatGPT, Codex. Bilingual examples and HTML/LaTeX templates.', forks: 13, license: 'MIT', topics: ['agent-skills', 'resume', 'job-search', 'star-method'] }), 'OfferHunter has forks+license, not flagged');
  console.assert(!isScamware({ repo: 'x/y', desc: 'A trading terminal', forks: 0, license: '', topics: ['trading', 'terminal', 'charts'] }), 'topics overlap desc, not flagged');
  console.assert(!isScamware({ repo: 'AgriciDaniel/claude-seo', desc: 'Universal SEO skill for Claude Code. 26 sub-skills and 19 sub-agents covering technical SEO, E-E-A-T, schema.' }), 'normal project false positive');
  console.assert(!isScamware({ repo: 'jackson-cmd/zeus-options-terminal', desc: 'Self-hosted, all-in-one options trading terminal: live positions, Greeks, P/L and risk, exit alerts.' }), 'trading tool false positive');
  console.assert(!isScamware({ repo: 'boringmarketer/boring-marketing-skills', desc: '32 free marketing skills for your AI agent: research, positioning, copy, pages, SEO, AI search, ads.' }), 'marketing skills false positive');
  console.assert(score({ repo: 'tylerpolat/toggl-track-premium', desc: 'Toggl Track Premium for Windows 10/11. Tracks billable hours.', stars: 328, created: '2026-11-28' }, {}) === 0, 'scamware scores 0');
  // 2026-12-14：README 抽检两种骗术（元数据看不出，只能读 README）
  // 正例 1：站外安装包 + 加密货币收款地址 + 伪造安装量徽章，无 license、0 fork（LOOSER113/gocryptotrader-bot 真实 README 摘录）
  const offrepo = { repo: 'LOOSER113/gocryptotrader-bot', lang: 'HTML', forks: 0, license: '', created: '2026-12-09', pushed: '2026-12-09' };
  console.assert(readmeVerdict(`## Requirements\n- **Windows 10 / 11** (x64)\n## Download & Setup\n[![](assets/x.png)](https://LOOSER113.github.io/gocryptotrader-bot/)\n**Internet connection** — required to fetch app.\n### Leave a little tip\n**ETH**: 0x1A2B9c2ae3550a572e09C99e3E6FF75C3cb51A5E | **TRON**: TVCrvAKP1EuQCD1ZLbFrm8oaj6qdT2h1uj`, offrepo) === 'offrepo-installer', 'off-repo installer with wallet addresses');
  // 反例：同一个作者但仓库自带安装包（Releases）+ 有 license，不算
  console.assert(readmeVerdict(`## Download\nGrab the Windows installer from Releases.\n### Donate\nETH: 0x1A2B9c2ae3550a572e09C99e3E6FF75C3cb51A5E`, { ...offrepo, license: 'MIT' }) === null, 'donations alone with a license are fine');
  // 正例 2：README 全是同一付费产品的 utm 链接，0 fork，建仓后没再 push（Ryze-AI-Adgent/shopify-mcp 模式）
  const ryze = { repo: 'Ryze-AI-Adgent/shopify-mcp', forks: 0, license: 'MIT', created: '2026-12-03', pushed: '2026-12-03' };
  const ryzeMd = `[Try Ryze](https://www.get-ryze.ai/?utm_source=github&utm_medium=readme) · [Pricing](https://www.get-ryze.ai/pricing?utm_source=github&utm_medium=readme) · [Docs](https://www.get-ryze.ai/docs?utm_source=github&utm_medium=readme)`;
  console.assert(readmeVerdict(ryzeMd, ryze) === 'utm-funnel', 'utm-only README with no community is a lead-gen page');
  // 实探：同一产品的 www./help. 子域归一个主域（Ryze 两个仓库三个子域都指向 get-ryze.ai）
  console.assert(readmeVerdict(ryzeMd + `\n[Docs](https://help.get-ryze.ai/x?utm_source=github)`, ryze) === 'utm-funnel', 'subdomains group by registrable domain');
  // 反例：同样的 utm 链接但仓库还在迭代／有社区，不误杀
  console.assert(readmeVerdict(ryzeMd, { ...ryze, pushed: '2026-12-13' }) === null, 'utm links in a maintained repo are fine');
  console.assert(readmeVerdict(ryzeMd, { ...ryze, forks: 12 }) === null, 'utm links with real forks are fine');
  // 2026-11-30 精进：trading card（集换卡）不再误中投资
  console.assert(!classify({ repo: 'a/steam-idler', desc: 'Free Steam idler for trading card farming and achievement management.' }).includes('投资'), 'trading card != 投资');
  console.assert(classify({ repo: 'a/real', desc: 'Options trading journal with backtest and portfolio tracking' }).includes('投资'), 'real trading still hits');
  // 远程控制类是工程强词（t3code 案例补）
  console.assert(classify({ repo: 'pingdotgg/t3code', desc: 'The best way to control Claude Code, Codex and more from any computer or phone.' }).includes('工程'), 'remote control = 工程');
  console.log('selftest ok');
  process.exit(0);
}

main().catch(e => { console.error(String(e)); process.exit(1); });
