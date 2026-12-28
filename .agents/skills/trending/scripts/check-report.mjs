// 校验 reports/report-zh.md 与 reports/report.md：
// 5 主节、链接集合一致、表格行数一致、英文无中文残留、推荐榜单元格字数上限、
// 榜单中文描述 ≤25 字、日榜/周榜/季榜/年榜顺序与 reports/raw.md 一致。
// 用法：node .agents/skills/trending/scripts/check-report.mjs   （在仓库根或任意目录）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const zh = read('reports/report-zh.md');
const en = read('reports/report.md');
const raw = read('reports/raw.md');
const errs = [];
const links = t => [...t.matchAll(/https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/g)].map(m => m[1]);

const zs = links(zh), es = links(en);
for (const x of zs) if (!es.includes(x)) errs.push(`en 缺链接: ${x}`);
for (const x of es) if (!zs.includes(x)) errs.push(`zh 缺链接: ${x}`);
if (zs.length !== es.length) errs.push(`链接数不等 zh=${zs.length} en=${es.length}`);

if ((zh.match(/^## /gm) || []).length !== 5) errs.push('中文主节数不是 5');
if ((en.match(/^## /gm) || []).length !== 5) errs.push('英文主节数不是 5');
const cjk = en.match(/[\u4e00-\u9fff]/g);
if (cjk) errs.push(`英文版含中文残留 ${cjk.length} 字: ${[...new Set(cjk)].join('')}`);

const tableRows = t => t.split('\n').filter(l => l.startsWith('|') && !/^\|[-: ]+\|/.test(l) && !/\| (项目|Project|排名|Rank) \|/.test(l)).length;
if (tableRows(zh) !== tableRows(en)) errs.push(`表格行数不等 zh=${tableRows(zh)} en=${tableRows(en)}`);

for (const [t, isZh] of [[zh, true], [en, false]]) {
  let sec = '';
  for (const line of t.split('\n')) {
    if (/^### /.test(line)) sec = line;
    if (!line.startsWith('|') || !line.includes('github.com')) continue;
    if (!/副业|投资|提效|Side hustle|Investing|Productivity/.test(sec)) continue;
    const cells = line.split('|').map(s => s.trim()).filter((_, i, a) => i > 0 && i < a.length - 1);
    if (cells.length !== 5) continue;
    const isSide = isZh ? sec.includes('副业') : sec.includes('Side hustle');
    const maxW = isZh ? 60 : 150;
    const maxH = isSide ? (isZh ? 120 : 300) : (isZh ? 90 : 225);
    if ([...cells[3]].length > maxW) errs.push(`推荐榜是什么超 ${maxW}: ${cells[0].slice(0, 40)}`);
    if ([...cells[4]].length > maxH) errs.push(`推荐榜怎么用超 ${maxH}: ${cells[0].slice(0, 40)}`);
  }
}

let cur = '';
for (const line of zh.split('\n')) {
  if (/^## /.test(line)) cur = line;
  if (!/^## [二三四五]/.test(cur) || !line.startsWith('|') || !line.includes('github.com')) continue;
  const cells = line.split('|').map(s => s.trim()).filter((_, i, a) => i > 0 && i < a.length - 1);
  const d = cells[cells.length - 1];
  if ([...d].length > 25) errs.push(`榜单描述超 25 字 (${[...d].length}): ${d}`);
}

const rawSec = prefix => {
  const out = []; let on = false;
  for (const l of raw.split('\n')) {
    if (/^## /.test(l)) { on = l.startsWith('## ' + prefix); continue; }
    if (on && l.startsWith('- ')) { const m = l.match(/github\.com\/([^)]+)/); if (m) out.push(m[1]); }
  }
  return out;
};
const tblRepos = (t, title) => {
  const out = []; let on = false;
  for (const l of t.split('\n')) {
    if (/^## /.test(l)) { on = l.startsWith('## ' + title); continue; }
    if (on && l.startsWith('|') && l.includes('github.com')) { const m = l.match(/github\.com\/([^)]+)/); if (m) out.push(m[1]); }
  }
  return out;
};
for (const [zt, et, rp] of [['二、GitHub 日榜', '2. GitHub daily', '日榜'], ['三、GitHub 周榜', '3. GitHub weekly', '周榜'],
  ['四、季榜', '4. Quarter', '自建清单：近 90'], ['五、年榜', '5. Year', '自建清单：近 365']]) {
  const r = rawSec(rp);
  if (JSON.stringify(r) !== JSON.stringify(tblRepos(zh, zt))) errs.push(`${zt} 与 raw 顺序/条目不一致`);
  if (JSON.stringify(r) !== JSON.stringify(tblRepos(en, et))) errs.push(`${et} 与 raw 顺序/条目不一致`);
}

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`ok: 链接 ${zs.length}，表格 ${tableRows(zh)} 行，5 节，顺序与 raw 一致`);
