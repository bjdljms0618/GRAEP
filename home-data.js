/* WRCO 全球机器人应用探索计划 · 首页数据
 * 页面只读这里。所有数字为演示数据（结构真实、数值待接入场景库），页面上有明确标注。
 *
 * 设计要点：场景库不是"行业 × 任务"的完整笛卡尔积。
 * 真实世界里行业与任务是稀疏组合（酒店不会焊接，焊装线也不做客房服务），
 * 所以数据结构是「每个行业一条带」：band 里只放真实存在的任务组合，
 * 并把"还没人做成的具体任务"单列为 gap，让空白有名字。
 */
window.WRCO_HOME = (function () {
const S = (zh, en) => ({ zh, en });

/* ---------- 行业：按《"机器人+"应用行动实施方案》（工信部联通装〔2022〕187 号）
 * 的 10 个重点领域展开；其中"制造业"按体量拆成 3 条子带，故共 12 条。
 * 注意：计划的启动公告本身没有发布行业清单，这套分类是工作口径，可调整。
 * ---------- */
const INDUSTRIES = [
  { id:'auto',   no:'01', name:S('汽车与零部件','Automotive & Parts'), group:S('制造业','Manufacturing') },
  { id:'elec',   no:'02', name:S('3C 与半导体','Electronics & Semiconductor'), group:S('制造业','Manufacturing') },
  { id:'mfg',    no:'03', name:S('一般制造','General Manufacturing'), group:S('制造业','Manufacturing') },
  { id:'agri',   no:'04', name:S('农业与林业','Agriculture & Forestry') },
  { id:'build',  no:'05', name:S('建筑与基建','Construction') },
  { id:'energy', no:'06', name:S('能源与电力','Energy & Power') },
  { id:'logi',   no:'07', name:S('商贸物流','Trade & Logistics') },
  { id:'med',    no:'08', name:S('医疗健康','Healthcare') },
  { id:'elder',  no:'09', name:S('养老服务与康复','Elderly Care & Rehabilitation') },
  { id:'edu',    no:'10', name:S('教育实训','Education & Training') },
  { id:'biz',    no:'11', name:S('商业与社区服务','Retail, Hotel & Community') },
  { id:'safe',   no:'12', name:S('安全应急与极限环境','Safety, Emergency & Extreme') },
];

/* ---------- 任务族词表：9 族（是标签体系，不是强制维度） ---------- */
const TASKS = [
  { id:'handle',   name:S('搬运与上下料','Handling') },
  { id:'weld',     name:S('焊接与加工','Welding & Machining'), hint:S('切割、打磨、喷涂','cutting, grinding, coating') },
  { id:'assemble', name:S('装配与组装','Assembly') },
  { id:'inspect',  name:S('检测与质检','Inspection'), hint:S('测量、探伤','metrology, NDT') },
  { id:'sort',     name:S('分拣与包装','Sorting & Packing') },
  { id:'clean',    name:S('清洁与维护','Cleaning & Upkeep') },
  { id:'deliver',  name:S('配送与交接','Delivery & Hand-off') },
  { id:'patrol',   name:S('巡检与安防','Patrol & Security') },
  { id:'care',     name:S('作业与照护','Operation & Care'), hint:S('手术、护理、采摘、处置','surgery, care, harvesting, handling') },
];

/* ---------- 行业带：band = 该行业真实存在的任务组合（n = 场景类型数）
 *            gap = 还没人做成的具体任务（有名字，可申报） ---------- */
const BANDS = {
  auto: {
    band:[ {t:'handle',n:8},{t:'weld',n:9},{t:'assemble',n:7},{t:'inspect',n:6},{t:'clean',n:2},{t:'deliver',n:1},{t:'patrol',n:1} ],
    gaps:[ {t:'assemble', name:S('总装线束柔性插接','Flexible harness insertion at final assembly')} ],
  },
  elec: {
    band:[ {t:'handle',n:7},{t:'weld',n:3},{t:'assemble',n:8},{t:'inspect',n:9},{t:'clean',n:2},{t:'sort',n:2} ],
    gaps:[ {t:'inspect', name:S('晶圆级缺陷复判与返修','Wafer-level defect review and rework')} ],
  },
  mfg: {
    band:[ {t:'handle',n:6},{t:'weld',n:6},{t:'assemble',n:5},{t:'inspect',n:4},{t:'clean',n:1},{t:'sort',n:2} ],
    gaps:[ {t:'assemble', name:S('小批量多品种的快速换线','Fast changeover for high-mix low-volume')} ],
  },
  logi: {
    band:[ {t:'handle',n:9},{t:'sort',n:6},{t:'inspect',n:2},{t:'deliver',n:6},{t:'patrol',n:2} ],
    gaps:[ {t:'sort', name:S('异形件与软包拆垛','Depalletising irregular and soft-pack goods')} ],
  },
  agri: {
    band:[ {t:'handle',n:3},{t:'inspect',n:3},{t:'deliver',n:1},{t:'patrol',n:2},{t:'care',n:6} ],
    gaps:[ {t:'care', name:S('非结构化果蔬的柔性采摘','Flexible harvesting of unstructured produce')} ],
  },
  build: {
    band:[ {t:'handle',n:4},{t:'weld',n:3},{t:'assemble',n:2},{t:'inspect',n:3},{t:'clean',n:1},{t:'patrol',n:2},{t:'care',n:2} ],
    gaps:[ {t:'care', name:S('钢筋绑扎与模板支设','Rebar tying and formwork setting')} ],
  },
  energy: {
    band:[ {t:'handle',n:1},{t:'weld',n:2},{t:'inspect',n:2},{t:'clean',n:2},{t:'patrol',n:8},{t:'care',n:4} ],
    gaps:[ {t:'care', name:S('带电作业与水下结构检修','Live-line work and subsea structure inspection')} ],
  },
  med: {
    band:[ {t:'handle',n:2},{t:'inspect',n:3},{t:'clean',n:2},{t:'deliver',n:3},{t:'patrol',n:1},{t:'care',n:7} ],
    gaps:[ {t:'care', name:S('软组织机器人与术中即时决策','Soft-tissue robotics and intra-op decisions')} ],
  },
  elder: {
    band:[ {t:'handle',n:3},{t:'inspect',n:1},{t:'clean',n:2},{t:'deliver',n:2},{t:'patrol',n:2},{t:'care',n:6} ],
    gaps:[ {t:'care', name:S('失能长者移位中的体感控制','Comfort control when transferring dependent elders')} ],
  },
  biz: {
    band:[ {t:'handle',n:2},{t:'inspect',n:1},{t:'clean',n:4},{t:'deliver',n:6},{t:'patrol',n:2},{t:'care',n:3} ],
    gaps:[ {t:'care', name:S('客房做房：铺床与布草折叠','Room turnover: bed making and linen folding')} ],
  },
  edu: {
    band:[ {t:'handle',n:1},{t:'patrol',n:2},{t:'care',n:4} ],
    gaps:[ {t:'care', name:S('面向真实产线的实训考核与安全边界','Assessing training on real production lines, safely')} ],
  },
  safe: {
    band:[ {t:'handle',n:1},{t:'inspect',n:1},{t:'deliver',n:1},{t:'patrol',n:6},{t:'care',n:5} ],
    gaps:[ {t:'patrol', name:S('无 GPS 环境下的长距离自主','Long-range autonomy without GPS')} ],
  },
};

/* ---------- 机器人形态谱系：首页必须显式表达"不只是具身智能" ---------- */
const FORMS = [
  { id:'industrial', name:S('工业制造','Industrial'), n:0,
    icon:'industrial',
    items:[S('六轴关节臂','6-axis'),S('SCARA','SCARA'),S('Delta 并联','Delta'),S('协作臂','Cobot'),S('龙门与专机','Gantry / special')],
    note:S('汽车、3C、一般制造的主力，节拍与精度优先，形态早已定型。','The workhorses of auto, electronics and general manufacturing; cycle time and accuracy first.') },
  { id:'mobile', name:S('移动与物流','Mobile & Logistics'), n:1,
    icon:'mobile',
    items:[S('AGV / AMR','AGV / AMR'),S('无人叉车','Autonomous forklift'),S('分拣与码垛','Sorting & palletising'),S('复合移动操作','Mobile manipulator')],
    note:S('把"移动"与"操作"合起来，是物流与产线之间最容易出效益的一层。','Combining mobility with manipulation is where logistics and line-side gains come from.') },
  { id:'service', name:S('商用服务','Commercial Service'), n:2,
    icon:'service',
    items:[S('舱体配送','Cabin delivery'),S('托盘送餐','Tray serving'),S('清洁洗地','Cleaning'),S('迎宾问询','Greeter'),S('零售与咖啡','Retail & coffee')],
    note:S('酒店、商场、写字楼；中国这一层已大规模商用，是存量基线最厚的地方。','Hotels, malls and offices; in China this layer is already commercial at scale.') },
  { id:'medical', name:S('医疗与康复','Medical & Rehab'), n:3,
    icon:'medical',
    items:[S('手术导航与操作','Surgical'),S('康复训练','Rehab training'),S('移位与助浴','Transfer & bathing'),S('院内物流','Intra-hospital logistics')],
    note:S('精度与安全边界由临床规范决定，不是机器人自己说了算。','Precision and safety are set by clinical rules, not by the robot.') },
  { id:'special', name:S('特种与极限','Special & Extreme'), n:4,
    icon:'special',
    items:[S('四足巡检','Quadruped patrol'),S('履带排爆','Tracked EOD'),S('水下 ROV','Underwater ROV'),S('管网与管廊','Pipeline / tunnel'),S('消防与救援','Fire & rescue')],
    note:S('替代"脏、危、险、重复"，商业逻辑是安全成本而非人力成本。','For dirty, dangerous and repetitive work; the business case is risk, not headcount.') },
  { id:'embodied', name:S('具身智能与人形','Embodied & Humanoid'), n:5,
    icon:'humanoid',
    items:[S('轮式双臂','Wheeled dual-arm'),S('双足人形','Bipedal'),S('灵巧手','Dexterous hand'),S('数据采集本体','Data-collection body')],
    note:S('当前多数在试点与研发档，价值集中在柔性任务与泛化能力。','Mostly pilot and R&D today; value sits in flexible tasks and generalisation.') },
];

/* ---------- 场景卡片（精选，覆盖六类形态与三档成熟度） ----------
 * maturity: commercial 已商用 | pilot 试点验证 | rnd 研发
 * origin:   selected 计划遴选（有试用与验收） | baseline 存量商用基线（企业自报，不计入 1000）
 * repl:     single 单点 | city 同城 | brand 跨品牌 | cross 跨行业
 */
const CARDS = [
  { id:'auto-weld', industry:'auto', task:'weld', form:'industrial', formName:S('六轴工业臂','6-axis industrial'),
    name:S('白车身侧围点焊','Body-side spot welding'), unit:S('某合资车企焊装车间 · 侧围线 6 工位','A joint-venture body shop, 6 stations on the side panel line'),
    maturity:'commercial', origin:'baseline', repl:'cross',
    brief:S('12 台六轴机器人分担侧围焊点，节拍约 60 JPH，双班连续运行。','Twelve 6-axis robots share the spot welds at roughly 60 JPH across two shifts.'),
    barrier:S('车型换型时焊枪与夹具需重新示教，节拍损失集中在换型窗口。','Gun and fixture re-teaching on model change; cycle loss concentrates in the changeover window.') },
  { id:'elec-screw', industry:'elec', task:'assemble', form:'industrial', formName:S('SCARA / 协作臂','SCARA / cobot'),
    name:S('手机中框螺丝锁付','Phone mid-frame screw fastening'), unit:S('某代工厂 SMT 后段 · 8 个锁付位','A contract manufacturer, 8 fastening cells after SMT'),
    maturity:'commercial', origin:'baseline', repl:'city',
    brief:S('扭矩曲线闭环控制，单机每颗螺丝 0.8 秒，与 MES 逐颗绑定。','Closed-loop torque control at 0.8 s per screw, each screw bound to MES.'),
    barrier:S('滑牙与漏锁的在线判定依赖扭矩曲线，工件公差大时误判率上升。','Cross-threading detection relies on torque curves and degrades with wide part tolerances.') },
  { id:'semi-foup', industry:'elec', task:'handle', form:'mobile', formName:S('AMR + 机械臂','AMR + arm'),
    name:S('晶圆盒（FOUP）搬运','FOUP transport'), unit:S('某 12 吋晶圆厂 · 洁净区 3 条巷道','A 300 mm fab, 3 aisles in the cleanroom'),
    maturity:'commercial', origin:'baseline', repl:'cross',
    brief:S('洁净等级 Class 10 环境内的自动搬运，与天车系统分工协作。','Automated transport inside a Class 10 cleanroom, working alongside the overhead hoist system.'),
    barrier:S('搬运震动与颗粒控制是硬约束，震动超限直接影响良率。','Vibration and particle control are hard limits; excess vibration hits yield directly.') },
  { id:'logi-pick', industry:'logi', task:'sort', form:'mobile', formName:S('AMR / 无人叉车','AMR / autonomous forklift'),
    name:S('整箱拣选与月台转运','Case picking and dock transfer'), unit:S('某区域仓 · 3 万平米、日均 8 万箱','A regional warehouse, 30,000 m² and 80,000 cases a day'),
    maturity:'commercial', origin:'baseline', repl:'cross',
    brief:S('货到人拣选，AMR 集群调度，峰值 240 台同时在线。','Goods-to-person picking with a fleet of AMRs, 240 online at peak.'),
    barrier:S('货位与包装规格不统一，混装 SKU 的抓取成功率明显下降。','Inconsistent slot and carton formats cut grasp success on mixed SKUs.') },
  { id:'pv-clean', industry:'energy', task:'clean', form:'special', formName:S('履带滚刷','Tracked roller brush'),
    name:S('光伏组件清洗','PV module cleaning'), unit:S('西北某 200 MW 地面电站 · 12 个方阵','A 200 MW ground-mounted plant in northwest China, 12 arrays'),
    maturity:'pilot', origin:'selected', repl:'city',
    brief:S('干式滚刷 + 少量水，按积灰模型排程，替代人工水洗队。','Dry brushing with minimal water, scheduled by a dust model instead of manual crews.'),
    barrier:S('缺水地区的水耗与沙尘回粘决定经济性，水价一涨模型就失效。','Water cost and dust re-deposition drive the economics; a water price rise breaks the model.') },
  { id:'hosp-iv', industry:'med', task:'deliver', form:'mobile', formName:S('院内物流 AMR','Hospital logistics AMR'),
    name:S('静配中心配液与送药','IV compounding and delivery'), unit:S('某三甲医院 · 静配中心与 18 个病区','A tertiary hospital, pharmacy IV room and 18 wards'),
    maturity:'pilot', origin:'selected', repl:'brand',
    brief:S('从配液复核到病区交接，全程封闭与扫码核对。','From compounding check to ward hand-over, closed-loop with barcode verification.'),
    barrier:S('配药差错零容忍，机器只替代配制与运送，核对必须保留人工双签。','Zero tolerance for compounding errors: the robot moves and mixes, humans still double-sign.') },
  { id:'surg-ortho', industry:'med', task:'care', form:'medical', formName:S('手术导航装备','Surgical navigation'),
    name:S('骨科手术导航与置钉','Orthopaedic navigation and screw placement'), unit:S('某三甲医院骨科 · 4 间手术室','Four operating rooms in a tertiary orthopaedics department'),
    maturity:'commercial', origin:'baseline', repl:'brand',
    brief:S('术前 CT 建模 + 术中光学配准，医生在导航下完成置钉。','Pre-op CT plus intra-op optical registration; the surgeon places screws under guidance.'),
    barrier:S('配准误差决定精度上限，骨质疏松患者的钉道仍需医生逐例确认。','Registration error caps accuracy; osteoporotic trajectories still need case-by-case review.') },
  { id:'elder-transfer', industry:'elder', task:'care', form:'medical', formName:S('移位助浴装备','Transfer & bathing'),
    name:S('卧床长者移位与助浴','Bed-to-chair transfer and bathing'), unit:S('某连锁养老机构 · 120 床','A care chain, 120 beds'),
    maturity:'pilot', origin:'selected', repl:'city',
    brief:S('抱持式移位，两人护理降为一人监护，减少腰部损伤。','Embrace-style transfer turns two carers into one supervisor and cuts back injuries.'),
    barrier:S('被抱持者的体感与尊严是验收核心，力控参数要按体重与失能等级分档。','How it feels to the resident is the acceptance criterion; force profiles must be tiered by weight and dependency.') },
  { id:'hotel-delivery', industry:'biz', task:'deliver', form:'service', formName:S('舱体配送','Cabin delivery'),
    name:S('客房送物与外卖配送','Room delivery and food hand-off'), unit:S('深圳福田某酒店 · 3 台舱体机器人','A hotel in Futian, Shenzhen, with 3 cabin robots'),
    maturity:'commercial', origin:'baseline', repl:'brand', link:'hotel-robots-site/index.html',
    brief:S('梯控 IoT 乘梯、客房电话外呼通知，客人自取；单台日均 40–70 单。','Elevator IoT and room-phone calls; guests self-collect, 40–70 orders per robot per day.'),
    barrier:S('客房电话接通率低，必须配小程序与短信双通道，否则到门口无人取。','Room phones often go unanswered; app and SMS channels are mandatory or nobody collects.') },
  { id:'hotel-housekeep', industry:'biz', task:'clean', form:'embodied', formName:S('轮式双臂','Wheeled dual-arm'),
    name:S('做房：铺床与布草折叠','Room turnover: bed making and folding'), unit:S('同店 8 层 · 双臂做房机器人 + 清洁机器人','Same hotel, 8F, dual-arm turnover robot with a cleaner'),
    maturity:'rnd', origin:'selected', repl:'single',
    brief:S('备布草、撤床品、铺床、卫浴、补货、质检，与清洁机器人配合。','Linen, stripping, bed making, bathroom, restock, inspection, with a cleaning robot alongside.'),
    barrier:S('床品形变与客房狭小空间限制双臂可达性，节拍约为人工的三分之一。','Fabric deformation and tight rooms limit reach; cycle time is about a third of a human.') },
  { id:'agri-tomato', industry:'agri', task:'care', form:'mobile', formName:S('温室移动操作','Greenhouse mobile manipulator'),
    name:S('温室串收番茄采摘','Truss tomato harvesting'), unit:S('某连栋温室 · 2 公顷、6 条采收通道','A 2 ha greenhouse with 6 harvest aisles'),
    maturity:'pilot', origin:'selected', repl:'single',
    brief:S('按成熟度分级采摘，单臂配视觉与软体夹爪，夜间作业。','Maturity-graded picking with vision and a soft gripper, working at night.'),
    barrier:S('损伤率与单果成本仍是两道坎，人工采收价低时算不过账。','Damage rates and cost per fruit remain blockers while manual picking stays cheap.') },
  { id:'tunnel-patrol', industry:'safe', task:'patrol', form:'special', formName:S('四足巡检','Quadruped patrol'),
    name:S('地下管廊巡检','Utility tunnel inspection'), unit:S('某新区综合管廊 · 单段 4.2 公里','A new-district utility tunnel, 4.2 km per section'),
    maturity:'pilot', origin:'selected', repl:'city',
    brief:S('可见光 + 热成像 + 气体检测，替代人工每班 2 次步行巡检。','Visible, thermal and gas sensing replaces two manual walks per shift.'),
    barrier:S('无 GPS 与潮湿环境下的定位漂移，越障与爬坡能力决定可用覆盖长度。','Localisation drifts without GPS in humid tunnels; climbing ability caps usable coverage.') },
];

/* ---------- 计划机制（三方结构，钱写在明面上） ---------- */
const MECH = {
  parties:[
    { role:S('用户单位','User site'), give:S('开放真实场景与场地、配合人员与流程、提供数据与验收条件','Open the real site, assign staff and process access, provide data and acceptance conditions'),
      get:S('零成本或极低成本完成首次验证，拿到第三方验收报告','First validation at zero or minimal cost, plus a third-party acceptance report') },
    { role:S('机器人企业','Robot vendor'), give:S('设备与服务包、驻场工程师、按里程碑交付','Equipment and service package, on-site engineers, milestone delivery'),
      get:S('成本价或按效果计费，验收背书、需求侧对接、国际曝光','Cost-based or outcome-based payment, acceptance endorsement, demand-side access, global visibility') },
    { role:S('计划方 / 资金方','Programme & funders'), give:S('出资、验收口径与标准、跨国需求网络','Funding, acceptance criteria and standards, cross-border demand network'),
      get:S('可审计的案例与边界数据、可复用的公共品','Auditable cases and edge-case data, reusable public goods') },
  ],
  tiers:[
    { m:'commercial', name:S('已商用','In commercial use'), rule:S('不进入试用。录入基线案例库，计划提供对接、背书与复制路径，价格由市场决定。','No free trial. Entered as a baseline case; the programme offers matchmaking and endorsement, price stays commercial.') },
    { m:'pilot', name:S('试点验证','Piloting'), rule:S('按成本价或按效果计费，验收后付尾款；计划方补贴 30–50%，企业不让利。','Cost-based or per-outcome pricing with payment after acceptance; the programme covers 30–50%.') },
    { m:'rnd', name:S('研发阶段','In R&D'), rule:S('计划方购买验证服务包（设备+驻场+数据采集），企业收成本加合理毛利，用户单位零付费。','The programme buys a validation package; the vendor earns cost plus a fair margin; the site pays nothing.') },
  ],
  footnote:S('"免费"指对用户单位零成本：设备、部署与运维费用由计划资金、地方专项或产业基金承担，企业按成本价或按效果计费，不承担让利义务。','"Free" means zero cost to the user site: equipment, deployment and operations are funded by the programme or public funds; vendors are paid at cost or per outcome.'),
};

/* ---------- 年度节奏（示意） ---------- */
const RHYTHM = [
  { when:S('8 月','August'), what:S('全球发布与征集开放','Global launch, call opens') },
  { when:S('9–10 月','Sep–Oct'), what:S('场景单元申报与遴选','Site applications and selection') },
  { when:S('11 月–次年 3 月','Nov–Mar'), what:S('分批部署与联合验证','Wave-by-wave deployment and validation') },
  { when:S('次年 7 月','July'), what:S('验收复盘与成果发布','Review, acceptance and publication') },
];

/* ---------- 生态 ---------- */
const ECO = {
  initiators:[
    { name:S('世界机器人合作组织','World Robot Cooperation Organization (WRCO)'), role:S('发起方 · 秘书处','Initiator · Secretariat') },
    { name:S('中国电子学会','Chinese Institute of Electronics (CIE)'), role:S('发起方','Co-initiator') },
  ],
  companies:[
    '宇树科技 Unitree','银河通用 Galbot','星海图 Galaxea','加速进化 Booster','众擎机器人 EngineAI',
    '逐际动力 LimX Dynamics','帕西尼 PaXini','大寰机器人 Dahuan','智身科技 Genisom','荣耀 HONOR',
    'Synapticon（德国）','Alchera（韩国）','国地共建具身智能机器人创新中心','浙江人形机器人创新中心','阿联酋机器人与自动化学会',
  ],
  membership:S('成员覆盖中国、美国、欧洲、日本、韩国、东盟等 10 个国家和地区','Members across 10 countries and regions including China, the US, Europe, Japan, Korea and ASEAN'),
};

/* ---------- 口径说明 ---------- */
const CALIBER = {
  types:S('场景类型 = 行业 × 任务族的组合，是目录与知识沉淀的单位。','A scene type is an industry × task combination: the unit of catalogue and knowledge.'),
  units:S('场景单元 = 同一物理边界、同一用户单位、由一套机器人系统承担的一组可验收任务。','A scene unit is one physical boundary, one user organisation, and one robot system with an acceptance set.'),
  tasks:S('任务实例 = 单元内的具体工步，是二次开发与验收指标的最小单位。','A task instance is a step inside the unit: the smallest unit for development and metrics.'),
  unitTarget:S('每年遴选 1,000 个场景单元；对外表述为"1,000 个真实场景单元，凝练 200 类以上高价值应用场景"。','1,000 scene units selected each year, described publicly as "1,000 real units distilling 200+ high-value scene types".'),
};

/* ---------- 汇总 ---------- */
let totalTypes = 0;
Object.values(BANDS).forEach(b => b.band.forEach(x => totalTypes += x.n));

return { INDUSTRIES, TASKS, BANDS, FORMS, CARDS, MECH, RHYTHM, ECO, CALIBER, totalTypes };
})();
