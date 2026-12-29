const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ride and lift log</title>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600&family=Barlow+Condensed:wght@700&display=swap" rel="stylesheet">
<style>
:root{--bg:#eef1f4;--card:#fff;--ink:#14202b;--mute:#566575;--line:#cfd7df;--ride:#0072B2;--lift:#D55E00;--on:#fff;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#10161c;--card:#1a232c;--ink:#eaf0f5;--mute:#a0afbd;--line:#33414f;--ride:#56B4E9;--lift:#E69F00;--on:#10161c}}
:root[data-theme=dark]{color-scheme:dark;--bg:#10161c;--card:#1a232c;--ink:#eaf0f5;--mute:#a0afbd;--line:#33414f;--ride:#56B4E9;--lift:#E69F00;--on:#10161c}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.4 Barlow,system-ui,sans-serif}
main{max-width:460px;margin:auto;padding:16px}
h1,h2{font-family:'Barlow Condensed',Barlow,sans-serif;margin:24px 0 8px}
h1{font-size:2rem;margin:0;text-align:center;flex:1}
button,a{font:inherit;color:var(--ink)}
button{background:var(--card);border:2px solid var(--line);border-radius:8px;padding:10px;cursor:pointer}
button:disabled{opacity:.5}
.row{display:flex;gap:8px;align-items:center}
.row>.opt{flex:1;font-weight:600}
.ride[aria-pressed=true]{background:var(--ride);border-color:var(--ride);color:var(--on)}
#works{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.w{display:flex;flex-direction:column}
.w button{flex:1;text-align:left}
.w button[aria-pressed=true]{background:var(--lift);border-color:var(--lift);color:var(--on)}
.w a{align-self:center;padding:6px 12px;font-size:.9rem}
small{display:block;color:var(--mute)}
#indoorrow button{width:100%;font-weight:600}
#lock{display:block;margin:0 0 8px auto;padding:6px 14px;font-weight:600}
#indoorform{margin-top:8px}
#indoorform label,#rideform label,#workform label,#imp label{display:block;font-size:.85rem;color:var(--mute)}
#indoorform input,#rideform input,#workform input,#imp input,#imp select{width:100%;font:inherit;padding:8px;border:2px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);margin-top:2px}
.f{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.f .wide{grid-column:1/3}
.tile{display:flex;align-items:center;gap:10px;background:var(--card);border:2px solid var(--line);border-radius:8px;padding:10px;margin-bottom:8px;text-decoration:none}
[aria-pressed=true] small{color:var(--on)}
#rest{width:100%}
#rest[aria-pressed=true]{border-color:var(--ink);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.grid b{text-align:center;color:var(--mute);font-weight:400}
.d{padding:4px 0;min-height:52px;border-radius:6px}
.d.sel{border-color:var(--ink)}
.d i{display:block;font-style:normal;font-size:.66rem;line-height:1.2;font-weight:600}
.r{color:var(--ride)}.l{color:var(--lift)}
p{margin:8px 0}
.head{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;margin-top:8px}
.head b{font-size:1.05rem}
.head.done-r{border-color:var(--ride)}.head.done-l{border-color:var(--lift)}
.panel{padding:8px 0 0}
.panel[hidden]{display:none}
details{margin-top:16px}
summary{font-family:'Barlow Condensed',Barlow,sans-serif;font-size:1.5rem;font-weight:700;cursor:pointer}
#week{margin-top:8px}
:root{--cy:var(--ride);--st:#E69F00;--bo:var(--ink);--rs:#98a3ae}
.cy{background:var(--cy)}.st{background:var(--st)}.bo{background:var(--bo)}.rs{background:var(--rs)}
.chip{display:block;width:calc(100% - 6px);margin:2px auto 0;border-radius:999px;font-size:.6rem;font-weight:700;line-height:1.6;color:#14202b}
.dot{display:block;width:9px;height:9px;border-radius:50%;margin:3px auto 0}
.dot.st{border-radius:2px}
.dot.bo{border-radius:2px;transform:rotate(45deg)}
.dot.rs{background:transparent;border:2px solid var(--rs)}
.chip.cy{color:var(--on)}.chip.bo{color:var(--bg)}
.chip.plan{background:transparent;border:1px dashed var(--ink);color:var(--ink);line-height:1.4}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.card{background:var(--card);border:2px solid var(--line);border-radius:10px;padding:8px 4px;text-align:center}
.card b{display:block;font-family:'Barlow Condensed',Barlow,sans-serif;font-size:1.6rem;line-height:1.1}
.card span{display:block;font-size:.8rem}.card small{font-size:.7rem}
.badge{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:#14202b;font-weight:700}
.status{margin-top:8px;padding:10px;border:2px solid var(--line);border-radius:10px;background:var(--card)}
.status[hidden]{display:none}
.status.ok{border-color:var(--ride)}
.status b{display:block}
.dd{margin-top:10px;line-height:1.5}
.dd b{display:block;margin-bottom:2px}
.bar{height:10px;background:var(--line);border-radius:5px;overflow:hidden;margin:4px 0}
.bar i{display:block;height:100%;background:var(--ride)}
#adetail h3{font-family:'Barlow Condensed',Barlow,sans-serif;font-size:1.3rem;margin:18px 0 6px}
#adetail div,.dd div{margin-top:4px}
.seg{display:flex;gap:4px;background:var(--card);border:2px solid var(--line);border-radius:10px;padding:3px}
.seg button{flex:1;border:0;background:transparent;padding:6px 4px;font-weight:600}
.seg button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.tl{font-size:.55rem;font-weight:700;letter-spacing:.04em;color:var(--ink)}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.acts a,.acts button{padding:6px 12px;border:2px solid var(--line);border-radius:8px;text-decoration:none;font-weight:600;background:var(--card)}
#msg{color:var(--mute);text-align:center}
</style>
</head>
<body>
<main>
<button id="lock" aria-pressed="true">Locked</button>
<div class="row"><button id="prev" aria-label="Previous day">‹</button><h1 id="date"></h1><button id="next" aria-label="Next day">›</button></div>
<p id="msg" role="status">Loading your log…</p>
<div id="wkwrap"><div class="grid" id="week"></div></div>
<div id="mwrap" hidden>
<div class="row"><button id="pm2" aria-label="Previous month">‹</button><h2 id="mname2" style="flex:1;text-align:center;margin:8px 0"></h2><button id="nm2" aria-label="Next month">›</button></div>
<div class="grid" id="mplan"></div>
</div>
<div class="row" style="margin-top:6px"><small id="wkhint" style="flex:1">Dashed outline = planned. Filled with ✓ = done. Workouts are planned every other day.</small><button id="xp" aria-label="Switch between week and month view">Month ▾</button></div>
<div class="status" id="status"></div>
<button class="head" id="h-ride"></button>
<div class="panel" id="p-ride" hidden><div class="row" id="rides"></div><div id="rideform"></div></div>
<button class="head" id="h-indoor"></button>
<div class="panel" id="p-indoor" hidden><div id="indoorrow"></div><div id="indoorform"></div></div>
<button class="head" id="h-work"></button>
<div class="panel" id="p-work" hidden><div id="works"></div><div id="workform"></div></div>
<button id="rest" style="margin-top:8px">Rest day</button>
<h2>Progress</h2>
<div class="seg" role="group" aria-label="Progress period"><button id="sg-w">This week</button><button id="sg-m">This month</button><button id="sg-a">All time</button></div>
<div class="cards" id="pcards" style="margin-top:8px"></div>
<div id="adetail" hidden></div>
<details id="imp"><summary>Import ride</summary>
<small>Choose a .fit file exported from Strava (Export Original). MyWhoosh rides auto-select Indoor ride; Wahoo BOLT rides auto-select Out or Home.</small>
<input type="file" id="imfit" accept=".fit" style="display:block;margin-top:8px">
<div id="fitout" class="dd" role="status"></div>
<div id="imtypewrap" hidden style="margin-top:8px">
<label>Save as<select id="imtype"><option value="indoor">Indoor ride</option><option value="out">Ride to work</option><option value="home">Ride home</option></select></label>
</div>
<div id="imout" class="dd" role="status"></div>
</details>
<details><summary>Workout guide and plan</summary>
<small>Repeat in this order, whichever days you train.</small>
<p id="planinfo"></p>
<button id="planreset">Restart plan today</button>
<div id="plan" style="margin-top:8px"></div>
</details>
</main>
<script>
const W=[['A','Lower body','Caroline Girvan','https://www.youtube.com/watch?v=hzvZrSZhvVg','15 min.'],
['B','Upper body','Samuel Jordan','https://www.youtube.com/watch?v=LBnGFZAEeUU','15 min. One kettlebell, with pressing, rows and push-ups. He uses 20kg, so use your 12kg and take breaks.'],
['P','Pull-ups, grip and pikes','Your own session','','About 12 min after upper body. Dead hangs, then pull-ups or slow lowers, then pike push-ups. Stop each set 1 or 2 reps before failing.'],
['C','Full body','Samuel Jordan','https://www.youtube.com/watch?v=wniZiFMFdRE','15 min. Your original favourite.'],
['D','Core','Samuel Jordan','https://www.youtube.com/watch?v=6-ubha5Pico','10 min.']];
const $=id=>document.getElementById(id);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const parse=k=>new Date(k+'T12:00');
const fmt=(d,o)=>d.toLocaleDateString('en-GB',o);
let today=add(new Date(),0),sel=today,view=today,log={},months={},ready=false;
const entry=k=>log[k]||{ride:0,w:[],rest:false};
const miles=n=>(n*9.8).toFixed(1)+' miles';
let adminPass='';
try{adminPass=localStorage.getItem('adminPass')||''}catch(x){}
let locked=!adminPass,guestMode=false;

async function syncCloud(payload){
  if(guestMode)return;
  const res=await fetch('/api/log',{
    method:'POST',
    headers:{'Content-Type':'application/json','X-Password':adminPass},
    body:JSON.stringify(payload)
  });
  if(res.status===401){
    locked=true;adminPass='';
    try{localStorage.removeItem('adminPass')}catch(x){}
    render();
    throw new Error('Unauthorized');
  }
  if(!res.ok)throw new Error('Save failed');
}

async function save(change){
  if(locked)return;
  const k=key(sel),m=k.slice(0,7),e={...entry(k),...change};
  log={...log,[k]:e};
  months[m]={...months[m],[k]:e};
  render();
  if(guestMode){$('msg').textContent='Guest mode (changes not saved)';return}
  try{
    await syncCloud({months:{[m]:months[m]}});
    $('msg').textContent='Saved';
  }catch(x){
    $('msg').textContent=x.message==='Unauthorized'?'Session locked — unlock with password.':'That didn’t save. Check your connection and tap again.';
  }
}

function btn(text,cls,pressed,fn){
  const b=document.createElement('button');
  b.className=cls;b.innerHTML=text;b.disabled=!ready||(locked&&!cls.startsWith('d'));
  if(pressed!==null)b.setAttribute('aria-pressed',pressed);
  b.onclick=fn;return b;
}
function planInfo(){
  const dn=Object.keys(log).filter(k=>log[k].w?.length).sort();
  let nx=0;
  if(dn.length){const lk=dn[dn.length-1];nx=(Math.max(...log[lk].w.map(id=>W.findIndex(x=>x[0]==id)))+1)%W.length}
  return{dn,nx};
}
function plannedWork(d){
  const{dn,nx}=pi;
  let nd=today;
  if(dn.length){nd=add(parse(dn[dn.length-1]),2);if(nd<today)nd=today}
  const diff=Math.round((d-nd)/864e5);
  if(diff<0||diff%2)return null;
  return W[(nx+diff/2)%W.length][0];
}
function marks(d,e,c2){
  if(e.rest)return '<span class="chip rs">Rest</span>';
  const o=[],past=key(d)<key(today);
  if(e.ride>0||e.indoor)o.push('<span class="chip cy">'+(c2?'R':'Ride')+' ✓</span>');
  else if(!past)o.push('<span class="chip plan">'+(c2?'R':'Ride')+'</span>');
  if(e.w.length)o.push('<span class="chip st">'+e.w.join('')+' ✓</span>');
  else if(!past){const w=plannedWork(d);if(w)o.push('<span class="chip plan">'+w+'</span>')}
  return o.join('');
}
function dayLines(e){
  if(e.rest)return['Rest day'];
  const L=[],out=e.out??e.ride>0,home=e.home??e.ride==2;
  const leg=(id,label)=>{const d=e.legs?.[id]||{},mi=parseFloat(d.dist)||9.8,m=mins(d.time),b=[mi+' mi'];if(d.time)b.push(d.time);if(m)b.push((mi/(m/60)).toFixed(1)+' mph');if(d.spdmax)b.push('max '+d.spdmax+' mph');if(d.hr)b.push('avg HR '+d.hr+' bpm');L.push(label+': '+b.join(', '))};
  if(out)leg('out','Ride to work');
  if(home)leg('home','Ride home');
  if(e.indoor){const d=e.indoorData||{},b=[],m=mins(d.time),mi=parseFloat(d.dist);if(d.dist)b.push(d.dist+' mi');if(d.time)b.push(d.time);if(m&&mi)b.push((mi/(m/60)).toFixed(1)+' mph');if(d.pw)b.push('avg power '+d.pw+' W');if(d.pwmax)b.push('max '+d.pwmax+' W');if(d.hr)b.push('avg HR '+d.hr+' bpm');if(d.hrmax)b.push('max HR '+d.hrmax+' bpm');if(d.cad)b.push('cadence '+d.cad+' rpm');if(d.cal)b.push(d.cal+' cal');L.push('Indoor ride'+(d.name?' ('+d.name+')':'')+': '+(b.join(', ')||'logged'))}
  e.w.forEach(id=>{const d=e.wd?.[id]||{},b=[];if(d.time)b.push(d.time+' min');if(d.hr)b.push('avg HR '+d.hr+' bpm');L.push(id+'. '+W.find(x=>x[0]==id)[1]+(b.length?': '+b.join(', '):''))});
  return L.length?L:['Nothing logged'];
}
function fillAll(){
  const ks=Object.keys(log).sort(),box=$('adetail'),out=[];
  const h=t=>{const x=document.createElement('h3');x.textContent=t;out.push(x)};
  const ln=t=>{const x=document.createElement('div');x.textContent=t;out.push(x)};
  const df=k=>fmt(parse(k),{day:'numeric',month:'short'});
  h('Month by month');
  const bym={};ks.forEach(k=>{(bym[k.slice(0,7)]=bym[k.slice(0,7)]||[]).push(k)});
  const rows=Object.keys(bym).sort().reverse().map(m=>({m,t:totals(bym[m])}));
  const mx=Math.max(1,...rows.map(r=>r.t.om+r.t.im));
  if(!rows.length)ln('Nothing logged yet.');
  rows.forEach(r=>{
    const mi=r.t.om+r.t.im,x=document.createElement('div');
    const b=document.createElement('b');b.textContent=fmt(parse(r.m+'-01'),{month:'long',year:'numeric'});
    const bar=document.createElement('div');bar.className='bar';const i=document.createElement('i');i.style.width=(mi/mx*100)+'%';bar.append(i);
    const sm=document.createElement('small');const n=r.t.days+r.t.ind;
    sm.textContent=mi.toFixed(1)+' mi \\u00b7 '+n+' ride'+(n==1?'':'s')+' \\u00b7 '+r.t.w+' workout'+(r.t.w==1?'':'s')+(r.t.wm?' ('+r.t.wm+' min)':'');
    x.append(b,bar,sm);out.push(x);
  });
  h('Personal bests');
  const B={};
  const upd=(k,v,d,x)=>{if(!isFinite(v)||v<=0)return;if(!B[k]||v>B[k].v)B[k]={v,d,x}};
  ks.forEach(k=>{
    const e=log[k];
    [['out',e.out??e.ride>0],['home',e.home??e.ride==2]].forEach(([id,on])=>{
      if(!on)return;
      const d=e.legs?.[id]||{},mi=parseFloat(d.dist)||9.8,m=mins(d.time);
      upd('long',mi,k,'commute');if(m)upd('fast',mi/(m/60),k,'commute');upd('top',parseFloat(d.spdmax),k,'commute');
    });
    if(e.indoor){
      const d=e.indoorData||{},m=mins(d.time),mi=parseFloat(d.dist);
      upd('long',mi,k,'indoor');if(m&&mi)upd('fast',mi/(m/60),k,'indoor');upd('top',parseFloat(d.spdmax),k,'indoor');
      upd('pw',parseFloat(d.pw),k);upd('pwmax',parseFloat(d.pwmax),k);upd('hrmax',parseFloat(d.hrmax),k);
    }
  });
  const bl=(key,label,u,dp)=>{if(B[key])ln(label+': '+B[key].v.toFixed(dp)+' '+u+' ('+df(B[key].d)+(B[key].x?', '+B[key].x:'')+')')};
  bl('long','Longest ride','mi',1);bl('fast','Fastest average speed','mph',1);bl('top','Top speed','mph',1);
  bl('pw','Highest average power','W',0);bl('pwmax','Highest max power','W',0);bl('hrmax','Highest max heart rate','bpm',0);
  if(!Object.keys(B).length)ln('Log some rides to see your bests.');
  h('Workout counts');
  W.forEach(([id,name])=>{
    const ds=ks.filter(k=>log[k].w?.includes(id));
    ln(id+'. '+name+': '+(ds.length?ds.length+' time'+(ds.length==1?'':'s')+', last '+fmt(parse(ds[ds.length-1]),{weekday:'short',day:'numeric',month:'short'}):'not yet'));
  });
  box.replaceChildren(...out);
}
function cat(e){const ride=e.ride>0||e.indoor,lift=e.w.length>0;return e.rest?['rs','Rest']:ride&&lift?['bo','Both']:ride?['cy','Ride']:lift?['st','Lift']:null}
function day(d,dots){
  const e=entry(key(d)),c=cat(e);
  const b=btn(d.getDate()+(dots==1?(c?'<span class="dot '+c[0]+'"></span>':''):(dots==0&&key(d)==key(today)?'<small class="tl">TODAY</small>':'')+marks(d,e,dots==2)),'d'+(key(d)==key(sel)?' sel':''),null,()=>{sel=view=d;render()});
  b.disabled=d>today;
  b.setAttribute('aria-label',fmt(d,{day:'numeric',month:'long'})+(c?', '+c[1]:''));
  return b;
}
function totals(keys){
  let r=0,days=0,w=0,ind=0,im=0,wm=0,hs=0,hn=0,om=0;
  keys.forEach(k=>{const e=entry(k);r+=e.ride;om+=((e.out??e.ride>0)?parseFloat(e.legs?.out?.dist)||9.8:0)+((e.home??e.ride==2)?parseFloat(e.legs?.home?.dist)||9.8:0);days+=e.ride?1:0;w+=e.w.length;e.w.forEach(id=>{wm+=parseFloat(e.wd?.[id]?.time)||0;const h=parseFloat(e.wd?.[id]?.hr);if(h){hs+=h;hn++}});ind+=e.indoor?1:0;im+=e.indoor?parseFloat(e.indoorData?.dist)||0:0});
  return{r,days,w,ind,im,wm,hs,hn,om};
}
const F=[['name','Session name','text'],['dist','Distance (mi)','decimal'],['time','Time (mm:ss)','text'],['pw','Avg power (W)','numeric'],['pwnp','Weighted avg power (W)','numeric'],['pwmax','Max power (W)','numeric'],['kj','Total work (kJ)','numeric'],['hr','Avg heart rate (bpm)','numeric'],['hrmax','Max heart rate (bpm)','numeric'],['cad','Avg cadence (rpm)','numeric'],['cadmax','Max cadence (rpm)','numeric'],['spdmax','Max speed (mph)','decimal'],['cal','Calories','numeric'],['elev','Elevation gain (ft)','numeric'],['elevmax','Max elevation (ft)','numeric']];
let formKey='';let openSec=null;let prog='w';let expand=false;let pi={dn:[],nx:0};let planStart=null;
function mins(t){if(!t)return 0;const p=String(t).split(':').map(Number);if(p.some(isNaN))return 0;return p.length==1?p[0]:p.length==2?p[0]+p[1]/60:p[0]*60+p[1]+p[2]/60}
function speed(){
  const d=entry(key(sel)).indoorData||{},m=mins(d.time),mi=parseFloat(d.dist),s=$('spd');
  if(s)s.textContent=(m&&mi)?'Average speed: '+(mi/(m/60)).toFixed(1)+' mph':'';
}
const BC={A:'#E69F00',B:'#56B4E9',C:'#CC79A7',D:'#98a3ae',P:'#F0E442'};
function badge(id){return '<span class="badge" style="background:'+(BC[id]||'var(--rs)')+'">'+id+'</span>'}
function cardsFor(t){
  return [[t.days+t.ind,'Rides',[t.days&&t.days+' commute',t.ind&&t.ind+' indoor'].filter(Boolean).join(' · ')],[(t.om+t.im).toFixed(1),'Miles',''],[t.w,'Workouts',t.hn?'avg '+Math.round(t.hs/t.hn)+' bpm':''],[t.wm||0,'Workout min','']].map(([v,l,s])=>{const c=document.createElement('div');c.className='card';const b=document.createElement('b');b.textContent=v;const sp=document.createElement('span');sp.textContent=l;const sm=document.createElement('small');sm.textContent=s;c.append(b,sp,sm);return c});
}
let rKey='';
function legSpeed(id){const s=$('lspd-'+id);if(!s)return;const d=(entry(key(sel)).legs||{})[id]||{},m=mins(d.time),mi=parseFloat(d.dist)||9.8;s.textContent=m?'Average speed: '+(mi/(m/60)).toFixed(1)+' mph':''}
function rideForm(e,out,home){
  const k=key(sel)+':'+out+home+':'+ready+locked;
  if(k==rKey)return;
  rKey=k;
  const d=e.legs||{};
  $('rideform').replaceChildren(...[['out','Out to work',out],['home','Back home',home]].filter(x=>x[2]).map(([id,label])=>{
    const g=document.createElement('div');g.className='f';g.style.marginTop='8px';
    const h=document.createElement('b');h.className='wide';h.textContent=label+' details (optional)';g.append(h);
    [['dist','Distance (mi)','decimal'],['time','Time (mm:ss)','text'],['hr','Avg heart rate (bpm)','numeric'],['spdmax','Max speed (mph)','decimal']].forEach(([f,lab,mode])=>{
      const l=document.createElement('label');l.textContent=lab;
      const i=document.createElement('input');i.value=d[id]?.[f]??'';i.inputMode=mode;i.disabled=!ready||locked;
      if(f=='dist')i.placeholder='9.8';
      i.onchange=()=>{const cur=entry(key(sel)).legs||{};save({legs:{...cur,[id]:{...(cur[id]||{}),[f]:i.value.trim()}}});legSpeed(id)};
      l.append(i);g.append(l);
    });
    const s=document.createElement('small');s.className='wide';s.id='lspd-'+id;g.append(s);
    return g;
  }));
  ['out','home'].forEach(legSpeed);
}
let wKey='';
function workForm(e){
  const k=key(sel)+':'+e.w.join('')+':'+ready+locked;
  if(k==wKey)return;
  wKey=k;
  const box=$('workform'),d=e.wd||{};
  box.replaceChildren(...e.w.map(id=>{
    const g=document.createElement('div');g.className='f';g.style.marginTop='8px';
    const h=document.createElement('b');h.className='wide';h.textContent=W.find(x=>x[0]==id)[1]+' details (optional)';
    g.append(h);
    [['time','Time (min)'],['hr','Avg heart rate (bpm)']].forEach(([f,label])=>{
      const l=document.createElement('label');l.textContent=label;
      const i=document.createElement('input');i.value=d[id]?.[f]??'';i.inputMode='numeric';i.disabled=!ready||locked;
      i.onchange=()=>{const cur=entry(key(sel)).wd||{};save({wd:{...cur,[id]:{...(cur[id]||{}),[f]:i.value.trim()}}})};
      l.append(i);g.append(l);
    });
    return g;
  }));
}
function indoorForm(e){
  const k=key(sel)+':'+!!e.indoor+':'+ready+locked;
  if(k==formKey)return;
  formKey=k;
  const box=$('indoorform');
  if(!e.indoor){box.replaceChildren();return}
  const d=e.indoorData||{},g=document.createElement('div');g.className='f';
  F.forEach(([f,label,mode])=>{
    const l=document.createElement('label');if(f=='name')l.className='wide';
    l.textContent=label;
    const i=document.createElement('input');i.value=d[f]??'';i.inputMode=mode;i.disabled=!ready||locked;
    i.onchange=()=>{save({indoorData:{...(entry(key(sel)).indoorData||{}),[f]:i.value.trim()}});speed()};
    l.append(i);g.append(l);
  });
  const s=document.createElement('small');s.id='spd';
  box.replaceChildren(g,s);speed();
}
function render(){
  pi=planInfo();
  $('wkwrap').hidden=expand;$('mwrap').hidden=!expand;$('xp').textContent=expand?'Week ▴':'Month ▾';
  const e=entry(key(sel));
  const nm=id=>W.find(x=>x[0]==id)[1],dd=e.indoorData||{};
  const lsp=id=>{const d=e.legs?.[id]||{},m=mins(d.time);return m?' '+((parseFloat(d.dist)||9.8)/(m/60)).toFixed(1)+' mph':''};
  [['ride','Ride to work',e.rest?'Rest day':(((e.out??e.ride>0)?'Out ✓'+lsp('out'):'Out –')+' · '+((e.home??e.ride==2)?'Home ✓'+lsp('home'):'Home –')),e.ride>0,'r'],
   ['indoor','Indoor ride',e.indoor?([dd.dist&&dd.dist+' mi',dd.time].filter(Boolean).join(' · ')||'Logged'):'Not logged',!!e.indoor,'r'],
   ['work','Workouts',e.w.length?e.w.map(id=>id+'. '+nm(id)).join(', '):'Not logged',e.w.length>0,'l']].forEach(([s,title,sum,on,c])=>{
    const h=$('h-'+s),sp=document.createElement('span'),b=document.createElement('b'),sm=document.createElement('small'),ch=document.createElement('span');
    b.textContent=title;sm.textContent=sum;sp.append(b,sm);ch.textContent=openSec==s?'▴':'▾';
    h.className='head'+(on?' done-'+c:'');h.replaceChildren(sp,ch);h.setAttribute('aria-expanded',openSec==s);
    h.onclick=()=>{openSec=openSec==s?null:s;render()};
    $('p-'+s).hidden=openSec!=s;
  });
  $('date').textContent=key(sel)==key(today)?'Today':fmt(sel,{weekday:'short',day:'numeric',month:'short'});
  $('lock').textContent=locked?'🔒 Locked':(guestMode?'👤 Guest (Demo)':'🔓 Unlocked');$('lock').setAttribute('aria-pressed',locked);
  $('next').disabled=key(sel)>=key(today);
  const out=e.out??e.ride>0,home=e.home??e.ride==2;
  const leg=(t,on,o,h)=>btn(t+'<small>'+miles(1)+'</small>','opt ride',on,()=>save({out:o,home:h,ride:o+h,rest:false}));
  $('rides').replaceChildren(leg('Out to work',out,!out,home),leg('Back home',home,out,!home));
  rideForm(e,out,home);
  $('indoorrow').replaceChildren(btn('I did an indoor ride<small>Tick to add the session details</small>','ride',!!e.indoor,()=>save(e.indoor?{indoor:false,indoorData:null}:{indoor:true,rest:false})));
  indoorForm(e);
  $('works').replaceChildren(...W.map(([id,name,by,url,desc])=>{
    const row=document.createElement('div');row.className='w';
    const last=Object.keys(log).filter(k=>log[k].w.includes(id)).sort().pop();
    const b=btn(id+'. '+name+'<small>'+by+', '+(last?'last done '+fmt(parse(last),{day:'numeric',month:'short'}):'not logged yet')+'</small>','',e.w.includes(id),()=>save({w:e.w.includes(id)?e.w.filter(x=>x!=id):[...e.w,id].sort(),rest:false}));
    row.append(b);return row;
  }));
  workForm(e);
  $('rest').setAttribute('aria-pressed',e.rest);$('rest').disabled=!ready||locked;
  $('rest').onclick=()=>save(e.rest?{rest:false}:{rest:true,ride:0,out:false,home:false,indoor:false,w:[]});
  const mon=add(sel,-((sel.getDay()+6)%7));
  const week=[...Array(7)].map((_,i)=>add(mon,i));
  const heads=()=>['M','T','W','T','F','S','S'].map(x=>{const b=document.createElement('b');b.textContent=x;return b});
  $('week').replaceChildren(...heads(),...week.map(d=>day(d,0)));
  const t=totals(week.map(key));
  const y=view.getFullYear(),m=view.getMonth();
  const first=new Date(y,m,1,12),n=new Date(y,m+1,0).getDate();
  const ds=[...Array(n)].map((_,i)=>add(first,i));
  const f2=new Date(view.getFullYear(),view.getMonth(),1,12),n2=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  $('mname2').textContent=fmt(f2,{month:'long',year:'numeric'});
  $('mplan').replaceChildren(...heads(),...[...Array((f2.getDay()+6)%7)].map(()=>document.createElement('span')),...[...Array(n2)].map((_,i)=>day(add(f2,i),2)));
  const mt=totals(ds.map(key));
  $('adetail').hidden=prog!='a';if(prog=='a')fillAll();
  
  const done=Object.keys(log).filter(k=>log[k].w?.length).sort();
  let next=0;
  if(done.length){const lk=done[done.length-1];next=(Math.max(...log[lk].w.map(id=>W.findIndex(x=>x[0]==id)))+1)%W.length}
  const ps=planStart||done[0];
  if(ps){const wk=Math.floor((today-parse(ps))/864e5/7)+1;
    $('planinfo').textContent='Started '+fmt(parse(ps),{day:'numeric',month:'short'})+', week '+wk+' of 6. '+(wk>6?'Review due: time to change the plan or make it harder.':'Review on '+fmt(add(parse(ps),42),{day:'numeric',month:'short'})+'.')}
  else $('planinfo').textContent='Starts when you log your first workout.';
  $('planreset').disabled=!ready||locked;
  const hasRide=e.ride>0||e.indoor,hasLift=e.w.length>0,st=$('status');
  st.hidden=sel>today;st.className='status'+(((hasRide&&hasLift)||e.rest)?' ok':'');
  const isT=key(sel)==key(today),todo=[];if(!hasRide)todo.push('Ride');if(!hasLift)todo.push('Workout '+W[next][0]+'. '+W[next][1]);
  let head,line='',details=[];
  const dl=isT?'':fmt(sel,{weekday:'short',day:'numeric',month:'short'})+' · ';
  if(e.rest)head='Rest day';
  else if(hasRide&&hasLift){head='✓ Training completed';details=dayLines(e)}
  else if(hasRide||hasLift){head='Logged';details=dayLines(e);if(isT)line='Still to do: '+todo.join(' · ')}
  else if(isT){head='To do today';line=todo.join(' · ')}
  else st.hidden=true;
  head=dl+head;
  const hb=document.createElement('b'),hs=document.createElement('small');hb.textContent=head;hs.textContent=line;st.replaceChildren(hb,...details.map(t=>{const x=document.createElement('div');x.textContent=t;x.style.marginTop='3px';return x}),...(line?[hs]:[]));
  if(isT&&!e.rest&&!st.hidden&&!(hasRide&&hasLift)){
    const ac=document.createElement('div');ac.className='acts';
    if(!hasLift){const w=W[next];if(w[3]){const a=document.createElement('a');a.href=w[3];a.target='_blank';a.rel='noopener';a.textContent='Start workout '+w[0];ac.append(a)}else{const b=document.createElement('button');b.textContent='Log workout';b.onclick=()=>{openSec='work';render()};ac.append(b)}}
    if(!hasRide){const b=document.createElement('button');b.textContent='Log ride';b.onclick=()=>{openSec='ride';render()};ac.append(b)}
    st.append(ac);
  }
  $('plan').replaceChildren(...W.map(([id,name,by,url,desc],i)=>{
    const last=done.filter(k=>log[k].w.includes(id)).pop();
    const d=document.createElement(url?'a':'div');d.className='tile';
    if(url){d.href=url;d.target='_blank';d.rel='noopener'}
    const status=(i<next?'✓ Completed':i==next?'Next up':'Upcoming')+(last?' · '+fmt(parse(last),{weekday:'short',day:'numeric',month:'short'}):'');
    d.innerHTML=badge(id)+'<span><b>'+name+'</b><small>'+by+(desc?' · '+desc:'')+'</small><small>'+status+(url?' · tap to watch':'')+'</small></span>';
    if(i==next)d.style.borderColor='var(--lift)';
    return d;
  }));
  const at=totals(Object.keys(log));
  $('pcards').replaceChildren(...cardsFor(prog=='w'?t:prog=='m'?mt:at));
  ['w','m','a'].forEach(x=>$('sg-'+x).setAttribute('aria-pressed',prog==x));
}
['w','m','a'].forEach(x=>{$('sg-'+x).onclick=()=>{prog=x;render()}});
$('xp').onclick=()=>{expand=!expand;if(expand)view=sel;render()};
$('pm2').onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1,12);render()};
$('nm2').onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1,12);render()};

$('planreset').onclick=async()=>{
  if(locked)return;
  planStart=key(today);
  render();
  try{
    await syncCloud({planStart});
    $('msg').textContent='Plan restarted';
  }catch(x){
    $('msg').textContent='That didn’t save. Check your connection and tap again.';
  }
};

$('lock').onclick=async()=>{
  if(!locked){
    const wasGuest=guestMode;
    locked=true;guestMode=false;adminPass='';
    try{localStorage.removeItem('adminPass')}catch(x){}
    if(wasGuest){location.reload();return}
    render();
    return;
  }
  const pass=(prompt('Enter password to unlock (or type guest for demo):')||'').trim();
  if(!pass)return;
  if(pass.toLowerCase()==='guest'){
    guestMode=true;locked=false;
    $('msg').textContent='Guest mode — play around! Refresh or tap Guest to reset.';
    render();
    return;
  }
  $('msg').textContent='Checking password…';
  try{
    const res=await fetch('/api/auth',{method:'POST',headers:{'X-Password':pass}});
    if(res.ok){
      adminPass=pass;guestMode=false;locked=false;
      try{localStorage.setItem('adminPass',pass)}catch(x){}
      $('msg').textContent='Unlocked';
      render();
    }else{
      $('msg').textContent=await res.text()||'Wrong password';
    }
  }catch(x){
    $('msg').textContent='Could not check password. Check your connection.';
  }
};

$('prev').onclick=()=>{sel=view=add(sel,-1);render()};
$('next').onclick=()=>{sel=view=add(sel,1);render()};
document.addEventListener('visibilitychange',()=>{const n=add(new Date(),0);if(key(n)!=key(today)){today=sel=view=n;render()}});

const IMF=[['name','Session name'],['dist','Distance (mi)'],['time','Time (mm:ss)'],['pw','Avg power (W)'],['pwnp','Weighted avg power (W)'],['pwmax','Max power (W)'],['kj','Total work (kJ)'],['hr','Avg heart rate (bpm)'],['hrmax','Max heart rate (bpm)'],['cad','Avg cadence (rpm)'],['cadmax','Max cadence (rpm)'],['spdmax','Max speed (mph)'],['cal','Calories'],['elev','Elevation gain (ft)'],['elevmax','Max elevation (ft)']];
let imInputs={},fitDateKey=null;

async function applyFitRide(k,typ,d){
  const cur=entry(k);let ch;
  if(typ=='indoor')ch={indoor:true,rest:false,indoorData:{...(cur.indoorData||{}),...d}};
  else{
    const out=typ=='out'||(cur.out??cur.ride>0),home=typ=='home'||(cur.home??cur.ride==2),leg={};
    ['dist','time','hr','spdmax'].forEach(f=>{if(d[f])leg[f]=d[f]});
    ch={out,home,ride:(out?1:0)+(home?1:0),rest:false,legs:{...(cur.legs||{}),[typ]:{...((cur.legs||{})[typ]||{}),...leg}}};
  }
  const e={...cur,...ch};log={...log,[k]:e};
  const m=k.slice(0,7);months[m]={...months[m],[k]:e};
  render();
  await syncCloud({months:{[m]:months[m]}});
}

function showPreview(data,k,autoLabel){
  const box=$('imout'),g=document.createElement('div');g.className='f';g.style.marginTop='8px';
  imInputs={};
  IMF.forEach(([f,label])=>{const l=document.createElement('label');l.textContent=label;if(f=='name')l.className='wide';const i=document.createElement('input');i.value=data?.[f]??'';imInputs[f]=i;l.append(i);g.append(l)});
  const note=document.createElement('small');
  note.textContent='Detected: '+autoLabel+' on '+fmt(parse(k),{weekday:'short',day:'numeric',month:'short'})+'. Commute rides keep distance, time, heart rate and max speed.';
  const b=document.createElement('button');b.textContent='Save to '+fmt(parse(k),{day:'numeric',month:'short'});b.style.marginTop='8px';
  b.onclick=async()=>{
    if(locked){note.textContent='Unlock the padlock first.';return}
    if(k>key(today)){note.textContent='That date is in the future.';return}
    const typ=$('imtype').value;
    const cur=entry(k);
    const distVal=imInputs.dist.value.trim(),timeVal=imInputs.time.value.trim();
const alreadyDone=typ=='indoor'?(cur.indoor&&timeVal&&cur.indoorData?.dist==distVal&&cur.indoorData?.time==timeVal):(cur.legs?.[typ]?.time==timeVal&&timeVal);
if(alreadyDone){box.textContent='Skipped — this ride is already logged on '+fmt(parse(k),{weekday:'short',day:'numeric',month:'short'})+'.';return}
    const d={};IMF.forEach(([f])=>{const v=imInputs[f].value.trim();if(v)d[f]=v});
    if(!Object.keys(d).length){note.textContent='Nothing to save.';return}
    b.disabled=true;b.textContent='Saving\u2026';
    sel=view=parse(k);
    try{
      await applyFitRide(k,typ,d);
      $('imtypewrap').hidden=true;
      box.textContent='Saved to '+fmt(parse(k),{weekday:'short',day:'numeric',month:'short'})+'.';
    }
    catch(x){b.disabled=false;b.textContent='Save to '+fmt(parse(k),{day:'numeric',month:'short'});note.textContent='That didn\u2019t save. Check your connection and tap again.'}
  };

  box.replaceChildren(note,g,b);
}

function rd(v,q,f,le){
  const t=f.t;
  if(f.sz==1&&(t==0||t==2||t==10||t==13)){const x=v.getUint8(q);return x==255?null:x}
  if(f.sz==2&&(t==4||t==11)){const x=v.getUint16(q,le);return x==65535?null:x}
  if(f.sz==2&&t==3){return v.getInt16(q,le)}
  if(f.sz==4&&(t==6||t==12)){const x=v.getUint32(q,le);return x==4294967295?null:x}
  if(f.sz==4&&t==5){return v.getInt32(q,le)}
  return null;
}

function decodeFit(buf){
  const v=new DataView(buf),hs=v.getUint8(0),end=Math.min(buf.byteLength,hs+v.getUint32(4,true)),defs={},ses=[],lap=[],rec=[];
  let p=hs,lastTs=0;
  while(p<end){
    const h=v.getUint8(p++);
    if(h&0x80){
      const d=defs[(h>>5)&3];if(!d)break;
      const off=h&0x1f;
      lastTs=(lastTs&~0x1f)+off+((off<(lastTs&0x1f))?32:0);
      if(d.gm==20){const o={253:lastTs};let q=p;d.fields.forEach(f=>{o[f.n]=rd(v,q,f,d.le);q+=f.sz});rec.push(o)}
      p+=d.size;continue;
    }
    const lt=h&0x0f;
    if(h&0x40){
      p++;const le=v.getUint8(p++)==0,gm=v.getUint16(p,le);p+=2;
      const nf=v.getUint8(p++),fields=[];let size=0;
      for(let i=0;i<nf;i++){fields.push({n:v.getUint8(p),sz:v.getUint8(p+1),t:v.getUint8(p+2)&0x1f});size+=v.getUint8(p+1);p+=3}
      if(h&0x20){const nd=v.getUint8(p++);for(let i=0;i<nd;i++){size+=v.getUint8(p+1);p+=3}}
      defs[lt]={gm,le,fields,size};
    }else{
      const d=defs[lt];if(!d)break;
      if(d.gm==18||d.gm==19||d.gm==20){
        const o={};let q=p;d.fields.forEach(f=>{o[f.n]=rd(v,q,f,d.le);q+=f.sz});
        if(o[253]!=null)lastTs=o[253];
        (d.gm==18?ses:d.gm==19?lap:rec).push(o);
      }
      p+=d.size;
    }
  }
  return{ses,lap,rec};
}

function isFit(b){return b.byteLength>14&&new TextDecoder().decode(new Uint8Array(b,8,4))=='.FIT'}

function fitRide(buf,name){
  let r=null;try{r=decodeFit(buf)}catch(x){}
  const s=(r&&r.ses[0])||{};
  const rec=(r&&r.rec)||[];
  if(!r||(!r.ses.length&&!rec.length)){$('fitout').textContent='Couldn\u2019t find ride data in that .fit file.';return}

  const d={},put=(k,v)=>{if(v!=null&&isFinite(v)&&v>0)d[k]=String(Math.round(v))};
  const avg=arr=>arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:null;
  const maxOf=arr=>arr.length?Math.max(...arr):null;

  // 1. Time (session timer -> record span)
  let sec=s[8]??s[7]?Math.round((s[8]??s[7])/1000):null;
  if(!sec&&rec.length>1){
    let mov=0;
    for(let i=1;i<rec.length;i++){const dt=(rec[i][253]||0)-(rec[i-1][253]||0);if(dt>0&&dt<=10)mov+=dt}
    sec=mov||((rec[rec.length-1][253]||0)-(rec[0][253]||0));
  }
  if(sec>0)d.time=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');

  // 2. Distance (session -> last record distance in cm)
  const distCm=s[9]??maxOf(rec.map(x=>x[5]).filter(v=>v!=null));
  if(distCm>0)d.dist=(distCm/100/1609.344).toFixed(2);

  // 3. Power, HR, Cadence, Speed, Elevation, Work (session -> record fallback)
  const pws=rec.map(x=>x[7]).filter(v=>v!=null&&v>0);
  const hrs=rec.map(x=>x[3]).filter(v=>v!=null&&v>0);
  const cads=rec.map(x=>x[4]).filter(v=>v!=null&&v>0);
  const spds=rec.map(x=>x[73]??x[6]).filter(v=>v!=null&&v>0);
  const alts=rec.map(x=>x[78]??x[2]).filter(v=>v!=null);

  put('cal',s[11]);
  put('hr',s[16]??avg(hrs));
  put('hrmax',s[17]??maxOf(hrs));
  put('cad',s[18]??avg(cads));
  put('cadmax',s[19]??maxOf(cads));
  const avgPw=s[20]??avg(pws);
  put('pw',avgPw);
  put('pwmax',s[21]??maxOf(pws));
  put('pwnp',s[34]);

  let elevM=s[22];
  if(elevM==null&&alts.length>1){
    let gain=0;
    for(let i=1;i<alts.length;i++){const diff=(alts[i]-alts[i-1])/5;if(diff>0.5)gain+=diff}
    if(gain>0)elevM=gain;
  }
  if(elevM>0)put('elev',elevM*3.28084);

  if(s[48]!=null)put('kj',s[48]/1000);
  else if(avgPw>0&&sec>0)put('kj',(avgPw*sec)/1000);

  let ms=s[125]??s[15];
  if(ms==null&&r.lap.length)ms=Math.max(0,...r.lap.map(l=>l[111]??l[14]??0));
  if(!ms&&spds.length)ms=maxOf(spds);
  if(ms>0)d.spdmax=(ms/1000*2.23694).toFixed(1);

  d.name=name.replace(/\.fit$/i,'').replace(/_/g,' ');

  // 4. Local UK start date & device auto-detection
  const startSec=s[2]??s[253]??rec[0]?.[253];
  const dd=new Date((startSec+631065600)*1000);
  fitDateKey=key(new Date(dd.getFullYear(),dd.getMonth(),dd.getDate(),12));

  const subSport=s[6];
  const headText=new TextDecoder('latin1').decode(new Uint8Array(buf)).toLowerCase();
  const fname=name.toLowerCase();
const isIndoor=subSport===58||subSport===6||pws.length>0||(s[20]||0)>0||headText.includes('mywhoosh')||headText.includes('wattbike')||/mywhoosh|wattbike|indoor|zwift|trainer|ftp/.test(fname);
  const autoType=isIndoor?'indoor':(dd.getHours()<13?'out':'home');
  const autoLabel=isIndoor?'Indoor ride':(autoType=='out'?'Ride to work':'Ride home');

  $('imtype').value=autoType;
  $('imtypewrap').hidden=false;
  $('fitout').textContent='Read .fit file ('+(r.ses.length?'summary':rec.length+' pts')+'). Confirm Save as below, then tap Save.';
  showPreview(d,fitDateKey,autoLabel);
}

$('imfit').onchange=async()=>{
  const out=$('fitout'),f=$('imfit').files[0];
  if(!f)return;
  out.textContent='Reading .fit file\\u2026';
  $('imout').replaceChildren();
  $('imtypewrap').hidden=true;
  try{
    const buf=await f.arrayBuffer();
    if(!isFit(buf)){out.textContent='That doesn\\u2019t look like a valid .fit file.';return}
    fitRide(buf,f.name);
  }catch(x){out.textContent='Couldn\\u2019t read that .fit file. Try again.'}
};

render();
(async()=>{
  try{
    const res=await fetch('/api/log');
    if(!res.ok)throw new Error();
    const data=await res.json();
    months=data.months||{};
    planStart=data.planStart||null;
    log={};
    Object.values(months).forEach(m=>Object.assign(log,m));
    ready=true;
    $('msg').textContent='';
    render();
  }catch(x){
    $('msg').textContent='Could not load log from server.';
  }
})();
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const expected = (env.ADMIN_PASSWORD || "").trim();

    if (url.pathname === "/api/auth" && request.method === "POST") {
      const pass = (request.headers.get("X-Password") || "").trim();
      if (!expected) return new Response("ADMIN_PASSWORD not set", { status: 500 });
      if (pass !== expected) return new Response("Wrong password", { status: 401 });
      return new Response("OK");
    }

    if (url.pathname === "/api/log" && request.method === "GET") {
      const raw = await env.MY_DB?.get("workout_data");
      return new Response(raw || JSON.stringify({ months: {}, planStart: null }), {
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/api/log" && request.method === "POST") {
      const pass = (request.headers.get("X-Password") || "").trim();
      if (!expected || pass !== expected) {
        return new Response("Wrong password", { status: 401 });
      }
      const incoming = await request.json();
      const raw = await env.MY_DB?.get("workout_data");
      const current = raw ? JSON.parse(raw) : { months: {}, planStart: null };

      if (incoming.months) {
        for (const [m, days] of Object.entries(incoming.months)) {
          current.months[m] = { ...(current.months[m] || {}), ...days };
        }
      }
      if ("planStart" in incoming) {
        current.planStart = incoming.planStart;
      }

      await env.MY_DB?.put("workout_data", JSON.stringify(current));
      return new Response(JSON.stringify({ ok: true }), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(HTML, {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });
  }
};
