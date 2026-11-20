# 数据契约 · hotel-robots-site

一份可直接 fork 到其他行业的场景演示模板。页面（`index.html`）只负责渲染，**所有内容都在 `data.js`**；改数据不需要动渲染代码。

```
hotel-robots-site/
├── index.html          渲染 + 酒店剖面绘制 + 交互
├── data.js             全部内容（本文档描述的对象）
├── validate.js         node validate.js 跑一遍数据契约
└── _backup-20261120/   改版前的原始文件
```

打开方式：双击 `index.html`（或 `open index.html`）。无构建、无依赖、无外部图片，字体走 Google Fonts，断网时回落到系统字体。

---

## 1. 五个词表（可被引用的原子对象）

| 表 | 键 | 字段 | 用途 |
|---|---|---|---|
| `SOFTWARE` | `slam`/`nav`/… 共 20 | `name{zh,en}` `desc{zh,en}` | 软件关键技术，步骤用 `sw[]` 引用 |
| `MODULES` | `lidar`/`arm`/… 共 33 | `name` `role` `spec` `suppliers[]` `supNote?` | 硬件关键模组，步骤用 `hw[]` 引用 |
| `ROBOTS` | `cabin`/`arm1`/… 共 9 | `name` `tagline` `sw[]` `hw{key:[x,y]}` | 机器人形态；`hw` 的坐标是剖面图上的标注点 |
| `FACILITY_TYPES` | `elevator`/`pms`/… 共 10 | `name` `desc` `sw[]` `hw[]` | 酒店侧设施，决定"改造了什么" |
| `GROUPS` / `MATURITY` / `COUNTRIES` | 4 / 3 / 10 | `name{zh,en}` `color?` | 左侧分组、成熟度图例、供应商国别 |

**硬约束：**`ROBOTS[*].hw` 的键必须是 `MODULES` 的键，坐标点落在该形态的绘制范围内（局部坐标，y 向上为负）；`hw` 里出现的每个模组都会在右侧面板生成一个带编号的条目，编号顺序即对象键的顺序。

## 2. 场景 `SCENES[]`

```js
{
  id:'delivery-low',            // 唯一，也是 URL hash
  group:'delivery',             // 必须是 GROUPS 的 id
  maturity:'commercial',        // commercial | pilot | rnd
  name:{zh,en}, short:{zh,en},  // short 只用于外卖低配/高配这类并列按钮
  summary:{zh,en},
  actors:{ d:{ form:'cabin', floor:'1F', x:1030, shaft:'A', name:{zh,en} } },
  steps:[ … 见下 … ],
  econ:{ capex,opex,fte,payback },   // 由 SCENE_ECON 注入
  barriers:[ {zh,en} … ],            // 由 SCENE_BARRIERS 注入
}
```

`actors` 的键是场景内的演员代号（`a`/`d`/`w`…），`shaft` 决定它用哪部电梯（`A` 客梯 / `B` 服务梯）。

### 2.1 步骤 `steps[]`

```js
{
  a:'d',                   // 本步由哪个演员执行（必须在 actors 里）
  h:2200,                  // 停留时长 ms（做动作的那一步）
  go:[760]                 // 移动指令，可连续多个：
                           //   数字 = 同层走到该 x 坐标
                           //   '12F' = 走到本演员的电梯井、乘梯到该层、再出梯
  p:'open',                // open | reach | press | fold | look | clean | spray
  c:{d:'food'},            // 携带物变更；值取 ITEM 的键，null 表示放下
  f:'phone-1206',          // 高亮设施（必须有对应 addFac）
  n:{x:1040,k:'guest'}     // 出场物/人；k 取 ITEM 或人物键
    // n:{k:'guest',follow:'g'}  = 跟随指定演员
    // n:{x:1045,k:'clothes',floor:'12F'} = 在其他楼层出现
  t:{zh,en}, d:{zh,en}, b:{zh,en},   // 标题 / 说明 / 机器人气泡
  sw:[…], hw:[…]           // 本步用到的软件与模组，决定标签与反查
}
```

**几何边界：**建筑 x 范围 40–1520，楼层只有 `12F` `8F` `1F` `B1`；房号只有 `1201/1202/1206/1208/1210` 与 `08xx` 同构的 5 间。新增房间要同时改 `index.html` 的 `GUEST_ROOMS` 与 `FL`。

**执行语义：**一个场景是无限循环的剧本；每步先移动（`go`），再原地停留在 `h` 毫秒，最后按 `c` 变更携带物。`p` 只影响造型（开门舱/伸臂/按压/折叠/扫描/刷洗/喷雾）。

## 3. 经济性与障碍（附加在场景上，不混入步骤）

```js
SCENE_ECON[id] = { capex:{zh,en}, opex:{zh,en}, fte:{zh,en}, payback:{zh,en} }
SCENE_BARRIERS[id] = [ {zh,en}, … ]
ECON_BASIS      // 全局口径说明，渲染在投入产出块下方
```

口径写死在 `ECON_BASIS`：8 万元/人年、运维 8%/年、静态回收期 = 部署 ÷（年省人力 − 年运维）。换你的项目数据时**只改 `SCENE_ECON`，并把 `ECON_BASIS` 改成新口径**，否则数字之间会对不上。

`barriers` 是这一版最重要的字段：写"什么会让这件事复制不过去"，而不是"技术难不难"。评审最常追问的就是这一栏。

## 4. 供应商

```js
const P = (zh,en,country,url) => ({name:{zh,en},country,url});
SUPPLIERS = { lidar:[ P('禾赛科技','Hesai','CN','https://www.hesai.com'), … ], … }
```

- 键是 `MODULES` 的键；没有独立品牌供货的模组给空数组，并写 `MODULES[k].supNote` 说明真实来源（如梯控盒按品牌定制、托盘由整机厂自制），避免"待补充"被读成调研没做完。
- `country` 必须是 `COUNTRIES` 的键，页面渲染成国别小标签；`url` 留空则不生成链接。
- 名单是编者整理的代表性厂商，用于判断"这一层有多少玩家、国产可替代到什么程度"，不是采购清单。**链接与在售型号要按下单年份复核**。

## 5. 校验

```bash
node validate.js
```

检查：软硬件引用、演员与楼层、`go` 坐标与楼层、动作枚举、携带物键、设施 id（含房号类动态 id）、出场人/物、每字段中英文齐全、供应商国别码、`econ`/`barriers` 完整度。失败退出码非零，可直接挂到提交前。

## 6. Fork 到别的行业（医院 / 工厂 / 商场 / 园区）

渲染层与行业无关，只需替换三处：

1. **剖面**：`index.html` 里的 `FL`（楼层与高度）、`drawBuilding()`（房间、走廊、电梯井、设施位置）、`addFac()` 清单；
2. **形态**：`FORM`（每种机器人的配色与高度）+ `robotSVG()`（造型），`ROBOTS` 与之一一对应；
3. **数据**：`data.js` 全表替换——软件、模组、机器人、设施、场景、经济、障碍、供应商。

保持 `id`/`group`/`maturity` 三个字段的语义不变，页面其余部分不用改。行业换掉后 `GROUPS` 通常也要重划（酒店是配送/客房/公区/基础能力）。
