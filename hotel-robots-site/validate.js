#!/usr/bin/env node
/* validate.js — 数据契约检查（node validate.js）
 * 检查 sw/hw 引用、场景演员、楼层、动作、携带物、设施 id、地理坐标，
 * 以及供应商国别码与经济/障碍字段完整性。任何一项失败都会打印明细并以非零码退出。
 * 改完 data.js 跑一次即可，不需要打开页面。
 */
const fs = require('fs');
const path = require('path');
const root = __dirname;

global.window = {};
require(path.join(root, 'data.js'));
const D = window.WRCO_DATA;

/* 从 index.html 里取几何常量与词表，保证数据与画面同一套事实 */
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

/* 设施 id：静态的直接抓，动态生成的（房号电话/门、呼梯面板）按 index.html 的规则展开 */
const staticFacs = [...html.matchAll(/addFac\('([^']+)'/g)].map(m => m[1]);
const FACS = new Set([
  ...staticFacs,
  ...['12F', '8F', '1F', 'B1'].map(f => 'btn-B-' + f),
  ...['12', '08'].flatMap(n => [n + '01', n + '02', n + '06', n + '08', n + '10'].flatMap(id => ['phone-' + id, 'door-' + id])),
]);

const FL = [...html.matchAll(/'(\d+F|B1)':\{top:/g)].map(m => m[1]);
const formBlock = (html.match(/const FORM = \{([\s\S]*?)\};/) || [, ''])[1];
const FORMS = [...formBlock.matchAll(/(\w+):\{acc:/g)].map(m => m[1]);
const POSES = ['open', 'reach', 'press', 'fold', 'look', 'clean', 'spray'];
const ITEMS = ['food', 'clothes', 'folded', 'linen', 'dirty', 'box', 'dish', 'luggage'];
const PEOPLE = ['courier', 'guest', 'staff', 'stranger'];
const XMIN = 40, XMAX = 1520;

const errors = [];
const warns = [];
const err = m => errors.push(m);

/* ---------- 引用完整性 ---------- */
Object.entries(D.ROBOTS).forEach(([r, v]) => {
  if (!FORMS.includes(r)) err(`ROBOTS.${r}: 表单在 index.html 的 FORM 里不存在`);
  v.sw.forEach(k => { if (!D.SOFTWARE[k]) err(`ROBOTS.${r}.sw: 未定义 ${k}`); });
  Object.keys(v.hw).forEach(k => { if (!D.MODULES[k]) err(`ROBOTS.${r}.hw: 未定义 ${k}`); });
});
Object.entries(D.FACILITY_TYPES).forEach(([f, v]) => {
  v.sw.forEach(k => { if (!D.SOFTWARE[k]) err(`FACILITY_TYPES.${f}.sw: 未定义 ${k}`); });
  v.hw.forEach(k => { if (!D.MODULES[k]) err(`FACILITY_TYPES.${f}.hw: 未定义 ${k}`); });
});
Object.entries(D.MODULES).forEach(([k, m]) => {
  m.suppliers.forEach(s => {
    if (!D.COUNTRIES[s.country]) err(`MODULES.${k}: 国别码 ${s.country} 未在 COUNTRIES 中定义`);
    if (!s.name || !s.name.zh || !s.name.en) err(`MODULES.${k}: 供应商缺少中文或英文名`);
    if (s.url && !/^https:\/\//.test(s.url)) err(`MODULES.${k}: 链接需为 https:// — ${s.url}`);
  });
});

/* ---------- 场景 ---------- */
const sceneIds = new Set();
D.SCENES.forEach(sc => {
  if (sceneIds.has(sc.id)) err(`场景 id 重复: ${sc.id}`);
  sceneIds.add(sc.id);
  if (!D.GROUPS.some(g => g.id === sc.group)) err(`${sc.id}: group ${sc.group} 不存在`);
  if (!D.MATURITY[sc.maturity]) err(`${sc.id}: maturity ${sc.maturity} 不存在`);
  ['name', 'summary'].forEach(f => { if (!sc[f] || !sc[f].zh || !sc[f].en) err(`${sc.id}: ${f} 缺中/英文`); });

  const actorIds = Object.keys(sc.actors);
  Object.entries(sc.actors).forEach(([id, a]) => {
    if (!D.ROBOTS[a.form]) err(`${sc.id}.${id}: 形态 ${a.form} 不存在`);
    if (!FL.includes(a.floor)) err(`${sc.id}.${id}: 起始楼层 ${a.floor} 不在 FL`);
    if (a.x < XMIN || a.x > XMAX) err(`${sc.id}.${id}: 起始 x=${a.x} 超出 ${XMIN}–${XMAX}`);
  });

  sc.steps.forEach((st, i) => {
    const tag = `${sc.id} step ${i + 1}`;
    if (!actorIds.includes(st.a)) err(`${tag}: 演员 ${st.a} 不在 actors 里`);
    if (st.go) st.go.forEach(g => {
      if (typeof g === 'number') { if (g < XMIN || g > XMAX) err(`${tag}: go ${g} 超出建筑范围`); }
      else if (!FL.includes(g)) err(`${tag}: go 楼层 ${g} 不存在`);
    });
    if (st.p && !POSES.includes(st.p)) err(`${tag}: 动作 ${st.p} 不在 ${POSES.join('/')}`);
    if (st.c) Object.entries(st.c).forEach(([k, v]) => {
      if (!actorIds.includes(k)) err(`${tag}: c 的键 ${k} 不是本场景的机器人`);
      if (v && !ITEMS.includes(v)) err(`${tag}: 携带物 ${v} 未在 ITEM 中定义`);
    });
    if (st.f && !FACS.has(st.f)) err(`${tag}: 设施 ${st.f} 在 index.html 中不存在`);
    if (st.n) {
      if (st.n.k && !PEOPLE.includes(st.n.k) && !ITEMS.includes(st.n.k)) err(`${tag}: 出场物/人 ${st.n.k} 未定义`);
      if (st.n.follow && !actorIds.includes(st.n.follow)) err(`${tag}: follow ${st.n.follow} 不是本场景机器人`);
      if (st.n.floor && !FL.includes(st.n.floor)) err(`${tag}: n.floor ${st.n.floor} 不存在`);
    }
    (st.sw || []).forEach(k => { if (!D.SOFTWARE[k]) err(`${tag}: sw ${k} 未定义`); });
    (st.hw || []).forEach(k => { if (!D.MODULES[k]) err(`${tag}: hw ${k} 未定义`); });
    ['t', 'd', 'b'].forEach(f => { if (st[f] && (!st[f].zh || !st[f].en)) err(`${tag}: ${f} 缺中/英文`); });
    if (!st.h && !st.go) warns.push(`${tag}: 没有动画也没移动，会原地空转一步`);
  });

  if (!sc.econ) warns.push(`${sc.id}: 缺 econ（投入与回报）`);
  else ['capex', 'opex', 'fte', 'payback'].forEach(f => { if (!sc.econ[f] || !sc.econ[f].zh || !sc.econ[f].en) err(`${sc.id}.econ.${f}: 缺中/英文`); });
  if (!sc.barriers || !sc.barriers.length) warns.push(`${sc.id}: 缺 barriers（落地障碍）`);
  else sc.barriers.forEach((b, i) => { if (!b.zh || !b.en) err(`${sc.id}.barriers[${i}]: 缺中/英文`); });
});

/* ---------- 覆盖度提示 ---------- */
const usedSw = new Set(), usedHw = new Set();
D.SCENES.forEach(sc => sc.steps.forEach(st => { (st.sw || []).forEach(k => usedSw.add(k)); (st.hw || []).forEach(k => usedHw.add(k)); }));
Object.keys(D.SOFTWARE).filter(k => !usedSw.has(k)).forEach(k => warns.push(`软件 ${k} 没有出现在任何步骤里`));
Object.keys(D.MODULES).filter(k => !usedHw.has(k)).forEach(k => warns.push(`模组 ${k} 仅出现在机器人/设施拆解里，没有落到具体步骤`));

/* ---------- 输出 ---------- */
const stat = {
  场景: D.SCENES.length,
  步骤: D.SCENES.reduce((a, s) => a + s.steps.length, 0),
  软件: Object.keys(D.SOFTWARE).length,
  模组: Object.keys(D.MODULES).length,
  供应商条目: Object.values(D.MODULES).reduce((a, m) => a + m.suppliers.length, 0),
  落地障碍: D.SCENES.reduce((a, s) => a + (s.barriers ? s.barriers.length : 0), 0),
};
console.log(stat);
if (warns.length) { console.log(`\n提示 ${warns.length} 条:`); warns.forEach(w => console.log('  · ' + w)); }
if (errors.length) {
  console.log(`\n错误 ${errors.length} 条:`);
  errors.forEach(e => console.log('  ✗ ' + e));
  process.exit(1);
}
console.log('\n✓ 契约检查通过');
