/* 场景子页任务定义；目录名称与应用标题来自 ../scenarios-data.js。 */
window.WRCO_SCENE_DETAILS=(()=>{
const S=(zh,en)=>({zh,en});
const A=(mode,route,zh,en,mzh,men)=>({mode,route,work:S(zh,en),metric:S(mzh,men)});
return {
warehouse:{zones:[S('收货月台','Receiving dock'),S('存储货架','Storage racks'),S('拣选区','Picking area'),S('包装线','Packing line'),S('出库口','Dispatch dock')],apps:[
 A('transport',[0,1,2,4],'无人叉车取托盘，按库位任务避让人员和车辆。','An autonomous forklift moves pallets to assigned slots while yielding to people and vehicles.','托盘交接与库位匹配','Pallet hand-off and slot match'),
 A('manipulate',[1,2,3,4],'移动机器人送来料箱，机械臂拆垛并把货物送到拣选位。','AMRs bring totes while an arm depalletises and feeds the pick station.','拣选正确率与箱体损伤','Pick accuracy and case damage'),
 A('sort',[2,3,1,4],'视觉识别异形件与软包，选择抓取点后分流装箱。','Vision locates irregular and soft-pack goods for grasping, routing and boxing.','分拣误投与抓取成功','Mis-sort and grasp success'),
 A('transport',[4,0,1,4],'AMR 在月台交接货物并逐区扫描库存，差异交仓管员复核。','An AMR handles dock hand-off and scans stock by zone, escalating variances to staff.','交接记录与库存差异','Hand-off records and stock variance'),
 A('inspect',[1,2,3,4],'按路线检查货架稳定性、消防通道与设备状态并上传证据。','Checks rack stability, exits and equipment condition along a route, retaining evidence.','点位覆盖与异常复核','Checkpoint coverage and anomaly review')]},
hospital:{zones:[S('药房','Pharmacy'),S('检验科','Laboratory'),S('病区','Wards'),S('公共走廊','Public corridors'),S('调度中心','Dispatch center')],apps:[
 A('transport',[0,3,2,4],'封闭舱体核对药品或标本身份，到病区由授权人员扫码签收。','A sealed carrier verifies medicine or specimen identity and hands off by authorised scan.','身份核对与交接记录','Identity and hand-off records'),
 A('clean',[4,3,2,4],'按院感分区清洁地面和高频接触面，进入病区前执行相应流程。','Cleans floors and touchpoints by infection-control zone and follows ward entry procedures.','清洁覆盖与人工复核','Cleaning coverage and human review'),
 A('assist',[4,2,2,4],'医生控制导航与辅助设备，手术决策和关键操作保留临床责任。','Clinicians control navigation and assistance while retaining clinical decision authority.','导航误差与人工确认','Navigation error and clinician confirmation'),
 A('care',[2,3,2,4],'康复机器人按治疗师设定的动作辅助训练，转运保持人工监护。','A rehabilitation robot assists therapist-set exercises; transfers remain supervised.','训练完成与舒适反馈','Exercise completion and comfort feedback'),
 A('inspect',[4,3,1,4],'巡检公区设备、通道与设施状态，异常提交后勤人员复核。','Inspects public corridors and facilities and escalates exceptions to facilities staff.','异常上报与响应时间','Exception reporting and response time')]},
eldercare:{zones:[S('护理站','Care station'),S('住户房间','Resident room'),S('活动区','Activity room'),S('餐厅','Dining room'),S('走廊','Corridor')],apps:[
 A('care',[0,1,1,0],'护理人员确认体位和禁忌后，机器人低速辅助移位或助浴。','After a carer checks posture and contraindications, a robot assists transfer or bathing at low speed.','舒适度、接管与安全停止','Comfort, takeover and safe stops'),
 A('transport',[0,3,1,0],'按住户身份配送餐食与药品，由护理人员完成核对交接。','Delivers meals and medication by resident identity; carers verify each hand-off.','错送率与签收完整度','Misdelivery and signed hand-off'),
 A('care',[0,2,2,0],'根据治疗师计划辅助动作练习，保留长者主动退出选择。','Supports therapist-planned exercises with an easy opt-out for residents.','参与率与人工干预','Participation and human intervention'),
 A('inspect',[0,4,1,0],'夜间巡查通道和房门状态，发现异常通知值班护理员。','Patrols corridors and door states at night, alerting the duty carer to exceptions.','告警准确与护理响应','Alert accuracy and carer response')]},
farm:{zones:[S('田间入口','Field entrance'),S('作物行','Crop rows'),S('灌溉区','Irrigation zone'),S('分级台','Grading station'),S('集货点','Collection point')],apps:[
 A('harvest',[0,1,3,4],'识别成熟果实，用柔性末端抓取并放入周转箱。','Identifies ripe produce, picks with a soft gripper and places it in a tote.','损伤率与单果成本','Damage rate and cost per fruit'),
 A('field',[0,1,2,4],'依据地块处方对目标区域精准喷洒，记录剂量和禁入范围。','Applies treatment to target areas by field prescription and records dose and exclusion zones.','用量与非目标漂移','Dose and off-target drift'),
 A('field',[0,1,2,4],'按行距播种除草并把收获物送到集货点。','Seeds and weeds by row spacing and transports harvest to collection.','漏作与地面通过率','Missed spots and terrain passability'),
 A('inspect',[0,1,2,4],'沿垄采集长势图像，检查灌溉阀门和漏水点。','Surveys crop growth by row and checks irrigation valves and leaks.','巡检覆盖与异常定位','Inspection coverage and anomaly location')]},
construction:{zones:[S('现场入口','Site entrance'),S('材料堆场','Material yard'),S('作业楼层','Work floor'),S('外立面','Facade'),S('安全指挥点','Safety desk')],apps:[
 A('inspect',[4,2,3,4],'依据设计模型进行测量放线和完成面扫描，异常交工程师复核。','Surveys and scans work against the design model, escalating deviations to engineers.','测量偏差与复核记录','Measurement deviation and review record'),
 A('transport',[1,0,2,4],'按吊装窗口把标准料架送到指定楼层交接点。','Moves standard material racks to a designated floor hand-off during lifting windows.','交付时间与误投','Delivery time and misplacement'),
 A('manipulate',[1,2,2,4],'在受控区域辅助钢筋、喷涂或表面作业，施工人员确认质量。','Assists rebar, spraying or surface work in a controlled area with crew quality approval.','作业质量与人工接管','Work quality and human takeover'),
 A('inspect',[4,3,2,4],'远程查看高处与狭小空间状态，标注隐患并通知安全员。','Remotely inspects elevated and confined locations, flagging hazards to safety staff.','隐患定位与响应','Hazard location and response')]},
energy:{zones:[S('运行中心','Operations center'),S('配电设施','Electrical assets'),S('光伏阵列','Solar array'),S('风机区域','Wind turbine'),S('维护站','Maintenance bay')],apps:[
 A('inspect',[0,1,3,4],'采集表计、热图和设备声学状态，异常由值班工程师复核。','Captures meters, thermal images and acoustic condition for duty-engineer review.','漏报率与告警响应','Miss rate and alert response'),
 A('clean',[4,2,2,4],'按积灰和天气窗口清洗组件，控制水量和表面接触力。','Cleans panels by dust and weather window, controlling water use and contact force.','发电改善与组件损伤','Generation improvement and panel damage'),
 A('assist',[0,3,3,4],'在停机和许可条件下辅助风机或高压设施检修。','Assists turbine or high-voltage maintenance only under shutdown and work permits.','停机窗口与安全确认','Outage window and safety approval'),
 A('remote',[0,1,3,0],'远程观察故障点并由人员决定隔离和处置动作。','Remotely observes faults while people decide isolation and intervention.','通信连续性与接管','Connectivity and takeover')]},
city:{zones:[S('运营中心','Operations center'),S('道路公园','Streets & parks'),S('地下管廊','Utility tunnel'),S('桥梁设施','Bridge assets'),S('园区节点','Campus node')],apps:[
 A('clean',[0,1,1,0],'按人流与天气安排道路和公园清扫，遇人主动减速避让。','Cleans streets and parks around foot traffic and weather, yielding to people.','清洁覆盖与接管','Cleaning coverage and takeover'),
 A('inspect',[0,2,3,0],'采集管廊渗漏、温度及桥梁可见缺陷，异常推送维护人员。','Captures tunnel leaks, heat and visible bridge defects for maintenance review.','定位精度与漏报','Location accuracy and missed findings'),
 A('transport',[0,4,1,0],'在许可路线内配送物品并引导访客到园区节点。','Delivers goods and guides visitors on permitted routes.','送达与路线合规','Delivery and route compliance'),
 A('remote',[0,4,2,0],'夜间巡逻并远程观察事件，紧急处置由值班人员决策。','Patrols at night and remotely observes events; duty staff decide responses.','告警准确与人员响应','Alert accuracy and staff response')]},
retail:{zones:[S('商场入口','Mall entrance'),S('店铺货架','Store shelves'),S('后场仓库','Backroom'),S('餐饮区','Food court'),S('公共走廊','Public corridor')],apps:[
 A('guide',[0,4,1,2],'根据商户目录回答问题并引导到对应店铺，避免虚构商品信息。','Answers from the verified tenant directory and guides customers without inventing stock facts.','到达率与回答准确','Arrival and answer accuracy'),
 A('transport',[2,4,1,2],'识别缺货货位并从后场搬运已核对的商品。','Detects low stock and moves verified items from the backroom.','补货准确与缺货时长','Restock accuracy and stockout time'),
 A('transport',[3,4,1,2],'在餐饮区取餐配送并回收餐盘，避开客流高峰。','Moves meals and returns trays while navigating peak foot traffic.','餐品稳定与交接','Meal stability and hand-off'),
 A('clean',[2,4,0,2],'闭店后按区域清洁公共通道和入口地面。','Cleans shared corridors and entrance floors by zone after closing.','清洁覆盖与人工返工','Cleaning coverage and human rework'),
 A('inspect',[2,4,0,2],'巡检机器人检查消防通道、门店外围和公共设施状态。','An inspection robot checks fire exits, storefront perimeters and public assets.','点位覆盖与异常复核','Checkpoint coverage and exception review')]},
education:{zones:[S('教学中心','Teaching center'),S('实训产线','Training line'),S('实验室','Laboratory'),S('校园道路','Campus route'),S('设备间','Plant room')],apps:[
 A('assist',[0,1,1,0],'教师设置安全边界，机器人执行可复现的产线实训动作。','The instructor sets safety limits while robots repeat observable line exercises.','考核一致性与安全停止','Assessment agreement and safe stops'),
 A('transport',[2,3,0,2],'按样本身份配送实验物资，交接由授权人员确认。','Moves labelled lab supplies with authorised hand-off.','样本身份与交接','Sample identity and hand-off'),
 A('guide',[0,3,2,0],'沿校内指定路线配送与接待，遇到学生主动避让。','Delivers and greets on designated campus routes while yielding to students.','到达率与避让','Arrival and yielding'),
 A('inspect',[0,4,3,0],'巡查设备设施并采集可授权共享的研究数据。','Inspects campus assets and gathers research data within permitted access.','点位覆盖与数据授权','Coverage and data permission')]},
home:{zones:[S('玄关','Entrance'),S('客厅','Living room'),S('厨房','Kitchen'),S('卫浴','Bathroom'),S('卧室','Bedroom')],apps:[
 A('clean',[0,1,3,0],'识别杂物和湿滑地面，按房间顺序清洁并避开住户。','Detects clutter and wet floors, cleaning by room while yielding to residents.','覆盖率与人工返工','Coverage and human rework'),
 A('manipulate',[4,1,4,1],'分类衣物并叠放在指定位置，遇不确定面料暂停请求确认。','Sorts and folds laundry in designated places, requesting help on uncertain fabrics.','叠衣质量与介入','Folding quality and intervention'),
 A('manipulate',[1,2,4,1],'按住户指令取放物品，碰到易碎或私人用品先确认。','Fetches and puts away items, seeking confirmation for fragile or private objects.','取放成功与损坏','Fetch success and damage'),
 A('care',[0,4,1,0],'提供日常提醒与轻度协助，紧急情况通知指定照护者。','Offers reminders and light assistance, contacting a designated carer in emergencies.','提醒到达与误报','Reminder delivery and false alarms'),
 A('inspect',[0,2,3,0],'在住户许可范围内检查灶具、水渍与异常告警，不拍摄私人区域。','With resident permission, checks stove state, leaks and alerts without imaging private areas.','异常复核与隐私边界','Anomaly review and privacy boundary')]},
airport:{zones:[S('出发大厅','Departures hall'),S('安检前区','Pre-security'),S('行李区','Baggage area'),S('登机口','Gate'),S('运维中心','Operations center')],apps:[
 A('guide',[0,1,3,4],'根据实时航班信息引导旅客，安检和登机决定由工作人员执行。','Guides passengers using current flight data; staff handle security and boarding decisions.','导引准确与信息更新','Guidance accuracy and freshness'),
 A('transport',[2,1,3,4],'在获准区域内转运行李并核对标签与交接记录。','Moves baggage within authorised zones and verifies tags and hand-offs.','行李身份与误送','Baggage identity and misdelivery'),
 A('clean',[4,0,3,4],'在人流低谷清洁公共区，进入高密度客流时减速或停机。','Cleans public zones off-peak and slows or stops in dense crowds.','覆盖率与避让','Coverage and yielding'),
 A('inspect',[4,0,3,4],'巡查通道、标识和设施外观，异常转给运维人员。','Inspects corridors, signage and visible assets for facilities-team review.','巡检覆盖与响应','Coverage and response')]},
office:{zones:[S('前台','Reception'),S('电梯厅','Lift lobby'),S('办公楼层','Office floor'),S('会议室','Meeting room'),S('机电间','Plant room')],apps:[
 A('transport',[0,1,2,0],'核对收件人及楼层权限，文件和快递由授权人员签收。','Verifies recipient and floor access; authorised staff sign for parcels and documents.','送达与错投','Delivery and misdelivery'),
 A('transport',[0,1,3,0],'按会议排期补充用品和饮水，会议后回收。','Restocks supplies and water by booking, then collects after the meeting.','准时率与物品核对','Punctuality and item check'),
 A('clean',[0,1,2,0],'避开办公高峰清洁楼层和公共走廊。','Cleans floors and shared corridors outside peak office hours.','清洁覆盖与干扰','Coverage and disruption'),
 A('inspect',[0,1,4,0],'夜间检查机电设备状态、通道和门禁异常。','Checks plant assets, corridors and access anomalies overnight.','异常上报与人工复核','Alert reporting and human review')]},
datacenter:{zones:[S('值班中心','Control desk'),S('机柜通道','Rack aisle'),S('配电间','Power room'),S('制冷间','Cooling plant'),S('备件库','Spare store')],apps:[
 A('inspect',[0,1,3,0],'热成像扫描机柜热点并关联设备台账。','Scans rack hotspots with thermal imaging and links findings to the asset register.','热点定位与误报','Hotspot location and false alarms'),
 A('inspect',[0,2,3,0],'读取表计并对比供配电阈值，异常由值班工程师确认。','Reads meters and power thresholds for duty-engineer confirmation.','读数准确与告警时延','Reading accuracy and alert latency'),
 A('transport',[4,1,2,0],'在授权通道配送备件，不碰触运行中机柜。','Delivers spare parts through authorised aisles without touching live racks.','备件身份与交接','Part identity and hand-off'),
 A('inspect',[0,1,2,0],'巡查门禁、漏水与环境状态，事件上传监控中心。','Inspects access, leaks and environment, sending events to the control desk.','点位覆盖与响应','Coverage and response')]},
port:{zones:[S('闸口','Gate'),S('堆场','Yard'),S('岸桥区','Quay crane'),S('轨道设施','Rail equipment'),S('调度中心','Dispatch center')],apps:[
 A('transport',[0,1,2,4],'按箱号和堆位调度运输车辆，吊装区由港口作业规程控制。','Dispatches vehicles by container and slot while lifting zones follow port work rules.','箱号匹配与交接','Container match and hand-off'),
 A('inspect',[0,1,2,4],'视觉读取箱号与位置，对遮挡和污损箱号人工复核。','Reads container IDs and positions, routing obscured markings to human review.','箱号识别与库存一致','ID recognition and stock consistency'),
 A('inspect',[4,2,3,4],'巡查岸桥结构和轨道设备可见异常，远离吊装禁入区。','Inspects visible crane and rail anomalies outside lifting exclusion zones.','点位覆盖与告警复核','Coverage and alert review'),
 A('remote',[4,2,1,4],'人员远程操控设备观察危险区域并决定处置。','Operators teleoperate equipment to observe hazards and decide actions.','通信与人工接管','Connectivity and takeover')]},
mining:{zones:[S('地面调度','Surface control'),S('装载区','Loading area'),S('运输巷道','Haulage tunnel'),S('设备点位','Asset checkpoint'),S('应急集结点','Emergency staging')],apps:[
 A('transport',[0,1,2,0],'按许可路线运输物料，遇人员与车辆交汇时让行。','Hauls material on approved routes, yielding at human and vehicle crossings.','路线覆盖与安全停止','Route coverage and safe stops'),
 A('inspect',[0,2,3,0],'测绘巷道并采集粉尘、气体与积水状况。','Maps tunnels and measures dust, gas and standing water.','地图更新与气体告警','Map updates and gas alerts'),
 A('inspect',[0,3,2,0],'远距离检查设备热异常与状态灯，异常交维修人员。','Checks asset heat and status indicators at distance for maintenance review.','热异常复核与响应','Thermal review and response'),
 A('remote',[4,2,3,0],'应急时远程进入批准区域侦察，处置由救援人员决策。','Teleoperates into approved zones for reconnaissance while responders decide actions.','通信连续与人员暴露','Connectivity and human exposure')]},
water:{zones:[S('中控室','Control room'),S('泵站','Pump station'),S('处理池','Treatment tanks'),S('管网接口','Pipeline access'),S('化验室','Laboratory')],apps:[
 A('inspect',[0,1,3,0],'读取泵站表计、声学与泄漏状态，异常通知值班人员。','Reads pump meters, acoustics and leaks for duty-staff review.','漏报率与定位','Miss rate and location'),
 A('inspect',[0,2,3,0],'观察池体表面和管网可达位置，密闭空间由人员许可。','Inspects tank surfaces and accessible pipe sections; confined spaces require human permits.','缺陷记录与覆盖','Defect records and coverage'),
 A('transport',[2,4,4,0],'按采样计划取样并记录容器、时间与交接人。','Moves samples by schedule, recording vessel, time and recipient.','样本追溯与时效','Sample traceability and time'),
 A('remote',[0,2,3,0],'在批准的停机窗口远程清淤或维护，现场人员监护。','Desilts or maintains remotely within approved outages under on-site supervision.','停机窗口与接管','Outage window and takeover')]},
recycling:{zones:[S('来料入口','Receiving'),S('分拣输送线','Sorting conveyor'),S('危险物隔离区','Hazard isolation'),S('打包区','Baling area'),S('出库口','Dispatch')],apps:[
 A('sort',[0,1,3,4],'视觉区分可回收类别，机械臂按材质分流。','Vision identifies recyclable classes and an arm routes material by type.','纯度与漏分','Purity and missed items'),
 A('inspect',[0,1,2,4],'识别电池、锐器或异常物并转入人工确认的隔离流程。','Flags batteries, sharps or anomalies for human-confirmed isolation.','危险物漏检与复核','Hazard misses and review'),
 A('manipulate',[1,3,4,4],'按材质压包并搬运到对应出库位。','Bales material by type and transports it to the correct dispatch bay.','包型稳定与错投','Bale stability and misrouting'),
 A('inspect',[0,1,3,4],'巡查输送线卡堵、温升和消防通道状态。','Inspects conveyor jams, heat rises and fire exits.','告警时延与响应','Alert latency and response')]}
};
})();
