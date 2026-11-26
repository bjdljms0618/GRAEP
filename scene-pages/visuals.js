/* Hand-drawn SVG vocabulary for setting-specific environments and robot bodies. */
window.WRCO_VISUALS=(()=>{
const palette={industry:['#DBEAF2','#BFD7E5','#4D7893'],service:['#FBE8D9','#F3CFB4','#B67D5B'],care:['#E6EFF0','#C7E2E0','#5E9A98'],field:['#E8E9D2','#D3D6AC','#879451'],public:['#E5E7F2','#CBD4E9','#657C9D']};
const props={
  racks:'<path d="M-84 34V-70h168V34M-84-36H84M-84-1H84"/><g fill="#C49060"><rect x="-69" y="-60" width="43" height="23" rx="3"/><rect x="-10" y="-60" width="50" height="23" rx="3"/><rect x="51" y="-60" width="23" height="23" rx="3"/><rect x="-64" y="-25" width="58" height="22" rx="3"/><rect x="20" y="-25" width="50" height="22" rx="3"/><rect x="-70" y="8" width="36" height="23" rx="3"/><rect x="-12" y="8" width="60" height="23" rx="3"/></g>',
  conveyor:'<path d="M-90 25h180M-90-22H90M-78-22v47M78-22v47"/><g fill="#AFC2D0"><circle cx="-70" cy="30" r="9"/><circle cx="-25" cy="30" r="9"/><circle cx="25" cy="30" r="9"/><circle cx="70" cy="30" r="9"/></g><rect x="-61" y="-52" width="36" height="27" rx="3" fill="#CA9A6E"/><rect x="3" y="-58" width="48" height="33" rx="3" fill="#CA9A6E"/>',
  truck:'<path d="M-90 20V-35h110v55M20-16h42l28 28v8H20z"/><rect x="-75" y="-23" width="55" height="32" fill="#E2F0F6"/><path d="M56-7h21l10 15H56z"/><circle cx="-53" cy="23" r="13" fill="#334B65"/><circle cx="57" cy="23" r="13" fill="#334B65"/>',
  lab:'<path d="M-85 23H85M-71 23V-20H71v43M-60-20v-19h48v19M10-20v-42h43v42"/><path d="M-49-11v19h21v-19M19-8l-9 23h35L35-8"/><path d="M18 5h19" stroke="#61B4C8"/>',
  bed:'<path d="M-86 20V-31M-86-13H76v33M-73-17v-19h43v19"/><rect x="-70" y="-12" width="135" height="21" rx="6" fill="#E8D5C5"/><path d="M-85 20h171"/>',
  table:'<path d="M-85-7H85M-68-7v35M68-7v35"/><rect x="-65" y="-26" width="45" height="17" rx="6" fill="#F4C672"/><circle cx="27" cy="-26" r="11" fill="#fff"/><path d="M-38 27h75"/>',
  plant:'<path d="M-88 22H88M-65 22v-15M-18 22v-15M29 22v-15M72 22v-15"/><g fill="#83AD66"><ellipse cx="-65" cy="-17" rx="20" ry="27"/><ellipse cx="-18" cy="-23" rx="20" ry="29"/><ellipse cx="29" cy="-19" rx="20" ry="26"/><ellipse cx="72" cy="-22" rx="17" ry="28"/></g><path d="M-65 18v-30M-18 18v-30M29 18v-30M72 18v-30"/>',
  pipes:'<path d="M-83 22v-58h42v58M-41-10h53v-52h35v84M47-25h34v47M-86 22H86"/><circle cx="29" cy="-61" r="11" fill="#E6F1F7"/><path d="M29-61v-7m0 7 6 4"/>',
  turbine:'<path d="M0 28v-85M-15 28h30M0-57l-56-23M0-57l20-61M0-57l48 41"/><circle cy="-57" r="9" fill="#fff"/>',
  solar:'<path d="M-85 20h170M-70-50h130l20 55H-90zM-57-50l-10 55M-24-50l-4 55M10-50l4 55M45-50l11 55M-79-23h149"/>',
  tower:'<path d="M-54 29V-70H51V29M-69 29H68M-36-46h18m28 0h18M-36-17h18m28 0h18M-36 10h18m28 0h18"/><path d="M-12 29V7h26v22"/>',
  door:'<path d="M-80 29V-75H80V29M-24 29V-47H24v76M-24-47H24"/><circle cx="15" cy="-4" r="3" fill="#D1A56E"/>',
  server:'<g fill="#DCEAF2"><rect x="-82" y="-72" width="49" height="101" rx="4"/><rect x="-22" y="-72" width="49" height="101" rx="4"/><rect x="38" y="-72" width="44" height="101" rx="4"/></g><path d="M-82-41h49m-49 33h49M-22-41h49m-49 33h49M38-41h44M38-8h44"/><g fill="#38BBA4"><circle cx="-68" cy="-54" r="4"/><circle cx="-8" cy="-54" r="4"/><circle cx="52" cy="-54" r="4"/></g>',
  dock:'<path d="M-89 24H89M-77 24v-70H65v70M-62-46v70m24-70v70m24-70v70m24-70v70m24-70v70"/><path d="M-83-60H71"/>',
  crane:'<path d="M-80 28H80M-52 28V-92M-70-92H83M44-92v38m-10 0h20M-52-66H72M-52-66l35 94M-52-66l-25 94"/>',
  bridge:'<path d="M-88 10H88M-88 18H88M-60 10V-45M60 10V-45M-60-45Q0-10 60-45M-82 18v20M82 18v20"/>',
  tunnel:'<path d="M-84 29V-22Q-84-78 0-78Q84-78 84-22V29M-84 29H84M-65-10h130M-65 5h130"/><path d="M-52-20h13m78 0h13"/>',
  vehicle:'<path d="M-85 10h170l-15-38H-65zM-80 10v13h160V10"/><circle cx="-57" cy="25" r="12" fill="#3D526B"/><circle cx="58" cy="25" r="12" fill="#3D526B"/>',
  basin:'<path d="M-65-38h130l-10 55H-55zM-55 17h110M-35 17v15m70-15v15"/><path d="M0-38v-35h38M38-73v17"/><circle cx="38" cy="-49" r="5" fill="#67BAD4"/>',
  pool:'<path d="M-90-37H90v64H-90z"/><path d="M-76-14q18-10 36 0t36 0t36 0t36 0M-76 8q18-10 36 0t36 0t36 0t36 0" stroke="#55AAC8"/>',
  classroom:'<path d="M-83-78H83v53H-83zM-55-45h45m-45 12H25M-75 25h150M-55 25V-5h36v30M22 25V-5h36v30"/>',
  tree:'<path d="M0 30V-43"/><circle cx="0" cy="-52" r="34" fill="#92BB80"/><circle cx="-28" cy="-30" r="24" fill="#7FAD70"/><circle cx="27" cy="-27" r="25" fill="#7FAD70"/>',
  kitchen:'<path d="M-82 28H82M-69 28V-18h138v46M-55-18v-40h56v40M20-18v-43h38v43"/><path d="M-54-38h45M-28 28V5h54v23"/><circle cx="37" cy="-42" r="7" fill="#F5C678"/>',
  luggage:'<rect x="-75" y="-39" width="63" height="70" rx="8" fill="#D6AA79"/><rect x="8" y="-30" width="59" height="61" rx="8" fill="#98BBD1"/><path d="M-55-39v-13h22v13M26-30v-13h22v13M-58 31v8m32-8v8M22 31v8m33-8v8"/>',
  desk:'<path d="M-88 15H88M-67 15v20M67 15v20"/><rect x="-23" y="-54" width="46" height="37" rx="3" fill="#CDE9F2"/><path d="M0-17v32M-30 15h60"/>',
  gate:'<path d="M-87 30V-53H87v83M-87-53h174M-62-53v83M62-53v83M-62-14H62"/><path d="M-18 30V-14h36v44"/>',
  battery:'<rect x="-60" y="-64" width="120" height="91" rx="8" fill="#D8E9EF"/><path d="M-30-64v-13h60v13M-35-17h70M0-42v50M-23-17h46" stroke="#2C9D8A"/>',
  forklift:'<path d="M-76 21h111V-8H-48l-14-35h66v35M40-57v78h35M40-57h35"/><circle cx="-44" cy="23" r="12" fill="#41576E"/><circle cx="20" cy="23" r="12" fill="#41576E"/>',
  press:'<path d="M-80 26H80M-49 26V-69h99v95M-30-69v52h60v-52M-36-16h72M0-16v19"/><rect x="-55" y="4" width="110" height="22" fill="#BECDD6"/>'
};
const icons={warehouse:['dock','racks','conveyor','press','truck'],hospital:['lab','lab','bed','door','desk'],eldercare:['desk','bed','table','table','door'],farm:['gate','plant','pipes','conveyor','truck'],construction:['gate','racks','tower','tower','desk'],energy:['desk','battery','solar','turbine','pipes'],city:['desk','tree','tunnel','bridge','tower'],retail:['gate','racks','racks','table','door'],education:['classroom','conveyor','lab','tree','battery'],home:['door','table','kitchen','basin','bed'],restaurant:['kitchen','kitchen','table','basin','desk'],airport:['gate','door','luggage','gate','desk'],office:['desk','door','table','table','battery'],datacenter:['desk','server','battery','pipes','racks'],port:['gate','dock','crane','bridge','desk'],mining:['desk','truck','tunnel','battery','gate'],water:['desk','pipes','pool','tunnel','lab'],recycling:['dock','conveyor','battery','press','truck']};
const E=(s,site)=>`<g class="art">${props[icons[site][s]]||props.desk}</g>`;
function robot(mode,site){
 const outdoor=['farm','construction','energy','city','port','mining','water'].includes(site);
 const base='<ellipse cx="0" cy="7" rx="56" ry="8" fill="#23304A" opacity=".13"/>';
 const wheels='<circle cx="-35" cy="-6" r="9" fill="#23304A"/><circle cx="35" cy="-6" r="9" fill="#23304A"/>';
 const chassis='<path d="M-49-15h98l-9-31h-80z" fill="#E5EEF5" stroke="#23304A" stroke-width="3"/>'+wheels;
 const head='<rect x="-27" y="-105" width="54" height="37" rx="11" fill="#23304A"/><circle cx="-10" cy="-88" r="5" fill="#21BEAA"/><circle cx="10" cy="-88" r="5" fill="#21BEAA"/><path d="M0-105v-12" stroke="#23304A" stroke-width="3"/><circle cy="-119" r="4" fill="#21BEAA"/>';
 const torso='<rect x="-30" y="-70" width="60" height="55" rx="11" fill="#E8F4F5" stroke="#23304A" stroke-width="3"/><rect x="-22" y="-58" width="44" height="20" rx="4" fill="#6BAFC1"/>';
 const arm='<path d="M23-72l24 14-6 25 17 11" fill="none" stroke="#23304A" stroke-width="7" stroke-linejoin="round"/><circle cx="47" cy="-58" r="5" fill="#E9A44F"/><path d="M58-22l8-7m-8 7 9 2" stroke="#23304A" stroke-width="4"/>';
 const leg='<path d="M-37-27l-16 19-3 15M-11-25l-9 21-2 12M15-25l8 21 2 12M39-27l16 19 3 15" fill="none" stroke="#23304A" stroke-width="7" stroke-linecap="round"/>';
 const body='<rect x="-48" y="-60" width="96" height="35" rx="13" fill="#F5C776" stroke="#23304A" stroke-width="3"/>';
 const sensor='<path d="M0-60v-28" stroke="#23304A" stroke-width="5"/><rect x="-15" y="-101" width="30" height="17" rx="6" fill="#23304A"/><circle cy="-92" r="5" fill="#2BC2AF"/>';
 let content='';
 if(mode==='inspect'&&outdoor)content=leg+body+sensor+'<rect x="-18" y="-54" width="36" height="17" rx="3" fill="#DCECF1"/>';
 else if(mode==='inspect')content=chassis+'<rect x="-36" y="-81" width="72" height="62" rx="12" fill="#F1D28F" stroke="#23304A" stroke-width="3"/>'+sensor+'<circle cx="-20" cy="-64" r="4" fill="#24BFA8"/>';
 else if(mode==='transport')content=chassis+'<rect x="-39" y="-83" width="78" height="66" rx="8" fill="#F5D4A1" stroke="#23304A" stroke-width="3"/><path d="M-39-48h78M-30-71h60M-30-38h60" stroke="#23304A" stroke-width="3"/>';
 else if(mode==='clean')content=chassis+'<path d="M-40-18v-48q40-25 80 0v48" fill="#B8E4DC" stroke="#23304A" stroke-width="3"/><rect x="-32" y="-51" width="64" height="23" rx="8" fill="#EAF8F6"/><path d="M-55-9h110" stroke="#0E8F83" stroke-width="8"/>';
 else if(mode==='manipulate'||mode==='harvest')content=chassis+torso+arm+(mode==='harvest'?'<circle cx="65" cy="-29" r="9" fill="#E78367"/>':'');
 else if(mode==='sort')content='<path d="M-67-5h134v12H-67zM-57-5v-30m114 30v-30" fill="#8EA9B7" stroke="#23304A" stroke-width="4"/><path d="M-59-32h118" stroke="#EDB26C" stroke-width="8"/><rect x="-27" y="-79" width="54" height="40" rx="7" fill="#E8F4F5" stroke="#23304A" stroke-width="3"/>'+arm;
 else if(mode==='care')content=chassis+torso+head+'<path d="M-30-64l-28 19v25M30-64l28 19v25" fill="none" stroke="#23304A" stroke-width="6"/>';
 else if(mode==='guide')content=chassis+torso+head;
 else if(mode==='assist')content=chassis+torso+arm;
 else if(mode==='field')content=chassis+'<path d="M-42-25v-52h84v52" fill="#ADD39B" stroke="#23304A" stroke-width="3"/><path d="M-52-39h-24m128 0h24" stroke="#23304A" stroke-width="6"/>'+sensor;
 else if(mode==='remote')content=chassis+torso+arm+sensor;
 return base+content;
}
return {palette,icons,element:E,robot};
})();
