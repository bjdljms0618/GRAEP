/* 工厂应用演示数据。流程是典型产线任务示意，不指向某个已验收项目。 */
window.WRCO_FACTORY = (()=>{
const S=(zh,en)=>({zh,en});
const ZONES={
  receive:{name:S('来料月台','Receiving dock'),desc:S('托盘卸货、扫码建单，核对到货批次。','Unload pallets, scan arrivals and verify lots.'),point:[170,535],systems:['wms','barcode'],modules:['scanner','forklift']},
  buffer:{name:S('物料缓存区','Material buffer'),desc:S('周转料箱、缓存货位和线边补给队列。','Totes, buffer slots and line-side replenishment queues.'),point:[390,535],systems:['wms','fleet'],modules:['rack','amr']},
  machine:{name:S('加工工位','Machining cell'),desc:S('机床门、夹具和加工完成信号构成上下料闭环。','Machine door, fixture and cycle-complete signals form a tending loop.'),point:[610,280],systems:['plc','safety'],modules:['arm','gripper','fixture']},
  weld:{name:S('焊接工位','Welding cell'),desc:S('夹具定位、焊接轨迹及烟尘防护。','Fixture positioning, weld paths and fume protection.'),point:[610,535],systems:['plc','path','safety'],modules:['arm','welder','fixture']},
  assembly:{name:S('装配工位','Assembly cell'),desc:S('零件供给、定位、拧紧与装配结果记录。','Part supply, positioning, fastening and result logging.'),point:[870,280],systems:['vision','force','mes'],modules:['cobot','torque','camera']},
  inspect:{name:S('检测工位','Inspection cell'),desc:S('采图、缺陷判定、复判与质量追溯。','Image capture, defect decisions, review and traceability.'),point:[1125,280],systems:['vision','quality','mes'],modules:['camera','light','edge']},
  pack:{name:S('包装工位','Packing cell'),desc:S('规格识别、装箱、贴标和重量复核。','Identify format, box, label and check weight.'),point:[1330,535],systems:['vision','mes'],modules:['arm','scanner','scale']},
  dispatch:{name:S('成品出库','Outbound dock'),desc:S('码垛、库位确认和装车交接。','Palletise, confirm storage slots and hand off to transport.'),point:[1330,690],systems:['wms','fleet'],modules:['palletizer','amr','scanner']},
  control:{name:S('控制中心','Control room'),desc:S('订单、设备状态与异常工单的汇总点。','Orders, equipment states and exception tickets converge here.'),point:[870,690],systems:['mes','fleet','quality'],modules:['edge','network']},
  utility:{name:S('动力与设备区','Utilities & equipment'),desc:S('配电、空压、冷却等设施的状态巡检点。','Inspection points for power, compressed air and cooling assets.'),point:[390,280],systems:['patrol','safety'],modules:['thermal','sensor','mobile']},
  yardControl:{name:S('厂区监控中心','Campus control'),desc:S('对接资产台账、巡检排班、地图围栏与人工值守。','Connects asset registers, schedules, geofences and duty staff.'),point:[155,640],systems:['patrol','mes','safety'],modules:['edge','network']},
  yardGate:{name:S('厂门与围界','Gate and perimeter'),desc:S('校核门禁、周界告警、车辆人流与安全通行。','Checks access, perimeter alarms, mixed traffic and safe passage.'),point:[290,535],systems:['patrol','safety'],modules:['camera','mobile']},
  yardPower:{name:S('户外配电站','Substation'),desc:S('从安全距离读取表计、指示灯与热像；带电设备由专业人员处置。','Reads meters, indicators and thermal images from a safe distance; qualified staff handle live equipment.'),point:[460,225],systems:['patrol','safety'],modules:['thermal','camera']},
  yardAir:{name:S('空压与冷却站','Compressor and cooling'),desc:S('对比声学、温度、压力和泄漏迹象与设备负载基线。','Compares sound, temperature, pressure and leaks with load-aware baselines.'),point:[800,225],systems:['patrol'],modules:['sensor','thermal']},
  yardPipe:{name:S('管廊与阀组','Pipe rack and valves'),desc:S('在许可路径观察阀位、压力、泄漏和障碍物。','Observes valve position, pressure, leaks and obstacles from permitted routes.'),point:[1120,225],systems:['patrol','safety'],modules:['thermal','sensor']},
  yardLine:{name:S('车间外围','Workshop perimeter'),desc:S('检查外部状态灯、门禁及设备排风，不越过围栏。','Checks exterior status lights, access doors and ventilation without crossing guards.'),point:[1090,535],systems:['patrol','safety'],modules:['camera','thermal']},
  yardLoading:{name:S('装卸场与停车区','Loading yard'),desc:S('观察车流交叉口、消防通道占用及仓门状态。','Observes traffic conflict points, fire-lane obstruction and bay doors.'),point:[1340,535],systems:['patrol','safety'],modules:['camera','mobile']}
};
const SYSTEMS={
  mes:{name:S('制造执行系统 MES','Manufacturing execution system'),desc:S('记录订单、工序、工件身份和质量结果，贯穿单件追溯。','Links orders, operations, part identity and quality results for traceability.')},
  wms:{name:S('仓储管理系统 WMS','Warehouse management system'),desc:S('管理到货、库位、批次、出库与线边补料。','Manages arrivals, slots, lots, dispatch and line-side supply.')},
  plc:{name:S('PLC / 设备接口','PLC / machine interface'),desc:S('交换机床就绪、门锁、夹具和完成信号；须与设备安全逻辑分开设计。','Exchanges ready, door, fixture and cycle signals, with safety logic designed separately.')},
  fleet:{name:S('多机调度','Fleet management'),desc:S('按任务优先级、通道占用和电量调度 AMR，处理会车与人工接管。','Dispatches AMRs by priority, aisle occupancy and battery, including traffic and human takeover.')},
  vision:{name:S('机器视觉','Machine vision'),desc:S('定位零件、读取标签或识别表面缺陷；结果依赖采光和工件一致性。','Localises parts, reads labels or detects defects; lighting and part variation affect results.')},
  force:{name:S('力控与过程监测','Force and process monitoring'),desc:S('监测接触力、扭矩和装配过程曲线，发现卡滞及漏装。','Tracks force, torque and process curves to detect jams and missed assembly.')},
  path:{name:S('轨迹规划与离线编程','Path planning and offline programming'),desc:S('根据工件、夹具与工艺生成轨迹，换型后仍需现场校正。','Plans paths against parts, fixtures and process parameters, then calibrates after changeover.')},
  quality:{name:S('质量闭环','Quality feedback loop'),desc:S('把缺陷、复判及返修结果回写工件身份，并追溯问题工位。','Writes defects, reviews and rework back to part identity and the responsible station.')},
  barcode:{name:S('条码与批次追溯','Barcode and lot tracking'),desc:S('入厂扫描绑定物料批次、容器和流转任务。','Binds material lots, containers and movements at receiving.')},
  safety:{name:S('安全互锁','Safety interlocks'),desc:S('围栏门、光栅、急停与设备安全状态共同控制危险动作。','Guards, light curtains, e-stops and machine safety state gate hazardous motion.')},
  patrol:{name:S('设备巡检与异常识别','Equipment inspection and anomaly detection'),desc:S('按路线采集表计、温度、声学和告警状态，异常交由人员复核。','Collects meters, thermal, acoustic and alarm readings on a route, escalating exceptions for human review.')}
};
const MODULES={
  arm:{name:S('工业机械臂','Industrial robot arm'),role:S('抓取、搬运或沿轨迹加工。','Handles parts or follows process paths.')},
  cobot:{name:S('协作机械臂','Collaborative arm'),role:S('在风险评估后的工作区完成装配。','Assembles in a work area designed after risk assessment.')},
  gripper:{name:S('末端夹具','End effector'),role:S('按工件形状抓取，换型可能需要换爪。','Grips part geometry; changeover may require a tool change.')},
  fixture:{name:S('工装定位夹具','Locating fixture'),role:S('稳定工件位置，提供加工或焊接基准。','Holds parts against the machining or welding datum.')},
  amr:{name:S('移动机器人 AMR','Autonomous mobile robot'),role:S('按任务单进行厂内搬运与线边配送。','Moves goods and supplies lines according to dispatch tasks.')},
  forklift:{name:S('无人叉车','Autonomous forklift'),role:S('托盘出入库与月台交接。','Moves pallets between storage and docks.')},
  rack:{name:S('料箱与货架','Totes and racks'),role:S('标准化物料载具及可识别货位。','Standard containers and machine-readable slots.')},
  camera:{name:S('工业相机','Industrial camera'),role:S('抓取定位、装配确认或缺陷采图。','Positions parts, verifies assembly or captures defect images.')},
  light:{name:S('受控光源','Controlled lighting'),role:S('稳定表面成像，减少反光和环境光干扰。','Stabilises imaging against glare and ambient light.')},
  torque:{name:S('电动拧紧轴','Electric fastening spindle'),role:S('记录扭矩与角度，确认每颗螺钉。','Records torque and angle for each fastener.')},
  welder:{name:S('焊接电源与焊枪','Welding power source and torch'),role:S('执行焊接工艺并记录工艺参数。','Runs the weld process and logs parameters.')},
  scanner:{name:S('工业扫码器','Industrial scanner'),role:S('读取工件、料箱或托盘身份。','Reads part, tote or pallet identities.')},
  edge:{name:S('边缘计算单元','Edge compute unit'),role:S('在现场运行视觉推理和设备数据接口。','Runs on-site vision inference and device interfaces.')},
  scale:{name:S('称重与复核单元','Weighing unit'),role:S('复核包装重量与件数。','Checks package weight and count.')},
  palletizer:{name:S('码垛机器人','Palletising robot'),role:S('按箱型和层型生成稳定的托盘堆叠。','Stacks cases in a stable pallet pattern.')},
  network:{name:S('工业网络','Industrial network'),role:S('连接产线设备、MES、WMS 与移动机器人。','Connects shop-floor equipment, MES, WMS and mobile robots.')},
  thermal:{name:S('热成像相机','Thermal camera'),role:S('观察配电和轴承等设备的温度异常。','Checks thermal anomalies in electrical and mechanical assets.')},
  sensor:{name:S('声学与气体传感器','Acoustic and gas sensors'),role:S('采集异响、泄漏等风险信号。','Collects abnormal sound and leak indicators.')},
  mobile:{name:S('四足越野平台','Quadruped terrain platform'),role:S('沿许可道路跨越小坡和路缘，在设备外安全停靠。','Traverses permitted roads, shallow slopes and curbs, stopping safely outside equipment areas.')}
  ,lidar:{name:S('定位激光雷达','Localization LiDAR'),role:S('在厂区通道中定位并检测障碍。','Localises and detects obstacles in plant aisles.')}
  ,battery:{name:S('电池与电源管理','Battery and power management'),role:S('提供作业电力并报告剩余电量。','Powers tasks and reports charge state.')}
  ,estop:{name:S('急停与安全触边','E-stop and bumper'),role:S('在危险接触或人工急停时切断动作。','Stops motion on contact or operator E-stop.')}
  ,compute:{name:S('机器人本体主控','Onboard controller'),role:S('运行定位、感知、任务与控制逻辑。','Runs localization, perception, tasks and control.')}
  ,comm:{name:S('无线通信模组','Wireless connectivity'),role:S('与调度平台交换任务和状态。','Exchanges tasks and status with dispatch.')}
};
const ROBOTS={
  amr:{name:S('AMR 线边物流','AMR line-side logistics'),tag:S('移动搬运与调度','Mobile transport and dispatch'),systems:['fleet','wms','safety'],modules:['amr','scanner','rack','lidar','battery','estop','compute','comm']},
  tending:{name:S('上下料机械臂','Machine-tending arm'),tag:S('机床与夹具协同','Machine and fixture coordination'),systems:['plc','vision','safety','mes'],modules:['arm','gripper','camera','fixture','compute','estop']},
  cobot:{name:S('协作装配机器人','Collaborative assembly robot'),tag:S('柔性定位与拧紧','Flexible placement and fastening'),systems:['vision','force','mes','safety'],modules:['cobot','camera','torque','gripper','compute','estop']},
  welding:{name:S('焊接机器人','Welding robot'),tag:S('轨迹、工装与安全互锁','Paths, tooling and interlocks'),systems:['path','plc','safety','mes'],modules:['arm','welder','fixture','camera','compute','estop']},
  vision:{name:S('视觉检测单元','Vision inspection unit'),tag:S('采图、判定与复判','Capture, decide and review'),systems:['vision','quality','mes'],modules:['camera','light','edge','compute','estop']},
  palletizer:{name:S('自动码垛单元','Palletising unit'),tag:S('装箱、码垛与出库','Packing, palletising and dispatch'),systems:['vision','wms','mes'],modules:['arm','palletizer','scanner','scale','compute','estop']},
  patrol:{name:S('厂区四足巡检机器人','Campus quadruped inspection robot'),tag:S('热像、声学、表计与周界检查','Thermal, acoustic, meter and perimeter inspection'),systems:['patrol','fleet','safety','mes'],modules:['mobile','thermal','camera','sensor','edge','lidar','battery','estop','comm']}
};
const MATURITY={commercial:{name:S('已商用','In commercial use'),color:'#22A06B'},pilot:{name:S('试点验证','Piloting'),color:'#E8A317'},rnd:{name:S('研发阶段','In R&D'),color:'#7B61FF'}};
const P=(zone,tzh,ten,dzh,den,sw=[],hw=[],action='move')=>({zone,title:S(tzh,ten),detail:S(dzh,den),sw,hw,action});
const SCENES=[
  {id:'line-supply',group:'logistics',robot:'amr',name:S('线边物料配送','Line-side replenishment'),summary:S('从来料到生产工位：批次绑定、调度、交接与空箱回收。','From receiving to the line: lot binding, dispatch, hand-off and empty-tote return.'),
    objective:S('及时补料，不中断产线节拍。','Replenish the line before production stops.'),
    acceptance:[S('叫料至送达时间','Call-to-delivery time'),S('料箱与批次匹配率','Tote and lot match rate'),S('人工接管次数','Human takeover count')],
    barriers:[S('通道被临时占用时需重新规划或人工接管。','Blocked aisles require rerouting or human takeover.'),S('料箱标准不一致会增加装载与交接错误。','Inconsistent totes increase loading and hand-off errors.')],
    steps:[
      P('control','接收工位叫料','Receive material call','MES 发出下一批次工单，WMS 核对所需料箱与库存。','MES releases a job; WMS checks the required tote and stock.',['mes','wms'],['network'],'signal'),
      P('receive','到货扫码','Scan incoming lot','物料批次与托盘身份绑定，异常批次不入库。','Bind the material lot to its pallet; quarantine exceptions.',['barcode','wms'],['scanner','forklift'],'scan'),
      P('buffer','取出目标料箱','Collect the tote','调度 AMR 到缓存货位，读取料箱身份并确认装载。','Dispatch an AMR to the slot and verify the loaded tote.',['fleet','wms'],['amr','rack','scanner'],'pick'),
      P('assembly','送达线边','Deliver to the line','沿共享通道避让人员和叉车，到指定工位核对物料。','Yield to people and forklifts and verify the tote at the station.',['fleet','mes','safety'],['amr','scanner'],'deliver'),
      P('buffer','回收空箱','Return empty tote','回程带走空箱并更新容器状态。','Bring the empty tote back and update its status.',['fleet','wms'],['amr','rack'],'return')]
  },
  {id:'machine-tending',group:'production',robot:'tending',name:S('机床自动上下料','Machine tending'),summary:S('将来料、机床加工、出料和首件确认连成一个单元。','Connect part input, machining, output and first-part verification.'),
    objective:S('减少机床等待，同时保证夹持与工件身份正确。','Reduce machine idle time while maintaining correct clamping and part identity.'),
    acceptance:[S('单件上下料节拍','Load/unload cycle time'),S('夹持与定位成功率','Grip and positioning success'),S('设备异常停机时间','Exception downtime')],
    barriers:[S('机床门、夹具与机器人安全互锁必须逐台适配。','Machine doors, fixtures and robot safety interlocks need cell-level integration.'),S('毛坯偏差与切屑残留可能导致夹持失败。','Blank variation and chips can cause grip failures.')],
    steps:[
      P('buffer','领取待加工件','Collect raw part','扫码核对工件型号与工单。','Scan the part and match it to the job.',['mes','barcode'],['scanner','gripper'],'scan'),
      P('machine','等待设备就绪','Wait for machine ready','PLC 确认主轴停止、门已解锁、夹具允许动作。','PLC confirms spindle stop, door unlock and fixture permission.',['plc','safety'],['fixture','arm'],'signal'),
      P('machine','取出成品并装入毛坯','Unload and load','机械臂取出已加工件，清理定位面后放入新件。','The arm removes the finished part, clears the datum and loads a new blank.',['vision','plc'],['arm','gripper','camera'],'pick'),
      P('machine','夹紧并启动加工','Clamp and start','确认工件到位、夹具闭合、门锁闭合后启动。','Start only after part position, fixture and door are confirmed.',['plc','safety'],['fixture','camera'],'work'),
      P('inspect','首件检查与回写','Check first part','测量关键尺寸，结果绑定工件序列号并回传 MES。','Measure key dimensions and bind results to the part serial number.',['quality','mes'],['camera','edge'],'inspect')]
  },
  {id:'assembly',group:'production',robot:'cobot',name:S('柔性装配与拧紧','Flexible assembly and fastening'),summary:S('从零件定位、装配到逐颗拧紧及过程曲线留存。','From part localisation and placement to each fastener and its process curve.'),
    objective:S('面对多规格产品保持装配质量和换型速度。','Maintain quality and changeover speed across product variants.'),
    acceptance:[S('装配一次通过率','First-pass yield'),S('扭矩角度合格率','Torque-angle pass rate'),S('换型耗时','Changeover time')],
    barriers:[S('工件公差和软线束形变会影响抓取与插接。','Part tolerance and deformable harnesses challenge grasping and insertion.'),S('协作区域应按实际风险评估设计，不能只看设备名称。','Shared workspaces require task-specific risk assessment.')],
    steps:[
      P('control','读取产品配方','Load product recipe','MES 下发型号、装配顺序与拧紧参数。','MES sends the variant, sequence and torque settings.',['mes'],['network'],'signal'),
      P('buffer','备齐零件','Stage components','扫码核对当前型号所需的料盒和零件。','Scan and check bins and parts against the variant.',['barcode','mes'],['scanner','rack'],'scan'),
      P('assembly','视觉定位与装配','Locate and assemble','相机定位工件，机器人调整姿态并监测接触力。','Camera locates the part; the arm adjusts pose and monitors contact force.',['vision','force'],['cobot','camera','gripper'],'pick'),
      P('assembly','逐颗拧紧','Fasten each screw','记录每颗螺钉的扭矩、角度与对应位置。','Record torque, angle and position for every screw.',['force','mes'],['torque','cobot'],'work'),
      P('inspect','质量确认','Verify assembly','复核漏装与错装，异常件进入人工复判。','Check missing or incorrect parts and route exceptions to human review.',['vision','quality'],['camera','light'],'inspect')]
  },
  {id:'welding',group:'production',robot:'welding',name:S('机器人焊接单元','Robotic welding cell'),summary:S('工装定位、焊接轨迹、安全互锁与焊缝检测形成闭环。','Fixture positioning, weld paths, safety interlocks and seam inspection form one loop.'),
    objective:S('在稳定工艺条件下保证焊接质量与产线节拍。','Hold weld quality and cycle time under stable process conditions.'),
    acceptance:[S('焊缝一次合格率','Weld first-pass yield'),S('单件焊接节拍','Weld cycle time'),S('换型重新示教时间','Re-teaching time')],
    barriers:[S('工件装夹误差会直接传递到焊缝位置。','Fixture variation transfers directly to seam position.'),S('烟尘、火花和人员进入区域须纳入安全联锁。','Fumes, sparks and human entry must be covered by safety interlocks.')],
    steps:[
      P('buffer','核对焊接工件','Verify weld parts','扫描工件与工艺配方，确认材质和型号。','Scan the part and recipe to confirm material and variant.',['barcode','mes'],['scanner','fixture'],'scan'),
      P('weld','夹具定位','Clamp and locate','传感器确认定位销、夹紧力和工件到位。','Sensors verify locating pins, clamp state and part presence.',['plc','safety'],['fixture','camera'],'pick'),
      P('weld','执行焊接','Run weld path','围栏闭合后按配方轨迹焊接，监测电流和速度。','With the guard closed, follow the recipe path and monitor current and speed.',['path','plc','safety'],['arm','welder'],'work'),
      P('inspect','焊缝检测','Inspect seam','采图定位疑似缺陷，人工复判或返修。','Image suspected defects and route them to review or rework.',['vision','quality'],['camera','light'],'inspect'),
      P('control','参数回写','Log process results','焊接参数与检测结论绑定工件编号。','Bind weld parameters and inspection results to part ID.',['mes','quality'],['edge','network'],'signal')]
  },
  {id:'inspection',group:'quality',robot:'vision',name:S('视觉质检与返修闭环','Visual inspection and rework'),summary:S('采集图像、判定缺陷、人工复判，再把结果回写到工件。','Capture images, detect defects, review exceptions and write outcomes to the part record.'),
    objective:S('减少漏检，并让缺陷类型能够追溯和持续改进。','Reduce misses while making defect types traceable and improvable.'),
    acceptance:[S('漏检率与误报率','Miss and false-alarm rates'),S('单件检测节拍','Inspection cycle time'),S('复判一致性','Review agreement')],
    barriers:[S('反光、污渍和型号变化会引起图像分布漂移。','Glare, dirt and variant changes shift the image distribution.'),S('模型结果必须与人工复判和返修记录关联。','Model outputs must connect to human review and rework records.')],
    steps:[
      P('assembly','工件到达检测位','Part arrives','读取工件编号和上游工序记录。','Read part ID and upstream operation history.',['mes','barcode'],['scanner'],'scan'),
      P('inspect','多角度采图','Capture images','受控光源下采集关键表面和装配位置。','Capture critical surfaces and assembly points under controlled light.',['vision'],['camera','light'],'inspect'),
      P('inspect','缺陷判定','Detect defects','模型标出疑似缺陷区域并给出类型。','The model marks suspected defects and categories.',['vision','quality'],['edge','camera'],'signal'),
      P('inspect','人工复判','Human review','对低置信度或高风险结果人工确认，保留原图。','Review low-confidence or high-risk findings and retain source images.',['quality'],['edge'],'review'),
      P('control','返修结果回写','Close the rework loop','结果回写 MES，分析缺陷集中工位。','Write results to MES and identify contributing stations.',['quality','mes'],['network'],'signal')]
  },
  {id:'packing',group:'quality',robot:'palletizer',name:S('包装码垛与出库','Packing, palletising and dispatch'),summary:S('从包装规格识别到装箱复核、码垛和出库交接。','From packaging format to case verification, palletising and outbound hand-off.'),
    objective:S('提升出库吞吐并减少错箱、错标和倒垛。','Improve throughput while reducing wrong boxes, labels and unstable pallets.'),
    acceptance:[S('每小时处理箱数','Cases per hour'),S('错标与错箱率','Label and case mismatch rate'),S('垛型稳定性','Pallet stability')],
    barriers:[S('箱型和重量分布变化需要重新配置抓具与垛型。','Case and weight variation require new grippers and stacking patterns.'),S('包装线与出库系统的身份信息必须一致。','Packing and dispatch systems must agree on item identity.')],
    steps:[
      P('inspect','读取产品身份','Read product identity','读取工件序列号和包装要求。','Read the serial number and packing requirement.',['mes','barcode'],['scanner'],'scan'),
      P('pack','选箱与装箱','Select case and pack','按规格抓取产品并放入对应箱型。','Select the correct case and place the product.',['vision'],['arm','gripper'],'pick'),
      P('pack','称重贴标复核','Weigh and verify label','复核重量、件数与订单信息，避免错箱。','Check weight, count and order identity.',['vision','mes'],['scale','scanner'],'inspect'),
      P('dispatch','按垛型码垛','Palletise','根据箱型规划层型，码完扫描托盘号。','Plan a stack by case format and scan the finished pallet.',['wms','vision'],['palletizer','scanner'],'work'),
      P('dispatch','运送至出库位','Move to dispatch','AMR 交接托盘，WMS 更新位置与状态。','AMR hands off the pallet and WMS updates its location.',['fleet','wms'],['amr','scanner'],'deliver')]
  },
  {id:'equipment-patrol',group:'quality',robot:'patrol',name:S('厂区设备与安全巡检','Campus equipment and safety patrol'),summary:S('四足巡检机器人沿厂区许可道路检查配电、空压、管廊、车间外围和装卸场，异常由值班人员复核。','A quadruped patrols permitted campus roads across power, compressors, pipes, workshop and loading yard; staff review exceptions.'),
    objective:S('提前发现异常，保留可追溯的巡检记录。','Detect anomalies early with traceable inspection records.'),
    acceptance:[S('计划点位覆盖率与证据完整率','Checkpoint coverage and evidence completeness'),S('热像、声学、表计异常的复核准确率','Reviewed accuracy of thermal, acoustic and meter alerts'),S('告警到人工响应时间及工单闭环率','Alert-to-human response time and ticket closure')],
    barriers:[S('温度和声学基线因负载、天气而变化，应按资产和工况设阈值。','Thermal and acoustic baselines vary with load and weather; thresholds must be asset and condition specific.'),S('雨雪、台阶、车流、禁入区与无线盲区须逐段验证路线；危险设备由专业人员处置。','Validate rain, steps, traffic, restricted zones and wireless dead spots route by route; qualified staff handle hazardous assets.')],
    steps:[
      P('yardControl','排班与安全边界','Schedule and geofence','调取资产台账、点位清单、天气、车流与禁入区；人工确认本班路线。','Load asset register, checkpoints, weather, traffic and no-entry areas; staff approve the route.',['patrol','safety'],['edge','network'],'signal'),
      P('yardGate','厂门及周界检查','Inspect gate and perimeter','在混行路口让行车辆，拍摄门禁与围界告警状态。','Yield to vehicles at mixed crossings and capture access and perimeter-alarm state.',['patrol','safety'],['camera','mobile'],'inspect'),
      P('yardPower','配电站远距测温','Check substation safely','在隔离线外读取表计和热像，对照同负载基线；不操作带电设施。','Read meters and thermal images outside the boundary and compare load-aware baselines; never operate live equipment.',['patrol','safety'],['thermal','camera'],'inspect'),
      P('yardAir','空压机与冷却站','Check compressor and cooling','采集异响、温度和压力；风机启停与环境温度纳入判断。','Capture acoustic, temperature and pressure signals, accounting for fan state and ambient temperature.',['patrol'],['sensor','thermal'],'inspect'),
      P('yardPipe','管廊阀组巡查','Inspect pipes and valves','识别阀位、渗漏与通道障碍，疑似泄漏保持距离并上报。','Check valve position, seepage and obstacles; keep distance and escalate suspected leaks.',['patrol','safety'],['sensor','thermal'],'inspect'),
      P('yardLine','车间外围复核','Review workshop exterior','查看状态灯、排风和围栏门，不进入受限产线。','Check indicators, ventilation and guards without entering restricted production zones.',['patrol','safety'],['camera','thermal'],'inspect'),
      P('yardLoading','装卸区安全巡视','Review loading yard','识别消防通道占用、倒车风险与月台门异常；避开车辆作业路径。','Detect blocked fire lanes, reversing risks and abnormal bay doors while avoiding vehicle work paths.',['patrol','safety'],['camera','mobile'],'inspect'),
      P('yardControl','人工复核与维修闭环','Human review and maintenance','上传原图、热图、声学片段、位置和时间；值班人员分级复核，派单、处置、复测并归档。','Upload original image, thermal frame, audio, location and time; duty staff triage, assign, resolve, retest and archive.',['patrol','mes'],['edge','network'],'review')]
  },
  {id:'changeover',group:'production',robot:'cobot',name:S('多品种柔性换线','High-mix changeover'),summary:S('把配方切换、工具更换、首件验证和恢复生产连成可追溯流程。','Connect recipe change, tool swap, first-part check and restart in a traceable flow.'),
    objective:S('缩短换型停机窗口，防止旧料与新配方混用。','Shorten changeover downtime and prevent mixed materials or recipes.'),
    acceptance:[S('换线总时长','Total changeover time'),S('首件合格率','First-part yield'),S('混料事件数','Mixed-material incidents')],
    barriers:[S('工装是否标准化，比机器人动作速度更影响换型时间。','Tooling standardisation matters more than robot motion speed.'),S('首件验收和人工放行不可在流程图里省略。','First-part approval and human release must stay in the workflow.')],
    steps:[
      P('control','下发新配方','Issue new recipe','MES 锁定旧工单并发布新型号和工艺参数。','MES closes the prior job and releases the new variant and parameters.',['mes'],['network'],'signal'),
      P('buffer','隔离旧料并备新料','Clear and stage material','核对料盒、批次与待切换的工具。','Check totes, lots and the tools needed for the new run.',['wms','barcode'],['rack','scanner'],'scan'),
      P('assembly','更换工具与参数','Swap tools and settings','完成末端工具和拧紧配方切换，核对工位状态。','Change the end effector and fastening recipe, then check station state.',['plc','force','safety'],['cobot','gripper','torque'],'work'),
      P('inspect','首件检测','Inspect first part','按新型号标准检查尺寸、外观及装配结果。','Check dimensions, appearance and assembly against the new variant.',['vision','quality'],['camera','light'],'inspect'),
      P('control','人工放行复产','Release production','负责人确认首件和工艺参数后恢复批量生产。','A responsible operator approves the first part and process settings before restart.',['mes','quality'],['network'],'review')]
  }
];
const GROUPS=[{id:'logistics',name:S('厂内物流','Intralogistics')},{id:'production',name:S('生产作业','Production')},{id:'quality',name:S('质量、出库与巡检','Quality, dispatch & inspection')}];
return {ZONES,SYSTEMS,MODULES,ROBOTS,SCENES,GROUPS,MATURITY};
})();
