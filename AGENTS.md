# trending-github

GitHub 项目雷达：找出赚钱门路的窗口期项目（早期机会）+ GitHub 官方三榜（日/周/月，原序照登）+ 自建长周期清单 + 种子信号，按「赚钱 + 提效」方向筛选，产出中英文对应报告。

## 目录结构

```
trending.mjs          # 抓取 + 解析 + 打分（无依赖，Node 18+）
README.md             # 对外说明（GitHub 首页）
AGENTS.md             # 本文件：项目规则
CLAUDE.md             # 单行引用 @AGENTS.md
.agents/skills/       # /trending 技能源文件（Agent Skills 标准位置，报告流程 + 用户偏好）
.claude/skills/       # 指向 .agents/skills/trending 的 symlink（Claude Code 只认 .claude/skills/）
data/                 # 状态（脚本自建，不入 git）
  seeds.json          #   种子清单：你在用的 repo、关注的作者/topic
  seen.json           #   上期榜单集合，算「本期新增」用
  history.json        #   各 repo 在榜期数（衰减计算用）
reports/              # 产物
  report.md           #   英文主报告（与中文版逐节对应）
  report-zh.md        #   中文主报告（每期读的）
  raw.md              #   脚本底稿（中间产物，不入 git）
  sidehustle/         #   副业可行性调研：每期一份 <日期>.md + KB.md 跨期结论；除 KB.md 外不入 git（含个人盈利计划，public 仓库不发布）
```

## 日常执行

跑完整流程（抓取 + 中文报告）用 `/trending`（Claude Code）或 `/skill:trending`（pi）。

skill 是项目级、跨 harness 的：源文件在 Agent Skills 标准位置 `.agents/skills/trending/SKILL.md`，pi 与其他遵循该标准的 harness 原生发现；`.claude/skills/trending` 是指向它的 symlink（Claude Code 只认 `.claude/skills/`）。改动 skill 只改源文件，两边同时生效。不支持 skill 机制的 harness（如 Codex）读本文件获知流程，按 SKILL.md 执行即可。

```bash
node trending.mjs              # 抓取三榜+早期机会+种子信号+自建清单，输出 reports/raw.md
node trending.mjs --selftest   # 离线自检：解析器/打分/去重断言，HTML 改版后先跑
node .agents/skills/trending/scripts/check-report.mjs   # 写完中英文报告后校验（5 节、链接/行数一致、字数上限、榜单顺序）
```

新工作区第一次跑会缺 `data/seen.json`（被 gitignore），脚本的「本期新增」输出 `新增 0 个（vs 首次）` 不可用；新增判定改为对比 git 里上一期 `reports/report-zh.md` 的各同名表格。跑完脚本会生成 seen/history，下期起恢复正常。

`reports/sidehustle/` 历史期次不入 git，本机工作区通常也只有 `KB.md`；「上期路径回顾」以 KB 里的既往结论为准。

## 排查

- `fetch failed` / github.com 直连超时 → 走本机代理：`scutil --proxy` 查端口（2026-12 为 8118），`NODE_USE_ENV_PROXY=1 HTTPS_PROXY=http://127.0.0.1:<port> HTTP_PROXY=… NO_PROXY=api.github.com node trending.mjs`（api.github.com 可直连，走代理更慢）
- star 数异常 → GitHub 改 HTML：跑 `--selftest`，修 `parseTrending` 正则
- 种子信号为空 → `gh auth token` 失效（认证限流 30 req/min）
- 早期机会为空 → 检查 `data/seeds.json` 的 topic 词是否还有效
- 本机 Git Bash 的 `/tmp` 实际是 `D:\tmp`，Node 传 `/tmp/x` 会报找不到文件 → 临时脚本/中间文件放项目内 `.tmpwork/`，收尾删掉
