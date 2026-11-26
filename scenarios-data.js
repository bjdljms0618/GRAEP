/* 应用场景导航数据：一个 scene 是一个物理现场，applications 是现场内的机器人任务。
 * status=live 仅表示本站已有可浏览的交互样例，不表示项目已经完成实地验证。 */
window.WRCO_SCENARIOS = [
  {
    id:'hotel', sector:'service', status:'live', icon:'hotel',
    name:{zh:'酒店',en:'Hotel'}, en:'HOTEL & HOSPITALITY',
    intro:{zh:'从大堂到客房、从外卖交接到洗衣做房，机器人要跨越楼层、系统和服务流程。',en:'From lobby to guest room, food hand-off to laundry, robots cross floors, systems and service workflows.'},
    applications:[
      {zh:'客房配送与外卖交接',en:'Room and food delivery'},
      {zh:'洗衣取送与折叠',en:'Laundry pickup, return and folding'},
      {zh:'客房做房与卫浴清洁',en:'Room turnover and bathroom cleaning'},
      {zh:'设施巡检与夜间安防',en:'Facility inspection and night patrol'},
    ],
    challenge:{zh:'电梯、房门、客需系统和住客交接构成完整服务闭环。',en:'Elevators, room doors, guest systems and hand-off form the service loop.'},
    href:'hotel-robots-site/index.html'
  },
  {
    id:'factory', sector:'industry', status:'live', icon:'factory',
    name:{zh:'工厂',en:'Factory'}, en:'MANUFACTURING',
    intro:{zh:'机器人进入生产节拍，连接来料、工位、质检和线边物流，处理柔性换线。',en:'Robots join production cycles across incoming materials, workcells, inspection and line-side logistics.'},
    applications:[
      {zh:'上下料与工位搬运',en:'Machine tending and handling'},
      {zh:'装配、拧紧与焊接',en:'Assembly, fastening and welding'},
      {zh:'产品视觉质检与返修',en:'Product visual inspection and rework'},
      {zh:'厂区设备与产线安全巡检',en:'Campus equipment and line safety inspection'},
      {zh:'线边配送与柔性换线',en:'Line-side supply and changeover'},
    ],
    challenge:{zh:'节拍、精度、安全围栏与 MES 数据需要一起验收。',en:'Cycle time, precision, safety and MES data must be validated together.'},
    href:'factory-robots-site/index.html'
  },
  {
    id:'warehouse', sector:'industry', status:'live', icon:'warehouse',
    name:{zh:'仓储与物流中心',en:'Warehouse & Logistics'}, en:'WAREHOUSING',
    intro:{zh:'从入库、存取、拣选到出库，关注多机调度与人工协作。',en:'From receiving and storage to picking and dispatch, the focus is fleet coordination and human collaboration.'},
    applications:[
      {zh:'托盘搬运与无人叉车',en:'Pallet transport and forklifts'},
      {zh:'货到人拣选与拆码垛',en:'Goods-to-person picking and depalletising'},
      {zh:'异形件分拣与包装',en:'Irregular-item sorting and packing'},
      {zh:'月台转运与库存盘点',en:'Dock transfer and inventory checks'},
      {zh:'货架、消防通道与设备巡检',en:'Rack, exit and equipment inspection'},
    ],
    challenge:{zh:'SKU 变化、峰值吞吐和人与车混行决定系统可用性。',en:'SKU variation, peak throughput and shared aisles determine reliability.'}, href:'scene-pages/warehouse.html'
  },
  {
    id:'hospital', sector:'care', status:'live', icon:'hospital',
    name:{zh:'医院',en:'Hospital'}, en:'HEALTHCARE',
    intro:{zh:'串联药房、病区、检验科和手术室，流程追溯比单点动作更重要。',en:'Connect pharmacy, wards, labs and operating rooms; traceability matters as much as motion.'},
    applications:[
      {zh:'药品与标本配送',en:'Medication and sample delivery'},
      {zh:'院内清洁与消杀',en:'Hospital cleaning and disinfection'},
      {zh:'手术导航与辅助操作',en:'Surgical navigation and assistance'},
      {zh:'康复训练与患者转运',en:'Rehabilitation and patient transfer'},
      {zh:'院内设施与公区巡检',en:'Facility and public-area inspection'},
    ],
    challenge:{zh:'人机权限、交接核对和临床安全边界必须明确。',en:'Permissions, verified hand-offs and clinical safety boundaries are essential.'}, href:'scene-pages/hospital.html'
  },
  {
    id:'eldercare', sector:'care', status:'live', icon:'eldercare',
    name:{zh:'养老机构',en:'Senior Care'}, en:'ELDER CARE',
    intro:{zh:'围绕照护人员与长者的日常活动，强调安全、舒适和尊严。',en:'Support daily routines for residents and carers with safety, comfort and dignity.'},
    applications:[
      {zh:'移位与助浴',en:'Transfer and bathing'},
      {zh:'送餐送药与物资配送',en:'Meal, medication and supply delivery'},
      {zh:'康复陪练与活动辅助',en:'Rehabilitation and activity support'},
      {zh:'夜间巡检与异常提醒',en:'Night inspection and alerts'},
    ],
    challenge:{zh:'人在环的护理交接和个体差异是任务设计前提。',en:'Carer hand-off and individual needs must shape the workflow.'}, href:'scene-pages/eldercare.html'
  },
  {
    id:'farm', sector:'field', status:'live', icon:'farm',
    name:{zh:'农场与温室',en:'Farm & Greenhouse'}, en:'AGRICULTURE',
    intro:{zh:'在变化的光照、作物形态与地面条件下完成重复劳动。',en:'Perform repetitive work amid changing light, crops and terrain.'},
    applications:[
      {zh:'果蔬识别与采摘',en:'Crop recognition and harvesting'},
      {zh:'植保喷洒与精准作业',en:'Crop protection and precision treatment'},
      {zh:'播种、除草与田间运输',en:'Seeding, weeding and field transport'},
      {zh:'作物长势与灌溉设施巡检',en:'Crop and irrigation inspection'},
    ],
    challenge:{zh:'损伤率、单件作业成本与季节性决定价值。',en:'Damage rates, per-item cost and seasonality drive value.'}, href:'scene-pages/farm.html'
  },
  {
    id:'construction', sector:'field', status:'live', icon:'construction',
    name:{zh:'工地',en:'Construction Site'}, en:'CONSTRUCTION',
    intro:{zh:'把设计数据带进动态工地，处理危险、高强度与高精度工序。',en:'Bring design data into a changing site for hazardous, strenuous and precise work.'},
    applications:[
      {zh:'测量放线与质量检测',en:'Surveying and quality inspection'},
      {zh:'材料搬运与垂直运输',en:'Material and vertical transport'},
      {zh:'钢筋、喷涂与表面作业',en:'Rebar, spraying and surface work'},
      {zh:'高处与狭小空间巡检',en:'Elevated and confined-space inspection'},
    ],
    challenge:{zh:'现场持续变化，设备必须与施工组织和安全规程协同。',en:'Constant site change demands coordination with crews and safety rules.'}, href:'scene-pages/construction.html'
  },
  {
    id:'energy', sector:'field', status:'live', icon:'energy',
    name:{zh:'能源设施',en:'Energy Facility'}, en:'ENERGY & UTILITIES',
    intro:{zh:'面向电站、风场与光伏场，重点是远程巡检和高风险维护。',en:'For plants, wind farms and solar arrays, focus on remote inspection and hazardous maintenance.'},
    applications:[
      {zh:'电站设备巡检与热异常识别',en:'Plant equipment inspection and thermal anomaly detection'},
      {zh:'光伏板清洗',en:'Solar-panel cleaning'},
      {zh:'风机与高压设施检修辅助',en:'Wind and high-voltage maintenance support'},
      {zh:'应急响应与远程操作',en:'Emergency response and teleoperation'},
    ],
    challenge:{zh:'环境可靠性、停机窗口和人工接管机制需要同时设计。',en:'Reliability, outage windows and human takeover need joint design.'}, href:'scene-pages/energy.html'
  },
  {
    id:'city', sector:'public', status:'live', icon:'city',
    name:{zh:'城市公共空间',en:'Urban Public Space'}, en:'PUBLIC SPACE',
    intro:{zh:'在街道、园区和地下管廊中长期运行，与公众共享空间。',en:'Operate over long periods in streets, campuses and utility tunnels alongside the public.'},
    applications:[
      {zh:'道路与公园清洁',en:'Street and park cleaning'},
      {zh:'管廊、桥梁与园区设施巡检',en:'Tunnel, bridge and campus inspection'},
      {zh:'园区配送与引导',en:'Campus delivery and guidance'},
      {zh:'安防巡逻与应急处置',en:'Security patrol and emergency response'},
    ],
    challenge:{zh:'开放空间的天气、人流、通信和运营责任影响连续运行。',en:'Weather, crowds, connectivity and operating responsibility affect continuity.'}, href:'scene-pages/city.html'
  },
  {
    id:'retail', sector:'service', status:'live', icon:'retail',
    name:{zh:'商场与零售',en:'Retail & Mall'}, en:'RETAIL',
    intro:{zh:'把商品、门店、顾客和后场补货连接成可运营的服务流程。',en:'Connect merchandise, stores, customers and backroom restocking in one service workflow.'},
    applications:[
      {zh:'导购与多语种问询',en:'Guidance and multilingual assistance'},
      {zh:'店内补货与货架盘点',en:'Restocking and shelf inventory'},
      {zh:'餐饮送餐与回收',en:'Food service and collection'},
      {zh:'商场清洁',en:'Mall cleaning'},
      {zh:'夜间设施巡检',en:'Night facility inspection'},
    ],
    challenge:{zh:'顾客体验、营业时段和商户系统决定部署方式。',en:'Customer experience, trading hours and merchant systems shape deployment.'}, href:'scene-pages/retail.html'
  },
  {
    id:'education', sector:'public', status:'live', icon:'education',
    name:{zh:'校园与实训基地',en:'Campus & Training Site'}, en:'EDUCATION',
    intro:{zh:'让机器人在教学、科研和日常服务中承担可观察、可复现的任务。',en:'Give robots observable, repeatable tasks in teaching, research and campus services.'},
    applications:[
      {zh:'产线实训与技能考核',en:'Production training and skills assessment'},
      {zh:'实验室物流与样品管理',en:'Lab logistics and sample handling'},
      {zh:'校园配送与接待',en:'Campus delivery and reception'},
      {zh:'校园设施巡检与科研数据采集',en:'Campus inspection and research data collection'},
    ],
    challenge:{zh:'教学任务、真实作业和学生安全需要分层管理。',en:'Learning tasks, real operations and student safety need separate controls.'}, href:'scene-pages/education.html'
  },
  {
    id:'home', sector:'service', status:'live', icon:'home',
    name:{zh:'家庭',en:'Home'}, en:'HOME',
    intro:{zh:'从单项家务走向连续日常协助，考验低成本与跨家庭泛化。',en:'From single chores to daily assistance, testing affordability and transfer across homes.'},
    applications:[
      {zh:'地面与卫浴清洁',en:'Floor and bathroom cleaning'},
      {zh:'衣物整理与叠放',en:'Laundry handling and folding'},
      {zh:'物品取放与收纳',en:'Fetching and tidying'},
      {zh:'居家照护辅助',en:'In-home care assistance'},
      {zh:'居家安全与设备巡检',en:'Home safety and equipment inspection'},
    ],
    challenge:{zh:'户型、物品和家庭习惯各不相同，隐私与安全更敏感。',en:'Layouts, objects and habits vary; privacy and safety matter more.'}, href:'scene-pages/home.html'
  },
  {id:'restaurant',sector:'service',status:'live',icon:'retail',name:{zh:'餐厅',en:'Restaurant'},en:'RESTAURANT',intro:{zh:'从后厨到桌边，处理送餐、回收、清洁与高峰期协作。',en:'From kitchen to table: serving, collection, cleaning and peak-hour teamwork.'},applications:[{zh:'后厨到桌边送餐',en:'Kitchen-to-table serving'},{zh:'餐具回收与传送',en:'Dish collection and transport'},{zh:'地面清洁',en:'Floor cleaning'},{zh:'闭店设施巡检',en:'Closing facility inspection'},{zh:'备餐与饮品制作辅助',en:'Food prep and beverage assistance'},{zh:'机械臂自主取餐与上菜（高配研发）',en:'Autonomous arm pickup and serving (R&D)'}],challenge:{zh:'拥挤通道、餐食稳定性与服务员交接决定体验。',en:'Crowded aisles, food stability and staff hand-off shape the experience.'},href:'scene-pages/restaurant.html'},
  {id:'airport',sector:'public',status:'live',icon:'city',name:{zh:'机场航站楼',en:'Airport Terminal'},en:'AVIATION',intro:{zh:'在航站楼与行李区开展引导、运输、清洁与设施巡检。',en:'Guide, transport, clean and inspect across terminal and baggage areas.'},applications:[{zh:'旅客引导与问询',en:'Passenger guidance and assistance'},{zh:'行李转运与交接',en:'Baggage transfer and hand-off'},{zh:'公区清洁与消杀',en:'Public-area cleaning and disinfection'},{zh:'航站楼设施巡检',en:'Terminal facility inspection'}],challenge:{zh:'高人流、安检边界和跨系统信息一致性是关键。',en:'Crowds, security boundaries and consistent system data are essential.'},href:'scene-pages/airport.html'},
  {id:'office',sector:'service',status:'live',icon:'city',name:{zh:'办公楼',en:'Office Building'},en:'OFFICE',intro:{zh:'覆盖前台、楼层、会议室及机电空间的配送和运维。',en:'Cover reception, floors, meeting rooms and plant spaces with delivery and upkeep.'},applications:[{zh:'快递与文件配送',en:'Parcel and document delivery'},{zh:'会议室服务与补给',en:'Meeting-room service and restocking'},{zh:'楼层清洁',en:'Floor cleaning'},{zh:'机电设施与夜间安全巡检',en:'Plant and night safety inspection'}],challenge:{zh:'门禁、电梯和多租户隐私边界需要共同设计。',en:'Access control, lifts and tenant privacy need joint design.'},href:'scene-pages/office.html'},
  {id:'datacenter',sector:'industry',status:'live',icon:'factory',name:{zh:'数据中心',en:'Data Center'},en:'DATA CENTER',intro:{zh:'在机房中持续检查机柜、温控、供配电与安防状态。',en:'Inspect racks, cooling, power and security in server rooms.'},applications:[{zh:'机柜热异常巡检',en:'Rack thermal inspection'},{zh:'表计与供配电巡检',en:'Power and meter inspection'},{zh:'备件配送',en:'Spare-part delivery'},{zh:'通道安防与环境监测',en:'Aisle security and environment monitoring'}],challenge:{zh:'不停机要求、通道狭窄与告警复核决定可用性。',en:'No-downtime requirements, narrow aisles and alert review determine utility.'},href:'scene-pages/datacenter.html'},
  {id:'port',sector:'industry',status:'live',icon:'warehouse',name:{zh:'港口与集装箱码头',en:'Port & Container Terminal'},en:'PORT',intro:{zh:'连接堆场、岸桥、闸口和设备运维。',en:'Connect yard, cranes, gates and maintenance.'},applications:[{zh:'堆场运输与交接',en:'Yard transport and hand-off'},{zh:'箱号识别与盘点',en:'Container identification and inventory'},{zh:'岸桥与轨道设备巡检',en:'Crane and rail equipment inspection'},{zh:'危险区域远程操作',en:'Hazard-zone teleoperation'}],challenge:{zh:'车辆混行、天气和吊装禁入区需要明确边界。',en:'Mixed traffic, weather and lifting exclusion zones need clear boundaries.'},href:'scene-pages/port.html'},
  {id:'mining',sector:'field',status:'live',icon:'construction',name:{zh:'矿山',en:'Mine'},en:'MINING',intro:{zh:'在露天和井下开展运输、测绘、巡检与应急任务。',en:'Transport, map, inspect and respond in surface and underground mines.'},applications:[{zh:'采区运输与装卸',en:'Haulage and loading'},{zh:'巷道测绘与环境巡检',en:'Tunnel mapping and environment inspection'},{zh:'设备热异常巡检',en:'Equipment thermal inspection'},{zh:'应急侦察与远程处置',en:'Emergency reconnaissance and remote response'}],challenge:{zh:'粉尘、通信盲区、坡度与危险气体影响连续作业。',en:'Dust, communication gaps, gradients and hazardous gases limit continuity.'},href:'scene-pages/mining.html'},
  {id:'water',sector:'field',status:'live',icon:'energy',name:{zh:'水厂与污水处理',en:'Water & Wastewater'},en:'WATER UTILITIES',intro:{zh:'围绕泵站、池体、管网和水质监测开展巡检与维护。',en:'Inspect and maintain pumps, tanks, pipelines and water quality.'},applications:[{zh:'泵站表计与泄漏巡检',en:'Pump meter and leak inspection'},{zh:'池体与管网检测',en:'Tank and pipeline inspection'},{zh:'取样与样本配送',en:'Sampling and sample delivery'},{zh:'清淤与远程维护',en:'Desilting and remote maintenance'}],challenge:{zh:'潮湿腐蚀、密闭空间与取样追溯是核心约束。',en:'Corrosion, confined spaces and sample traceability are core constraints.'},href:'scene-pages/water.html'},
  {id:'recycling',sector:'industry',status:'live',icon:'warehouse',name:{zh:'资源回收中心',en:'Recycling Center'},en:'RECYCLING',intro:{zh:'处理来料识别、分拣、打包、设备巡检与安全监控。',en:'Identify, sort and bale incoming materials while inspecting equipment and safety.'},applications:[{zh:'混合物料识别与分拣',en:'Mixed-material recognition and sorting'},{zh:'危险物识别与隔离',en:'Hazard identification and isolation'},{zh:'打包与搬运',en:'Baling and handling'},{zh:'输送线设备与消防巡检',en:'Conveyor and fire-safety inspection'}],challenge:{zh:'来料变化、污染物与消防风险决定系统边界。',en:'Variable inputs, contaminants and fire risk set system limits.'},href:'scene-pages/recycling.html'}
];
