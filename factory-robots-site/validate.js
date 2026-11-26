/* node validate.js — check references and bilingual content before publishing. */
const fs=require('node:fs');
const vm=require('node:vm');
const context={window:{}};
vm.runInNewContext(fs.readFileSync(__dirname+'/data.js','utf8'),context);
const D=context.window.WRCO_FACTORY;
const errors=[];
const check=(condition,path)=>{if(!condition)errors.push(path)};
const bilingual=(value,path)=>check(value&&typeof value.zh==='string'&&value.zh.trim()&&typeof value.en==='string'&&value.en.trim(),path+' needs zh/en');
const refs=(keys,table,path)=>keys.forEach(key=>check(Object.hasOwn(table,key),path+' references missing '+key));
for(const [key,z] of Object.entries(D.ZONES)){
  bilingual(z.name,'zone '+key+'.name');bilingual(z.desc,'zone '+key+'.desc');
  check(Array.isArray(z.point)&&z.point.length===2&&z.point.every(Number.isFinite),'zone '+key+'.point');
  refs(z.systems,D.SYSTEMS,'zone '+key);refs(z.modules,D.MODULES,'zone '+key);
}
for(const [key,s] of Object.entries(D.SYSTEMS)){bilingual(s.name,'system '+key+'.name');bilingual(s.desc,'system '+key+'.desc')}
for(const [key,m] of Object.entries(D.MODULES)){bilingual(m.name,'module '+key+'.name');bilingual(m.role,'module '+key+'.role')}
for(const [key,r] of Object.entries(D.ROBOTS)){
  bilingual(r.name,'robot '+key+'.name');bilingual(r.tag,'robot '+key+'.tag');
  refs(r.systems,D.SYSTEMS,'robot '+key);refs(r.modules,D.MODULES,'robot '+key);
}
const ids=new Set();let steps=0;
for(const s of D.SCENES){
  check(!ids.has(s.id),'duplicate scene '+s.id);ids.add(s.id);
  check(D.GROUPS.some(g=>g.id===s.group),'scene '+s.id+' has missing group');
  check(Object.hasOwn(D.ROBOTS,s.robot),'scene '+s.id+' has missing robot');
  for(const field of ['name','summary','objective'])bilingual(s[field],'scene '+s.id+'.'+field);
  check(s.steps.length>0,'scene '+s.id+' has no steps');
  for(const [i,st] of s.steps.entries()){
    const path='scene '+s.id+' step '+(i+1);
    check(Object.hasOwn(D.ZONES,st.zone),path+' has missing zone');
    bilingual(st.title,path+'.title');bilingual(st.detail,path+'.detail');
    refs(st.sw,D.SYSTEMS,path);refs(st.hw,D.MODULES,path);steps++;
  }
  for(const [i,x] of s.acceptance.entries())bilingual(x,'scene '+s.id+' acceptance '+i);
  for(const [i,x] of s.barriers.entries())bilingual(x,'scene '+s.id+' barrier '+i);
}
for(const g of D.GROUPS)bilingual(g.name,'group '+g.id);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
else console.log(`✓ ${D.SCENES.length} scenes, ${steps} steps, ${Object.keys(D.ZONES).length} stations; references and translations valid`);
