/* Restaurant robot anatomy. Positions refer to each robot SVG's local coordinates. */
window.WRCO_RESTAURANT_COMPONENTS=(()=>{
const B=(zh,en)=>({zh,en});
const H=(zh,en,rzh,ren,szh,sen)=>({name:B(zh,en),role:B(rzh,ren),spec:B(szh,sen)});
const hardware={
 tray:H('防洒托盘','Spill-resistant tray','承载餐品并限制滑移','Carries dishes and limits movement','分层托盘；需按菜品与转弯加速度验证','Tiered trays; validate with actual dishes and turns'),
 load:H('重量与在位感知','Load and presence sensing','检测放入、取走和超载','Detects loading, pickup and overload','称重或格位传感；阈值按餐具标定','Load cells or shelf sensors, calibrated to tableware'),
 screen:H('桌号与状态屏','Table and status display','显示目的桌、任务与交接提示','Shows table, task and hand-off prompts','屏幕与状态灯配合','Display plus status lights'),
 lidar:H('激光雷达','LiDAR','定位建图与过道避障','Localization, mapping and aisle avoidance','视现场遮挡配置扫描高度','Scan height selected for actual occlusions'),
 depth:H('深度相机','Depth camera','识别桌边人与低矮障碍','Detects people and low obstacles','有效距离及盲区需现场实测','Range and blind spots require site tests'),
 chassis:H('移动底盘','Mobile chassis','沿走道行驶、减速与停靠','Drives, slows and docks in aisles','速度和转弯半径受通道宽度约束','Speed and turning radius constrained by aisle width'),
 battery:H('电池与电源管理','Battery and power management','为底盘、计算和执行器供电','Powers drive, compute and actuators','补电排班与任务负载相关','Charging schedule depends on task load'),
 compute:H('主控计算平台','Compute platform','运行定位、感知、任务与安全逻辑','Runs perception, navigation, tasks and safety','实时控制与业务系统分层','Real-time control separated from business systems'),
 bumper:H('触边与急停','Contact bumper and E-stop','接触保护与紧急停车','Contact protection and emergency stop','独立于业务任务的安全链路','Safety path independent of business tasks'),
 comm:H('通信模组','Connectivity','连接出餐、派单和管理系统','Connects kitchen, dispatch and management','失联时安全停车或完成受控任务','Safe stop or controlled completion on link loss'),
 arm:H('机械臂','Robot arm','伸向餐盘并完成取放','Reaches dishes for pick and place','工作空间须覆盖出餐台和桌边','Workspace must cover pass and table'),
 joint:H('关节驱动','Joint actuators','驱动手臂关节并反馈位置','Moves arm joints and reports position','按负载、伸展和重复定位选型','Sized for payload, reach and repeatability'),
 gripper:H('餐盘夹爪','Dish gripper','夹取餐盘边缘或专用托具','Grips plate rim or a dedicated carrier','接触面可清洁，兼容餐盘尺寸','Cleanable contact surfaces; plate-size compatibility'),
 force:H('力觉传感','Force sensing','限制抓取与桌边接触力','Limits grasping and table contact force','夹爪或腕部反馈并设安全阈值','Gripper or wrist feedback with safety limits'),
 wristcam:H('腕部视觉','Wrist camera','看清盘缘与桌面空位','Observes plate edge and free table space','近距离视角需避免手臂遮挡','Near-field view must avoid arm occlusion'),
 bay:H('封闭回收舱','Enclosed collection bay','隔离脏餐具并抑制洒漏','Contains used dishes and spills','可拆洗内衬与分层固定','Washable liner and separated shelves'),
 lock:H('舱门与门磁','Bay door and switch','确认关门后才允许行驶','Confirms door is closed before travel','开门、关门和锁止状态反馈','Open, closed and locked state feedback'),
 brush:H('滚刷与边刷','Main and edge brushes','搅动桌边与走道污渍','Agitates dirt along tables and aisles','可拆洗耗材；适配地面材质','Serviceable brushes matched to flooring'),
 suction:H('吸水扒与抽吸','Squeegee and suction','回收污水，降低地面残留','Recovers dirty water and reduces residue','吸水效果须在餐饮油污上验证','Test recovery on restaurant grease'),
 tanks:H('清污水箱','Clean and waste tanks','供水并隔离污水','Supplies clean water and holds waste','液位、满箱和缺水检测','Level, full-tank and low-water detection'),
 staincam:H('地面识别相机','Floor-view camera','识别污渍与遗留餐巾','Detects stains and dropped napkins','油污、反光地面需单独验证','Grease and reflective floors need validation'),
 dock:H('补给接口','Service and charging port','补水、排污与按需补电','Refills, drains and charges when needed','与补给站位置和接头匹配','Matched to station position and connectors'),
 ptz:H('云台可见光相机','Pan-tilt RGB camera','拍摄通道、设备与异常证据','Records aisles, assets and evidence','按摄像权限设置视角与留存','Viewing angle and retention follow permissions'),
 thermal:H('热成像相机','Thermal camera','观察设备热异常','Observes equipment heat anomalies','需建立正常温度基线','Requires a normal thermal baseline'),
 env:H('环境传感器','Environmental sensors','辅助识别温湿度和漏水线索','Helps flag temperature, humidity and leaks','传感器告警仍需人工复核','Sensor alerts still need human review'),
 mast:H('传感器云台','Sensor mast','将相机抬到设备观察高度','Positions cameras for equipment inspection','高度与视角适配设备遮挡','Height and angle matched to obstructions'),
 mount:H('固定底座与围护','Fixed mount and guard','将机械臂固定在备餐工位','Anchors the arm in the prep workcell','锚固、急停和作业边界统一设计','Anchoring, E-stop and work envelope designed together'),
 dispenser:H('定量出饮设备','Metered dispenser','按配方出饮到定位杯具','Dispenses into a positioned cup','剂量、温度与清洁流程需校准','Dose, temperature and cleaning need calibration'),
 cupgrip:H('食品接触夹爪','Food-contact gripper','抓取杯具与封口件','Handles cups and lids','接触件易拆洗并验证材料','Removable, washable contact parts'),
 cam:H('工位视觉相机','Workcell camera','定位杯口、封口件与异物','Locates cup rim, lid and foreign objects','固定视角、光照和遮挡要标定','Calibrate fixed view, lighting and occlusion'),
 interlock:H('安全互锁与急停','Interlock and E-stop','人员进入危险区时停止机械臂','Stops arm when staff enter hazardous area','防护门或区域检测与控制器联动','Guard or area sensing linked to controller')
};
const W=(zh,en,dzh,den)=>({name:B(zh,en),desc:B(dzh,den)});
const software={
 dispatch:W('任务调度','Task dispatch','接收订单、选择可用机器人并排队。','Queues orders and assigns available robots.'),
 integration:W('出餐系统对接','Kitchen integration','把出餐完成与桌号信息变成取餐任务。','Converts ready dishes and table numbers into pickup tasks.'),
 localization:W('定位与地图','Localization and mapping','在厨房门洞及相似走道保持定位。','Maintains localization through doorways and similar aisles.'),
 navigation:W('路径规划','Route planning','沿可通行走道规划路线并限制速度。','Routes through walkable aisles and limits speed.'),
 avoidance:W('动态避障','Dynamic obstacle avoidance','识别客人、员工和椅子，减速或让行。','Slows or yields to guests, staff and chairs.'),
 handoff:W('交接确认','Hand-off confirmation','记录餐盘放入、桌号与取走事件。','Records loading, table match and pickup.'),
 grasp:W('视觉抓取规划','Visual grasp planning','估计餐盘位姿和可抓边缘，规划取放轨迹。','Estimates dish pose and safe edges for pick and place.'),
 force:W('安全力控','Safe force control','在抓取与接触桌面时限制力和速度。','Limits force and speed during grasping and table contact.'),
 table:W('桌面空位识别','Free table area detection','识别餐具、客人手部与可安全落盘区域。','Finds dishes, hands and safe placement area.'),
 load:W('舱体载荷监测','Bay load monitoring','判断回收舱是否关好、超重或洒漏。','Checks bay closure, overload and spills.'),
 traffic:W('会车调度','Traffic coordination','在共用走道安排让行与错峰。','Schedules yielding in shared aisles.'),
 coverage:W('清洁覆盖规划','Cleaning coverage planning','生成桌边和主走道的覆盖轨迹。','Plans coverage near tables and in aisles.'),
 stain:W('污渍识别','Stain detection','标记油污、餐巾和需要人工复核的点。','Flags grease, napkins and points for human review.'),
 cleaning:W('清洁剂与液位管理','Fluid management','按地面和污渍调整出水，监控清污水箱。','Adjusts water output and monitors both tanks.'),
 patrol:W('巡检路线管理','Inspection routing','按许可点位巡查并留存时间位置。','Visits permitted checkpoints with time and location logs.'),
 anomaly:W('异常识别','Anomaly detection','比对设备与通道状态并保留证据。','Compares asset and aisle state and retains evidence.'),
 ticket:W('告警工单与人工复核','Alert review and tickets','把异常提交值班经理判断处置。','Sends evidence to a duty manager for a decision.'),
 recipe:W('配方与订单管理','Recipe and order management','校验订单、杯型与过敏原要求。','Checks orders, cup size and allergens.'),
 cup:W('杯具视觉定位','Cup visual localization','识别杯位、杯口和封口件位置。','Locates cup, rim and lid.'),
 dose:W('剂量与过程控制','Dose and process control','控制出饮量并监测过程状态。','Controls the dose and monitors dispensing.'),
 hygiene:W('清洁与换线流程','Cleaning and changeover','管理接触部位清洁与配方切换。','Manages contact cleaning and recipe changeover.'),
 safety:W('功能安全与人工接管','Safety and takeover','检测越界、异常力与急停，交由员工接管。','Detects boundary or force faults and hands over to staff.')
};
const form=(tagzh,tagen,hw,sw,steps)=>({tagline:B(tagzh,tagen),hw,sw,steps});
const forms={
 server:form('多层托盘，员工在出餐口装盘、桌边上菜','Tiered trays; staff load and serve',[
  ['screen',0,-96],['depth',-27,-82],['tray',36,-64],['load',-33,-43],['lidar',-29,-24],['chassis',7,-8],['battery',-15,-5],['compute',20,-37],['bumper',37,-14],['comm',27,-100]
 ],['dispatch','integration','localization','navigation','avoidance','handoff','safety'],[
  {hw:['screen','comm','compute'],sw:['dispatch','integration']},{hw:['tray','load','screen'],sw:['handoff','integration']},{hw:['lidar','depth','chassis','bumper'],sw:['localization','navigation','avoidance']},{hw:['screen','load'],sw:['handoff']},{hw:['chassis','battery'],sw:['navigation','dispatch']}
 ]),
 serverArm:form('自主取餐与上菜的研发构型；餐桌接触安全待验证','R&D concept for autonomous pickup and serving; table safety to validate',[
  ['wristcam',65,-68],['gripper',75,-48],['force',60,-94],['arm',40,-76],['tray',-26,-57],['depth',-14,-99],['lidar',-30,-26],['chassis',8,-8],['compute',15,-43],['battery',-12,-5],['bumper',36,-17]
 ],['dispatch','integration','localization','navigation','avoidance','grasp','force','table','handoff','safety'],[
  {hw:['arm','gripper','force','compute'],sw:['dispatch','safety']},{hw:['wristcam','arm','gripper','force','tray'],sw:['grasp','force','integration']},{hw:['lidar','depth','chassis','tray'],sw:['localization','navigation','avoidance']},{hw:['wristcam','arm','gripper','force'],sw:['table','grasp','force','safety']},{hw:['chassis','battery'],sw:['handoff','navigation']}
 ]),
 collector:form('封闭舱分层回收，洁污分流','Enclosed shelves keep dirty dishes separated',[
  ['bay',8,-41],['lock',-22,-74],['load',35,-61],['screen',1,-88],['lidar',-35,-20],['chassis',8,-8],['battery',-17,-15],['compute',32,-31],['bumper',38,-14],['comm',30,-80]
 ],['dispatch','localization','navigation','avoidance','load','traffic','handoff','safety'],[
  {hw:['screen','comm'],sw:['dispatch']},{hw:['lock','lidar','chassis'],sw:['load','localization','navigation']},{hw:['bay','load','lock'],sw:['load','handoff']},{hw:['lidar','bumper'],sw:['traffic','avoidance']},{hw:['bay','lock'],sw:['handoff']},{hw:['bay','battery'],sw:['load','dispatch']}
 ]),
 cleaner:form('滚刷、吸水与清污水箱在闭店窗口协同','Brush, suction and tanks work after closing',[
  ['brush',-40,-8],['suction',35,-8],['tanks',0,-52],['staincam',40,-38],['lidar',-30,-63],['chassis',4,-12],['battery',-20,-35],['compute',20,-58],['bumper',55,-15],['dock',-55,-28]
 ],['dispatch','localization','coverage','avoidance','stain','cleaning','handoff','safety'],[
  {hw:['tanks','brush','suction'],sw:['dispatch','cleaning']},{hw:['brush','suction','lidar'],sw:['coverage','avoidance']},{hw:['staincam','brush','suction'],sw:['stain','cleaning']},{hw:['lidar','bumper','suction'],sw:['coverage','avoidance','safety']},{hw:['staincam'],sw:['stain','handoff']},{hw:['dock','tanks','battery'],sw:['cleaning','dispatch']}
 ]),
 patrol:form('可见光、热成像与环境传感；异常交人工复核','RGB, thermal and environment sensing; staff review alerts',[
  ['ptz',0,-100],['thermal',29,-82],['env',-31,-76],['mast',0,-70],['lidar',-31,-24],['compute',19,-44],['comm',28,-100],['chassis',5,-9],['battery',-17,-2],['bumper',39,-18]
 ],['dispatch','localization','navigation','avoidance','patrol','anomaly','ticket','handoff','safety'],[
  {hw:['comm','compute'],sw:['dispatch','patrol']},{hw:['ptz','lidar'],sw:['patrol','anomaly','navigation']},{hw:['thermal','ptz'],sw:['anomaly','patrol']},{hw:['env','ptz'],sw:['anomaly','patrol']},{hw:['comm','compute'],sw:['ticket','handoff']}
 ]),
 arm:form('锚定备餐台；仅关节与夹爪运动','Bolted to prep workcell; only joints and gripper move',[
  ['mount',-41,-4],['arm',-18,-67],['joint',18,-62],['cupgrip',56,-82],['force',40,-94],['cam',-31,-93],['dispenser',-44,-50],['interlock',43,-22],['compute',8,-31]
 ],['recipe','cup','grasp','dose','hygiene','handoff','safety'],[
  {hw:['cam','interlock','compute'],sw:['recipe','safety']},{hw:['arm','joint','cupgrip','cam'],sw:['cup','grasp']},{hw:['dispenser','cupgrip'],sw:['dose']},{hw:['arm','cupgrip','cam'],sw:['cup','safety']},{hw:['cupgrip','interlock'],sw:['handoff','safety']},{hw:['cupgrip','mount'],sw:['hygiene']}
 ])
};
return {hardware,software,forms};
})();
