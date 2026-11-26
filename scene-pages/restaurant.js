/* Restaurant-specific illustrated world and per-application choreography. */
(()=>{
const D=window.WRCO_RESTAURANT,C=window.WRCO_RESTAURANT_COMPONENTS,SUP=window.WRCO_SUPPLIERS,M=window.WRCO_SCENARIOS.find(s=>s.id==='restaurant');
const $=id=>document.getElementById(id),T=o=>o?.[L]??o?.zh??'',e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\"':'&quot;'}[c]));
const TECH={'POS':'POS','任务调度':'Task dispatch','路径规划':'Route planning','出餐系统':'Kitchen display','载物层板':'Tiered tray','动态避障':'Dynamic obstacle avoidance','深度相机':'Depth camera','桌号核对':'Table verification','交互屏':'Interaction display','交接记录':'Hand-off log','托盘传感器':'Tray sensor','调度系统':'Fleet dispatch','充电桩':'Charging dock','餐桌状态':'Table status','舱门监测':'Door sensing','移动底盘':'Mobile base','重量检测':'Load sensing','防洒托盘':'Spill-resistant tray','会车调度':'Traffic coordination','避障雷达':'Obstacle LiDAR','舱体电子锁':'Compartment lock','清洁记录':'Cleaning log','清洁计划':'Cleaning schedule','补给站':'Service station','覆盖规划':'Coverage planning','滚刷与吸水模组':'Brush and suction unit','污渍识别':'Stain detection','清洁剂控制':'Detergent dosing','地面传感器':'Floor sensor','人工复核':'Human review','任务日志':'Task log','巡检系统':'Inspection platform','资产台账':'Asset register','路线管理':'Route management','可见光相机':'RGB camera','热成像':'Thermal imaging','设备状态识别':'Equipment-state recognition','异常识别':'Anomaly detection','环境传感器':'Environmental sensor','工单系统':'Ticketing system','订单系统':'Order system','配方管理':'Recipe management','视觉定位':'Visual positioning','机械臂夹爪':'Arm and gripper','配方控制':'Recipe control','液位传感器':'Level sensor','过程监测':'Process monitoring','视觉检测':'Visual inspection','安全互锁':'Safety interlock','清洁流程':'Cleaning protocol','食品接触模组':'Food-contact module'};
Object.assign(TECH,{'机械臂自检':'Arm self-check','力控夹爪':'Force-controlled gripper','载物稳定':'Load stability','桌面感知':'Tabletop perception','安全力控':'Safe force control','交接确认':'Delivery confirmation'});
const TL=x=>L==='zh'?x:TECH[x]||x;
const FORM={server:{name:{zh:'三层托盘送餐机器人',en:'Three-tier serving robot'},hw:{zh:'分层载物盘 · 桌号屏 · 避障相机 · 移动底盘',en:'Tiered trays · table display · obstacle camera · mobile base'}},serverArm:{name:{zh:'单臂移动取餐上菜机器人',en:'Single-arm mobile serving robot'},hw:{zh:'移动底盘 · 载物托盘 · 单机械臂 · 食品级夹爪 · 力觉与视觉传感器',en:'Mobile base · load tray · single arm · food-safe gripper · force and vision sensors'}},collector:{name:{zh:'封闭舱餐具回收机器人',en:'Enclosed dish collection robot'},hw:{zh:'防洒分层舱 · 舱门锁 · 称重传感器 · 移动底盘',en:'Spill-resistant shelves · door lock · load sensor · mobile base'}},cleaner:{name:{zh:'洗吸一体清洁机器人',en:'Scrubber-dryer robot'},hw:{zh:'滚刷 · 吸水扒 · 清水污水箱 · 避障传感器',en:'Brush · squeegee · clean and waste tanks · obstacle sensors'}},patrol:{name:{zh:'移动安防巡检机器人',en:'Mobile inspection robot'},hw:{zh:'云台相机 · 热成像 · 环境传感器 · 移动底盘',en:'Pan-tilt camera · thermal imager · environmental sensors · mobile base'}},arm:{name:{zh:'固定工位备餐机械臂',en:'Fixed prep workcell arm'},hw:{zh:'工业机械臂 · 食品接触夹爪 · 视觉相机 · 安全互锁',en:'Industrial arm · food-contact gripper · camera · safety interlock'}}};
let L='zh';try{L=localStorage.getItem('wrco-home-lang')||localStorage.getItem('wrco-lang')||'zh'}catch(_){}if(!['zh','en'].includes(L))L='zh';
let app=0,step=0,playing=true,speed=1,others=true,follow=false,detail={kind:'overview'},timer=null,last=null,elapsed=0,frameAt=0,raf=0;
const deliveryRoute={pass:[550,415],table:[840,535]};
const toTable=[deliveryRoute.pass,[520,485],[645,485],[645,562],[840,562],deliveryRoute.table];
const inbound=[...toTable].reverse();
const deliveryDurations=[2000,4600,5700,5000,5700];
const R={dock:[390,760],service:[535,665],tableA:[840,535],tableB:[1240,535],aisle:[990,562],kitchen:[550,415],return:[335,645],prep:[247,255]};
const hall=[R.dock,[540,740],[645,740],[645,562]],tableBRoute=[...hall,[1240,562],R.tableB],tableARoute=[...hall,[840,562],R.tableA];
const dishRoom=[R.aisle,[645,562],[520,562],[430,562],R.return];
const serviceToAisle=[R.service,[520,740],[645,740],[645,562],R.aisle];
const applicationPaths={
 collection:[[R.dock],tableBRoute,[R.tableB],[R.tableB,[1240,562],R.aisle],dishRoom,[R.return,[430,650],[520,650],[520,740],R.dock]],
 cleaning:[[R.dock],tableARoute,[R.tableA,[840,562],[1120,562],[1240,562],R.tableB],[R.tableB,[1240,562],R.aisle],dishRoom,[R.return,[430,650],[520,650],[520,740],R.dock]],
 patrol:[[R.service],serviceToAisle,[R.aisle,[645,562],[645,485],[520,485],R.kitchen],[R.kitchen,[520,485],[520,562],[430,562],R.return],[R.return,[430,562],[520,562],[520,665],R.service]],
 prep:[[R.prep],[R.prep],[R.prep],[R.prep],[R.prep],[R.prep]]
};
const applicationDurations={collection:[2300,6800,5100,5000,6500,6200],cleaning:[2800,7400,7300,4900,6400,6000],patrol:[2600,7100,6600,6500,6000],prep:[2800,5600,4700,4600,5200,4500]};
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function along(points,t){const lens=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1])),total=lens.reduce((a,b)=>a+b,0);let d=clamp(t)*total;for(let i=0;i<lens.length;i++){if(d<=lens[i]||i===lens.length-1){const f=lens[i]?d/lens[i]:0;return [points[i][0]+(points[i+1][0]-points[i][0])*f,points[i][1]+(points[i+1][1]-points[i][1])*f]}d-=lens[i]}return points.at(-1)}
const scene=()=>D.scenes[app],current=()=>scene().steps[step];
const U={zh:{back:'← 全部应用场景',title:'餐厅场景 · 机器人应用全景',badge:'现场任务演示',robots:'参与的机器人',fac:'现场设施与交接',tech:'当前步骤技术',metric:'建议验收指标',barrier:'落地边界',hint:'点击机器人、餐桌、出餐口和设备查看详情',follow:'镜头跟随',others:'显示其他机器人',pause:'暂停',play:'播放',prev:'上一步',next:'下一步',restart:'重播本流程',step:'步骤',overview:'← 返回场景概览',staff:'工作人员',note:'任务与路径是应用探索示意。',wait:'当前作业点',systems:'软件与系统',hardware:'机器人硬件'},en:{back:'← All application settings',title:'Restaurant · Robot Applications',badge:'Illustrative on-site workflow',robots:'Robot in the flow',fac:'Facilities and hand-offs',tech:'Technology in this step',metric:'Suggested acceptance measures',barrier:'Deployment boundary',hint:'Click a robot, table, pass or equipment for details',follow:'Follow camera',others:'Show other robots',pause:'Pause',play:'Play',prev:'Previous',next:'Next',restart:'Replay',step:'Step',overview:'← Scene overview',staff:'Staff member',note:'Tasks and routes illustrate application exploration.',wait:'Active work point',systems:'Software and systems',hardware:'Robot hardware'}};
const I='#263651',stroke=`stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const rect=(x,y,w,h,fill,rx=0,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${attr}/>`;
const line=(d,color=I,w=3)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const label=(x,y,zh,en)=>`<text x="${x}" y="${y}" class="room-label">${e(L==='zh'?zh:en)}</text>`;
function person(x,y,role){let color=role==='chef'?'#F0F4F8':role==='guest'?'#8CB7E4':'#EDAD59';return `<g transform="translate(${x} ${y})" class="person">${rect(-7,-19,6,19,I,2)}${rect(2,-19,6,19,I,2)}${rect(-15,-61,30,43,color,9,stroke)}<circle cy="-74" r="12" fill="#F2C6A3" ${stroke}/>${role==='chef'?rect(-18,-93,36,8,'#fff',5,stroke):''}</g>`}
function table(x,y,n,meal=false){return `<g class="facility" data-zone="${n==='08'?'tableA':'tableB'}" transform="translate(${x} ${y})"><ellipse cy="8" rx="83" ry="48" fill="#E4B98B" ${stroke}/><ellipse cy="2" rx="72" ry="38" fill="#FFE8C8" ${stroke}/>${meal?`<g class="meal"><ellipse cx="-19" cy="-6" rx="20" ry="10" fill="#fff" ${stroke}/><circle cx="-20" cy="-6" r="7" fill="#D68B51"/><ellipse cx="31" cy="10" rx="15" ry="8" fill="#fff" ${stroke}/></g>`:''}<text class="table-number" y="-69" text-anchor="middle">${n}</text></g>`}
function appliance(x,y,kind){if(kind==='stove')return `<g transform="translate(${x} ${y})">${rect(-48,-35,96,70,'#C2D2DB',7,stroke)}${[-26,25].map(cx=>`<ellipse cx="${cx}" cy="-4" rx="17" ry="11" fill="#3E536D" ${stroke}/>`).join('')}${rect(-36,23,72,6,'#7E96A7',2)}</g>`;if(kind==='fridge')return `<g transform="translate(${x} ${y})">${rect(-42,-93,84,110,'#E6F1F5',8,stroke)}${line('M-42-36h84')}${line('M27-20v17M27-73v18')}</g>`;return `<g transform="translate(${x} ${y})">${rect(-36,-70,72,86,'#C9DFE7',7,stroke)}${rect(-29,-60,58,16,'#3E536D',3)}${line('M-20-34h40M-20-18h40')}</g>`}
function world(){const sc=scene(),st=current(),active=st.zone,serving=['delivery','delivery-high'].includes(sc.id);
 const zone=(id,content)=>`<g data-zone="${id}" class="facility ${active===id?'on':''}">${content}</g>`;
 let out=`<defs><pattern id="tile" width="52" height="52" patternUnits="userSpaceOnUse">${rect(0,0,52,52,'#FFF3E4')}${line('M52 0H0V52','#E9D5C4',1)}</pattern><pattern id="kitchenTile" width="42" height="42" patternUnits="userSpaceOnUse">${rect(0,0,42,42,'#E4EDF1')}${line('M42 0H0V42','#C7D7DF',1)}</pattern><pattern id="yard" width="22" height="22" patternUnits="userSpaceOnUse">${rect(0,0,22,22,'#CFA57F')}<circle cx="7" cy="10" r="2" fill="#BC8D69"/></pattern></defs>`;
 out+=rect(0,0,1600,900,'#A9D8ED')+`<circle cx="1515" cy="48" r="27" fill="#FFD05B"/>`+rect(0,822,1600,78,'url(#yard)');
 out+=rect(25,60,1550,763,'#3D4F68',14)+rect(34,79,1532,728,'url(#tile)',2);
 out+=rect(34,79,560,365,'url(#kitchenTile)')+rect(34,444,408,248,'#DDEBF2')+rect(442,444,152,248,'#F6E7D7')+rect(34,692,560,115,'#D9E8E6');
 out+=rect(594,79,970,728,'#FFF1DE')+rect(608,477,90,320,'#F9E6CE')+rect(608,524,930,75,'#F9E6CE')+`<path d="M594 79V807M34 444h560M442 444v248M34 692h560" ${stroke} fill="none"/>`;
 out+=`<path d="M594 391v127M594 699v93" stroke="#FFF1DE" stroke-width="13"/><path d="M478 444h93" stroke="#E4EDF1" stroke-width="15"/><path d="M442 515v88M448 692h115" stroke="#D9E8E6" stroke-width="13"/>`;
 out+=rect(34,62,1532,32,'#3D4F68',5)+rect(1268,47,245,34,'#fff',6,stroke)+`<text x="1390" y="70" class="sign" text-anchor="middle">RESTAURANT</text>`;
 out+=label(62,126,'后厨 · 备餐区','KITCHEN / PREP')+label(62,482,'回收与洗碗区','DISH ROOM')+label(458,482,'服务台','SERVICE')+label(64,727,'充电与补给','DOCK / REFILL')+label(632,127,'堂食区 · 客人动线','DINING / GUEST FLOW');
 // Kitchen worktop, equipment and pass.
 out+=zone('prep',`${rect(65,166,320,20,'#96AFC0',4,stroke)}${rect(70,186,18,218,'#CBDCE4')}${rect(360,186,18,218,'#CBDCE4')}${appliance(145,258,'stove')}${appliance(300,248,'fridge')}${rect(175,157,58,9,'#E3B574',3)}${rect(240,148,20,18,'#F9F9F9',4,stroke)}${line('M252 148v-22h24','#405A6A',4)}${serving||sc.id==='prep'?'':person(400,353,'chef')}`);
 out+=zone('kitchen',`${rect(430,200,151,25,'#9DADB9',5,stroke)}${rect(439,224,18,171,'#B9CAD4')}${rect(557,224,18,171,'#B9CAD4')}${rect(445,138,118,47,'#293B59',5,stroke)}<text x="504" y="169" text-anchor="middle" fill="#9FE5D7" font-weight="900" font-size="19">08 · 12</text>${rect(461,202,28,12,'#fff',5,stroke)}${rect(501,202,28,12,'#fff',5,stroke)}${rect(541,202,28,12,'#fff',5,stroke)}${label(444,412,'出餐交接','PICKUP PASS')}`);
 // Return machinery and separate dirty traffic.
 out+=zone('return',`${rect(61,541,339,22,'#9DADB9',4,stroke)}${rect(75,562,18,104,'#CADCE5')}${rect(378,562,18,104,'#CADCE5')}${[0,1,2].map(i=>`<ellipse cx="${121+i*24}" cy="542" rx="17" ry="7" fill="#fff" ${stroke}/>`).join('')}${appliance(302,640,'washer')}${line('M88 584h75M88 608h75','#708B9D',5)}`);
 out+=zone('service',`${rect(464,584,111,67,'#C89D76',8,stroke)}${rect(466,571,107,16,'#E0BB91',4)}${rect(493,525,47,40,'#293B59',5,stroke)}${rect(499,532,35,27,'#8FDDCF',3)}${['collection','patrol','prep'].includes(sc.id)?'':person(552,688,'staff')}`);
 out+=zone('dock',`${[88,195,301].map(x=>`<g>${rect(x,758,56,45,'#EDF8F6',5,stroke)}${line(`M${x+20} 780l8-12-1 11h10l-11 16`,'#12A590',3)}</g>`).join('')}${rect(440,751,122,44,'#B9D5D4',6,stroke)}`);
 // Dining furniture and lounge details.
 out+=`${[727,1037,1351].map(x=>`<path d="M${x} 80v57" stroke="${I}" stroke-width="3"/><path d="M${x-18} 143h36l-7-14h-22z" fill="#F6C66E" ${stroke}/>`).join('')}`;
 out+=`${[771,1088,1405].map(x=>`<g>${rect(x-61,162,122,61,'#B9DEEB',5,stroke)}${line(`M${x} 162v61M${x-61} 193h122`,'#fff',4)}</g>`).join('')}`;
 out+=`${[[782,270],[1160,270],[782,638],[1220,638]].map(([x,y])=>`<g>${rect(x-73,y-38,147,70,'#DCE7DF',15,stroke)}${rect(x-65,y-23,130,55,'#91BEAB',11)}${rect(x-61,y+30,20,12,'#46566D',2)}${rect(x+43,y+30,20,12,'#46566D',2)}</g>`).join('')}`;
 const foodOn08=serving&&step>=4,foodOn12=sc.id==='collection'&&step<2;
 out+=table(844,428,'08',foodOn08)+table(1243,428,'12',foodOn12);
 out+=`${[[735,410],[953,420],[1133,410],[1350,420]].map(([x,y],i)=>`<g>${rect(x-24,y-28,48,57,i%2?'#7BA9CC':'#E6A2A2',11,stroke)}${rect(x-17,y+28,7,26,I,2)}${rect(x+11,y+28,7,26,I,2)}</g>`).join('')}`;
 out+=person(1130,340,'guest')+person(1482,572,'guest');
 out+=zone('aisle',`${line('M635 562H1518','#F0CE9B',18)}${line('M635 562H1518','#fff',3)}`);
 out+=`<g class="facility" data-zone="tableA"><circle cx="844" cy="427" r="113" fill="transparent"/></g><g class="facility" data-zone="tableB"><circle cx="1243" cy="427" r="113" fill="transparent"/></g>`;
 out+=`<path class="task-route" d="${(serving?[...toTable,...inbound.slice(1)]:applicationPaths[sc.id].flatMap((path,i)=>i?path.slice(1):path)).map((p,i)=>`${i?'L':'M'}${p[0]} ${p[1]}`).join(' ')}"/>`;
 const z=D.Z[active];out+=`<circle class="focus-ring" id="focusRing" cx="${z.x}" cy="${z.y-22}" r="66"/><g class="focus-badge" transform="translate(${Math.min(z.x+55,1450)} ${z.y-100})">${rect(0,0,L==='zh'?108:150,26,'#1C9289',13)}<text x="12" y="18" fill="#fff" font-size="13" font-weight="900">${e(T(z.name))}</text></g>`;
 out+=`<g id="extras"></g><g id="robots"></g><g id="bubble"></g>`;
 return out;
}
function robot(form){
 const base='<ellipse cx="0" cy="7" rx="47" ry="8" fill="#263651" opacity=".13"/>';
 const wheels='<circle cx="-24" cy="-3" r="8" fill="#263651"/><circle cx="24" cy="-3" r="8" fill="#263651"/>';
 const head=`${rect(-20,-107,40,25,I,9)}<circle cx="-8" cy="-95" r="4" fill="#35C9B3"/><circle cx="9" cy="-95" r="4" fill="#35C9B3"/>`;
 if(form==='cleaner')return base+wheels+rect(-48,-22,96,23,'#A5D9CE',10,stroke)+`<path d="M-42-23v-35q42-28 84 0v35z" fill="#C7E8DD" ${stroke}/>`+rect(-31,-55,26,28,'#E7F8F2',5,stroke)+rect(6,-55,26,28,'#B9DBE8',5,stroke)+line('M-5-55v28','#4A7085',3)+rect(-28,-77,56,15,'#31576C',7,stroke)+`<circle cy="-70" r="5" fill="#55D4C0"/><path d="M-55-11H55" stroke="#167E7B" stroke-width="8" stroke-linecap="round"/><circle cx="-40" cy="-9" r="10" fill="#E5F2E9" ${stroke}/><circle cx="40" cy="-9" r="10" fill="#E5F2E9" ${stroke}/>`;
 if(form==='patrol')return base+wheels+rect(-43,-22,86,21,'#C6DCE4',9,stroke)+rect(-35,-75,70,54,'#F5D49E',12,stroke)+rect(-25,-64,50,22,'#EAF4F5',5,stroke)+`<circle cx="-11" cy="-53" r="7" fill="#41627A"/><circle cx="13" cy="-53" r="7" fill="#D26E50"/>`+line('M0-75v-12',I,5)+rect(-26,-111,52,25,'#304B65',7,stroke)+`<circle cx="-12" cy="-99" r="6" fill="#74D7CD"/><circle cx="11" cy="-99" r="6" fill="#E88662"/>`+line('M-28-73l-12-12M30-74l12-10',I,3)+`<circle cx="-42" cy="-85" r="5" fill="#E4F3F1" ${stroke}/>`;
 if(form==='serverArm')return base+wheels+rect(-34,-26,68,22,'#E7EDF1',9,stroke)+rect(-33,-58,66,10,'#EEB76C',4,stroke)+rect(-25,-92,50,38,'#F8FAF7',9,stroke)+head+`<g class="serving-arm"><path d="M24-77L48-88L69-63" fill="none" stroke="${I}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M24-77L48-88L69-63" fill="none" stroke="#E9AA61" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><circle cx="48" cy="-88" r="8" fill="#F5D4A0" ${stroke}/><path d="M69-63l10 11m-10-11 16-1" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/></g>${rect(-18,-46,36,8,'#F6D59E',4,stroke)}`;
 if(form==='server')return base+wheels+rect(-30,-26,60,19,'#F4EFE8',10,stroke)+line('M-7-26v-67M7-26v-67',I,7)+[-85,-63,-41].map(y=>rect(-38,y,76,7,'#EDAA67',3,stroke)).join('')+head+`<g class="cargo">${rect(-18,-89,36,7,'#fff',4,stroke)}<circle cx="0" cy="-100" r="10" fill="#F0BA6B" ${stroke}/></g>`;
 if(form==='collector')return base+wheels+rect(-38,-75,76,65,'#C7D8E2',9,stroke)+rect(-34,-69,68,15,'#354D69',3)+rect(-31,-48,62,34,'#96B9C4',5,stroke)+line('M-31-31h62','#354D69',3)+rect(-17,-91,34,17,'#334D64',6)+`<g class="cargo"><ellipse cx="0" cy="-54" rx="19" ry="6" fill="#fff" ${stroke}/><ellipse cx="0" cy="-43" rx="19" ry="6" fill="#fff" ${stroke}/></g>`;
 return base+rect(-62,-6,124,14,'#52677D',3,stroke)+[-46,46].map(x=>`<circle cx="${x}" cy="1" r="4" fill="#F5C970" stroke="${I}" stroke-width="2"/>`).join('')+rect(-32,-45,58,43,'#A9C3CF',7,stroke)+`<g class="prep-arm"><path d="M-5-44l-22-30 14-16 31 30 30-33" fill="none" stroke="#EAAF68" stroke-width="13" stroke-linejoin="round"/><circle cx="-20" cy="-82" r="8" fill="#334D64"/><circle cx="17" cy="-60" r="8" fill="#334D64"/>${line('M48-93l12 16-7 12',I,7)}${rect(57,-71,15,20,'#F9F9F2',3,stroke)}</g>`;
}
function employee(role){const col=role==='chef'?'#F5F8FA':'#ECA758';return `<ellipse cy="5" rx="22" ry="5" fill="#23304A" opacity=".12"/><g class="left-leg">${rect(-10,-31,8,30,I,3)}</g><g class="right-leg">${rect(3,-31,8,30,I,3)}</g>${rect(-19,-69,38,39,col,9,stroke)}<g class="left-arm">${line('M-17-60l-16 24',I,8)}</g><g class="right-arm">${line('M17-60l21 20',I,8)}</g><circle cy="-83" r="13" fill="#F2C8A4" ${stroke}/>${role==='chef'?rect(-19,-105,38,9,'#fff',5,stroke):`<path d="M-13-87q13-17 26 0" fill="#4F413B"/>`}`}
function dish(){return `<ellipse cy="0" rx="23" ry="8" fill="#fff" ${stroke}/><circle cy="-4" r="10" fill="#E0A26B" ${stroke}/><circle cx="7" cy="-8" r="4" fill="#84B474"/>`}
function drawDeliveryFrame(raw){
 const p=ease(raw),advanced=scene().id==='delivery-high',a=$('activeRobot'),chef=$('chefActor'),waiter=$('waiterActor'),plate=$('plateActor');
 if(!a||!chef||!waiter||!plate)return;
 let rp=step===2?along(toTable,p):step===3?deliveryRoute.table:step===4?along(inbound,p):deliveryRoute.pass;
 const chefBase=[414,365],waiterBase=[973,535];let cp=chefBase,wp=waiterBase;
 if(step===1){const reach=p<.55?ease(p/.55):1-ease((p-.82)/.18);cp=[chefBase[0]+67*reach,chefBase[1]+44*reach]}
 if(step===3){const reach=p<.48?ease(p/.48):1-ease((p-.82)/.18);wp=[waiterBase[0]-72*reach,waiterBase[1]-8*reach]}
 a.setAttribute('transform',`translate(${rp[0].toFixed(1)} ${(rp[1]+((step===2||step===4)?Math.sin(raw*25)*1.2:0)).toFixed(1)})`);
 chef.setAttribute('transform',`translate(${cp[0].toFixed(1)} ${cp[1].toFixed(1)})`);
 waiter.setAttribute('transform',`translate(${wp[0].toFixed(1)} ${wp[1].toFixed(1)})`);
 chef.style.display=advanced?'none':'';waiter.style.display=advanced?'none':'';
 const chefWalk=step===1&&!advanced&&p<.55?Math.sin(p*32)*13:0,waiterWalk=step===3&&!advanced&&p<.48?Math.sin(p*31)*13:0;
 for(const [el,walk,reach,side] of [[chef,chefWalk,step===1&&p>.2&&p<.88?ease((p-.2)/.3):0,'right'],[waiter,waiterWalk,step===3&&p>.16&&p<.83?ease((p-.16)/.3):0,'left']]){
  el.querySelector('.left-leg').setAttribute('transform',`rotate(${walk.toFixed(1)} -6 -30)`);el.querySelector('.right-leg').setAttribute('transform',`rotate(${(-walk).toFixed(1)} 7 -30)`);
  el.querySelector(`.${side}-arm`).setAttribute('transform',`rotate(${(side==='right'?-68:72)*reach} ${side==='right'?17:-17} -60)`)
 }
 let platePoint=null;
 if(step===0)platePoint=[485,332];
 else if(step===1){if(advanced){if(p<.16)platePoint=[485,332];else if(p<.54){const k=ease((p-.16)/.38);platePoint=[485-3*k,332+18*k]}else if(p<.86){const k=ease((p-.54)/.32);platePoint=[482+(rp[0]-482)*k,350+(rp[1]-75-350)*k]}else platePoint=[rp[0],rp[1]-75]}else if(p<.25)platePoint=[485,332];else if(p<.52){const k=ease((p-.25)/.27);platePoint=[485+(cp[0]+26-485)*k,332+(cp[1]-58-332)*k]}else if(p<.84){const k=ease((p-.52)/.32);const from=[cp[0]+26,cp[1]-58];platePoint=[from[0]+(rp[0]-from[0])*k,from[1]+(rp[1]-75-from[1])*k]}else platePoint=[rp[0],rp[1]-75]}
 else if(step===2)platePoint=[rp[0],rp[1]-75];
 else if(step===3){if(advanced){if(p<.18)platePoint=[rp[0],rp[1]-75];else if(p<.5){let k=ease((p-.18)/.32);platePoint=[rp[0]+52*k,rp[1]-75-26*k]}else if(p<.85){let k=ease((p-.5)/.35);platePoint=[892-48*k,434-10*k]}else platePoint=[844,424]}else if(p<.18)platePoint=[rp[0],rp[1]-75];else if(p<.48){let k=ease((p-.18)/.30);platePoint=[rp[0]+(wp[0]-25-rp[0])*k,rp[1]-75+(wp[1]-59-(rp[1]-75))*k]}else if(p<.82){let k=ease((p-.48)/.34);platePoint=[wp[0]-25+(844-(wp[0]-25))*k,wp[1]-59+(424-(wp[1]-59))*k]}else platePoint=[844,424]}
 plate.style.display=platePoint?'':'none';if(platePoint)plate.setAttribute('transform',`translate(${platePoint[0].toFixed(1)} ${platePoint[1].toFixed(1)})`);
 const arm=a.querySelector('.serving-arm');if(arm){const reach=step===1?Math.sin(Math.PI*clamp((p-.1)/.78)):step===3?Math.sin(Math.PI*clamp((p-.12)/.77)):0;arm.setAttribute('transform',step===1?`scale(-1 1) rotate(${(-25*reach).toFixed(1)} 24 -77)`:`rotate(${(-90*reach).toFixed(1)} 24 -77)`)}
 const ring=$('focusRing');if(ring){const fp=step===1?deliveryRoute.pass:step===3?deliveryRoute.table:rp;ring.setAttribute('cx',fp[0]);ring.setAttribute('cy',fp[1]-45)}
 if(follow){const vx=Math.max(0,Math.min(740,rp[0]-430)),vy=Math.max(0,Math.min(416,rp[1]-260));$('map').setAttribute('viewBox',`${vx.toFixed(1)} ${vy.toFixed(1)} 860 484`)}
}
const mix=(a,b,t)=>a+(b-a)*clamp(t),point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function moveSvg(el,pos){if(el)el.setAttribute('transform',`translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`)}
function drawApplicationFrame(raw){
 const sc=scene(),id=sc.id,p=ease(raw),a=$('activeRobot'),staff=$('workActor'),worker=$('secondActor'),object=$('workObject'),lid=$('workLid'),effect=$('workEffect');
 if(!a||!staff||!worker||!object||!lid||!effect)return;
 const route=applicationPaths[id][step],moving=route.length>1;
 let rp=moving?along(route,p):route[0];
 if(id==='cleaning'&&[1,2,3].includes(step)){const sweep=Math.sin(Math.PI*p);rp=[rp[0]+Math.sin(p*18)*21*sweep,rp[1]+Math.sin(p*9)*9*sweep]}
 moveSvg(a,[rp[0],rp[1]+(moving?Math.sin(raw*26)*1.2:0)]);
 let sp=null,wp=null,op=null,lp=null,fx=null;
 if(id==='collection'){
  if(step===0)sp=point([585,690],R.service,p);
  if(step===1)sp=along([R.service,[520,740],[645,740],[645,562],[1240,562],[1340,535]],p);
  if(step===2){sp=point([1340,535],[1285,520],Math.sin(Math.PI*p)*.85);const start=[1235,421],carry=[sp[0]-24,sp[1]-66],bay=[R.tableB[0],R.tableB[1]-53];op=p<.25?start:p<.6?point(start,carry,ease((p-.25)/.35)):point(carry,bay,ease((p-.6)/.4))}
  if(step===3)op=[rp[0],rp[1]-53];
  if(step===4){wp=point([266,655],[325,645],Math.sin(Math.PI*p)*.85);const bay=[rp[0],rp[1]-53],hand=[wp[0]+20,wp[1]-62],shelf=[255,542];op=p<.55?bay:p<.78?point(bay,hand,ease((p-.55)/.23)):point(hand,shelf,ease((p-.78)/.22))}
  if(step===5)wp=point([325,645],[265,655],p);
  const cargo=a.querySelector('.cargo');if(cargo)cargo.style.display='none';
 }
 if(id==='cleaning'){
  if(step===0)sp=point([445,770],[395,758],Math.sin(Math.PI*p)*.75);
  if([1,2,3,4].includes(step))fx=[rp[0],rp[1]+2];
  if(step===4)wp=point([260,675],[328,650],Math.sin(Math.PI*p)*.85);
  if(step===5)sp=point([445,770],[395,758],Math.sin(Math.PI*p)*.75);
 }
 if(id==='patrol'){
  if(step===0)sp=point([584,690],[552,665],Math.sin(Math.PI*p)*.75);
  if([1,2,3].includes(step))fx=[rp[0],rp[1]-82];
  if(step===4){sp=point([584,690],[552,665],Math.sin(Math.PI*p)*.75);fx=[535,585]}
 }
 if(id==='prep'){
  sp=step===4?point([400,365],[362,326],Math.sin(Math.PI*p)*.85):[400,365];
  if(step===1)op=point([208,150],[255,201],p);
  if(step===2||step===3)op=[255,201];
  if(step===3)lp=point([292,150],[255,180],p);
  if(step===4)op=p<.25?[255,201]:point([255,201],[sp[0]-20,sp[1]-64],ease((p-.25)/.65));
  const arm=a.querySelector('.prep-arm');if(arm)arm.setAttribute('transform',`rotate(${(step===1?mix(-30,25,p):step===2?12+Math.sin(p*9)*4:step===3?mix(12,-15,p):step===4?mix(-15,20,p):0).toFixed(1)} -5 -44)`);
  if(step===2)fx=[255,175];
  if(step===5)fx=[270,180];
 }
 staff.style.display=sp?'':'none';worker.style.display=wp?'':'none';object.style.display=op?'':'none';effect.style.display=fx?'':'none';
 if(sp){moveSvg(staff,sp);const stride=moving||id==='prep'&&step===4?Math.sin(raw*35)*12:Math.sin(p*9)*3;staff.querySelector('.left-leg').setAttribute('transform',`rotate(${stride.toFixed(1)} -6 -30)`);staff.querySelector('.right-leg').setAttribute('transform',`rotate(${(-stride).toFixed(1)} 7 -30)`);staff.querySelector('.left-arm').setAttribute('transform',`rotate(${id==='collection'&&step===2||id==='prep'&&step===4?(-60*Math.sin(Math.PI*p)).toFixed(1):0} -17 -60)`)}
 if(wp){moveSvg(worker,wp);worker.querySelector('.right-arm').setAttribute('transform',`rotate(${id==='collection'&&step===4?(-60*Math.sin(Math.PI*p)).toFixed(1):0} 17 -60)`)}
 if(op)moveSvg(object,op);lid.style.display=lp?'':'none';if(lp)moveSvg(lid,lp);
 if(fx){moveSvg(effect,fx);effect.style.opacity=id==='cleaning'?String(.3+.3*Math.sin(p*20)**2):id==='patrol'?String(.25+.22*Math.sin(p*12)**2):String(.5+.4*Math.sin(p*12)**2);effect.setAttribute('data-effect',id)}
 const ring=$('focusRing');if(ring){ring.setAttribute('cx',rp[0]);ring.setAttribute('cy',rp[1]-45)}
 if(follow){const vx=Math.max(0,Math.min(740,rp[0]-430)),vy=Math.max(0,Math.min(416,rp[1]-260));$('map').setAttribute('viewBox',`${vx.toFixed(1)} ${vy.toFixed(1)} 860 484`)}
}
function render(){const u=U[L],sc=scene(),st=current(),z=D.Z[st.zone],mat=D.MATURITY[sc.maturity];document.documentElement.lang=L==='zh'?'zh-CN':'en';document.title=`${T(sc.name)} · WRCO`;$('h1').textContent=u.title;$('back').textContent=u.back;$('badge').innerHTML=`<span class="maturity-dot" style="background:${mat.color}"></span>${e(T(mat.name))}`;$('hint').textContent=u.hint;$('play').textContent=playing?u.pause:u.play;$('prev').textContent=u.prev;$('next').textContent=u.next;$('restart').textContent=u.restart;$('followLabel').textContent=u.follow;$('othersLabel').textContent=u.others;$('follow').checked=follow;$('others').checked=others;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===L)));
 $('scenes').innerHTML=`<h2>${L==='zh'?'餐厅应用':'RESTAURANT APPLICATIONS'}</h2>${D.scenes.map((x,i)=>i===0?`<div class="delivery-pair" aria-current="${app===0||app===5}"><b>${L==='zh'?'餐品配送':'Food delivery'}</b><small>${L==='zh'?'服务员交接 / 自主取放':'Staff hand-off / autonomous pick and place'}</small><div class="pair-options">${[0,5].map(n=>{const v=D.scenes[n],m=D.MATURITY[v.maturity];return `<button type="button" class="pair-option" data-app="${n}" aria-pressed="${app===n}"><span class="maturity-dot" style="background:${m.color}"></span>${n===0?(L==='zh'?'低配':'Basic'):(L==='zh'?'机械臂高配':'Arm-equipped')}<small>${e(T(m.name))}</small></button>`}).join('')}</div></div>`:x.id==='delivery-high'?'':`<button class="scene-btn" type="button" data-app="${i}" aria-current="${app===i}"><span><b>${e(T(x.name))}</b><small>${e(T(x.summary))}</small></span><span class="scene-maturity"><span class="maturity-dot" style="background:${D.MATURITY[x.maturity].color}"></span>${e(T(D.MATURITY[x.maturity].name))}</span></button>`).join('')}`;
 $('appTitle').textContent=T(sc.name);$('appIntro').textContent=T(sc.summary);$('stepK').textContent=`${u.step} ${step+1} / ${sc.steps.length} · ${T(z.name)}`;$('stepTitle').textContent=T(st.title);$('stepDetail').textContent=T(st.detail);
 $('chips').innerHTML=st.tech.map((x,i)=>`<button class="chip ${i%2?'hw':'sw'}" type="button" data-tech="${i}">${e(TL(x))}</button>`).join('');
 $('timeline').innerHTML=sc.steps.map((x,i)=>`<button type="button" class="ts ${i===step?'cur':i<step?'done':''}" data-step="${i}"><span class="n">${i+1}</span><span class="t">${e(T(x.title))}</span></button>`).join('');
 $('speed').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.speed)===speed)));
 $('map').setAttribute('aria-label',`${T(sc.name)} · ${T(st.title)}`);$('map').innerHTML=world();
 const actor=$('robots');
 if(['delivery','delivery-high'].includes(sc.id)){
  actor.innerHTML=`${others?D.scenes.filter(x=>!['delivery','delivery-high'].includes(x.id)).map(x=>{const p={collection:[373,642],cleaning:[350,780],patrol:[1100,687],prep:[247,323]}[x.id];return `<g class="ghost" data-app-ghost="${D.scenes.indexOf(x)}" transform="translate(${p[0]} ${p[1]}) scale(.8)">${robot(x.robot)}</g>`}).join(''):''}<g id="activeRobot" class="robot delivery-actor" data-robot="1"><ellipse cy="-47" rx="63" ry="73" fill="#F3BA60" opacity=".17"/><g transform="scale(.9)">${robot(sc.robot)}</g></g><g id="chefActor" class="working-person">${employee('chef')}</g><g id="waiterActor" class="working-person">${employee('staff')}</g><g id="plateActor" class="moving-dish">${dish()}</g>`;
  $('extras').innerHTML='';drawDeliveryFrame(clamp(elapsed/deliveryDurations[step]));last=null;
 }else{
  actor.innerHTML=`${others?D.scenes.filter(x=>x.id!==sc.id&&x.id!=='delivery-high').map(x=>{const p={delivery:[515,349],collection:[373,642],cleaning:[390,775],patrol:[1100,687],prep:[247,323]}[x.id];return `<g class="ghost" data-app-ghost="${D.scenes.indexOf(x)}" transform="translate(${p[0]} ${p[1]}) scale(.8)">${robot(x.robot)}</g>`}).join(''):''}<g id="activeRobot" class="robot application-actor" data-robot="1"><ellipse cy="-47" rx="63" ry="73" fill="#F3BA60" opacity=".17"/><g transform="scale(.9)">${robot(sc.robot)}</g></g><g id="workActor" class="working-person">${employee(sc.id==='prep'?'chef':'staff')}</g><g id="secondActor" class="working-person">${employee('staff')}</g><g id="workObject" class="moving-dish">${sc.id==='prep'?`<path d="M-13-21h26L9 4H-9z" fill="#FFFDF6" ${stroke}/><path d="M-9-6h18L8 1H-8z" fill="#DBA875"/>`:dish()}</g><g id="workLid" class="moving-dish">${sc.id==='prep'?`<ellipse rx="16" ry="5" fill="#F6D89D" ${stroke}/>`:''}</g><g id="workEffect" class="work-effect">${sc.id==='cleaning'?`<ellipse cx="-18" cy="0" rx="46" ry="13" fill="#42BFB2" opacity=".48"/><ellipse cx="-60" cy="0" rx="25" ry="8" fill="#A6E5D8" opacity=".6"/>`:sc.id==='patrol'?`<path d="M0 0L145-70L145 55Z" fill="#55A9EA" opacity=".34"/><path d="M0 0L145-8" stroke="#2589C8" stroke-width="4" stroke-dasharray="12 8"/>`:sc.id==='prep'?`<path d="M-5-15V6M5-18V6" stroke="#E9A559" stroke-width="5" stroke-linecap="round"/><circle cy="13" r="5" fill="#E9A559"/>`:''}</g>`;
  $('extras').innerHTML='';drawApplicationFrame(clamp(elapsed/applicationDurations[sc.id][step]));last=null;
 }
 $('bubble').innerHTML=`<g transform="translate(${Math.max(60,Math.min(z.x-112,1330))} ${Math.max(103,z.y-156)})">${rect(0,0,250,42,'#263651',10)}<text x="12" y="27" fill="#fff" font-size="16" font-weight="900">${e(T(st.title))}</text></g>`;
 if(!follow)$('map').setAttribute('viewBox','0 0 1600 900');
 renderInspector();
}
function anatomyHero(form,selected,active=[]){
 const parts=C.forms[form].hw;
 return `<svg viewBox="-95 -145 190 165" role="img" aria-label="${e(T(FORM[form].name))}"><g class="hero-robot">${robot(form)}</g>${parts.map(([key,x,y],i)=>`<g class="part-pin ${selected===key?'on':active.includes(key)?'current':''}" data-hw="${key}" role="button" tabindex="0" aria-label="${e(T(C.hardware[key].name))}"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y+3}">${i+1}</text></g>`).join('')}</svg>`;
}
function anatomyItem(key,i,kind,active,selected,used){
 const item=kind==='hw'?C.hardware[key]:C.software[key],current=active.includes(key);
 return `<div class="supplier-item"><button type="button" class="component-item ${kind} ${current||selected===key?'on':''}" data-${kind}="${key}"><span class="component-number">${i+1}</span><span class="component-copy"><b>${e(T(item.name))}${current?`<em>${L==='zh'?'当前步骤':'This step'}</em>`:''}</b><small>${e(T(kind==='hw'?item.role:item.desc))}</small>${kind==='hw'?`<span class="component-spec">${L==='zh'?'构型口径':'Design note'}：${e(T(item.spec))}</span>`:used.length?`<span class="component-spec">${L==='zh'?'用于步骤':'Used in steps'}：${used.join('、')}</span>`:''}</span></button>${SUP.line((kind==='hw'?SUP.hw:SUP.sw)[key],L)}</div>`;
}
function anatomyInspector(sc,st,d,u){
 const form=C.forms[sc.robot],links=form.steps[step]||{hw:[],sw:[]},tab=d.tab==='sw'?'sw':'hw';
 const entries=tab==='hw'?form.hw.map(x=>x[0]):form.sw,active=links[tab]||[];
 const used=k=>tab==='sw'?form.steps.flatMap((x,i)=>x.sw.includes(k)?[i+1]:[]):[];
 return `<button class="back" type="button" data-overview>${u.overview}</button><div class="detail-head"><p class="sec-t">${L==='zh'?'机器人构型':'Robot configuration'}</p><h2>${e(T(FORM[sc.robot].name))}</h2><p class="sub">${e(T(form.tagline))}</p></div>${SUP.line(SUP.restaurant[sc.robot],L,'oem')}<div class="anatomy-hero">${anatomyHero(sc.robot,tab==='hw'?d.highlight:null,links.hw)}</div><p class="anatomy-hint">${L==='zh'?'编号对应下方部件；绿色编号表示当前步骤使用。':'Numbers match the modules below; green marks the current step.'}</p><div class="anatomy-tabs" role="tablist"><button type="button" role="tab" data-tab="hw" aria-selected="${tab==='hw'}">${L==='zh'?'硬件关键模组':'Hardware modules'} · ${form.hw.length}</button><button type="button" role="tab" data-tab="sw" aria-selected="${tab==='sw'}">${L==='zh'?'软件关键技术':'Software'} · ${form.sw.length}</button></div><div class="component-list">${entries.map((key,i)=>anatomyItem(key,i,tab,active,d.highlight,used(key))).join('')}</div><p class="anatomy-hint">${L==='zh'?'构型和选型口径为应用探索示意，具体参数须按产品与现场验证。':'Configuration is illustrative; validate specifications against the product and site.'}</p>`;
}
function renderInspector(){const box=$('inspector'),sc=scene(),st=current(),u=U[L],d=detail;
 if(d.kind==='overview')box.innerHTML=`<h2>${e(T(sc.name))}</h2><p class="sub">${e(T(sc.summary))}</p><p class="maturity-line"><span class="maturity-dot" style="background:${D.MATURITY[sc.maturity].color}"></span>${e(T(D.MATURITY[sc.maturity].name))}</p><p class="sec-t">${u.robots}</p><button type="button" class="robot-card" data-robot="1"><svg viewBox="-90 -145 180 165" role="img" aria-label="${e(T(FORM[sc.robot].name))}">${robot(sc.robot)}</svg><b>${e(T(FORM[sc.robot].name))}</b><small>${e(T(FORM[sc.robot].hw))}</small></button>${SUP.line(SUP.restaurant[sc.robot],L,'oem')}<p class="sec-t">${u.fac}</p><div class="gridchips">${[...new Set(sc.steps.map(x=>x.zone))].map(id=>`<button type="button" class="chip hw" data-zone="${id}">${e(T(D.Z[id].name))}</button>`).join('')}</div><p class="sec-t">${u.tech}</p><div class="gridchips">${st.tech.map((x,i)=>`<button type="button" class="chip sw" data-tech="${i}">${e(TL(x))}</button>`).join('')}</div><p class="sec-t">${u.metric}</p><div class="note">${e(T(sc.metric))}</div><p class="sec-t">${u.barrier}</p><div class="note">${e(T(sc.barrier))}</div><p class="sub">${L==='zh'?'成熟度为编者判断，仅供应用探索参考。':'Maturity is an editorial estimate for exploration.'}</p><p class="sub">${u.note}</p>`;
 else if(d.kind==='robot')box.innerHTML=anatomyInspector(sc,st,d,u);
 else{const name=d.kind==='zone'?T(D.Z[d.id].name):TL(st.tech[d.id]),desc=d.kind==='zone'?T(D.Z[d.id].desc):`${T(st.title)}：${T(st.detail)}`;box.innerHTML=`<button class="back" type="button" data-overview>${u.overview}</button><div class="detail-head"><p class="sec-t">${d.kind==='zone'?u.fac:u.tech}</p><h2>${e(name)}</h2><p class="sub">${e(desc)}</p></div><p class="note">${u.wait} · ${e(T(st.title))}</p>`}
}
function tick(now){if(!frameAt)frameAt=now;const dt=Math.min(80,now-frameAt);frameAt=now;
 if(playing){elapsed+=dt*speed;const serving=['delivery','delivery-high'].includes(scene().id),duration=serving?deliveryDurations[step]:applicationDurations[scene().id][step];if(serving)drawDeliveryFrame(clamp(elapsed/duration));else drawApplicationFrame(clamp(elapsed/duration));if(elapsed>=duration){step=(step+1)%scene().steps.length;elapsed=0;render()}}
 raf=requestAnimationFrame(tick)}
function schedule(){cancelAnimationFrame(raf);frameAt=0;raf=requestAnimationFrame(tick)}
function choose(i){app=i;step=0;elapsed=0;last=null;detail={kind:'overview'};render();schedule()}
document.body.innerHTML=`<header class="top"><div class="brand"><a href="../scenarios.html" class="backlink" id="back"></a><h1 id="h1"></h1></div><div class="top-r"><div class="lang" role="group" aria-label="Language"><button type="button" data-lang="zh">中文</button><button type="button" data-lang="en">EN</button></div></div></header><main class="main"><nav class="card scenes" id="scenes" aria-label="Applications"></nav><section class="card stage"><div class="stage-top"><div><h2 id="appTitle"></h2><p id="appIntro"></p></div><span class="badge" id="badge"></span></div><div class="svgwrap"><svg class="map" id="map" viewBox="0 0 1600 900" role="img"></svg></div><div class="controls"><button type="button" class="btn primary" id="play"></button><button type="button" class="btn" id="prev"></button><button type="button" class="btn" id="next"></button><button type="button" class="btn" id="restart"></button><div class="speed" id="speed" role="group"><button type="button" data-speed="0.5">0.5×</button><button type="button" data-speed="1">1×</button><button type="button" data-speed="2">2×</button></div><label class="toggle"><input type="checkbox" id="follow"><span id="followLabel"></span></label><label class="toggle"><input type="checkbox" id="others" checked><span id="othersLabel"></span></label><span class="hint" id="hint"></span></div><div class="caption" aria-live="polite"><span class="k" id="stepK"></span><h3 id="stepTitle"></h3><p id="stepDetail"></p><div class="chips" id="chips"></div></div><div class="timeline" id="timeline"></div></section><aside class="card insp" id="inspector"></aside></main>`;
$('scenes').onclick=x=>{const b=x.target.closest('[data-app]');if(!b)return;const n=+b.dataset.app;if(location.hash!==`#${n+1}`)location.hash=n+1;else choose(n)};
$('timeline').onclick=x=>{const b=x.target.closest('[data-step]');if(b){step=+b.dataset.step;elapsed=0;last=null;render();schedule()}};
$('map').onclick=x=>{const b=x.target.closest('[data-zone],[data-robot],[data-app-ghost]');if(!b)return;if(b.dataset.appGhost!==undefined){location.hash=+b.dataset.appGhost+1;return}detail=b.dataset.zone?{kind:'zone',id:b.dataset.zone}:{kind:'robot'};playing=false;render();schedule()};
$('inspector').onclick=x=>{const b=x.target.closest('[data-overview],[data-tab],[data-hw],[data-sw],[data-zone],[data-tech],[data-robot]');if(!b)return;if(b.hasAttribute('data-overview'))detail={kind:'overview'};else if(b.hasAttribute('data-tab'))detail={kind:'robot',tab:b.dataset.tab,highlight:null};else if(b.hasAttribute('data-hw'))detail={kind:'robot',tab:'hw',highlight:b.dataset.hw};else if(b.hasAttribute('data-sw'))detail={kind:'robot',tab:'sw',highlight:b.dataset.sw};else if(b.hasAttribute('data-zone'))detail={kind:'zone',id:b.dataset.zone};else if(b.hasAttribute('data-tech'))detail={kind:'tech',id:+b.dataset.tech};else detail={kind:'robot',tab:'hw',highlight:null};playing=false;render();schedule();if(b.hasAttribute('data-hw')||b.hasAttribute('data-sw')){const item=$('inspector').querySelector(`.component-item[data-${detail.tab}="${detail.highlight}"]`);item?.scrollIntoView({block:'nearest'})}};
$('inspector').onkeydown=x=>{if((x.key==='Enter'||x.key===' ')&&x.target.matches('.part-pin')){x.preventDefault();x.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
$('inspector').onmouseover=x=>{const key=x.target.closest('.component-item[data-hw]')?.dataset.hw;$('inspector').querySelectorAll('.part-pin').forEach(pin=>pin.classList.toggle('preview',!!key&&pin.dataset.hw===key))};
$('inspector').onmouseout=x=>{if(x.target.closest('.component-item[data-hw]'))$('inspector').querySelectorAll('.part-pin.preview').forEach(pin=>pin.classList.remove('preview'))};
$('chips').onclick=x=>{const b=x.target.closest('[data-tech]');if(b){detail={kind:'tech',id:+b.dataset.tech};playing=false;render();schedule()}};
$('play').onclick=()=>{playing=!playing;render();schedule()};$('prev').onclick=()=>{step=Math.max(0,step-1);elapsed=0;last=null;render();schedule()};$('next').onclick=()=>{step=Math.min(scene().steps.length-1,step+1);elapsed=0;last=null;render();schedule()};$('restart').onclick=()=>{step=0;elapsed=0;last=null;playing=true;render();schedule()};
$('speed').onclick=x=>{const b=x.target.closest('[data-speed]');if(b){speed=+b.dataset.speed;render();schedule()}};$('follow').onchange=x=>{follow=x.target.checked;render()};$('others').onchange=x=>{others=x.target.checked;render()};
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{L=b.dataset.lang;try{localStorage.setItem('wrco-home-lang',L)}catch(_){}render()});
addEventListener('hashchange',()=>{let n=+location.hash.slice(1);if(n>=1&&n<=D.scenes.length)choose(n-1)});
let n=+location.hash.slice(1);if(n>=1&&n<=D.scenes.length)app=n-1;if(matchMedia('(prefers-reduced-motion:reduce)').matches)playing=false;render();schedule();
})();
