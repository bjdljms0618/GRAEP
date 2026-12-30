/* Shared masthead for the application library, initiative and individual scenes. */
window.WRCOSceneNav=(()=>{
 const root=new URL('../',document.currentScript.src);
 const forms=[
  ['hum','人形机器人','Humanoids'],['f/arm','工业机械臂','Industrial arms'],
  ['f/quad','四足机器人','Quadrupeds'],['f/mm','复合机器人','Mobile manipulators'],
  ['f/amr','轮式服务机器人','Service robots']
 ];
 function language(){
  const lang=new URLSearchParams(location.search).get('lang');
  if(lang==='en'||lang==='zh')return lang;
  try{for(const key of ['wrco-lang','wrco-home-lang']){
   const saved=localStorage.getItem(key);
   if(saved==='zh'||saved==='en')return saved;
  }}catch(e){}
  return 'zh';
 }
 function close(except){
  document.querySelectorAll('.wrco-head details[open]').forEach(d=>{if(d!==except)d.open=false});
 }
 function mount(){
  const head=document.createElement('header');
  head.className='wrco-head';
  head.innerHTML=`<div class="wrco-row"><a class="wrco-logo"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="16" cy="16" rx="6.5" ry="14.5" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/><path d="M2 16h28M5 9h22M5 23h22" stroke="currentColor" stroke-width="1.1" opacity=".55"/><circle cx="16" cy="16" r="3.2" fill="#f2b233"/></svg><b>WRCO</b><span></span></a><nav></nav></div>`;
  const toggle=document.querySelector('.lang, .switch');
  toggle.classList.add('wrco-lang');
  head.firstElementChild.append(toggle);
  document.body.prepend(head);
  document.addEventListener('click',e=>{
   const menu=e.target.closest('.wrco-head details');
   close(e.target.closest('summary')?menu:null);
  });
  document.addEventListener('focusin',e=>close(e.target.closest('.wrco-head details')));
  document.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return;
   const open=head.querySelector('details[open]');
   if(open){open.open=false;open.querySelector('summary').focus()}
  });
  return head;
 }
 let head,shown;
 function render(lang){
  if(shown===lang)return;
  shown=lang;
  if(!head)head=mount();
  const L=(zh,en)=>lang==='zh'?zh:en;
  const link=(path,hash='')=>new URL(path,root).href+'?lang='+lang+hash;
  const atlas=route=>link('wrco-atlas/','#/'+route);
  const a=(url,label,current=false)=>'<a href="'+url+'"'+(current?' aria-current="page"':'')+'>'+label+'</a>';
  const group=(name,items,active=false)=>'<details><summary'+(active?' class="current"':'')+'>'+name+'</summary><div>'+items+'</div></details>';
  const rows=parts=>forms.map(([route,zh,en])=>a(atlas(parts?(route==='hum'?'c/all':route+'/c/all'):route),L(zh,en))).join('');
  const logo=head.querySelector('.wrco-logo'),nav=head.querySelector('nav');
  logo.href=atlas('');
  logo.querySelector('span').textContent=L('全球机器人应用探索计划','Global Robotics Application Exploration Plan');
  nav.setAttribute('aria-label',L('主导航','Main navigation'));
  nav.innerHTML=a(atlas(''),L('首页','Home'))+a(atlas('demand'),L('全球需求','Global demand'))+
   group(L('机器人','Robots'),rows(false))+group(L('零部件与供应商','Components'),rows(true))+
   group(L('应用场景','Applications'),
    a(link('scenarios.html'),L('场景库','Scenario library'),location.pathname.endsWith('/scenarios.html'))+
    a(link('applications.html'),L('全球机器人应用探索计划','Application initiative'),location.pathname.endsWith('/applications.html'))+
    a(link('atlas-china.html'),L('中国机器人产业图谱','China robotics atlas')),true)+
   a(link('capital-rings/'),L('资本年轮','Capital Rings'));
  const back=document.querySelector('#back, #backLink, .top .brand > a');
  if(back)back.href=link('scenarios.html','#explore');
  const footer=document.getElementById('footerBack');
  if(footer)footer.href=atlas('');
  try{for(const key of ['wrco-lang','wrco-home-lang'])localStorage.setItem(key,lang)}catch(e){}
 }
 return {language,render};
})();
