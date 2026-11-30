# trending-github

GitHub 项目雷达：找出赚钱门路的窗口期项目（早期机会榜）+ 五榜 trending + 种子信号，按「赚钱 + 提效」方向筛选，产出中英文对应报告。

## 目录结构

```
trending.mjs          # 抓取 + 解析 + 打分（无依赖，Node 18+）
README.md             # 对外说明（GitHub 首页）
AGENTS.md             # 本文件：项目规则
CLAUDE.md             # 单行引用 @AGENTS.md
.claude/skills/       # /trending 技能：报告流程 + 用户偏好
data/                 # 状态（可删可重置）
  seeds.json          #   种子清单：你在用的 repo、关注的作者/topic
  seen.json           #   上期榜单集合，算「本期新增」用
  history.json        #   各 repo 在榜期数（衰减计算用）
reports/              # 产物（每期覆盖）
  report.md           #   英文主报告（与中文版逐节对应）
  report-zh.md        #   中文主报告（每期读的）
  raw.md              #   脚本底稿（数据源，先于两份主报告生成）
  tiers-zh.md         #   月/季/年榜全量存档（低频更新）
```

## 日常执行

跑完整流程（抓取 + 中文报告）用 `/trending`（流程与文风规则都在 `.claude/skills/trending/SKILL.md`）。

```bash
node trending.mjs              # 抓取五榜+早期机会+种子信号，输出 reports/raw.md
node trending.mjs --selftest   # 离线自检：解析器/打分/去重断言，HTML 改版后先跑
```

## 排查

- star 数异常 → GitHub 改 HTML：跑 `--selftest`，修 `parseTrending` 正则
- 种子信号为空 → `gh auth token` 失效（认证限流 30 req/min）
- 早期机会为空 → 检查 `data/seeds.json` 的 topic 词是否还有效
