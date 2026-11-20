/* WRCO 酒店场景数据 · Hotel scene data
 * 页面只读取这里的数据。补充供应商时，只需在 MODULES[*].suppliers 中添加：
 *   { name:{zh:'',en:''}, country:'', url:'', note:{zh:'',en:''} }
 * The page only reads this file. To add suppliers, append to MODULES[*].suppliers.
 */
window.WRCO_DATA = (function () {

/* ---------- 软件关键技术 Software ---------- */
const SOFTWARE = {
  slam:     { name:{zh:'定位与建图',en:'Localization & Mapping'}, desc:{zh:'激光与视觉融合的 SLAM，在相似的走廊、反光的大堂里也能知道自己在哪个楼层、哪个位置。',en:'Lidar-vision SLAM that keeps the robot localized across look-alike corridors, reflective lobbies and different floors.'} },
  nav:      { name:{zh:'路径规划',en:'Path Planning'}, desc:{zh:'全局路线加局部实时重规划，在人流、推车之间选择可通行路线。',en:'Global routing plus real-time local re-planning through people and carts.'} },
  avoid:    { name:{zh:'感知避障',en:'Obstacle Perception'}, desc:{zh:'融合激光、深度相机和超声波，识别行人、玻璃门、行李箱和低矮障碍并减速避让。',en:'Fuses lidar, depth camera and ultrasonic data to detect people, glass doors, luggage and low obstacles.'} },
  vision:   { name:{zh:'视觉识别',en:'Visual Recognition'}, desc:{zh:'目标检测与 OCR：读外卖单、识别衣物面料与污渍、检查床品与遗留物品。',en:'Detection and OCR: reading order labels, recognising fabrics and stains, checking bedding and left items.'} },
  grasp:    { name:{zh:'抓取规划',en:'Grasp Planning'}, desc:{zh:'根据物体位姿计算抓取点和手臂轨迹，力控确认抓稳后再移动。',en:'Computes grasp points and arm trajectories from object pose; force feedback confirms a stable grip.'} },
  press:    { name:{zh:'按键识别与操作',en:'Button Pressing'}, desc:{zh:'识别呼梯面板和楼层按钮，机械臂精确按压并确认指示灯亮起，无需改造电梯。',en:'Finds call panels and floor buttons, presses them precisely and checks the light, with no elevator retrofit.'} },
  deform:   { name:{zh:'柔性物体操作',en:'Deformable Object Manipulation'}, desc:{zh:'对布料形变建模，找到边角、展开、铺平和折叠；每一步都要重新观察并调整。',en:'Models cloth deformation to find corners, unfold, flatten and fold, re-observing after every move.'} },
  wbc:      { name:{zh:'双臂协同控制',en:'Bimanual Coordination'}, desc:{zh:'两只手臂与升降、底盘协同，完成铺床单、折衣服这类需要两只手的动作。',en:'Coordinates two arms with the lift and base for two-handed tasks like making beds and folding.'} },
  elev:     { name:{zh:'梯控 IoT',en:'Elevator IoT'}, desc:{zh:'机器人通过无线网络把呼梯、选层指令发给梯控盒，电梯回传楼层与门状态。',en:'The robot sends call and floor commands over the network to an elevator controller, which reports floor and door state back.'} },
  iot:      { name:{zh:'酒店系统对接',en:'Hotel System Integration'}, desc:{zh:'对接 PMS、客需、外卖与洗衣平台、门锁和洗衣机，订单自动变成机器人任务。',en:'Connects PMS, guest requests, delivery and laundry platforms, door locks and washers, so orders become robot tasks.'} },
  fleet:    { name:{zh:'多机调度',en:'Fleet Scheduling'}, desc:{zh:'云端按距离、电量、负载分配任务，统一管理梯口排队和充电排班。',en:'Cloud scheduler assigns tasks by distance, battery and load, and manages elevator queues and charging.'} },
  hri:      { name:{zh:'人机交互',en:'Human-Robot Interaction'}, desc:{zh:'触摸屏、语音和灯光提示；多语种识别与播报，取件码与房卡验证。',en:'Touchscreen, voice and light cues; multilingual speech; pickup code and key-card checks.'} },
  notify:   { name:{zh:'在线消息通知',en:'Online Notification'}, desc:{zh:'通过小程序、App 或短信给客人推送消息，可附照片，不用打电话。',en:'Pushes app, mini-program or SMS messages to guests, with photos, instead of calling.'} },
  call:     { name:{zh:'客房电话外呼',en:'Room Phone Calling'}, desc:{zh:'通过语音网关接入酒店电话系统，到门后自动拨打房间电话，无人接听按策略重拨。',en:'Calls the guest room via a voice gateway on the hotel phone system and retries if nobody answers.'} },
  face:     { name:{zh:'人员识别',en:'Person Recognition'}, desc:{zh:'检测和跟随人员；经授权识别会员；夜间识别异常徘徊。',en:'Detects and follows people, recognises members with consent, flags loitering at night.'} },
  anomaly:  { name:{zh:'异常检测',en:'Anomaly Detection'}, desc:{zh:'识别房门未关、通道堵塞、烟雾和温度异常，拍照告警并生成工单。',en:'Spots open doors, blocked exits, smoke and heat, then raises alerts and work orders.'} },
  coverage: { name:{zh:'覆盖式清扫规划',en:'Coverage Planning'}, desc:{zh:'按区域生成弓字形路线，沿墙边角清扫，避开人群高峰。',en:'Generates zig-zag coverage paths, edges along walls and avoids busy hours.'} },
  rfid:     { name:{zh:'RFID 追溯',en:'RFID Traceability'}, desc:{zh:'衣物、布草绑定 RFID 与房号，取、洗、送全程可查，不混件。',en:'Binds garments and linen to room numbers via RFID for end-to-end traceability.'} },
  safety:   { name:{zh:'安全防护',en:'Safety'}, desc:{zh:'限速、急停、力限制；紫外消杀检测到有人立即关灯。',en:'Speed limits, e-stop and force limits; UV lamps switch off when a person is detected.'} },
  autodock: { name:{zh:'自主回充',en:'Auto Docking'}, desc:{zh:'低电量或空闲时自动回到充电桩，清洁机器人同时自动加水排污。',en:'Returns to the charger when low or idle; cleaning robots also refill and drain automatically.'} },
};

/* ---------- 硬件关键模组 Hardware modules（参数为行业典型值，仅示意）---------- */
const M = (zh,en,rzh,ren,szh,sen)=>({name:{zh,en},role:{zh:rzh,en:ren},spec:{zh:szh,en:sen},suppliers:[]});
const MODULES = {
  lidar:      M('激光雷达','Lidar','建图、定位与远距避障','Mapping, localization, long-range avoidance','360° 扫描，测距约 0.1–25 m','360° scan, ~0.1–25 m range'),
  depthcam:   M('深度相机','Depth camera','识别障碍与物体三维位置','3D obstacles and object pose','RGB-D，深度约 0.2–5 m','RGB-D, ~0.2–5 m depth'),
  camera:     M('视觉相机','RGB camera','OCR、物体与人员识别','OCR, object and person recognition','1080p 以上，广角','1080p+, wide angle'),
  ultrasonic: M('超声波传感器','Ultrasonic sensors','近距离与玻璃障碍检测','Close-range and glass detection','约 0.02–2 m','~0.02–2 m'),
  cliff:      M('防跌落传感器','Cliff sensors','检测台阶与落差','Detects steps and drops','向下 ToF / 红外','Downward ToF / IR'),
  imu:        M('惯性测量单元','IMU','姿态与运动估计','Attitude and motion estimation','6 轴 / 9 轴','6- / 9-axis'),
  compute:    M('主控计算平台','Compute platform','运行定位、感知与 AI 模型','Runs localization, perception and AI models','嵌入式 AI 平台，数十至数百 TOPS','Embedded AI, tens to hundreds of TOPS'),
  chassis:    M('底盘与轮毂电机','Chassis & hub motors','移动与承重','Mobility and payload','差速驱动，约 0.5–1.2 m/s','Differential drive, ~0.5–1.2 m/s'),
  battery:    M('电池与 BMS','Battery & BMS','供电与电量管理','Power and battery management','锂电池，续航约 8–12 h','Li-ion, ~8–12 h runtime'),
  arm:        M('机械臂','Robot arm','抓取、放置、按键','Grasp, place, press','6–7 自由度，负载约 3–5 kg','6–7 DoF, ~3–5 kg payload'),
  joint:      M('关节模组','Joint actuators','驱动每个关节','Drives each joint','电机 + 减速器 + 编码器 + 驱动一体','Motor, reducer, encoder, driver in one'),
  gripper:    M('电动夹爪','Electric gripper','夹取袋子、工具与物品','Grips bags, tools and items','二指 / 三指','2- / 3-finger'),
  hand:       M('灵巧手','Dexterous hand','捏取布料边角等精细操作','Fine pinching such as cloth corners','多指，带触觉传感','Multi-finger with tactile sensing'),
  ft:         M('力/力矩传感器','Force/torque sensor','控制按压和拉扯的力度','Controls press and pull forces','六维','6-axis'),
  lift:       M('升降立柱','Lift column','调整操作高度','Adjusts working height','行程约 0.3–0.6 m','~0.3–0.6 m stroke'),
  cabinlock:  M('舱体电子锁','Cabin e-lock','货仓开关与防错拿','Opens/locks compartments','电磁锁 + 门磁检测','Solenoid lock + door sensor'),
  weigh:      M('称重传感器','Load cell','确认物品放入与取走','Confirms items placed or taken','分辨率约 10 g','~10 g resolution'),
  screen:     M('交互屏','Touchscreen','输入房号、取件码与展示信息','Room numbers, pickup codes, info','触摸屏 + 状态灯','Touchscreen + status lights'),
  mic:        M('麦克风阵列','Microphone array','远场拾音与声源定位','Far-field pickup and localization','环形多麦','Circular multi-mic'),
  speaker:    M('扬声器','Speaker','语音播报与提示音','Voice prompts and alerts','全频喇叭','Full-range'),
  comm:       M('通信模组','Connectivity','连接云端、电梯与酒店系统','Links cloud, elevators and hotel systems','Wi-Fi / 4G / 5G / LoRa','Wi-Fi / 4G / 5G / LoRa'),
  rfidr:      M('RFID 读写器','RFID reader','读取衣物与布草标签','Reads garment and linen tags','UHF','UHF'),
  thermal:    M('热成像相机','Thermal camera','温度异常与火情预警','Heat anomalies and fire warning','红外热成像','Infrared thermal'),
  uvlamp:     M('紫外灯模组','UV-C lamp','表面消杀','Surface disinfection','UVC 灯管','UV-C tubes'),
  mist:       M('雾化消毒模组','Disinfectant mister','空间消杀','Air and space disinfection','超声雾化 + 药液箱','Ultrasonic mist + tank'),
  brush:      M('清洁模组','Cleaning unit','吸尘、洗地、边角清扫','Vacuum, scrub, edge cleaning','滚刷 + 边刷 + 吸风 + 清/污水箱','Roller, side brush, suction, water tanks'),
  tray:       M('托盘与悬挂','Trays & suspension','平稳承载餐品','Keeps dishes stable','多层托盘 + 减震悬挂','Multi-tray + suspension'),
  estop:      M('急停与安全触边','E-stop & bumper','紧急停止与碰撞保护','Emergency stop and contact safety','急停按钮 + 触边','E-stop button + bumper strip'),
  elevbox:    M('梯控盒','Elevator controller','接入电梯按钮信号，执行呼梯与选层','Wires into elevator buttons to call and select floors','接入轿厢 / 厅外按钮信号','Connects to car / hall button signals'),
  phonegw:    M('语音网关','Voice gateway','让机器人拨打客房电话','Lets robots dial room phones','SIP，接入酒店交换机','SIP to hotel PBX'),
  washerctl:  M('洗衣机 IoT 控制器','Washer IoT controller','接收洗涤程序、投放洗涤剂','Receives programs, doses detergent','联网控制板','Networked control board'),
  shelfcam:   M('货架感应','Shelf sensing','识别格位有无外卖','Detects parcels in each slot','格位相机 / 重量感应','Slot camera / weight'),
  dockhw:     M('充电桩','Charging dock','自动对接充电','Automatic docking and charging','触点式 / 无线','Contact / wireless'),
};

/* ---------- 机器人形态 Robot forms（hs = 硬件在造型上的位置，局部坐标）---------- */
const ROBOTS = {
  cabin:   { name:{zh:'舱体配送机器人',en:'Cabin Delivery Robot'}, tagline:{zh:'无手臂，封闭货舱，依靠梯控与客房电话 IoT',en:'No arm, locked cabins, relies on elevator and phone IoT'},
    sw:['slam','nav','avoid','elev','call','hri','fleet','autodock'],
    hw:{lidar:[0,-9],depthcam:[0,-50],ultrasonic:[-24,-14],cliff:[18,-4],imu:[-8,-22],compute:[8,-22],chassis:[0,-2],battery:[-14,-30],cabinlock:[18,-38],weigh:[0,-30],screen:[0,-66],speaker:[-18,-58],comm:[20,-80],estop:[22,-60]} },
  arm1:    { name:{zh:'单臂移动操作机器人',en:'Single-arm Mobile Manipulator'}, tagline:{zh:'一只机械臂，可自己装货、按电梯、放到门口',en:'One arm: loads itself, presses elevator buttons, places at the door'},
    sw:['slam','nav','avoid','vision','grasp','press','call','hri','fleet'],
    hw:{lidar:[0,-9],depthcam:[0,-76],camera:[0,-90],ultrasonic:[-24,-14],compute:[-6,-24],chassis:[0,-2],battery:[-14,-34],arm:[30,-62],joint:[18,-58],gripper:[44,-34],ft:[38,-42],cabinlock:[-10,-44],screen:[-14,-56],comm:[-22,-66],estop:[22,-22]} },
  arm2:    { name:{zh:'双臂移动操作机器人',en:'Dual-arm Mobile Manipulator'}, tagline:{zh:'轮式人形，双臂 + 灵巧手：做床、上门取送并洗叠衣物',en:'Wheeled humanoid with two arms and hands: beds, laundry pickup, washing and folding'},
    sw:['slam','nav','avoid','vision','grasp','deform','wbc','press','rfid','notify','iot'],
    hw:{camera:[-6,-107],depthcam:[7,-107],lidar:[0,-12],compute:[0,-68],arm:[-36,-72],joint:[22,-84],hand:[34,-48],ft:[-30,-54],lift:[0,-38],chassis:[-12,-20],battery:[16,-20],mic:[0,-120],speaker:[12,-58],rfidr:[-12,-78],estop:[-22,-4]} },
  tray:    { name:{zh:'托盘送餐机器人',en:'Tray Serving Robot'}, tagline:{zh:'多层托盘，称重感知取餐',en:'Multi-tray, senses when dishes are taken'},
    sw:['slam','nav','avoid','hri','iot','fleet'],
    hw:{lidar:[0,-10],depthcam:[0,-76],tray:[22,-50],weigh:[-22,-32],screen:[0,-82],speaker:[-14,-78],chassis:[0,-3],battery:[12,-12],compute:[-6,-22]} },
  greeter: { name:{zh:'大屏迎宾机器人',en:'Greeter Robot'}, tagline:{zh:'大屏 + 语音，问候、带路、问询',en:'Big screen and voice: greets, guides, answers'},
    sw:['slam','nav','avoid','face','hri','iot','elev'],
    hw:{camera:[0,-90],depthcam:[0,-72],mic:[-12,-96],speaker:[14,-64],screen:[0,-48],lidar:[0,-10],chassis:[0,-3],compute:[-14,-26],battery:[14,-22]} },
  cleaner: { name:{zh:'商用清洁机器人',en:'Commercial Cleaning Robot'}, tagline:{zh:'扫、洗、吸一体，自动加水排污',en:'Sweep, scrub, vacuum; refills and drains itself'},
    sw:['slam','coverage','avoid','vision','autodock','fleet','elev'],
    hw:{lidar:[0,-42],depthcam:[28,-24],brush:[30,-6],ultrasonic:[-30,-20],cliff:[-20,-4],chassis:[0,-4],battery:[-10,-22],compute:[10,-22]} },
  patrol:  { name:{zh:'安防巡逻机器人',en:'Security Patrol Robot'}, tagline:{zh:'可见光 + 热成像，夜间巡检告警',en:'Visual and thermal cameras for night patrols'},
    sw:['slam','nav','anomaly','face','hri','elev','fleet'],
    hw:{camera:[0,-72],thermal:[10,-60],lidar:[0,-10],speaker:[-14,-30],comm:[0,-88],chassis:[0,-3],battery:[12,-22],compute:[-12,-20]} },
  disinf:  { name:{zh:'消杀机器人',en:'Disinfection Robot'}, tagline:{zh:'紫外 + 雾化，检测到人立即停止紫外',en:'UV and mist; UV stops when people approach'},
    sw:['slam','coverage','avoid','safety','elev','fleet'],
    hw:{uvlamp:[-16,-46],mist:[0,-82],depthcam:[0,-62],lidar:[0,-10],chassis:[0,-3],battery:[14,-22],compute:[-14,-18]} },
  heavy:   { name:{zh:'重载物流机器人',en:'Heavy-duty Logistics Robot'}, tagline:{zh:'大容量货舱，运行李、运布草',en:'Large cargo bay for luggage and linen'},
    sw:['slam','nav','avoid','elev','rfid','hri','fleet'],
    hw:{lidar:[0,-10],depthcam:[30,-56],cabinlock:[-24,-40],weigh:[0,-14],rfidr:[22,-34],screen:[30,-48],chassis:[0,-3],battery:[-12,-22],comm:[-30,-68]} },
};

/* ---------- 设施 Facilities ---------- */
const FACILITY_TYPES = {
  elevator:  { name:{zh:'梯控电梯',en:'IoT-controlled Elevator'}, desc:{zh:'电梯里加装梯控盒，接入按钮信号。机器人无线发出呼梯和选层指令，电梯回传楼层与开关门状态。机器人不用碰按钮。',en:'A controller wired into the elevator buttons receives wireless call and floor commands from robots and reports floor and door state. No button contact needed.'}, sw:['elev','fleet'], hw:['elevbox','comm'] },
  callbtn:   { name:{zh:'呼梯按钮面板',en:'Elevator Call Panel'}, desc:{zh:'原有按钮，不做改造。带手臂的机器人视觉定位按钮后直接按压。',en:'Unmodified buttons. Armed robots locate them visually and press them directly.'}, sw:['press','vision'], hw:[] },
  phone:     { name:{zh:'客房电话',en:'Room Phone'}, desc:{zh:'机器人通过语音网关接入酒店电话系统，到门后自动拨打房间电话通知客人。',en:'Robots reach room phones through a voice gateway on the hotel phone system.'}, sw:['call','iot'], hw:['phonegw'] },
  door:      { name:{zh:'智能门锁',en:'Smart Door Lock'}, desc:{zh:'门锁开放接口，做房机器人在授权后开门，全程留痕。',en:'Lock API lets housekeeping robots open doors with authorisation, fully logged.'}, sw:['iot'], hw:['comm'] },
  shelf:     { name:{zh:'外卖货架',en:'Delivery Shelf'}, desc:{zh:'骑手放下外卖即可离开；格位感应知道哪里有新外卖。',en:'Couriers drop off and leave; slot sensing knows where new orders are.'}, sw:['vision','iot'], hw:['shelfcam'] },
  washer:    { name:{zh:'物联网洗衣机',en:'IoT Washer'}, desc:{zh:'接收机器人下发的洗涤程序，自动投放洗涤剂，结束后通知机器人。',en:'Receives wash programs from robots, doses detergent and reports when done.'}, sw:['iot'], hw:['washerctl'] },
  dryer:     { name:{zh:'物联网烘干机',en:'IoT Dryer'}, desc:{zh:'与洗衣机同样联网，按面料自动选择烘干温度。',en:'Networked like the washer; picks drying temperature by fabric.'}, sw:['iot'], hw:['washerctl'] },
  pms:       { name:{zh:'前台 · 酒店系统',en:'Front Desk · Hotel PMS'}, desc:{zh:'PMS、客需系统与外卖、洗衣平台在这里汇总，订单自动转成机器人任务。',en:'PMS, guest requests and delivery/laundry platforms meet here and become robot tasks.'}, sw:['iot','fleet'], hw:['comm'] },
  dock:      { name:{zh:'充电区',en:'Charging Area'}, desc:{zh:'机器人空闲或低电量时自动回桩，调度系统安排夜间充电。',en:'Robots dock automatically when idle or low; the scheduler plans overnight charging.'}, sw:['autodock','fleet'], hw:['dockhw'] },
  linen:     { name:{zh:'布草间',en:'Linen Room'}, desc:{zh:'布草出入经过 RFID 通道，数量自动记账。',en:'Linen passes an RFID gate so counts are recorded automatically.'}, sw:['rfid'], hw:['rfidr'] },
};

/* ---------- 场景 Scenes ----------
 * a: 执行的机器人   go: 数字=走到该 x，'12F' 等=乘梯到该层   p: 动作 open/reach/press/fold/look/clean/spray
 * c: 携带物变化 {机器人:物品|null}   f: 高亮设施   n: 出场人物 {x,k} 或 {k,follow}
 * t: 标题  d: 说明  b: 气泡   sw/hw: 本步用到的软件技术与硬件模组 */
const S = (zh,en)=>({zh,en});
const SCENES = [
{ id:'delivery-low', group:'delivery', name:S('外卖配送 · 低配','Food Delivery · Basic'), short:S('低配','Basic'), maturity:'commercial',
  summary:S('骑手把外卖放进舱体机器人，机器人通过梯控 IoT 乘梯、通过客房电话 IoT 通知客人，客人自己开舱取餐。','The courier loads a cabin robot; it rides via elevator IoT, calls the room via phone IoT, and the guest opens the cabin.'),
  actors:{ d:{form:'cabin', floor:'1F', x:1030, shaft:'A', name:S('配送机器人 D1','Delivery robot D1')} },
  steps:[
  {a:'d',h:2200,sw:['iot','fleet'],hw:['comm'],f:'pms',t:S('订单进入','Order comes in'),d:S('客人在外卖平台下单，地址写酒店房号 1206。酒店系统收到订单，调度空闲的配送机器人到前台待命。','A guest orders food to room 1206. The hotel system receives it and sends an idle robot to the front desk.'),b:S('新订单 · 1206','New order · 1206')},
  {a:'d',go:[1110],sw:['slam','nav'],hw:['lidar','chassis'],t:S('到前台待命','Wait at the desk'),d:S('机器人离开充电位，行驶到前台旁的交接点。','The robot leaves its dock and moves to the hand-off spot by the desk.'),b:S('已到交接点','At hand-off spot')},
  {a:'d',h:2400,n:{x:1170,k:'courier'},sw:['hri'],hw:['screen'],t:S('骑手输入房号','Courier enters room'),d:S('骑手到店，在机器人屏幕上输入房号 1206 和手机尾号（也可由前台代为录入）。','The courier types room 1206 and the phone suffix on the robot screen (or the desk does it).'),b:S('请输入房号','Enter room number')},
  {a:'d',h:2600,p:'open',c:{d:'food'},n:{x:1170,k:'courier'},sw:['hri'],hw:['cabinlock','weigh'],t:S('开舱放入外卖','Load the cabin'),d:S('对应舱门自动打开，骑手放入外卖后关门。称重确认已放入，舱门上锁，骑手离开。','The cabin opens, the courier puts the food in and closes it. The load cell confirms, the door locks, the courier leaves.'),b:S('已放入 · 舱门上锁','Loaded · cabin locked')},
  {a:'d',go:[760],sw:['nav','avoid'],hw:['lidar','depthcam','ultrasonic'],n:{x:930,k:'guest'},t:S('穿过大堂去电梯','Cross the lobby'),d:S('大堂人多，机器人识别行人和行李箱，减速绕行到电梯厅。','The lobby is busy; the robot detects people and luggage and slows down to pass.'),b:S('礼让行人','Yielding to guests')},
  {a:'d',h:2600,f:'elev-A',sw:['elev'],hw:['comm','elevbox'],t:S('IoT 呼梯','Call the elevator via IoT'),d:S('机器人把呼梯请求无线发给电梯里的梯控盒，梯控盒模拟按键信号呼梯并预选 12 层。机器人不碰任何按钮。','The robot sends a call to the elevator controller, which triggers the button signal and pre-selects floor 12. No buttons touched.'),b:S('IoT 呼梯 → 12F','IoT call → 12F')},
  {a:'d',go:['12F'],f:'elev-A',sw:['elev','avoid'],hw:['depthcam','elevbox'],t:S('进梯乘梯','Ride the elevator'),d:S('门开后先判断轿厢空间，够才进入；与客人同乘时语音提示。到达后梯控盒回传楼层，机器人出梯。','On door open it checks the free space before entering and speaks to riders. The controller confirms floor 12 and it exits.'),b:S('乘梯中 · 12F','Riding · 12F')},
  {a:'d',go:[995],sw:['slam','nav'],hw:['lidar','imu'],t:S('走廊导航到 1206','Go to room 1206'),d:S('按地图上的房号点位导航到 1206 门口，停在不挡门的一侧。','Navigates to the 1206 waypoint and parks beside the door.'),b:S('已到 1206 门口','At room 1206')},
  {a:'d',h:2800,f:'phone-1206',sw:['call'],hw:['comm','phonegw'],t:S('IoT 拨打房间电话','Call the room via IoT'),d:S('通过酒店电话系统的语音网关自动拨打 1206，播报“您的外卖已到门口”。无人接听 1 分钟后重拨，3 次失败通知前台。','Dials room 1206 through the voice gateway: “Your food is at the door.” Retries after 1 minute; after 3 misses it alerts the desk.'),b:S('正在拨打 1206 房间电话','Calling room 1206')},
  {a:'d',h:2800,p:'open',c:{d:null},n:{x:1040,k:'guest'},sw:['hri'],hw:['screen','cabinlock','weigh'],t:S('客人开舱取餐','Guest opens the cabin'),d:S('客人开门，在屏幕上点击取餐（或输入手机尾号），舱门打开取出外卖；称重确认取走后关门。','The guest taps the screen (or enters the phone suffix), the cabin opens, the food is taken and the load cell confirms.'),b:S('取餐成功，祝您用餐愉快','Enjoy your meal')},
  {a:'d',go:['1F',1110],sw:['elev','nav','fleet'],hw:['elevbox','lidar'],t:S('返回前台','Return to the desk'),d:S('乘梯返回 1 楼，回到前台交接点等待下一单。','Rides back to 1F and waits at the desk for the next order.'),b:S('返回前台待命','Back at the desk')},
]},
{ id:'delivery-high', group:'delivery', name:S('外卖配送 · 高配','Food Delivery · Advanced'), short:S('高配','Advanced'), maturity:'pilot',
  summary:S('骑手把外卖放上货架即可离开。带手臂的机器人自己读单、装货、按电梯，最后把外卖放在房门口。','The courier drops food on a shelf and leaves. An armed robot reads the label, loads itself, presses the elevator and places the food at the door.'),
  actors:{ h:{form:'arm1', floor:'1F', x:980, shaft:'B', name:S('操作机器人 H1','Manipulator H1')} },
  steps:[
  {a:'h',h:2400,f:'shelf',n:{x:900,k:'courier'},sw:['iot'],hw:['shelfcam'],t:S('骑手放上货架','Courier uses the shelf'),d:S('骑手把外卖放到大堂外卖货架的空格位后直接离开，不用等机器人。货架感应到新外卖并通知机器人。','The courier drops the bag in a free slot and leaves. Shelf sensing notifies the robot.'),b:S('货架有新外卖','New parcel on shelf')},
  {a:'h',go:[945],p:'look',sw:['vision'],hw:['camera','compute'],t:S('视觉读取订单','Read the label'),d:S('头部相机扫描货架，OCR 识别外卖单上的房号和手机尾号，与在住客人信息核对。','The head camera reads the room number and phone suffix with OCR and checks them against in-house guests.'),b:S('识别：1208 · 尾号 3721','Read: 1208 · 3721')},
  {a:'h',h:2800,p:'reach',c:{h:'food'},f:'shelf',sw:['grasp','vision'],hw:['arm','gripper','ft','depthcam'],t:S('机械臂取件装舱','Pick and load'),d:S('深度相机估计袋子位置和提手姿态，规划抓取路径；夹爪抓住提手，力传感器确认重量后放入自身货舱。','Depth data gives the bag and handle pose; the gripper takes the handle, force sensing confirms the weight, and the bag goes into the cabin.'),b:S('抓取外卖袋','Grasping the bag')},
  {a:'h',go:[880],sw:['nav','avoid'],hw:['lidar','ultrasonic'],t:S('前往服务梯','Go to the elevator'),d:S('行驶到服务梯前，停在呼梯面板旁。','Drives to the service elevator and stops by the call panel.'),b:S('到达电梯厅','At the elevator')},
  {a:'h',h:2600,p:'press',f:'btn-B-1F',sw:['press','vision'],hw:['arm','gripper','camera','ft'],t:S('手臂按呼梯键','Press the call button'),d:S('视觉定位呼梯面板和上行按钮，机械臂伸出按下，并确认按钮灯亮起。电梯不需要任何改造。','Finds the up button, presses it and checks the light. The elevator needs no retrofit.'),b:S('按下 ▲','Pressing ▲')},
  {a:'h',go:['12F'],p:'press',sw:['press','vision','avoid'],hw:['arm','camera','depthcam'],t:S('进梯按楼层','Select the floor'),d:S('进入轿厢后识别楼层面板，机械臂按下 12；到达后识别楼层显示，确认是 12 层才出梯。','Inside, it reads the panel and presses 12; it checks the floor display before leaving.'),b:S('按下 12','Pressing 12')},
  {a:'h',go:[1185],sw:['slam','nav'],hw:['lidar'],t:S('导航到 1208','Go to room 1208'),d:S('沿走廊导航到 1208 门口。','Navigates down the corridor to room 1208.'),b:S('已到 1208 门口','At room 1208')},
  {a:'h',h:2800,p:'reach',c:{h:null},sw:['grasp','vision'],hw:['arm','gripper','depthcam'],t:S('放在房门口','Place at the door'),d:S('选择门边不挡路的位置，机械臂从货舱取出外卖，轻放在门口地面或挂钩上。','Picks a spot beside the door, takes the bag out and sets it down gently or hangs it on a hook.'),b:S('已放在门口','Placed at the door')},
  {a:'h',h:2600,f:'phone-1208',sw:['call','vision'],hw:['camera','comm','phonegw'],t:S('拍照并通知','Photo and notify'),d:S('拍照留证，并自动拨打房间电话通知客人取餐。','Takes a proof photo and calls the room phone.'),b:S('已拍照 · 正在拨打 1208','Photo saved · calling 1208')},
  {a:'h',go:['1F',980],p:'press',sw:['press','nav','fleet'],hw:['arm','lidar'],t:S('返回货架待命','Back to the shelf'),d:S('同样用手臂按键乘梯，回到大堂货架旁等待下一单。','Rides down the same way and waits by the shelf.'),b:S('返回大堂','Back to lobby')},
]},
{ id:'laundry', group:'room', name:S('洗衣全流程','Laundry Service'), maturity:'pilot',
  summary:S('客人在线预约并把衣物放在门口，洗衣房的双臂机器人自己乘梯上门取走，完成洗涤、烘干、折叠后送回门口，再在线通知客人。全程不打电话、不需要当面交接。','The guest books online and leaves the bag at the door. The laundry’s dual-arm robot rides up to collect it, washes, dries and folds, returns it to the door and messages the guest. No calls, no hand-over.'),
  actors:{ w:{form:'arm2', floor:'B1', x:140, shaft:'B', name:S('洗衣机器人 W1','Laundry robot W1')} },
  steps:[
  {a:'w',h:2800,f:'pms',n:{x:1045,k:'clothes',floor:'12F'},sw:['iot','fleet'],hw:['comm'],t:S('在线预约，衣物放门口','Book online, bag at the door'),d:S('客人在小程序或客房平板上预约洗衣（衬衫 2 件、裤子 1 件，快洗），把洗衣袋放在 1206 门口。订单直接派给洗衣房的双臂机器人。','The guest books laundry on the mini-app or tablet (2 shirts, 1 trousers, express) and leaves the bag outside 1206. The order goes straight to the laundry robot.'),b:S('新预约 · 1206 · 3 件','New booking · 1206 · 3 items')},
  {a:'w',go:[700],sw:['nav','avoid'],hw:['lidar','chassis'],t:S('接单出发','Accept and set off'),d:S('机器人接到预约，离开洗衣房走到服务梯前。','The robot accepts the job and drives to the service elevator.'),b:S('前往服务梯','To the service lift')},
  {a:'w',go:['12F'],p:'press',f:'btn-B-B1',sw:['press','vision'],hw:['arm','hand','camera'],t:S('自己乘梯上楼','Ride up on its own'),d:S('用手按下呼梯键，进入轿厢后识别楼层面板并按下 12，到达后确认楼层再出梯。','Presses the call button, reads the panel inside, presses 12 and checks the floor before exiting.'),b:S('按下 ▲ · 12F','Pressing ▲ · 12F')},
  {a:'w',go:[1005],h:2600,p:'look',n:{x:1045,k:'clothes',floor:'12F'},sw:['nav','vision','rfid'],hw:['camera','depthcam','rfidr'],t:S('识别门口衣物','Find the bag at the door'),d:S('导航到 1206 门口，视觉找到洗衣袋，读取袋上的 RFID，确认是这间房的预约。','Goes to 1206, finds the bag visually and reads its RFID tag to confirm the booking.'),b:S('找到 1206 洗衣袋','Found 1206 laundry bag')},
  {a:'w',h:2800,p:'reach',c:{w:'clothes'},n:{x:1045,k:'clothes',floor:'12F'},sw:['grasp','rfid'],hw:['hand','arm','depthcam','rfidr'],t:S('取走衣物','Pick up the bag'),d:S('双手提起洗衣袋，RFID 与房号、预约单绑定，拍照记录取件时间。','Lifts the bag with both hands, binds its RFID to the room and order, and logs a pickup photo.'),b:S('已取件 · RFID 绑定 1206','Picked up · RFID bound 1206')},
  {a:'w',go:['B1',140],p:'press',sw:['press','nav'],hw:['arm','hand','lidar'],t:S('带回洗衣房','Back to the laundry'),d:S('同样按键乘梯回到 B1，把衣物带到分拣台。','Rides back down the same way and takes the bag to the sorting table.'),b:S('返回 B1 分拣台','Back to sorting')},
  {a:'w',h:3000,p:'look',sw:['vision','deform'],hw:['camera','depthcam','hand'],t:S('分拣识别','Sort and inspect'),d:S('把衣物逐件摊开，识别面料、颜色、洗涤标签和污渍。按深浅色、可水洗或需干洗分类，污渍处标记预处理。','Spreads each item and reads fabric, colour, care label and stains, then sorts and flags stains for pre-treatment.'),b:S('棉 · 深色 · 领口污渍','Cotton · dark · collar stain')},
  {a:'w',go:[260],h:2800,p:'reach',c:{w:null},f:'washer',sw:['grasp','iot'],hw:['arm','hand','lift'],t:S('洗衣服','Wash'),d:S('双臂把衣物放入洗衣机并关门。洗衣机通过物联网接收洗涤程序，自动投放洗涤剂。','Both arms load the washer and close it. The washer receives the program and doses detergent.'),b:S('深色快洗 · 40°C','Dark express · 40°C')},
  {a:'w',go:[380],h:2800,p:'reach',c:{w:'clothes'},f:'dryer',sw:['grasp','iot'],hw:['arm','hand'],t:S('烘干衣服','Dry'),d:S('洗涤结束后取出湿衣物，转入烘干机，按面料选择低温烘干。','Moves the wet load to the dryer and chooses a low-heat cycle for the fabric.'),b:S('低温烘干 · 30 分钟','Low heat · 30 min')},
  {a:'w',h:2600,p:'look',sw:['vision'],hw:['camera'],t:S('收衣检查','Collect and check'),d:S('烘干后取出衣物，检查是否仍潮湿或有污渍残留；不合格的重新处理。','Takes the load out and checks for damp spots or remaining stains; failures go back.'),b:S('检查通过 · 3/3','Passed · 3/3')},
  {a:'w',go:[500],h:4200,p:'fold',c:{w:'folded'},sw:['deform','wbc','vision'],hw:['arm','hand','ft','depthcam'],t:S('叠衣服','Fold'),d:S('识别衣物类型，找到领口、袖口和衣角，双臂协作展开、铺平，再按酒店标准规格折叠。布料会变形，所以每折一下都要重新观察。','Identifies the garment, finds collar, cuffs and corners, then unfolds, flattens and folds to hotel standard, re-observing after every fold.'),b:S('衬衫折叠中 · 2/2','Folding shirts · 2/2')},
  {a:'w',go:[620],h:2600,p:'reach',sw:['rfid','grasp'],hw:['rfidr','hand'],t:S('复核装袋','Check and pack'),d:S('再次读取 RFID 核对房号和件数，装入送回袋。','Re-reads RFID to match room and count, then bags the items.'),b:S('核对 1206 · 3/3 件','Checked · 1206 · 3/3')},
  {a:'w',go:['12F',1005],p:'press',sw:['press','nav'],hw:['arm','hand','lidar'],t:S('送回客房门口','Back to the door'),d:S('按预约的送回时间出发，按键乘梯回到 1206 门口。','Leaves at the booked time and rides back to room 1206.'),b:S('送回 1206','Returning to 1206')},
  {a:'w',h:2800,p:'reach',c:{w:null},n:{x:1045,k:'folded',floor:'12F'},sw:['grasp','vision'],hw:['hand','arm','camera'],t:S('放在门口','Leave at the door'),d:S('把洗好的衣物放在门口（或挂在门把手上），拍照留证。','Places the clean laundry at the door (or on the handle) and takes a proof photo.'),b:S('已放在 1206 门口','Left at 1206')},
  {a:'w',go:[700],n:{x:1045,k:'folded',floor:'12F'},sw:['notify','iot'],hw:['comm'],t:S('在线通知客人','Message the guest'),d:S('通过小程序或短信给客人发消息：“您的衣物已送到门口，请取用”，附门口照片，费用计入房账。机器人同时离开，走向电梯。','Sends the guest an app or SMS message with the door photo: “Your laundry is at your door.” The charge posts to the folio while the robot heads to the elevator.'),b:S('已发送取衣通知','Pickup message sent')},
  {a:'w',go:['B1',140],p:'press',sw:['press','fleet'],hw:['arm'],t:S('回到工作岗位','Back to its post'),d:S('乘梯回到 B1 洗衣房，等待下一单。','Rides back to the B1 laundry and waits for the next job.'),b:S('回到洗衣房','Back at the laundry')},
]},
{ id:'housekeeping', group:'room', name:S('做房','Room Turnover'), maturity:'rnd',
  summary:S('退房后的整套做房：备布草、进房、检查遗留物、撤床品、铺床、卫浴、地面、补货、质检。双臂机器人与清洁机器人配合，最后由主管抽检。','Full turnover after checkout: linen, entry, lost-item check, strip, make bed, bathroom, floor, restock, inspection. A dual-arm robot works with a cleaning robot; a supervisor spot-checks.'),
  actors:{ k:{form:'arm2', floor:'8F', x:1480, name:S('做房机器人 K1','Housekeeping robot K1')}, v:{form:'cleaner', floor:'8F', x:1400, name:S('清洁机器人 V1','Cleaning robot V1')} },
  steps:[
  {a:'k',h:2200,f:'pms',sw:['iot','fleet'],hw:['comm'],t:S('同步房态','Sync room status'),d:S('PMS 推送 0806 已退房。系统按退房时间、当天预抵和 VIP 等级排出做房顺序，0806 排第一。','PMS reports 0806 checked out. Rooms are ranked by checkout time, arrivals and VIP level; 0806 goes first.'),b:S('0806 退房 · 优先','0806 checked out · first')},
  {a:'k',h:2600,p:'reach',c:{k:'linen'},f:'linen-8F',sw:['grasp','rfid'],hw:['arm','hand','lift'],t:S('布草间备货','Load linen'),d:S('在布草间取干净的床单、被套、枕套和一套洗护用品，RFID 通道自动记录领用数量。','Takes sheets, duvet cover, pillowcases and amenities; the RFID gate logs the count.'),b:S('床单 · 被套 · 枕套 ×2','Sheet · cover · pillowcases ×2')},
  {a:'k',go:[1070],h:2400,f:'door-0806',sw:['hri','iot'],hw:['speaker','comm'],t:S('敲门进房','Knock and enter'),d:S('按门铃并语音提示“客房服务”。30 秒无应答后，通过门锁接口授权开门。','Rings and announces housekeeping. After 30 s with no answer, the lock API opens the door.'),b:S('客房服务，正在进入','Housekeeping, entering')},
  {a:'k',go:[1010],h:2600,p:'look',sw:['vision'],hw:['camera','depthcam'],t:S('检查遗留物','Check for left items'),d:S('全屋拍照，识别遗留物品并登记，同步给前台失物招领。','Photographs the room, logs any left items and notifies lost-and-found.'),b:S('发现遗留：充电器 ×1','Found: 1 charger')},
  {a:'k',go:[960],h:2800,p:'reach',c:{k:'dirty'},sw:['vision','grasp','deform'],hw:['arm','hand','depthcam'],t:S('撤床品','Strip the bed'),d:S('依次撤下枕套、被套和床单，卷起后装入脏布草袋。','Removes pillowcases, duvet cover and sheet, rolls them and bags them.'),b:S('撤下床品','Stripping')},
  {a:'k',h:3600,p:'fold',sw:['deform','wbc'],hw:['arm','hand','ft','lift'],t:S('铺床单','Fit the sheet'),d:S('双臂抓住床单两角展开铺平，依次把四角压进床垫下。力控确保拉紧又不扯坏。','Two hands spread the sheet and tuck all four corners; force control keeps it taut without tearing.'),b:S('铺床单 · 压四角','Sheet · tucking corners')},
  {a:'k',h:3600,p:'fold',sw:['deform','wbc','vision'],hw:['arm','hand','depthcam'],t:S('套被套 · 摆枕头','Duvet and pillows'),d:S('找到被套开口与被芯四角，对齐后套好抚平，再按标准摆放枕头。','Aligns the cover with the duvet corners, smooths it and arranges pillows to standard.'),b:S('套被套 · 摆枕头','Duvet · pillows')},
  {a:'k',go:[920],h:3000,p:'reach',sw:['grasp','vision'],hw:['arm','gripper','camera'],t:S('卫浴清洁','Clean the bathroom'),d:S('更换毛巾、补充洗护，手握清洁工具刷洗台盆、马桶和淋浴区，再用视觉检查水渍和毛发。','Replaces towels and amenities, scrubs basin, toilet and shower, then checks for water marks and hair.'),b:S('台盆 · 马桶 · 淋浴区','Basin · toilet · shower')},
  {a:'v',go:[1080,905,1080,960],p:'clean',sw:['coverage','avoid','slam'],hw:['brush','lidar','cliff'],t:S('地面清洁','Clean the floor'),d:S('清洁机器人进房，按房间地图弓字形吸尘拖地，沿墙和床底清扫，避开地上的行李和电线。','The cleaning robot vacuums and mops in a zig-zag, edges along walls and under the bed, and avoids cables.'),b:S('吸尘拖地','Vacuum and mop')},
  {a:'k',go:[1040],h:2600,p:'reach',sw:['vision','iot'],hw:['arm','gripper','camera'],t:S('补充迷你吧','Restock minibar'),d:S('识别迷你吧缺少的饮品和零食并补齐，消费记录推送到房账。','Detects missing drinks and snacks, restocks and posts consumption to the folio.'),b:S('补：矿泉水 ×2 · 咖啡 ×2','Water ×2 · coffee ×2')},
  {a:'k',h:2800,p:'look',sw:['vision','iot'],hw:['camera','comm'],t:S('消毒与质检','Sanitise and inspect'),d:S('擦拭门把手、开关、遥控器等高频接触点；全屋拍照上传，房态改为“已清洁待查”，由主管抽检。','Wipes handles, switches and remotes; uploads photos and sets the room to “cleaned, awaiting check”.'),b:S('已上传 12 张质检照片','12 inspection photos sent')},
  {a:'k',go:[1480],h:2200,c:{k:null},f:'linen-8F',sw:['rfid','fleet'],hw:['rfidr'],t:S('离房回收','Leave and drop linen'),d:S('带出脏布草投入回收区，RFID 记录数量，调度派往下一间 0808。','Drops dirty linen at the room, RFID logs it, and the next room 0808 is assigned.'),b:S('下一间 · 0808','Next · 0808')},
  {a:'v',go:[1400],sw:['autodock','nav'],hw:['chassis'],t:S('清洁机器人回位','Cleaner returns'),d:S('清洁机器人回到工作间待命。','The cleaning robot returns to the service room.'),b:S('待命','Standing by')},
]},
{ id:'amenity', group:'delivery', name:S('客房送物','Amenity Delivery'), maturity:'commercial',
  summary:S('客人要牙具、矿泉水、毛巾时，员工装货，机器人送到门口，员工不用跑楼。','When a guest asks for toiletries or water, staff load the robot and it delivers to the door.'),
  actors:{ s:{form:'cabin', floor:'1F', x:1150, shaft:'A', name:S('配送机器人 D2','Delivery robot D2')} },
  steps:[
  {a:'s',h:2200,f:'pms',sw:['iot','hri'],hw:['comm'],t:S('客需下单','Guest request'),d:S('客人打电话或在电视、小程序下单，客需系统识别物品和房号。','The guest calls or orders on TV or mini-app; the system reads item and room.'),b:S('0802 · 牙具 · 水 ×2','0802 · toiletries · water ×2')},
  {a:'s',h:1800,sw:['fleet'],hw:['comm'],t:S('派单','Dispatch'),d:S('调度按距离、电量和负载把任务派给 D2。','The scheduler assigns D2 by distance, battery and load.'),b:S('已派单','Assigned')},
  {a:'s',h:2600,p:'open',c:{s:'box'},n:{x:1205,k:'staff'},sw:['hri'],hw:['cabinlock','weigh','screen'],t:S('员工装货','Staff load'),d:S('员工把物品放入货舱，在屏幕上确认，称重核对后锁仓。','Staff load the items and confirm; weight is checked and the cabin locks.'),b:S('装货完成 · 锁仓','Loaded · locked')},
  {a:'s',go:['8F'],f:'elev-A',sw:['elev','avoid'],hw:['elevbox','comm'],t:S('乘梯','Ride up'),d:S('梯控呼梯，到达 8 层。','Elevator IoT takes it to 8F.'),b:S('1F → 8F','1F → 8F')},
  {a:'s',go:[450],sw:['slam','nav'],hw:['lidar'],t:S('导航到 0802','Go to 0802'),d:S('沿走廊导航到 0802 门口。','Navigates to room 0802.'),b:S('已到 0802','At 0802')},
  {a:'s',h:2400,f:'phone-0802',sw:['call'],hw:['phonegw'],t:S('电话通知','Call the room'),d:S('自动拨打房间电话通知客人。','Calls the room phone.'),b:S('正在拨打 0802','Calling 0802')},
  {a:'s',h:2600,p:'open',c:{s:null},n:{x:500,k:'guest'},sw:['hri'],hw:['cabinlock','screen'],t:S('取物与评价','Pick up and rate'),d:S('客人开舱取物，可在屏幕上给这次服务打分。','The guest takes the items and can rate the service.'),b:S('请为本次服务评分','Please rate us')},
  {a:'s',go:['1F',1150],sw:['elev','fleet'],hw:['elevbox'],t:S('返回','Return'),d:S('乘梯回到 1 楼前台待命。','Rides back to the desk.'),b:S('返回前台','Back to desk')},
]},
{ id:'luggage', group:'delivery', name:S('行李运送','Luggage Delivery'), maturity:'pilot',
  summary:S('客人入住时房间还没准备好，行李先寄存在机器人里，房间就绪后机器人自动送上楼。','If the room is not ready, luggage goes into the robot and is delivered once the room is ready.'),
  actors:{ y:{form:'heavy', floor:'1F', x:1225, shaft:'B', name:S('行李机器人 Y1','Luggage robot Y1')} },
  steps:[
  {a:'y',h:2800,p:'open',c:{y:'luggage'},n:{x:1290,k:'guest'},sw:['hri','iot'],hw:['cabinlock','weigh','screen'],t:S('寄存行李','Store luggage'),d:S('客人把 2 件行李放入货舱，屏幕生成取件码，与房号 1210 绑定。','The guest loads 2 bags; a pickup code is bound to room 1210.'),b:S('行李 2 件 · 1210','2 bags · 1210')},
  {a:'y',h:2400,f:'pms',sw:['iot','fleet'],hw:['comm'],t:S('等待房间就绪','Wait for the room'),d:S('PMS 推送 1210 清洁完成，调度触发送行李任务。','PMS reports 1210 is clean; the delivery task starts.'),b:S('1210 已就绪 · 出发','1210 ready · going')},
  {a:'y',go:['12F'],f:'elev-B',sw:['elev','avoid'],hw:['elevbox','depthcam'],t:S('乘梯','Ride up'),d:S('体积较大，等待空梯后再进入。','It is large, so it waits for an empty car.'),b:S('等待空梯 · 12F','Waiting for empty car')},
  {a:'y',go:[1360],f:'phone-1210',sw:['nav','call'],hw:['lidar','phonegw'],t:S('送达并通知','Arrive and call'),d:S('到达 1210 门口，拨打房间电话。','Arrives at 1210 and calls the room.'),b:S('行李已到门口','Your luggage is here')},
  {a:'y',h:2600,p:'open',c:{y:null},n:{x:1410,k:'guest'},sw:['hri'],hw:['cabinlock','weigh'],t:S('取行李','Collect'),d:S('客人输入取件码开舱，称重确认行李已取走。','The guest enters the code; weight confirms pickup.'),b:S('请输入取件码','Enter pickup code')},
  {a:'y',go:['1F',1225],sw:['elev','fleet'],hw:['elevbox'],t:S('返回','Return'),d:S('返回大堂行李区待命。','Returns to the lobby luggage area.'),b:S('返回行李区','Back to luggage area')},
]},
{ id:'restaurant', group:'delivery', name:S('餐厅送餐','Restaurant Serving'), maturity:'commercial',
  summary:S('后厨出餐后放上托盘，机器人送到桌边，再把空餐具收回洗碗区。','Kitchen loads the trays, the robot serves the table and brings dishes back.'),
  actors:{ t:{form:'tray', floor:'1F', x:270, name:S('送餐机器人 T1','Serving robot T1')} },
  steps:[
  {a:'t',h:2200,sw:['iot'],hw:['screen'],t:S('下单出餐','Order ready'),d:S('服务员在点餐系统下单，后厨出餐。','A server places the order and the kitchen cooks it.'),b:S('3 号桌 · 2 份','Table 3 · 2 dishes')},
  {a:'t',h:2400,c:{t:'dish'},n:{x:210,k:'staff'},sw:['hri'],hw:['tray','weigh','screen'],t:S('上托盘','Load trays'),d:S('厨师把餐品放上托盘，在屏幕上选 3 号桌。','The cook loads the trays and selects table 3.'),b:S('已放餐 · 3 号桌','Loaded · table 3')},
  {a:'t',go:[560],sw:['nav','avoid'],hw:['lidar','depthcam','tray'],n:{x:430,k:'guest'},t:S('平稳送餐','Serve smoothly'),d:S('在桌椅间的窄通道穿行，平稳加减速，防止汤汁洒出。','Moves through narrow aisles with gentle acceleration so soup does not spill.'),b:S('平稳行驶','Smooth ride')},
  {a:'t',h:2600,c:{t:null},n:{x:615,k:'guest'},sw:['hri'],hw:['speaker','weigh'],t:S('到桌取餐','Guest takes dishes'),d:S('语音提醒取餐，托盘称重感知餐品被取走后自动离开。','Asks guests to take their dishes; weight sensing tells it when to leave.'),b:S('请取走您的餐品','Please take your dishes')},
  {a:'t',go:[380],h:2200,c:{t:'dish'},n:{x:420,k:'staff'},sw:['nav','hri'],hw:['tray'],t:S('回收餐具','Collect dishes'),d:S('到 1 号桌旁，服务员把空餐具放上托盘。','At table 1 a server loads the empty dishes.'),b:S('回收餐具','Collecting dishes')},
  {a:'t',go:[200],c:{t:null},sw:['nav'],hw:['lidar'],t:S('送到洗碗区','To the dish room'),d:S('把餐具送回后厨洗碗区。','Brings the dishes to the dish room.'),b:S('已送至洗碗区','At dish room')},
]},
{ id:'linen', group:'room', name:S('布草运输','Linen Logistics'), maturity:'pilot',
  summary:S('干净布草从 B1 布草仓送到各楼层工作间，回程收走脏布草送洗衣房，RFID 自动记数。','Clean linen goes up from B1 to floor service rooms; dirty linen comes back to the laundry, counted by RFID.'),
  actors:{ n:{form:'heavy', floor:'B1', x:980, shaft:'B', name:S('物流机器人 N1','Logistics robot N1')} },
  steps:[
  {a:'n',h:2200,sw:['iot','fleet'],hw:['comm'],t:S('补货需求','Restock request'),d:S('8 层工作间库存低于阈值，系统自动生成补货任务。','8F service room stock is below threshold; a restock task is created.'),b:S('8F 床单不足','8F low on sheets')},
  {a:'n',h:2600,p:'open',c:{n:'linen'},f:'linen-B1',n:{x:1040,k:'staff'},sw:['rfid'],hw:['rfidr','cabinlock'],t:S('装载干净布草','Load clean linen'),d:S('员工装车，RFID 一次性读取全部布草数量。','Staff load it; RFID counts everything in one read.'),b:S('床单 ×40 已登记','40 sheets logged')},
  {a:'n',go:['8F'],f:'elev-B',sw:['elev'],hw:['elevbox'],t:S('乘服务梯','Service elevator'),d:S('乘服务梯到 8 层，避开客梯高峰。','Uses the service elevator to avoid guest traffic.'),b:S('B1 → 8F','B1 → 8F')},
  {a:'n',go:[1475],h:2200,c:{n:null},f:'linen-8F',sw:['nav','rfid'],hw:['lidar','rfidr'],t:S('送达工作间','Deliver to service room'),d:S('卸下干净布草，工作间库存自动更新。','Unloads; the room’s inventory updates.'),b:S('已入库 8F','Stocked at 8F')},
  {a:'n',h:2400,p:'open',c:{n:'dirty'},sw:['rfid'],hw:['rfidr','weigh'],t:S('收脏布草','Collect dirty linen'),d:S('收走本层脏布草，RFID 记数并称重。','Takes dirty linen, counted by RFID and weighed.'),b:S('脏布草 ×36','36 dirty items')},
  {a:'n',go:['B1',680],c:{n:null},sw:['elev','nav'],hw:['elevbox','lidar'],t:S('送洗衣房','To the laundry'),d:S('回到 B1，把脏布草交给洗衣房。','Returns to B1 and hands over to the laundry.'),b:S('已交洗衣房','Handed to laundry')},
]},
{ id:'reception', group:'public', name:S('迎宾引导','Greeting & Guiding'), maturity:'commercial',
  summary:S('在大堂识别来宾、问候、引导自助入住，再把客人带到电梯。','Greets arrivals, guides self check-in and walks guests to the elevator.'),
  actors:{ g:{form:'greeter', floor:'1F', x:1400, name:S('迎宾机器人 G1','Greeter G1')} },
  steps:[
  {a:'g',h:2000,sw:['hri'],hw:['screen'],t:S('迎宾待命','Standby'),d:S('在正门内侧待命，屏幕播放酒店活动。','Waits inside the entrance showing hotel news.'),b:S('欢迎光临','Welcome')},
  {a:'g',h:2400,n:{x:1490,k:'guest'},sw:['face'],hw:['camera','depthcam'],t:S('识别来宾','Recognise the guest'),d:S('检测到客人进门；经授权的会员会被识别并调出预订。','Detects the arrival; members who opted in are recognised and their booking loaded.'),b:S('会员 · 已有预订','Member · booked')},
  {a:'g',go:[1440],h:2400,n:{x:1490,k:'guest'},sw:['hri'],hw:['mic','speaker','screen'],t:S('问候','Greet'),d:S('多语种问候，询问是否需要协助办理入住。','Greets in the guest’s language and offers check-in help.'),b:S('您好，我带您办理入住','Hello, let me help you check in')},
  {a:'g',go:[1120],n:{k:'guest',follow:'g'},sw:['nav','avoid','face'],hw:['lidar','depthcam'],t:S('引导至前台','Lead to the desk'),d:S('在前方带路，保持与客人的距离，人多时放慢速度。','Leads the way, keeps pace with the guest and slows in crowds.'),b:S('请跟我来','Follow me')},
  {a:'g',h:2800,f:'pms',n:{x:1060,k:'guest'},sw:['iot','face'],hw:['screen','camera'],t:S('自助入住','Self check-in'),d:S('客人在自助机刷证并人脸核验，入住信息写入 PMS，房卡自动制好。','ID scan and face check; PMS is updated and the key card is issued.'),b:S('核验通过 · 房卡 1208','Verified · key 1208')},
  {a:'g',go:[880],n:{k:'guest',follow:'g'},sw:['nav','hri'],hw:['lidar','speaker'],t:S('带路到电梯','Walk to the elevator'),d:S('带客人去电梯，沿途介绍早餐时间与餐厅位置。','Walks to the elevator and mentions breakfast hours.'),b:S('早餐 6:30–10:30 在一楼','Breakfast 6:30–10:30, 1F')},
  {a:'g',h:2600,f:'elev-A',n:{x:735,k:'guest'},sw:['elev','hri'],hw:['speaker'],t:S('呼梯送客','Call the elevator'),d:S('通过梯控为客人呼梯并预选 12 层，道别。','Calls the elevator for the guest, pre-selects 12F and says goodbye.'),b:S('已预选 12 层，入住愉快','12F selected, enjoy your stay')},
  {a:'g',go:[1400],sw:['nav'],hw:['lidar'],t:S('回位','Return'),d:S('回到正门待命。','Back to the entrance.'),b:S('继续迎宾','Back on duty')},
]},
{ id:'concierge', group:'public', name:S('礼宾问询','Concierge Q&A'), maturity:'commercial',
  summary:S('回答客人问题、推荐周边、叫车，并送客到门口。','Answers questions, recommends nearby places, books taxis and sees guests off.'),
  actors:{ q:{form:'greeter', floor:'1F', x:1320, name:S('礼宾机器人 Q1','Concierge Q1')} },
  steps:[
  {a:'q',h:2600,n:{x:1365,k:'guest'},sw:['hri'],hw:['mic'],t:S('客人提问','Guest asks'),d:S('麦克风阵列远场拾音，识别中、英、日、韩等语言。','The mic array picks up speech in several languages.'),b:S('附近有什么好吃的？','Anywhere good to eat?')},
  {a:'q',h:2600,n:{x:1365,k:'guest'},sw:['hri','iot'],hw:['screen','speaker'],t:S('推荐周边','Recommend'),d:S('结合时间、天气和客人偏好推荐餐厅，屏幕显示路线。','Recommends places by time, weather and preference, with a map.'),b:S('推荐 3 家 · 步行 10 分钟内','3 places within 10 min walk')},
  {a:'q',h:2400,n:{x:1365,k:'guest'},sw:['iot'],hw:['comm'],t:S('叫车','Book a taxi'),d:S('通过出行平台接口叫车，告知车牌和到达时间。','Books a ride and shows plate and ETA.'),b:S('已叫车 · 5 分钟到达','Taxi booked · 5 min')},
  {a:'q',go:[1460],n:{k:'guest',follow:'q'},sw:['nav','avoid'],hw:['lidar'],t:S('送客','See off'),d:S('陪客人走到门口，道别。','Walks the guest to the door.'),b:S('车在门口，再见','Your car is here')},
  {a:'q',go:[1320],sw:['nav'],hw:['lidar'],t:S('回位','Return'),d:S('回到问询位。','Back to post.'),b:S('待命','Standing by')},
]},
{ id:'lobby-clean', group:'public', name:S('大堂清洁','Lobby Cleaning'), maturity:'commercial',
  summary:S('清早和夜间清洁大堂，白天遇到客人主动避让，自动回站加水排污。','Cleans the lobby early and late, yields to guests, and refills and drains itself.'),
  actors:{ l:{form:'cleaner', floor:'1F', x:1260, shaft:'B', name:S('清洁机器人 C1','Cleaning robot C1')} },
  steps:[
  {a:'l',h:2000,sw:['fleet'],hw:['battery'],t:S('排班启动','Scheduled start'),d:S('06:00 按排班启动大堂清洁任务。','Starts the 06:00 lobby clean.'),b:S('06:00 大堂清洁','06:00 lobby clean')},
  {a:'l',go:[1500,1280,1500],p:'clean',sw:['coverage','slam'],hw:['brush','lidar'],t:S('弓字形清扫','Zig-zag coverage'),d:S('按地图把大堂分区，逐区弓字形洗地。','Divides the lobby into zones and scrubs each in zig-zag.'),b:S('洗地中','Scrubbing')},
  {a:'l',go:[1380],p:'clean',n:{x:1330,k:'guest'},sw:['avoid'],hw:['depthcam','ultrasonic'],t:S('避让客人','Yield to guests'),d:S('检测到客人走近，减速并绕开，必要时停下等待。','Slows, steers around guests, or waits.'),b:S('减速避让','Yielding')},
  {a:'l',go:[1285],p:'clean',sw:['coverage'],hw:['brush'],t:S('沿边清扫','Edge cleaning'),d:S('贴着墙边和前台底部清扫。','Edges along walls and the desk base.'),b:S('沿边清扫','Edging')},
  {a:'l',h:2400,p:'clean',sw:['vision'],hw:['depthcam','brush'],t:S('识别污渍','Spot a stain'),d:S('识别到咖啡渍，加大吸力和水量重复清洗。','Spots a coffee stain and re-scrubs with more water and suction.'),b:S('发现污渍 · 加强清洗','Stain · deep clean')},
  {a:'l',go:['B1',1260],f:'dock',sw:['autodock','elev'],hw:['elevbox','battery'],t:S('回站加水排污','Refill and charge'),d:S('乘服务梯回 B1 工作站，自动排污、加清水并充电。','Returns to the B1 station to drain, refill and charge.'),b:S('排污 · 加水 · 充电','Drain · refill · charge')},
]},
{ id:'disinfect', group:'public', name:S('公区消杀','Public Area Disinfection'), maturity:'commercial',
  summary:S('定时对大堂、电梯厅等公区做紫外和雾化消杀，有人靠近时立即关闭紫外灯。','Scheduled UV and mist disinfection of public areas; UV switches off when people approach.'),
  actors:{ u:{form:'disinf', floor:'B1', x:1460, shaft:'A', name:S('消杀机器人 U1','Disinfection robot U1')} },
  steps:[
  {a:'u',h:2000,sw:['fleet'],hw:['battery'],t:S('定时任务','Scheduled task'),d:S('14:00 启动公区消杀任务。','Starts the 14:00 disinfection run.'),b:S('14:00 公区消杀','14:00 run')},
  {a:'u',go:['1F',1300],f:'elev-A',sw:['elev','nav'],hw:['comm'],t:S('前往大堂','Go to the lobby'),d:S('乘梯到 1 楼大堂。','Rides up to the lobby.'),b:S('前往大堂','To lobby')},
  {a:'u',go:[1500],p:'spray',sw:['coverage','safety'],hw:['mist','uvlamp'],t:S('雾化消毒','Mist disinfection'),d:S('沿路线雾化消毒，覆盖沙发、扶手等区域。','Mists along a route covering sofas and rails.'),b:S('雾化消毒中','Misting')},
  {a:'u',h:2600,n:{x:1440,k:'guest'},sw:['avoid','safety'],hw:['depthcam'],t:S('有人靠近','Person nearby'),d:S('紫外线对人有害，检测到有人靠近立即关灯，等人离开再继续。','UV is harmful, so the lamp goes off when someone comes near and resumes later.'),b:S('检测到有人 · 紫外已关闭','Person detected · UV off')},
  {a:'u',go:[880],p:'spray',f:'btn-B-1F',sw:['coverage','safety'],hw:['uvlamp','mist'],t:S('电梯按钮消杀','Elevator buttons'),d:S('重点消杀电梯按钮和扶手等高频接触点。','Focuses on elevator buttons and rails.'),b:S('电梯按钮 · 扶手','Buttons · rails')},
  {a:'u',h:2000,sw:['iot'],hw:['comm'],t:S('上传记录','Log the run'),d:S('消杀路线、时长和区域自动上传，供卫生检查调阅。','Route, duration and areas are logged for inspections.'),b:S('消杀记录已上传','Log uploaded')},
]},
{ id:'patrol', group:'public', name:S('安防巡逻','Security Patrol'), maturity:'commercial',
  summary:S('夜间逐层巡逻，发现房门未关、异常人员、温度异常时拍照告警并推送保安。','Night patrols floor by floor; open doors, loitering and heat anomalies trigger alerts.'),
  actors:{ p:{form:'patrol', floor:'B1', x:1390, shaft:'B', name:S('巡逻机器人 P1','Patrol robot P1')} },
  steps:[
  {a:'p',h:2000,sw:['fleet'],hw:['battery'],t:S('定时启动','Scheduled start'),d:S('23:30 按排班启动夜间巡逻。','Starts the 23:30 night patrol.'),b:S('23:30 夜间巡逻','23:30 patrol')},
  {a:'p',go:['12F'],f:'elev-B',sw:['elev'],hw:['comm'],t:S('乘梯到 12F','Ride to 12F'),d:S('从顶层开始，逐层向下巡逻。','Starts at the top floor and works down.'),b:S('前往 12F','To 12F')},
  {a:'p',go:[450],sw:['slam','anomaly'],hw:['camera','comm'],t:S('走廊巡检','Corridor sweep'),d:S('低速巡航，画面实时回传安保中心。','Patrols slowly, streaming video to security.'),b:S('视频回传中','Streaming')},
  {a:'p',h:2800,f:'door-1202',sw:['anomaly','call'],hw:['camera','phonegw'],t:S('房门未关','Door left open'),d:S('发现 1202 房门虚掩，拍照推送值班经理，并拨打房间电话提醒。','Finds 1202 ajar, alerts the duty manager and calls the room.'),b:S('告警：1202 房门未关','Alert: 1202 door open')},
  {a:'p',go:[1150],sw:['nav','anomaly'],hw:['lidar'],t:S('继续巡逻','Continue'),d:S('继续沿走廊巡逻到另一侧。','Continues along the corridor.'),b:S('巡逻中','Patrolling')},
  {a:'p',h:2800,n:{x:1220,k:'stranger'},sw:['face','hri'],hw:['camera','speaker','comm'],t:S('异常人员','Loitering person'),d:S('发现深夜徘徊的人员，语音询问并引导到前台，画面推送保安，保安可远程喊话。','Finds someone loitering, asks them to go to the desk and streams to security, who can speak remotely.'),b:S('请出示房卡或前往前台','Please show your key card')},
  {a:'p',go:[1480],h:2600,f:'linen-12F',sw:['anomaly'],hw:['thermal'],t:S('热成像检查','Thermal check'),d:S('对工作间插座和电器做热成像扫描，超阈值立即告警。','Scans sockets and appliances in the service room for heat.'),b:S('最高 46°C · 正常','Max 46°C · normal')},
  {a:'p',h:2200,sw:['iot','fleet'],hw:['comm'],t:S('楼层报告','Floor report'),d:S('12 层巡检完成，告警转为工单跟进。','12F done; alerts become work orders.'),b:S('12F 完成 · 2 条告警','12F done · 2 alerts')},
  {a:'p',go:['8F',1300],sw:['elev','nav'],hw:['comm'],t:S('下一层','Next floor'),d:S('前往 8 层继续巡逻，电量低于 20% 时自动回桩。','Moves to 8F; docks automatically below 20% battery.'),b:S('前往 8F','To 8F')},
]},
{ id:'elevator', group:'core', name:S('自主乘梯','Autonomous Elevator Riding'), maturity:'commercial',
  summary:S('对比两种乘梯方式：IoT 梯控（电梯加装梯控盒，机器人不碰按钮）和机械臂按键（电梯不改造）。','Compares two ways to ride: elevator IoT (a controller is installed, no button contact) and arm pressing (no retrofit).'),
  actors:{ e1:{form:'cabin', floor:'1F', x:640, shaft:'A', name:S('IoT 方案机器人','IoT robot')}, e2:{form:'arm1', floor:'1F', x:890, shaft:'B', name:S('按键方案机器人','Button-press robot')} },
  steps:[
  {a:'e1',h:2600,f:'elev-A',sw:['elev'],hw:['comm','elevbox'],t:S('方案一：IoT 呼梯','Option 1: IoT call'),d:S('机器人通过 Wi-Fi/4G 把呼梯和目标楼层发给梯控盒，梯控盒接入电梯按钮信号执行。需要电梯厂商或第三方安装梯控盒。','The robot sends call and target floor over Wi-Fi/4G; the controller wired into the buttons executes it. Requires installing a controller.'),b:S('IoT 呼梯 → 8F','IoT call → 8F')},
  {a:'e1',h:2400,n:{x:690,k:'guest'},sw:['avoid','elev'],hw:['depthcam'],t:S('判断空间','Check the car'),d:S('门开后深度相机判断轿厢剩余空间，满员就等下一趟。','The depth camera checks free space; if full it waits for the next car.'),b:S('轿厢已满 · 等下一趟','Car full · next one')},
  {a:'e1',go:['8F'],f:'elev-A',sw:['elev','hri'],hw:['elevbox','speaker'],t:S('进梯乘梯','Ride'),d:S('空间够时进入，靠边停放，语音提示同乘客人。','Enters when there is room, parks to one side and speaks to riders.'),b:S('请让我进入，谢谢','Coming in, thank you')},
  {a:'e1',go:[630],sw:['elev','slam'],hw:['lidar','elevbox'],t:S('确认楼层出梯','Confirm and exit'),d:S('梯控盒回传楼层，机器人用定位结果二次确认后出梯。','The controller reports the floor; localization double-checks before exit.'),b:S('确认 8F · 出梯','8F confirmed · exit')},
  {a:'e2',h:2400,p:'look',f:'btn-B-1F',sw:['vision'],hw:['camera'],t:S('方案二：识别按钮','Option 2: find the button'),d:S('不改造电梯。视觉识别呼梯面板和上行按钮的位置。','No retrofit. Vision locates the call panel and up button.'),b:S('识别呼梯面板','Finding panel')},
  {a:'e2',h:2600,p:'press',f:'btn-B-1F',sw:['press'],hw:['arm','gripper','ft'],t:S('手臂按键','Press with the arm'),d:S('机械臂按下按钮，力传感器控制力度，确认按钮灯亮起。','The arm presses with controlled force and checks the light.'),b:S('按下 ▲','Pressing ▲')},
  {a:'e2',go:['12F'],p:'press',sw:['press','vision'],hw:['arm','camera'],t:S('轿厢内选层','Select floor inside'),d:S('进入轿厢，识别楼层面板并按下 12。','Inside the car it reads the panel and presses 12.'),b:S('按下 12','Pressing 12')},
  {a:'e2',go:[890],sw:['vision','slam'],hw:['camera','lidar'],t:S('识别楼层出梯','Read floor and exit'),d:S('识别楼层显示为 12，再出梯。两种方案可在同一酒店并存。','Reads “12” on the display and exits. Both options can coexist in one hotel.'),b:S('楼层显示 12 · 出梯','Display 12 · exit')},
  {a:'e1',go:['1F',640],sw:['elev'],hw:['elevbox'],t:S('IoT 机器人返回','IoT robot returns'),d:S('IoT 机器人返回 1 楼。','The IoT robot returns to 1F.'),b:S('返回 1F','Back to 1F')},
  {a:'e2',go:['1F',890],p:'press',sw:['press'],hw:['arm'],t:S('按键机器人返回','Press robot returns'),d:S('按键机器人同样按键返回 1 楼。','The press robot rides back the same way.'),b:S('返回 1F','Back to 1F')},
]},
];

const GROUPS = [
  { id:'delivery', name:S('配送服务','Delivery') },
  { id:'room', name:S('客房服务','Room Services') },
  { id:'public', name:S('公区与安全','Public Areas & Safety') },
  { id:'core', name:S('基础能力','Core Capability') },
];
const MATURITY = {
  commercial:{ name:S('已商用','In commercial use'), color:'#22A06B' },
  pilot:     { name:S('试点验证','Piloting'), color:'#E8A317' },
  rnd:       { name:S('研发阶段','In R&D'), color:'#7B61FF' },
};

/* ======== 供应商 Suppliers ========
 * 单位缩写：CN 中国 · US 美国 · DE 德国 · JP 日本 · CH 瑞士 · DK 丹麦 · CA 加拿大 · NL 荷兰 · FR 法国 · UK 英国
 * 名单为编者整理的代表性厂商，用于判断"这一层有多少人能做、国产可替代到什么程度"，
 * 不是采购清单；链接与在售型号需按下单年份复核。
 */
const COUNTRIES = {
  CN:{zh:'中国',en:'China'}, US:{zh:'美国',en:'US'}, DE:{zh:'德国',en:'Germany'},
  JP:{zh:'日本',en:'Japan'}, CH:{zh:'瑞士',en:'Switzerland'}, DK:{zh:'丹麦',en:'Denmark'},
  CA:{zh:'加拿大',en:'Canada'}, NL:{zh:'荷兰',en:'Netherlands'}, FR:{zh:'法国',en:'France'},
  UK:{zh:'英国',en:'UK'},
};
const P=(zh,en,c,u)=>({name:{zh,en},country:c,url:u||''});

const SUPPLIERS = {
  lidar:[
    P('禾赛科技','Hesai','CN','https://www.hesai.com'),
    P('速腾聚创','RoboSense','CN','https://www.robosense.cn'),
    P('览沃科技','Livox','CN','https://www.livoxtech.com'),
    P('思岚科技','Slamtec','CN','https://www.slamtec.com'),
    P('Ouster','Ouster','US','https://ouster.com'),
    P('SICK','SICK','DE','https://www.sick.com'),
  ],
  depthcam:[
    P('Intel RealSense','Intel RealSense','US','https://www.intelrealsense.com'),
    P('奥比中光','Orbbec','CN','https://www.orbbec.com'),
    P('图漾科技','Percipio','CN','https://www.percipio.xyz'),
    P('Stereolabs','Stereolabs','FR','https://www.stereolabs.com'),
    P('ifm','ifm','DE','https://www.ifm.com'),
  ],
  camera:[
    P('海康威视','Hikvision','CN','https://www.hikvision.com'),
    P('大华股份','Dahua','CN','https://www.dahuasecurity.com'),
    P('索尼半导体','Sony Semiconductor','JP','https://www.sony.com'),
    P('Basler','Basler','DE','https://www.baslerweb.com'),
    P('舜宇光学','Sunny Optical','CN'),
  ],
  ultrasonic:[
    P('奥迪威','Audiowell','CN','https://www.audiowell.com'),
    P('MaxBotix','MaxBotix','US','https://www.maxbotix.com'),
    P('Pepperl+Fuchs','Pepperl+Fuchs','DE','https://www.pepperl-fuchs.com'),
    P('TDK','TDK','JP','https://www.tdk.com'),
  ],
  cliff:[
    P('奥比中光','Orbbec','CN','https://www.orbbec.com'),
    P('意法半导体','STMicroelectronics','CH','https://www.st.com'),
    P('夏普','Sharp','JP'),
    P('ifm','ifm','DE','https://www.ifm.com'),
  ],
  imu:[
    P('博世','Bosch','DE','https://www.bosch.com'),
    P('TDK InvenSense','TDK InvenSense','JP','https://invensense.tdk.com'),
    P('深迪半导体','Senodia','CN','https://www.senodia.com'),
    P('矽睿科技','QST','CN','https://www.qstcorp.com'),
  ],
  compute:[
    P('英伟达 Jetson 系列','NVIDIA Jetson','US','https://www.nvidia.com'),
    P('地平线机器人','Horizon Robotics','CN','https://www.horizon.ai'),
    P('瑞芯微','Rockchip','CN','https://www.rock-chips.com'),
    P('高通','Qualcomm','US','https://www.qualcomm.com'),
  ],
  chassis:[
    P('鸣志电器','Moons\'','CN','https://www.moons.com'),
    P('雷赛智能','Leadshine','CN','https://www.leadshine.com'),
    P('步科','Kinco','CN','https://www.kinco.com'),
    P('maxon','maxon','CH','https://www.maxongroup.com'),
    P('尼得科','Nidec','JP','https://www.nidec.com'),
  ],
  battery:[
    P('宁德时代','CATL','CN','https://www.catl.com'),
    P('亿纬锂能','EVE Energy','CN','https://www.eve-energy.com'),
    P('比亚迪','BYD','CN','https://www.byd.com'),
    P('德州仪器（BMS 芯片）','TI (BMS IC)','US','https://www.ti.com'),
  ],
  arm:[
    P('优傲机器人','Universal Robots','DK','https://www.universal-robots.com'),
    P('遨博智能','AUBO','CN','https://www.aubo-robotics.com'),
    P('节卡机器人','JAKA','CN','https://www.jaka.com'),
    P('越疆科技','Dobot','CN','https://www.dobot.cc'),
    P('珞石机器人','Rokae','CN','https://www.rokae.cn'),
    P('发那科','FANUC','JP','https://www.fanuc.com'),
  ],
  joint:[
    P('绿的谐波（谐波减速器）','Leaderdrive (harmonic drive)','CN','https://www.leaderdrive.cn'),
    P('宇树科技','Unitree','CN','https://www.unitree.com'),
    P('因时机器人','Inspire-Robots','CN','https://www.inspire-robots.com'),
    P('maxon','maxon','CH','https://www.maxongroup.com'),
  ],
  gripper:[
    P('Robotiq','Robotiq','CA','https://robotiq.com'),
    P('OnRobot','OnRobot','DK','https://onrobot.com'),
    P('SCHUNK','SCHUNK','DE','https://www.schunk.com'),
    P('大寰机器人','DH-Robotics','CN'),
    P('慧灵科技','HITBOT','CN'),
  ],
  hand:[
    P('因时机器人','Inspire-Robots','CN','https://www.inspire-robots.com'),
    P('傲意科技','OYMotion','CN','https://www.oymotion.com'),
    P('帕西尼感知','PaXini','CN','https://www.paxini.com'),
    P('Shadow Robot','Shadow Robot','UK','https://www.shadowrobot.com'),
  ],
  ft:[
    P('ATI','ATI','US','https://www.ati-ia.com'),
    P('坤维科技','Kunwei','CN'),
    P('宇立仪器','SRI','CN'),
    P('中航电测','Zhonghang Electronic','CN'),
  ],
  lift:[
    P('捷昌驱动','Jiechang','CN'),
    P('LINAK','LINAK','DK','https://www.linak.com'),
    P('THK','THK','JP','https://www.thk.com'),
  ],
  cabinlock:[
    P('施迈赛','Schmersal','DE','https://www.schmersal.com'),
    P('欧姆龙','Omron','JP','https://www.omron.com'),
  ],
  weigh:[
    P('梅特勒-托利多','Mettler-Toledo','CH','https://www.mt.com'),
    P('柯力传感','Keli','CN'),
    P('TE Connectivity','TE Connectivity','US','https://www.te.com'),
    P('中航电测','Zhonghang Electronic','CN'),
  ],
  screen:[
    P('京东方','BOE','CN','https://www.boe.com'),
    P('天马微电子','Tianma','CN'),
    P('汇顶科技（触控）','Goodix (touch)','CN'),
  ],
  mic:[
    P('科大讯飞','iFlytek','CN','https://www.iflytek.com'),
    P('思必驰','AISpeech','CN','https://www.aispeech.com'),
    P('楼氏电子','Knowles','US','https://www.knowles.com'),
    P('歌尔微电子','Goermicro','CN'),
  ],
  speaker:[
    P('国光电器','GGEC','CN'),
    P('歌尔股份','Goertek','CN','https://www.goertek.com'),
    P('楼氏电子','Knowles','US','https://www.knowles.com'),
  ],
  comm:[
    P('移远通信','Quectel','CN','https://www.quectel.com'),
    P('广和通','Fibocom','CN','https://www.fibocom.com'),
    P('乐鑫科技','Espressif','CN','https://www.espressif.com'),
    P('u-blox','u-blox','CH','https://www.u-blox.com'),
  ],
  rfidr:[
    P('Impinj','Impinj','US','https://www.impinj.com'),
    P('远望谷','Invengo','CN','https://www.invengo.cn'),
    P('新大陆','Newland','CN'),
    P('HID Global','HID Global','US','https://www.hidglobal.com'),
    P('斑马技术','Zebra','US','https://www.zebra.com'),
  ],
  thermal:[
    P('艾睿光电','InfiRay','CN','https://www.infiray.com'),
    P('高德红外','Guide Infrared','CN'),
    P('大立科技','Dali','CN'),
    P('FLIR（Teledyne）','FLIR (Teledyne)','US','https://www.flir.com'),
  ],
  uvlamp:[
    P('昕诺飞（原飞利浦照明）','Signify','NL','https://www.signify.com'),
    P('雪莱特','Cnlight','CN'),
    P('USHIO','USHIO','JP','https://www.ushio.com'),
  ],
  mist:[
    P('奥迪威（雾化换能片）','Audiowell','CN','https://www.audiowell.com'),
    P('亚都','Yadu','CN'),
  ],
  brush:[
    P('坦能','Tennant','US','https://www.tennantco.com'),
    P('力奇','Nilfisk','DK','https://www.nilfisk.com'),
    P('哈高','Hako','DE','https://www.hako.com'),
    P('高美清洁','Gaomei','CN'),
  ],
  tray:[],
  estop:[
    P('施迈赛','Schmersal','DE','https://www.schmersal.com'),
    P('皮尔兹','Pilz','DE','https://www.pilz.com'),
    P('欧姆龙','Omron','JP','https://www.omron.com'),
    P('施耐德电气','Schneider Electric','FR','https://www.se.com'),
  ],
  elevbox:[
    P('新时达','STEP','CN'),
    P('默纳克（汇川）','Monarch (Inovance)','CN'),
    P('西门子（PLC 方案）','Siemens (PLC)','DE','https://www.siemens.com'),
  ],
  phonegw:[
    P('华为','Huawei','CN','https://www.huawei.com'),
    P('迅时通信','NewRock','CN'),
    P('方位通信','Fanvil','CN','https://www.fanvil.com'),
    P('思科','Cisco','US','https://www.cisco.com'),
  ],
  washerctl:[
    P('海尔智家','Haier','CN','https://www.haier.com'),
    P('美的','Midea','CN','https://www.midea.com'),
    P('西门子家电','Siemens','DE','https://www.siemens.com'),
    P('Alliance Laundry','Alliance Laundry','US','https://www.alliancelaundry.com'),
  ],
  shelfcam:[
    P('海康威视','Hikvision','CN','https://www.hikvision.com'),
    P('大华股份','Dahua','CN','https://www.dahuasecurity.com'),
    P('柯力传感（称重格位）','Keli (weight slots)','CN'),
  ],
  dockhw:[
    P('WiTricity（无线充电）','WiTricity','US','https://witricity.com'),
  ],
};
Object.entries(SUPPLIERS).forEach(([k,v])=>{ if(MODULES[k]) MODULES[k].suppliers = v; });

/* 无独立品牌供货的模组，写明真实来源，避免"待补充"被读成调研未完成 */
const SUP_NOTES = {
  cabinlock:S('电磁锁与门磁为通用工业件，通常随舱体结构由整机厂选型，无标准模组品牌。','Solenoid locks and door magnets are commodity parts, selected by the OEM with the cabin structure.'),
  tray:     S('多层托盘与减震悬挂由整机厂自制（钣金 + 硅胶/弹簧减震），市场上没有独立模组供应商；餐品稳定性取决于悬挂与加速度控制。','Trays and suspension are built in-house by the robot OEM; there is no standalone module supplier.'),
  mist:     S('雾化模组多为整机厂集成，核心是雾化换能片与药液箱，药剂须按酒店场景做残留与刺激性验证。','Mist units are integrated by the robot OEM; the key parts are the transducer and tank, and the chemical needs residue testing.'),
  elevbox:  S('梯控盒没有通用标准产品，通常由机器人厂商或系统集成商按电梯品牌定制；接入需电梯厂商或维保单位授权。','There is no standard elevator controller product; it is customised per elevator brand, and requires authorisation from the elevator vendor or maintenance contractor.'),
  shelfcam: S('格位检测按货架结构定制：相机方案识别有无，重量阵列方案防止错拿，两者常组合使用。','Slot sensing is customised to the shelf: cameras detect presence, weight arrays prevent mis-picks; usually combined.'),
  dockhw:   S('触点式充电桩随机器人本体供货；无线充电仍以示范项目为主，效率与成本尚不理想。','Contact docks ship with the robot; wireless charging remains mostly demonstrative, with limited efficiency and high cost.'),
};
Object.entries(SUP_NOTES).forEach(([k,v])=>{ if(MODULES[k]) MODULES[k].supNote = v; });

/* ======== 投入与回报 / 落地障碍（场景级） ========
 * 全部为编者量级估算，用于比较场景之间的经济性排序，不是报价。
 * 口径见 ECON_BASIS。替换成你自己的项目数据即可，页面会自动渲染。 */
const ECON_BASIS = S(
  '口径：一线/新一线城市酒店综合用工成本按 8 万元/人年（含社保公积金）计；机器人运维按设备价 8%/年 + 电费耗材；静态回收期 = 部署成本 ÷（年省人力成本 − 年运维成本）。不含酒店侧土建、电梯改造与网络改造。以上为量级估算，非报价。',
  'Basis: labour cost at RMB 80k per person-year (incl. social insurance) in tier-1/2 cities; opex at 8% of capex per year plus power and consumables; static payback = capex ÷ (annual labour saved − annual opex). Excludes civil works, elevator and network upgrades. Rough estimates, not quotations.'
);

const SCENE_ECON = {
  'delivery-low':{
    capex:S('机器人 3–5 万元/台 ＋ 梯控 1–1.5 万元/部 ＋ 系统对接 3–8 万元（一次性）','RMB 30–50k per robot + RMB 10–15k per elevator controller + RMB 30–80k integration'),
    opex:S('0.6–1.0 万元/年','RMB 6–10k / year'),
    fte:S('0.6–1.0 人年/年（前台跑楼送餐、送物）','0.6–1.0 person-year / year'),
    payback:S('14–30 个月','14–30 months'),
  },
  'delivery-high':{
    capex:S('单臂机器人 15–25 万元/台 ＋ 货架感应 0.5–1 万元 ＋ 对接 3–8 万元','RMB 150–250k per single-arm robot + RMB 5–10k shelf sensing + RMB 30–80k integration'),
    opex:S('1.0–2.0 万元/年','RMB 10–20k / year'),
    fte:S('0.6–1.0 人年/年（送餐 ＋ 省掉骑手等待）','0.6–1.0 person-year / year'),
    payback:S('30–60 个月','30–60 months'),
  },
  laundry:{
    capex:S('双臂机器人 50–80 万元 ＋ 洗烘 IoT 改造 5–10 万元 ＋ RFID 2–5 万元','RMB 500–800k dual-arm robot + RMB 50–100k washer/dryer IoT + RMB 20–50k RFID'),
    opex:S('4–6 万元/年','RMB 40–60k / year'),
    fte:S('1.5–2.5 人年/年（洗衣房 ＋ 上门取送）','1.5–2.5 person-year / year'),
    payback:S('48–84 个月，仅洗衣量大（≥300 间房或外包洗涤）时成立','48–84 months, only with high laundry volume'),
  },
  housekeeping:{
    capex:S('双臂机器人 50–80 万元 ＋ 清洁机器人 15–25 万元 ＋ 门锁/客需对接 5–10 万元','RMB 500–800k dual-arm + RMB 150–250k cleaner + RMB 50–100k lock/PMS integration'),
    opex:S('6–9 万元/年（含故障停机与人工兜底）','RMB 60–90k / year, incl. downtime and manual fallback'),
    fte:S('1.5–2.5 人年/年（按人工 25–30 分钟/间）','1.5–2.5 person-year / year'),
    payback:S('60–150 个月，当前不成立；本体降到 25 万元以内才进入可行区间','60–150 months — not viable today; viable only below RMB 250k per robot'),
  },
  amenity:{
    capex:S('机器人 3–5 万元/台 ＋ 梯控与系统对接（同外卖低配）','RMB 30–50k per robot + elevator and integration (as delivery-basic)'),
    opex:S('0.6–1.0 万元/年','RMB 6–10k / year'),
    fte:S('0.5–0.8 人年/年','0.5–0.8 person-year / year'),
    payback:S('12–24 个月','12–24 months'),
  },
  luggage:{
    capex:S('重载机器人 6–12 万元/台 ＋ 客需/门锁对接 5–10 万元','RMB 60–120k heavy robot + RMB 50–100k PMS/lock integration'),
    opex:S('1.0–1.5 万元/年','RMB 10–15k / year'),
    fte:S('0.3–0.6 人年/年（行李员部分工时）','0.3–0.6 person-year / year'),
    payback:S('24–48 个月','24–48 months'),
  },
  restaurant:{
    capex:S('2–4 万元/台','RMB 20–40k per robot'),
    opex:S('0.4–0.8 万元/年','RMB 4–8k / year'),
    fte:S('0.5–1.0 人年/年（服务员跑单与餐具回收）','0.5–1.0 person-year / year'),
    payback:S('8–18 个月，是全部场景里回收最快的一类','8–18 months — the fastest payback of all scenes'),
  },
  linen:{
    capex:S('6–12 万元/台 ＋ RFID 通道 2–5 万元','RMB 60–120k per robot + RMB 20–50k RFID gate'),
    opex:S('1.0–1.5 万元/年','RMB 10–15k / year'),
    fte:S('0.8–1.2 人年/年（布草员搬运与点数）','0.8–1.2 person-year / year'),
    payback:S('18–36 个月','18–36 months'),
  },
  reception:{
    capex:S('3–6 万元/台 ＋ 自助入住机与 PMS 对接 5–15 万元','RMB 30–60k per robot + RMB 50–150k kiosk and PMS integration'),
    opex:S('0.5–1.0 万元/年','RMB 5–10k / year'),
    fte:S('0.3–0.6 人年/年（减人有限，主要价值是峰值分流与多语种）','0.3–0.6 person-year / year'),
    payback:S('24–60 个月，宜按体验与分流效果考核','24–60 months; better judged on experience and peak shaving'),
  },
  concierge:{
    capex:S('3–6 万元/台','RMB 30–60k per robot'),
    opex:S('0.5–1.0 万元/年','RMB 5–10k / year'),
    fte:S('0.3–0.5 人年/年','0.3–0.5 person-year / year'),
    payback:S('36–72 个月，通常不按回收期立项','36–72 months; rarely approved on payback alone'),
  },
  'lobby-clean':{
    capex:S('大型洗地机器人 15–25 万元/台 ＋ 工作站改造 2–5 万元','RMB 150–250k scrubber robot + RMB 20–50k station works'),
    opex:S('1.0–2.0 万元/年','RMB 10–20k / year'),
    fte:S('1.5–2.5 人年/年','1.5–2.5 person-year / year'),
    payback:S('12–24 个月','12–24 months'),
  },
  disinfect:{
    capex:S('5–10 万元/台','RMB 50–100k per robot'),
    opex:S('0.5–1.0 万元/年（含药剂与灯管更换）','RMB 5–10k / year, incl. chemicals and lamps'),
    fte:S('0.3–0.6 人年/年（消杀工时）','0.3–0.6 person-year / year'),
    payback:S('24–48 个月，主要驱动是卫生合规而非减人','24–48 months; driven by hygiene compliance, not headcount'),
  },
  patrol:{
    capex:S('8–15 万元/台 ＋ 安保平台对接 3–8 万元','RMB 80–150k per robot + RMB 30–80k security platform integration'),
    opex:S('1.0–1.5 万元/年','RMB 10–15k / year'),
    fte:S('0.8–1.2 人年/年（夜班保安部分工时）','0.8–1.2 person-year / year'),
    payback:S('12–24 个月','12–24 months'),
  },
  elevator:{
    capex:S('IoT 方案：梯控盒 1–2 万元/部 ＋ 施工授权；按键方案：电梯零改造，但机器人需配臂，溢价 10–15 万元/台','IoT: RMB 10–20k per elevator + works; arm route: no retrofit, but RMB 100–150k robot premium'),
    opex:S('0.3–0.8 万元/年','RMB 3–8k / year'),
    fte:S('不计入（基础能力，效益并入宿主场景）','Not counted (enabling capability)'),
    payback:S('不单独核算；选型看电梯品牌、数量与是否有维保接口','Not computed separately; choose by elevator brand, count and maintenance interfaces'),
  },
};
SCENES.forEach(s=>{ if(SCENE_ECON[s.id]) s.econ = SCENE_ECON[s.id]; });

/* 落地障碍：真正决定能否复制的东西，不是技术难度排序 */
const SCENE_BARRIERS = {
  'delivery-low':[
    S('客房电话接通率低：客人常不接房内电话，必须配小程序/短信双通道，否则到门口无人取餐。','Guests often ignore room phones; app/SMS must run in parallel or nobody collects the food.'),
    S('梯控改造需电梯厂商或维保单位授权，各品牌协议不一，单店 2–4 部梯工期约 1–2 周。','Elevator controllers need vendor authorisation; protocols differ by brand; 1–2 weeks for 2–4 cars.'),
    S('舱体与外卖袋规格不匹配，汤汁倾倒靠商家封口，洒漏是投诉主要来源。','Cabin size does not match bag formats; spills are the main complaint source.'),
    S('高峰期多台机器人与客人抢梯，需要排队与让客策略，否则体验反降。','At peak, robots compete with guests for lifts; without a queue policy the experience degrades.'),
  ],
  'delivery-high':[
    S('软袋/提手的抓取成功率在形变时下降，需要按袋型训练并保留人工兜底。','Grasp success drops on deformable bags; needs bag-specific training and a manual fallback.'),
    S('骑手不愿把餐放上货架（担心丢件与超时），需与平台签约并给骑手确认闭环。','Couriers resist using a shelf (loss and delay fears); needs platform agreement and confirmation loop.'),
    S('放到门口涉及丢件责任划分与"客人未取走"的处置规则，须提前写进服务协议。','Doorstep delivery raises loss liability and unattended-item rules; must be in the service agreement.'),
    S('单臂本体是舱体的 3–5 倍价格，回收期被拉长，只在高客单场景成立。','An arm costs 3–5× a cabin robot, stretching payback; only works at high order value.'),
  ],
  laundry:[
    S('真实衣物的面料、深浅色与污渍识别误判率高，洗坏一件的赔付成本远高于省下的人工。','Fabric, colour and stain recognition on real garments is error-prone; one damaged item costs more than the labour saved.'),
    S('商用洗烘机协议封闭，IoT 控制板需逐机型适配，项目前期勘测成本被低估。','Commercial washer protocols are closed; each model needs its own controller; survey cost is underestimated.'),
    S('取送时间窗与客房清洁、退房高峰冲突，机器人在走廊停留占用通道。','Pickup windows collide with housekeeping peaks; the robot blocks corridors while waiting.'),
    S('机器人进楼层取私人物品涉及隐私与授权，需要留痕与客人显式同意。','Collecting personal items on guest floors needs consent and audit trails.'),
  ],
  housekeeping:[
    S('铺床与套被套是全流程最难的两段，节拍远低于人工（人工 25–30 分钟/间）。','Making beds and duvets are the hardest steps, far slower than a human at 25–30 min per room.'),
    S('客房内行李、电线、地毯与狭小空间使双臂可达性不足，成功率随房型波动。','Luggage, cables, rugs and tight layouts limit arm reach; success varies by room type.'),
    S('遗留物与贵重物品的识别责任、赔付与法务口径未定，酒店不敢放开。','Liability for left items and valuables is unresolved; hotels will not take the risk.'),
    S('门锁授权与"机器人在客房内"的客人接受度、保险与监管口径都还没有行业共识。','Lock authorisation, guest acceptance, insurance and regulation have no industry consensus yet.'),
  ],
  amenity:[
    S('客需入口多套并存（电话、电视、小程序），订单归一化是脏活，直接决定上线周期。','Multiple request channels must be normalised — the real driver of project schedule.'),
    S('装货仍依赖员工，减人效果打折：本质是把"跑楼"换成"装货"，前台人手并未减少。','Staff still load the robot, so headcount barely drops; running becomes loading.'),
    S('夜间配送需客人开门，时段限制与投诉风险要提前约定。','Night deliveries need the door opened; time windows and complaints must be agreed upfront.'),
  ],
  luggage:[
    S('重载舱体体积大，进梯需等空梯，入住退房高峰基本不可用。','Heavy cabins need an empty car; unusable at check-in/out peaks.'),
    S('行李赔付与取件码安全（错取、冒领）缺少成熟方案，贵重行李仍需人工。','No mature answer for luggage liability or code misuse; valuables still need staff.'),
    S('房间未就绪时的寄存时长与保管责任界定不清。','Storage duration and custody liability before the room is ready are unclear.'),
  ],
  restaurant:[
    S('桌椅间窄通道与顾客动线混杂，托盘稳定性是投诉高发点。','Narrow aisles and guest traffic make tray stability the top complaint.'),
    S('中高端餐厅不接受机器替代服务体验，场景集中在快餐、宴会与团餐。','Mid/high-end restaurants reject robot service; adoption concentrates in fast food, banquets and canteens.'),
    S('回程收餐具的动线与后厨人员交叉，需要单独的回收窗口。','Dish return routes cross kitchen staff; a dedicated window is needed.'),
  ],
  linen:[
    S('布草点数依赖 RFID 绑定率，外包洗涤厂不配合时账实不符，"自动点数"变成假自动化。','Counting depends on RFID binding rates; without the external laundry partner the data diverges.'),
    S('楼层工作间空间狭窄，重载机器人进出与掉头困难。','Floor service rooms are tight; heavy robots struggle to enter and turn.'),
    S('洁净与污染布草必须分舱运输，否则交叉污染，舱体设计要一次做对。','Clean and dirty linen need separate compartments; cabin design must be right the first time.'),
  ],
  reception:[
    S('会员识别与人脸核验涉及个人信息保护合规（告知同意、最小必要），国内落地需谨慎。','Member and face recognition raise PIPL compliance issues; rollout must be careful.'),
    S('自助入住机需与公安住宿登记系统对接，是项目里最长的一条链路。','Kiosks must integrate with police accommodation registration — the longest lead item.'),
    S('高峰多人同时问询，单机接待能力不足，仍需人工补位。','One unit cannot handle simultaneous enquiries at peak; staff still needed.'),
  ],
  concierge:[
    S('大堂嘈杂环境下多语种识别准确率下降，需要定向麦阵与降噪。','Speech accuracy drops in noisy lobbies; needs beamforming and noise suppression.'),
    S('周边推荐内容需持续运营更新，否则三个月后就变成错误信息。','Local recommendations need continuous curation or they become wrong within months.'),
    S('叫车等第三方接口的授权与商务关系，往往比技术集成更难谈。','Third-party ride-hailing APIs are harder to secure commercially than technically.'),
  ],
  'lobby-clean':[
    S('大理石与反光地面使视觉定位和污渍识别不稳定，需现场标定。','Polished stone and reflections destabilise localisation and stain detection; on-site calibration required.'),
    S('白天客流动线复杂，避让导致效率下降，实际多安排在夜间跑。','Daytime traffic forces so many detours that most runs happen at night.'),
    S('大型洗地机转场需坡道与电梯空间，老酒店常在这一步卡住。','Large scrubbers need ramps and lift space; older hotels fail here.'),
  ],
  disinfect:[
    S('雾化药剂残留与呼吸道敏感人群的安全边界，要求时段隔离与提前告知。','Mist residue and sensitive guests require time-window isolation and advance notice.'),
    S('消杀效果缺少统一验证标准，卫生检查不认"机器人跑过"的记录。','No unified efficacy standard; inspectors do not accept a route log as proof.'),
    S('酒精与紫外会加速按钮、扶手材质老化，高频点需要材质评估。','Alcohol and UV age buttons and handrails; high-touch surfaces need material review.'),
  ],
  patrol:[
    S('房门虚掩、光影变化的误报率高，几次之后告警就被忽略（告警疲劳）。','High false-alarm rates on ajar doors and shadows lead to alert fatigue.'),
    S('视频回传与人脸抓拍涉及个人信息与监控合规，需明确告知与留存期限。','Video streaming and face capture raise privacy and surveillance compliance issues.'),
    S('只能发现与上报，无法处置；最终仍要人到位，减人上限明确。','It can only detect and report; a human still responds, capping headcount savings.'),
  ],
  elevator:[
    S('梯控协议碎片化：同一酒店常有多品牌电梯，需要分别适配与授权。','Controller protocols are fragmented; one hotel may need several adaptations.'),
    S('按键方案的"按钮灯确认"依赖视觉，强光或反光面板下会失效。','Light confirmation relies on vision and fails on glossy or brightly lit panels.'),
    S('电梯厂商对第三方梯控的质保与事故责任界定，是签约前的硬门槛。','Warranty and liability for third-party controllers is a hard gate before contract.'),
    S('消防迫降、优先权等状态下的机器人行为规则，须与物业和消防一并约定。','Fire recall and priority behaviour must be agreed with the property and fire authority.'),
  ],
};
SCENES.forEach(s=>{ if(SCENE_BARRIERS[s.id]) s.barriers = SCENE_BARRIERS[s.id]; });

return { SOFTWARE, MODULES, ROBOTS, FACILITY_TYPES, SCENES, GROUPS, MATURITY, COUNTRIES, ECON_BASIS };
})();
