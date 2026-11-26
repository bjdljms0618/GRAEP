/* Shared robot anatomy for the 17 illustrated setting pages. Qualitative design notes, not product specifications. */
window.WRCO_SITE_COMPONENTS=(()=>{
const B=(zh,en)=>({zh,en}),H=(zh,en,roleZh,roleEn,noteZh,noteEn)=>({name:B(zh,en),role:B(roleZh,roleEn),note:B(noteZh,noteEn)});
const hardware={
 base:H('移动底盘','Mobile chassis','承重、转向与制动','Supports load, steering and braking','通过性和转弯半径按现场测量','Measure clearance and turning radius on site'),
 rugged:H('越野底盘','All-terrain chassis','通过泥地、坡道与碎石','Crosses soil, slopes and gravel','轮胎、离地间隙与牵引力按地形选型','Match tyres, clearance and traction to terrain'),
 mount:H('固定基座','Fixed workcell mount','固定执行机构与作业边界','Anchors the actuator and work envelope','锚固与围护须随工位设计','Anchor and guard with the workcell'),
 lidar:H('激光雷达','LiDAR','定位和识别通道障碍','Localises and detects aisle obstacles','扫描高度与盲区现场验证','Validate scan height and blind spots'),
 depth:H('深度相机','Depth camera','近距离识别物体和人员','Detects near-field objects and people','视角、光照和遮挡需标定','Calibrate view, lighting and occlusion'),
 rgb:H('可见光相机','RGB camera','读取标识并保留现场影像','Reads labels and records images','遵循现场摄像权限','Respect site camera permissions'),
 thermal:H('热成像相机','Thermal camera','辅助判断热异常','Helps identify heat anomalies','需建立正常工况基线','Requires a normal operating baseline'),
 env:H('环境传感器','Environmental sensors','采集温湿度、气体或漏水线索','Measures climate, gas or leak indicators','按场景危险源选择量程','Select range for site hazards'),
 positioning:H('室外定位','Outdoor positioning','提供地块或区域位置','Provides field or yard position','遮挡区需融合惯性或视觉','Fuse inertial or vision in occluded areas'),
 carrier:H('载物舱与托盘','Carrier and tray','固定货物并隔离误取','Secures payload and limits wrong pickup','按物品尺寸和重量设计','Size for actual payload and weight'),
 scanner:H('扫码与身份核对','Code and identity reader','核对物品或交接人','Verifies item or authorised recipient','交接需与业务记录匹配','Match hand-off to business record'),
 load:H('载荷传感','Load sensing','判断装载、取走和超载','Detects load, pickup and overload','阈值按货物或餐具标定','Calibrate to the payload'),
 arm:H('机械臂与关节','Robot arm and joints','执行抓取、放置或作业动作','Performs grasp, placement or work','工作空间和负载按工位验证','Verify reach and payload at the station'),
 gripper:H('末端夹爪','End effector','接触并保持目标物','Contacts and holds target objects','按材质、尺寸和清洁要求选型','Match material, size and cleaning needs'),
 soft:H('柔顺接触机构','Compliant contact unit','限制人体或果实接触力','Limits contact with people or produce','必须有力限制和异常停止','Needs force limits and fault stop'),
 force:H('力觉反馈','Force sensing','检测抓取和接触力','Measures grasp and contact forces','设置任务特定安全阈值','Set task-specific safety limits'),
 brush:H('刷盘与吸取','Brush and suction','清除地面污渍并回收残液','Removes dirt and recovers residue','耗材与地面材质匹配','Match consumables to flooring'),
 tank:H('清污水或药液箱','Fluid tanks','提供清洁或喷洒液体','Supplies cleaning or treatment fluid','液位、满箱和泄漏需监测','Monitor level, full tank and leaks'),
 tool:H('作业工具','Work tool','执行喷洒、除草、加工或维护','Performs treatment, weeding, processing or maintenance','工具与安全许可按具体任务配置','Configure for task and permit'),
 bin:H('收集与分流机构','Collection and diversion','接收采摘物或分拣物','Receives picked or sorted items','防混料与防损伤需验证','Validate separation and damage control'),
 screen:H('交互屏','Interaction display','展示任务状态与确认入口','Shows task state and confirmation','信息须可核实且易于接管','Information must be verifiable and hand-off clear'),
 audio:H('麦克风与扬声器','Microphones and speakers','语音指令、提示和告警','Voice commands, prompts and alerts','嘈杂环境要测试可听性','Test audibility in noisy spaces'),
 comm:H('通信与远程链路','Connectivity','连接任务系统和远程操作员','Connects task systems and remote operator','失联要有受控安全策略','Define safe link-loss behaviour'),
 compute:H('主控计算平台','Compute platform','运行感知、规划与控制','Runs perception, planning and control','实时控制与业务服务分层','Separate real-time control from business services'),
 battery:H('电池与电源管理','Battery management','供电并监测电量','Powers and monitors the robot','续航按作业负载核算','Size runtime against actual load'),
 safety:H('触边与急停','Bumper and emergency stop','接触保护及紧急停车','Contact protection and emergency stop','独立于业务任务的安全链路','Safety path independent of task logic'),
 dock:H('补给与充电接口','Service and charge port','按需补能、补液和排污','Charges, refills and drains when required','站点布置不能堵塞作业通道','Station must not block working aisles')
};
const W=(zh,en,dzh,den)=>({name:B(zh,en),desc:B(dzh,den)});
const software={
 dispatch:W('任务调度','Task dispatch','将请求分配到可用机器人并记录状态。','Assigns requests and records status.'),
 map:W('定位与建图','Localization and mapping','在许可区域内持续定位。','Maintains position in permitted areas.'),
 nav:W('路径与速度规划','Route and speed planning','按通道与人流选择路线和速度。','Plans routes and speeds around people.'),
 avoid:W('感知避障','Obstacle perception','识别人、车辆与低矮障碍并让行。','Detects and yields to people, vehicles and low obstacles.'),
 identity:W('身份与交接','Identity and hand-off','核对货物、收件人和签收记录。','Verifies items, recipients and hand-off logs.'),
 vision:W('目标视觉识别','Object vision','识别物体、位置及可操作区域。','Identifies objects, poses and workable areas.'),
 grasp:W('抓取规划与力控','Grasp and force control','规划接触点并限制力和速度。','Plans contact and limits force and speed.'),
 sort:W('分类与分流','Classification and routing','识别类别并发送到正确工位。','Classifies items and sends them to the right station.'),
 coverage:W('覆盖式作业规划','Coverage planning','按区域生成清洁或田间作业轨迹。','Plans cleaning or field coverage.'),
 dose:W('剂量与过程控制','Dose and process control','控制出液或处理量并记录过程。','Controls fluid or treatment and logs it.'),
 anomaly:W('异常识别','Anomaly detection','比对正常状态并留存证据。','Compares normal state and retains evidence.'),
 ticket:W('人工复核与工单','Human review and tickets','将不确定结果交给人员决策。','Escalates uncertain findings for human decision.'),
 dialogue:W('人机交互','Human interaction','提供可核实的提示与交接入口。','Provides verifiable prompts and hand-off.'),
 remote:W('远程感知与接管','Remote perception and takeover','传输现场状态，允许授权人员接管。','Streams site state for authorised takeover.'),
 safety:W('安全边界','Safety limits','管理限速、急停、权限和禁入区。','Manages speed, E-stop, permissions and exclusion zones.'),
 record:W('作业与追溯记录','Task and traceability logs','关联任务、位置、对象和证据。','Links tasks, positions, objects and evidence.')
};
const F=(tagzh,tagen,hw,sw)=>({tag:B(tagzh,tagen),hw,sw});
const forms={
 transport:F('移动载物，授权交接','Mobile payload and authorised hand-off',[['screen',0,-91],['carrier',30,-55],['load',-27,-47],['scanner',-29,-76],['lidar',-35,-22],['base',9,-8],['battery',-17,-8],['compute',22,-33],['safety',38,-16],['comm',27,-93]],['dispatch','map','nav','avoid','identity','record','safety']),
 inspect:F('移动感知，异常交人工复核','Mobile sensing with human review',[['rgb',0,-96],['thermal',28,-76],['env',-30,-76],['lidar',-31,-24],['base',7,-9],['compute',16,-44],['comm',28,-100],['battery',-16,-5],['safety',39,-17]],['dispatch','map','nav','avoid','anomaly','ticket','record','safety']),
 clean:F('覆盖清洁，按需补给','Coverage cleaning and on-demand service',[['brush',-43,-8],['tank',0,-51],['depth',32,-39],['lidar',-29,-64],['base',5,-11],['battery',-20,-33],['compute',20,-58],['safety',53,-19],['dock',-52,-27]],['dispatch','map','coverage','avoid','dose','record','safety']),
 manipulate:F('移动底盘与机械臂协同','Mobile base and arm coordination',[['arm',30,-71],['gripper',63,-25],['force',51,-45],['depth',0,-91],['lidar',-31,-20],['base',8,-8],['compute',-18,-52],['battery',-14,-2],['safety',35,-16]],['dispatch','map','nav','avoid','vision','grasp','record','safety']),
 sort:F('相机识别，机械臂分流','Vision sorting with arm diversion',[['rgb',0,-94],['arm',31,-73],['gripper',64,-26],['force',48,-45],['bin',-45,-28],['mount',-45,-7],['compute',0,-48],['safety',38,-12]],['dispatch','vision','grasp','sort','record','safety']),
 care:F('柔顺接触，护理人员监护','Compliant contact under staff supervision',[['soft',56,-29],['force',42,-52],['arm',31,-72],['depth',0,-94],['screen',-18,-52],['base',5,-8],['compute',-18,-72],['safety',-36,-18]],['dispatch','vision','grasp','dialogue','remote','record','safety']),
 guide:F('屏幕语音交互与带路','Screen and voice with guided travel',[['screen',0,-53],['audio',-30,-94],['rgb',0,-96],['lidar',-34,-20],['base',7,-8],['compute',26,-57],['comm',30,-94],['battery',-15,-4]],['dispatch','map','nav','avoid','dialogue','identity','safety']),
 assist:F('受控执行，人工确认','Supervised actuation and human confirmation',[['arm',30,-72],['gripper',62,-25],['depth',-4,-94],['force',49,-47],['tool',-45,-40],['base',-43,-7],['compute',2,-48],['safety',35,-13]],['dispatch','vision','grasp','dose','record','safety']),
 field:F('越野移动与受控田间作业','All-terrain travel and controlled field work',[['positioning',0,-92],['rgb',29,-73],['tool',55,-41],['tank',-30,-48],['rugged',6,-8],['compute',12,-52],['battery',-20,-15],['safety',38,-17]],['dispatch','map','nav','avoid','vision','coverage','dose','record','safety']),
 harvest:F('识别成熟目标，柔性采摘','Ripeness detection and compliant picking',[['rgb',0,-95],['arm',32,-72],['soft',64,-28],['force',48,-49],['bin',-44,-41],['rugged',6,-8],['compute',-17,-66],['battery',-19,-13],['safety',37,-14]],['dispatch','map','nav','vision','grasp','sort','record','safety']),
 remote:F('远程观察，授权操作与接管','Remote observation and authorised takeover',[['rgb',0,-94],['comm',30,-91],['arm',30,-70],['gripper',62,-24],['env',-28,-77],['base',8,-8],['compute',-18,-48],['battery',-19,-13],['safety',38,-16]],['remote','vision','nav','avoid','grasp','ticket','record','safety'])
};
const maturity={commercial:{label:B('已商用','In commercial use'),color:'#22A06B'},pilot:{label:B('试点验证','Piloting'),color:'#E8A317'},rnd:{label:B('研发阶段','In R&D'),color:'#7B61FF'}};
const defaults={transport:'commercial',inspect:'pilot',clean:'commercial',manipulate:'pilot',sort:'commercial',care:'pilot',guide:'commercial',assist:'pilot',field:'pilot',harvest:'pilot',remote:'pilot'};
function status(site,index,mode){if(site==='hospital'&&index===2)return 'rnd';if(site==='eldercare'&&mode==='care')return 'pilot';if(site==='mining'&&mode==='transport')return 'pilot';if(site==='construction'&&mode==='manipulate')return 'pilot';return defaults[mode]}
return {hardware,software,forms,maturity,status};
})();
