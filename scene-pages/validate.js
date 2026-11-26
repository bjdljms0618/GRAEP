/* node validate.js — scene catalogue, detail pages and bilingual workflow contract. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const file of ['scenarios-data.js','scene-pages/detail-data.js','scene-pages/restaurant-data.js','scene-pages/restaurant-components.js','scene-pages/site-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
const scenes=ctx.window.WRCO_SCENARIOS,details=ctx.window.WRCO_SCENE_DETAILS,errors=[];
const check=(condition,msg)=>{if(!condition)errors.push(msg)};
const text=(x,msg)=>check(x&&typeof x.zh==='string'&&x.zh.trim()&&typeof x.en==='string'&&x.en.trim(),msg+' needs zh/en');
const modes=new Set('transport inspect clean manipulate sort care guide assist field harvest remote'.split(' '));
const siteComponents=ctx.window.WRCO_SITE_COMPONENTS;
for(const mode of modes){const f=siteComponents.forms[mode];check(!!f,'missing shared robot anatomy '+mode);if(!f)continue;text(f.tag,mode+'.tag');for(const [key,x,y] of f.hw){check(!!siteComponents.hardware[key],mode+' unknown hardware '+key);check(Number.isFinite(x)&&Number.isFinite(y),mode+' invalid hotspot '+key)}for(const key of f.sw)check(!!siteComponents.software[key],mode+' unknown software '+key)}
const ids=new Set();let flows=0;
for(const scene of scenes){
  check(!ids.has(scene.id),'duplicate scene '+scene.id);ids.add(scene.id);
  text(scene.name,scene.id+'.name');text(scene.intro,scene.id+'.intro');text(scene.challenge,scene.id+'.challenge');
  check(scene.href&&fs.existsSync(path.join(root,scene.href)),'missing page '+scene.id);
  check(scene.status==='live','incorrect status '+scene.id);
  for(const [i,app] of scene.applications.entries())text(app,scene.id+'.applications['+i+']');
  if(['hotel','factory','restaurant'].includes(scene.id))continue;
  const d=details[scene.id];if(!d){errors.push('missing detail '+scene.id);continue}
  check(fs.existsSync(path.join(__dirname,scene.id+'.html')),'missing wrapper '+scene.id);
  check(fs.readFileSync(path.join(__dirname,scene.id+'.html'),'utf8').includes('site-components.js'),'missing shared anatomy script '+scene.id);
  check(d.zones.length===5,'zone count '+scene.id);
  d.zones.forEach((z,i)=>text(z,scene.id+'.zones['+i+']'));
  check(d.apps.length===scene.applications.length,'application count '+scene.id);
  d.apps.forEach((app,i)=>{
    check(modes.has(app.mode),'unknown robot mode '+scene.id+'/'+i);
    check(app.route.length===4&&app.route.every(n=>Number.isInteger(n)&&n>=0&&n<5),'invalid route '+scene.id+'/'+i);
    text(app.work,scene.id+'.work['+i+']');text(app.metric,scene.id+'.metric['+i+']');flows++;
  });
}
for(const id of Object.keys(details))check(ids.has(id),'orphan detail '+id);
const restaurant=ctx.window.WRCO_RESTAURANT,listing=scenes.find(s=>s.id==='restaurant');
check(restaurant.scenes.length===listing.applications.length,'restaurant application count');
for(const [i,s] of restaurant.scenes.entries()){
  text(s.name,'restaurant scene '+s.id+'.name');text(s.summary,'restaurant scene '+s.id+'.summary');
  text(s.metric,'restaurant scene '+s.id+'.metric');text(s.barrier,'restaurant scene '+s.id+'.barrier');
  check(Object.hasOwn(restaurant.MATURITY,s.maturity),'restaurant scene '+s.id+' missing maturity');
  check(s.steps.length>=5,'restaurant scene '+s.id+' too few steps');
  for(const [j,st] of s.steps.entries()){
    check(Object.hasOwn(restaurant.Z,st.zone),'restaurant '+s.id+' step '+j+' missing zone');
    text(st.title,'restaurant '+s.id+' step '+j+'.title');text(st.detail,'restaurant '+s.id+' step '+j+'.detail');
  }
}
for(const [id,z] of Object.entries(restaurant.Z)){text(z.name,'restaurant zone '+id+'.name');text(z.desc,'restaurant zone '+id+'.desc')}
const anatomy=ctx.window.WRCO_RESTAURANT_COMPONENTS;
for(const [key,h] of Object.entries(anatomy.hardware)){text(h.name,'restaurant hardware '+key+'.name');text(h.role,'restaurant hardware '+key+'.role');text(h.spec,'restaurant hardware '+key+'.spec')}
for(const [key,sw] of Object.entries(anatomy.software)){text(sw.name,'restaurant software '+key+'.name');text(sw.desc,'restaurant software '+key+'.desc')}
for(const app of restaurant.scenes){
 const form=anatomy.forms[app.robot];check(!!form,'missing restaurant form '+app.robot);if(!form)continue;
 text(form.tagline,'restaurant form '+app.robot+'.tagline');check(form.steps.length===app.steps.length,'anatomy steps mismatch '+app.id);
 const hwKeys=new Set(form.hw.map(([k,x,y])=>{check(!!anatomy.hardware[k],app.robot+' unknown hardware '+k);check(Number.isFinite(x)&&Number.isFinite(y),app.robot+' invalid hotspot '+k);return k}));
 const swKeys=new Set(form.sw);for(const k of swKeys)check(!!anatomy.software[k],app.robot+' unknown software '+k);
 form.steps.forEach((link,i)=>{for(const k of link.hw)check(hwKeys.has(k),app.id+' step '+i+' missing hardware '+k);for(const k of link.sw)check(swKeys.has(k),app.id+' step '+i+' missing software '+k)});
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
else console.log(`✓ ${scenes.length} sites, ${flows} shared-page flows, ${restaurant.scenes.length} restaurant flows (${restaurant.scenes.reduce((n,s)=>n+s.steps.length,0)} steps), ${scenes.filter(s=>s.applications.some(a=>/巡检|巡逻|巡护/.test(a.zh))).length} inspection sites`);
