// HowardForge. Everything on this site is hand-written: no libraries, no trackers, no third-party requests.
(()=>{
'use strict';
const V='20261223a';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=matchMedia('(max-aspect-ratio: 19/20)');
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const mix=(a,b,k)=>a+(b-a)*k;
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const PH='M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z';
const svg=(d,f)=>`<svg viewBox="0 0 24 24"><path d="${d}" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;
const inView=(els,fn,o)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e,io)),o);els.forEach(e=>e&&io.observe(e));return io};

/* ---------- first screen first ---------- */
{
 const rest=$$('main>section'),lay=n=>rest.splice(0,n).forEach(s=>s.classList.add('laid')),idle=f=>(window.requestIdleCallback||setTimeout)(f,{timeout:250}),next=()=>{lay(1);if(rest.length)idle(next)};
 const nav=performance.getEntriesByType('navigation')[0];
 if(location.hash||(nav&&nav.type!=='navigate'))lay(99);else document.readyState==='complete'?next():addEventListener('load',()=>setTimeout(next));
 document.addEventListener('click',e=>{if(e.target.closest('a[href*="#"]'))lay(99)},true);
 const glide=()=>setTimeout(()=>document.documentElement.classList.add('glide'),300);document.readyState==='complete'?glide():addEventListener('load',glide);
}

/* ---------- whose site is it? ---------- */
const SAY={two:'Two shops go to voicemail. Then she finds you.',na1:'No answer',na2:'Voicemail',mid:'{quit} Your site opens before she loses patience. She fills in three boxes, gets an answer, and stops calling around.',tell:'Tell us what’s going on',ask:'What’s wrong?',req:'Request service',back:'{co} will call you first thing in the morning.',wake:'You wake up to a job.',inbox:'Name, number and what’s wrong, already in your inbox. Call her back before the other shops check their voicemail.'};
const TRADES={
 ac:{nm:'Bay Breeze Air',n:'AC & heating',line:'Air conditioning & heating',d:'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.6l3 2.9 3-2.9M9 20.4l3-2.9 3 2.9',q:'ac repair open now',find:'ac repair {town}',tease:'Somebody’s AC is about to quit.',quit:'An AC quits in {town}.',head:'AC quit? We’ll get you cool again.',msg:'AC quit. House is 84 degrees.',sv:['AC repair','New systems','Heating','Duct work']},
 plumbing:{nm:'Bay Breeze Plumbing',n:'Plumbing',line:'Plumbing & drains',d:'M12 2.6S5.6 10 5.6 14.6a6.4 6.4 0 0 0 12.8 0C18.4 10 12 2.6 12 2.6z',f:1,q:'emergency plumber near me',find:'plumber {town}',tease:'Somebody’s water heater is about to let go.',quit:'A water heater lets go in {town}.',head:'Something’s leaking? We’ll stop it.',msg:'Water heater is leaking all over the garage.',sv:['Leak repair','Water heaters','Drain cleaning','Repiping']},
 electrical:{nm:'Bay Breeze Electric',n:'Electrical',line:'Electrical service & repair',d:'M13.4 1.8L4 13.6h6.6L9.4 22.2 19.6 9.6h-7z',f:1,q:'electrician open now',find:'electrician {town}',tease:'Somebody’s power is about to go out.',quit:'Half a house goes dark in {town}.',head:'Lost power? We’ll find out why.',msg:'Breaker won’t reset and half the house is out.',sv:['Panel upgrades','Wiring','Lighting','Generators']},
 pool:{nm:'Bay Breeze Pools',n:'Pool service',line:'Pool service & repair',d:'M2 9c2 0 2-1.6 4-1.6S8 9 10 9s2-1.6 4-1.6S16 9 18 9s2-1.6 4-1.6M2 16.4c2 0 2-1.6 4-1.6s2 1.6 4 1.6 2-1.6 4-1.6 2 1.6 4 1.6 2-1.6 4-1.6',q:'pool pump repair',find:'pool service {town}',tease:'Somebody’s pool pump is about to quit.',quit:'A pool pump burns out in {town}.',head:'Green pool? We’ll bring it back.',msg:'Pump died and we have a party Saturday.',sv:['Weekly service','Pump repair','Green pools','Heaters']},
 pest:{nm:'Bay Breeze Pest',n:'Pest control',line:'Pest control',d:'M12 2.4l8 3v5.8c0 5-3.4 8.6-8 10.4-4.6-1.8-8-5.4-8-10.4V5.4zM8.4 11.8l2.6 2.7 4.8-5.2',q:'exterminator near me',find:'pest control {town}',tease:'Somebody’s about to hear something in the attic.',quit:'Something’s scratching in an attic in {town}.',head:'Heard something? We’ll find it.',msg:'Something is in the attic, right over the bedroom.',sv:['Rodent control','Roach control','Termites','Mosquitoes']},
 roofing:{nm:'Bay Breeze Roofing',n:'Roofing',line:'Roofing & repair',d:'M3 10.6L12 4l9 6.6M3 15.6L12 9l9 6.6M3 20.6L12 14l9 6.6',q:'roof leak repair near me',find:'roof repair {town}',tease:'Somebody’s roof is about to start dripping.',quit:'A roof starts leaking in {town}.',head:'Roof leaking? We’ll stop it.',msg:'Roof is leaking over the hallway.',sv:['Leak repair','New roofs','Inspections','Gutters']},
 lawn:{nm:'Bay Breeze Lawns',n:'Lawn care',line:'Lawn care & sprinklers',d:'M6.2 17.8C2.6 9.6 9 3.8 20.4 3.6c.6 11.4-5.6 17.6-14.2 14.2zM3.4 20.6c2.6-5 5.6-8 9.8-10.2',q:'sprinkler repair near me',find:'lawn care {town}',tease:'Somebody’s sprinkler line is about to burst.',quit:'A sprinkler line bursts in {town}.',head:'Yard need work? We’ll handle it.',msg:'Sprinkler line burst. Water all over the driveway.',sv:['Mowing','Sprinklers','Landscaping','Tree trimming']},
 home:{nm:'Bay Breeze Repair',n:'Home repair',line:'Home repair & property care',d:'M3.4 11.4L12 4l8.6 7.4M6 9.6V20h12V9.6M10 20v-5.6h4V20',q:'handyman near me',find:'handyman {town}',tease:'Somebody’s back door is about to stop locking.',quit:'A back door won’t lock in {town}.',head:'Something broke? We fix it.',msg:'Back door won’t lock. Need it fixed today.',sv:['Doors & locks','Drywall','Fences','Rentals']},
 cards:{nm:'Bay Breeze Cards',n:'Card shop',line:'Cards, games & events',d:'M11.2 3.4h8c.9 0 1.6.7 1.6 1.6v14c0 .9-.7 1.6-1.6 1.6h-8c-.9 0-1.6-.7-1.6-1.6V5c0-.9.7-1.6 1.6-1.6zM15.2 9.4l1.6 2.6-1.6 2.6-1.6-2.6zM6 19.6L2.8 8.2c-.2-.9.2-1.7 1.1-2L5.4 5.8',q:'card shop open tomorrow',find:'card shop {town}',tease:'Somebody’s hunting for a card.',quit:'A collector in {town} can’t sleep.',two:'Two shops are a dead end. Then she finds you.',na1:'No hours listed',na2:'Facebook only',mid:'{quit} Your site shows the new set coming in. She reserves hers, gets an answer, and stops looking around.',tell:'Ask the shop',ask:'What are you after?',req:'Reserve yours',back:'{co} will get back to you before the doors open.',wake:'You wake up to a sale.',inbox:'Name, number and what she wants, already in your inbox. Set it aside for her before you unlock the door.',head:'New set out? Save yours now.',msg:'Can you hold two boxes of the new set for me?',sv:['New releases','Singles','Trade-ins','Game nights']},
 other:{nm:'Bay Breeze Co.',n:'Other trade',line:'Serving {town} and nearby',cat:'Local service',d:'M12 2.4l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.3 6 20.7l1.4-6.7-5-4.6 6.7-.8z',f:1,q:'open near me',find:'{co} {town}',tease:'Somebody’s about to need you.',quit:'Somebody in {town} needs you.',head:'Tell us what you need.',msg:'Do you have time for me this week?',tell:'Tell us what you need',ask:'What do you need?',wake:'You wake up to a customer.',inbox:'Name, number and what she needs, already in your inbox. Call her back before the other shops check their voicemail.',sv:['Services','Free quotes','Appointments','Specials']}
};
// each colour: the paint, text on top of it, lettering on the white van, icon on the paint
const COLORS={orange:['#FF6A13','#07192B','#0B2A4A','#fff'],blue:['#1673D1','#fff','#0B2A4A'],red:['#D3222A','#fff','#191B20'],green:['#178246','#fff','#10301F'],yellow:['#F7B500','#17191D','#17191D']};
const NEAR=['Brandon','Riverview','Tampa','Valrico','Plant City','Lithia','Seffner','Wesley Chapel'];
const clean=s=>String(s||'').replace(/[<>\u0000-\u001f]/g,'').replace(/\s+/g,' ').trim().slice(0,32);
const DEF={co:'Bay Breeze Air',trade:'ac',town:'Riverview',color:'orange',own:false};
let me={...DEF};
try{me={...me,...JSON.parse(sessionStorage.getItem('hf')||'{}')}}catch(e){}
{ // a link like ?shop=Smith+Plumbing&trade=plumbing&town=Brandon opens the site already lettered for that shop
 const q=new URLSearchParams(location.search),shop=clean(q.get('shop')),tr=(q.get('trade')||'').toLowerCase(),tw=clean(q.get('town')),c=q.get('color');
 if(shop){me.co=shop;me.own=true}if(TRADES[tr])me.trade=tr;if(tw)me.town=tw;if(COLORS[c])me.color=c;
}
if(!TRADES[me.trade])me.trade='ac';if(!COLORS[me.color])me.color='orange';
const fill=s=>{const t=TRADES[me.trade],m={...SAY,cat:t.line,...t,co:me.co,town:me.town,yours:me.own?'This one has your name on it. ':'',sv1:t.sv[0],sv2:t.sv[1],sv3:t.sv[2],sv4:t.sv[3]};for(let i=0;i<3;i++)s=s.replace(/\{(\w+)\}/g,(a,k)=>k==='find'?m.find.replace('{town}',me.town).replace('{co}',me.co).toLowerCase():m[k]??a);return s};
const slugify=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

$$('[data-mini]').forEach(el=>{el.innerHTML=`<div class="mh"><i class="mk"></i><b data-t="{co}"></b><span class="mc">${svg(PH,1)}</span></div><div class="mi"><img src="scene/day-p.webp" alt="" loading="lazy" decoding="async" width="900" height="1900"><canvas width="640" height="490"></canvas><strong data-t="{head}"></strong></div><div class="mb go">${svg(PH,1)}Call now</div><div class="mb ln">Send a request</div><p class="mv" data-t="Serving {town} and nearby. Requests come in day or night."></p><ul class="ms" data-services="li"></ul>`});

let wrapCv=null,fitStory=null;
function letter(){
 if(!scene||!window.HFScene)return;const t=TRADES[me.trade],c=COLORS[me.color];
 wrapCv=wrapCv||Object.assign(document.createElement('canvas'),{width:2048,height:512});
 HFScene.livery(wrapCv,{name:me.co,line:fill(t.line),phone:'(813) 555-0142',accent:c[0],ink:c[2],icon:{d:t.d,f:t.f,c:c[3]||c[1]}});scene.setWrap(wrapCv);
 Object.keys(SHOT).forEach(k=>stale.add(k));clearTimeout(shotT);shotT=setTimeout(shots,320);
}
function apply(){
 if(!me.own)me.co=TRADES[me.trade].nm;const t=TRADES[me.trade],c=COLORS[me.color],r=document.documentElement.style;
 r.setProperty('--ac',c[0]);r.setProperty('--on',c[1]);
 $$('[data-t]').forEach(e=>{e.textContent=fill(e.dataset.t)});
 $$('.mk').forEach(e=>{e.innerHTML=svg(t.d,t.f)});
 $$('[data-services]').forEach(e=>{const g=e.dataset.services||'span';e.innerHTML=t.sv.map(()=>`<${g}></${g}>`).join('');[...e.children].forEach((x,i)=>x.textContent=t.sv[i])});
 const pg=$('#pages');if(pg){const towns=[me.town,...NEAR.filter(x=>x!==me.town)],rows=[];for(let i=0;i<8;i++)rows.push([t.sv[i%4],towns[Math.floor(i/2)%towns.length]]);pg.innerHTML='';rows.forEach(([s,w])=>{const li=document.createElement('li');li.textContent=`${s} in ${w}`;li.dataset.slug=slugify(w)+'/'+slugify(s);pg.append(li)})}
 const f=$('#f-co');if(f&&me.own&&!f.dataset.touched)f.value=me.co;
 fitStory&&fitStory();letter();
 try{sessionStorage.setItem('hf',JSON.stringify(me))}catch(e){}
}

/* ---------- alarm-clock digits ---------- */
const SEG=(()=>{const h=6,g=1.7,H=(y)=>`${6+g},${y} ${6+g+h},${y-h} ${50-g-h},${y-h} ${50-g},${y} ${50-g-h},${y+h} ${6+g+h},${y+h}`,U=(x,a,b)=>`${x},${a+g} ${x+h},${a+g+h} ${x+h},${b-g-h} ${x},${b-g} ${x-h},${b-g-h} ${x-h},${a+g+h}`;
 return[H(6),U(50,6,50),U(50,50,94),H(94),U(6,50,94),U(6,6,50),H(50)]})();
const LIT={0:'1111110',1:'0110000',2:'1101101',3:'1111001',4:'0110011',5:'1011011',6:'1011111',7:'1110000',8:'1111111',9:'1111011',' ':'0000000'};
function led(el,text,suffix=''){
 const key=text.replace(/[0-9 ]/g,'8')+suffix;
 if(el.dataset.k!==key){el.dataset.k=key;let x=0,s='';for(const c of text){if(c===':'){s+=`<g transform="translate(${x+2})"><circle cx="8" cy="32" r="6.6"/><circle cx="8" cy="68" r="6.6"/></g>`;x+=22}else if(c==='.'){s+=`<g transform="translate(${x-3})"><circle cx="8" cy="94" r="6.8"/></g>`;x+=14}else{s+=`<g class="d" transform="translate(${x})">${SEG.map(p=>`<polygon points="${p}"/>`).join('')}</g>`;x+=68}}
  if(suffix)s+=`<text x="${x+4}" y="99" font-size="30" font-weight="800" font-family="Archivo,Arial,sans-serif">${suffix}</text>`;
  el.innerHTML=`<svg viewBox="0 0 ${x+(suffix?54:-8)} 100" fill="currentColor"><g transform="skewX(-7) translate(8)">${s}</g></svg>`}
 const d=$$('.d',el);let i=0;for(const c of text)if(LIT[c]){const n=d[i++];if(n.dataset.c!==c){n.dataset.c=c;[...n.children].forEach((p,j)=>p.setAttribute('class',LIT[c][j]==='1'?'':'off'))}}
}
const hhmm=m=>{m=Math.round(m);return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};

// phones: the two buttons are there from the first screen, and step aside only for the form itself
const bar=()=>$('#bar')?.classList.toggle('off',!!bar.form);
/* ---------- the street ---------- */
let scene=null,booting=null,where=null;
const night=$('#night'),stage=$('#stage'),story=$('#story'),front=$('#front'),view=$('#view'),dawn=$('#dawn');
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
async function boot(){
 const key=portrait.matches?'P':'L';if(booting===key)return;booting=key;
 try{
  if(!window.HFScene)await script('scene.js?v='+V);
  await Promise.all(['900 expanded 40px Archivo','700 40px Archivo','800 semi-expanded 40px Archivo'].map(f=>document.fonts.load(f)));
  if(scene){scene.stop();const x=scene.gl.getExtension('WEBGL_lose_context');x&&x.loseContext();scene.c.remove();scene=null}
  let cv=$('#street');if(!cv||cv.dataset.used){cv&&cv.remove();cv=document.createElement('canvas');cv.id='street';cv.setAttribute('aria-hidden','true')}
  cv.dataset.used=1;
  // the van arrives blank and the lettering goes on in front of you (once)
  const s=new HFScene(cv,key,'scene/');s.still=reduce;s.wipe=reduce||boot.done?1:0;cv.addEventListener('webglcontextlost',()=>{if(scene===s)stills()});await s.load();boot.done=true;scene=s;letter();setTimeout(()=>want('phone'),2600);
  new ResizeObserver(()=>{if(cv.isConnected&&cv.clientWidth){s.resize();s.render(s.still?0:performance.now()/1000)}}).observe(cv);
  place();
 }catch(e){console.info('3D street unavailable, using still images.',e&&e.message);stills()}
}
let still=false;
function stills(){if(still)return;still=true;if(!view)return;if(!boot.done)$('.rig .co>span').textContent='Put your name on the site';const k=portrait.matches?'p':'l',i=new Image;i.className='dayp';i.alt='';i.decoding='async';i.onload=()=>{i.dataset.ok=1;window.HFpaint&&HFpaint()};i.onerror=()=>{if(!/webp/.test(i.src))i.src=`scene/day-${k}.webp?v=${V}`};i.src=`scene/day-${k}.avif?v=${V}`;view.append(i)}
const morning=()=>(scene&&!scene.dead)||!!$('.dayp[data-ok]');
const near={night:false,dawn:false};
function place(){
 if(!scene||scene.dead)return;const s=scene,to=near.night?'night':near.dawn?'dawn':null;
 if(!to){scene.stop();return}
 const host=to==='night'?view:dawn;
 if(where!==to||scene.c.parentNode!==host){where=to;host.append(scene.c);scene.goal=to==='night'?tOf(bs):1;scene.time=scene.goal;scene.dolly=scene.dg=to==='night'?dOf(bs):0;scene.resize();scene.render(performance.now()/1000);
  if(!s.shown){s.shown=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(s.dead)return;if(s.sane()){s.c.classList.add('live');s.wipeT=performance.now()/1000+.7}else{s.dead=true;s.stop();stills()}}))}}
 scene.start();
}
inView([night,dawn&&$('#contact')],e=>{near[e.target===night?'night':'dawn']=e.isIntersecting;if(e.isIntersecting&&!booting&&e.target!==night)boot();place()},{rootMargin:'240px 0px'});
document.addEventListener('visibilitychange',()=>{if(!scene)return;if(document.hidden)scene.stop();else if(scene.dead&&boot.done&&(boot.again=(boot.again||0)+1)<4){booting=where=null;boot()}else place()});
portrait.addEventListener('change',()=>{if(booting){booting=where=null;boot()}});
if(night){const go=()=>setTimeout(()=>{(window.requestIdleCallback||setTimeout)(()=>boot(),{timeout:600})},60);document.readyState==='complete'?go():addEventListener('load',go)}
if(matchMedia('(pointer:fine)').matches&&!reduce)addEventListener('pointermove',e=>{if(scene)scene.pg=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]},{passive:true});

// stills of the same van for the phone, the search card and the before/after, drawn shortly before they are seen
const put=(cv,o)=>{if(cv&&scene.shot(cv,o))cv.classList.add('live')};
const SHOT={
 phone(L){const m=$$('.mi canvas');if(!m.length)return;put(m[0],L?{box:[.50,.375,.965]}:{box:[.0,.255,1]});m.slice(1).forEach(c=>{c.getContext('2d').drawImage(m[0],0,0);c.classList.add('live')})},
 wide(L){const a=$('#shot-l');if(!a)return;const[w,h]=L?[1280,760]:[900,1120];if(a.width!==w){a.width=w;a.height=h}put(a,L?{box:[.17,.235,.985]}:{box:[0,.09,1]})},
 card(L){put($('#shot-g'),L?{box:[.535,.505,.945]}:{box:[.03,.41,.97]})}
};
const stale=new Set,wanted=new Set;let shotT=0;
function shots(){clearTimeout(shotT);if(!scene||!scene.loaded||scene.dead)return;for(const k of stale)if(wanted.has(k)){stale.delete(k);SHOT[k](scene.key==='L');shotT=setTimeout(shots,60);return}}
function want(k){if(!wanted.has(k)){wanted.add(k);shots()}}
inView([$('#before'),$('.gp')],e=>{if(e.isIntersecting){want('phone');want(e.target.id==='before'?'wide':'card')}},{rootMargin:'1000px 0px'});

/* ---------- one night in two swipes: 0 you're asleep, 1 she finds you, 2 you wake up to a job ---------- */
let b=0,bs=0,raf=0;
const minutes=b=>b<.5?127:b<1.2?128:b<1.5?129:mix(129,405,ss(1.5,1.82,b));
const tOf=b=>b<1.42?.05*ss(.5,1.3,b):mix(.05,1,ss(1.42,1.95,b));
// the camera creeps in at the pace of the scroll, from the first step to the last
const dOf=b=>reduce?0:.025*b;
if(night){
 const beats=$$('.beat'),clock=$('#clock'),rig=$('#rig'),hs=$('#hs'),scr=$$('.scr',hs),hdr=$('#hdr'),q=$('#q'),fm=$('.s-form'),T=['#t1','#t2','#t3'].map(s=>$(s)),hst=$('#hs-time');
 let idx=-1,cur=-1,last='',past=false;const co=$('#co'),coarse=matchMedia('(pointer:coarse)').matches,run=()=>story.offsetHeight-front.offsetHeight;
 const read=()=>{const max=run(),r=story.getBoundingClientRect();past=r.bottom<90;b=max>0?Math.min(2,Math.max(0,-r.top/max*2)):0;if(coarse&&document.activeElement===co&&b<.6)b=Math.min(b,.2);hdr.classList.toggle('solid',b>1.7)};
 const paint=()=>{
  const i=bs<.45?0:bs<1.5?1:2,k=bs<.98?0:bs<1.2?1:2;
  if(i!==idx){idx=i;beats.forEach((x,j)=>{x.classList.toggle('on',j===i);x.classList.toggle('gone',j<i)})}
  if(k!==cur){cur=k;scr.forEach((x,j)=>{x.classList.toggle('on',j===k);x.classList.toggle('past',j<k)})}
  rig.classList.toggle('off',bs>.24);if(bs>.6&&!me.own)rig.classList.remove('open');if(bs>.03)want('phone');
  const inn=ss(.28,.74,bs)*(1-ss(1.46,1.8,bs));hs.style.setProperty('--in',inn.toFixed(4));hs.style.setProperty('--vis',inn>.001?'visible':'hidden');
  const am=morning();night.classList.toggle('day',am&&bs>1.7);stage.style.setProperty('--day',am?ss(1.46,1.8,bs).toFixed(3):0);if(still)stage.style.setProperty('--t',tOf(bs).toFixed(3));
  const m=minutes(bs),s=hhmm(m).padStart(5,' ');if(s!==last){last=s;led(clock,s.trim(),'AM');hst.textContent=s.trim()}
  const Q=fill('{q}');q.textContent=reduce?Q:Q.slice(0,Math.round(Q.length*Math.min(1,Math.max(0,(bs-.46)/.3))));
  const F=['Dana M.','(813) 555-0187',fill('{msg}')],n=reduce?3:Math.min(1,Math.max(0,(bs-1.2)/.17))*3;T.forEach((x,j)=>{x.textContent=F[j].slice(0,Math.round(F[j].length*Math.min(1,Math.max(0,n-j))))});
  fm.classList.toggle('sent',bs>1.4);
  if(scene&&where==='night'){scene.goal=tOf(bs);scene.dg=dOf(bs);if(scene.still){scene.time=scene.goal;scene.render(0)}}
 };
 // on a phone her phone comes up right under the words, however long the trade and town make them
 const fit=()=>hs.style.setProperty('--below',$('#say').offsetTop+beats[1].offsetTop+beats[1].offsetHeight+16+'px');fitStory=fit;fit();document.fonts?.ready.then(fit);
 // eased by the clock, not by the frame, so it feels the same on a 60 Hz phone and a 240 Hz laptop
 let tl=0;const tick=t=>{raf=0;const dt=tl?Math.min(.1,(t-tl)/1000):1/60;tl=t;bs=reduce?b:bs+(b-bs)*(1-Math.exp(-dt*10.5));if(Math.abs(b-bs)<.0008)bs=b;paint();if(bs!==b)raf=requestAnimationFrame(tick);else tl=0};
 // once the story is out of sight (or a link opened the page below it) there is nothing to play, so settle at once
 const kick=()=>{read();if(past&&b!==bs){bs=b;paint()}else if(!raf&&b!==bs)raf=requestAnimationFrame(tick)};
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{fit();kick()});read();bs=b;paint();window.HFpaint=paint;
 rig.addEventListener('focusin',()=>{if(bs>.22)scrollTo({top:0})});
 // the name on the van. On a phone it is one box until you touch it, then the trade and colors open up
 const tr=$('#tr');co.addEventListener('focus',()=>rig.classList.add('open'));co.addEventListener('blur',()=>kick());
 tr.innerHTML=Object.entries(TRADES).map(([k,t])=>`<option value="${k}">${t.n}</option>`).join('');tr.value=me.trade;if(me.own)co.value=me.co;const sw=$(`.sw input[value=${me.color}]`);if(sw)sw.checked=true;
 co.addEventListener('input',()=>{const v=clean(co.value);me.own=!!v;me.co=v||DEF.co;const f=$('#f-co');if(f&&!v&&!f.dataset.touched)f.value='';apply();paint()});
 tr.addEventListener('change',()=>{me.trade=tr.value;apply();last='';paint()});
 $$('.sw input').forEach(i=>i.addEventListener('change',()=>{me.color=i.value;apply()}));
 rig.addEventListener('submit',e=>{e.preventDefault();co.blur()});
 $('#cue a').addEventListener('click',e=>{e.preventDefault();co.blur();scrollTo({top:night.offsetTop+run()/2,behavior:reduce?'auto':'smooth'})});
}
// the company box in the contact form letters the van too
$('#f-co')?.addEventListener('input',e=>{e.target.dataset.touched=1;const v=clean(e.target.value),c=$('#co');me.own=!!v;me.co=v||DEF.co;if(c)c.value=v;apply()});
apply();

/* ---------- sliders ---------- */
// iPhones only move a slider when a finger lands exactly on its handle. Here you can tap or drag anywhere along it, and an up-and-down swipe still scrolls the page.
const slide=(box,input,edge)=>{
 const coarse=matchMedia('(pointer:coarse)');let id=null,x0=0,go=false;
 const set=x=>{const r=input.getBoundingClientRect(),lo=+input.min,hi=+input.max,st=+input.step||1,k=Math.min(1,Math.max(0,(x-r.left-edge)/(r.width-edge*2))),v=lo+Math.round(k*(hi-lo)/st)*st;if(+input.value!==v){input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}))}};
 box.addEventListener('pointerdown',e=>{const r=input.getBoundingClientRect();if(!coarse.matches||!e.isPrimary||e.clientY<r.top-8||e.clientY>r.bottom+8)return;id=e.pointerId;x0=e.clientX;go=false});
 box.addEventListener('pointermove',e=>{if(e.pointerId===id&&(go=go||Math.abs(e.clientX-x0)>3))set(e.clientX)});
 box.addEventListener('pointerup',e=>{if(e.pointerId===id){id=null;set(e.clientX)}});
 box.addEventListener('pointercancel',()=>{id=null});
};
$$('.ctrl').forEach(c=>slide(c,$('input',c),17));

/* ---------- the invoice ---------- */
if($('#c-calls')){
 const [c,k,j,m]=['calls','book','job','margin'].map(x=>$('#c-'+x));let shown=null,anim=0;
 const calc=()=>{
  [c,k,j,m].forEach(r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%'));
  const missed=c.value*52,jobs=Math.max(1,Math.round(missed*k.value/100)),yr=jobs*j.value,keep=j.value*m.value/100;
  $('#o-calls').textContent=c.value;$('#o-book').textContent=k.value+'%';$('#o-job').textContent=money(j.value);$('#o-margin').textContent=m.value+'%';$('#s-book').textContent=k.value+'%';$('#s-margin').textContent=m.value+'%';
  $('#i-calls').textContent=missed.toLocaleString('en-US');$('#i-jobs').textContent=jobs.toLocaleString('en-US');$('#i-job').textContent=money(j.value);$('#i-mo').textContent=money(yr/12);
  $('#i-pay').innerHTML=`<span class="only-l">You keep about ${money(keep)} on a ${money(j.value)} job, so that’s about <b>${money(keep*jobs)} a year</b> in profit you never saw.</span><span class="only-s">About <b>${money(keep*jobs)}</b> of that is your profit.</span>`;
  clearTimeout(calc.t);if(shown!==null)calc.t=setTimeout(()=>{$('#i-say').textContent=`About ${money(yr)} a year, or ${money(yr/12)} a month.`},700);
  cancelAnimationFrame(anim);const el=$('#i-yr');el.style.setProperty('--n',Math.max(7,money(yr).length));if(reduce||shown===null){shown=yr;el.textContent=money(yr);return}
  const from=shown,t0=performance.now();const step=t=>{const u=Math.min(1,Math.max(0,(t-t0)/380));shown=mix(from,yr,1-(1-u)**3);el.textContent=money(shown);if(u<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step);
 };
 [c,k,j,m].forEach(r=>r.addEventListener('input',calc));calc();
 // phones start with the two sliders that matter most
 $('#c-more').addEventListener('click',e=>{e.currentTarget.setAttribute('aria-expanded','true');$('#ctrls').classList.add('all');k.focus({preventScroll:true})});
 inView([$('#inv')],(e,io)=>{if(e.isIntersecting){e.target.classList.add('in');io.disconnect()}},{threshold:.45});
}

/* ---------- before and after ---------- */
if($('#ba')){
 const ba=$('#ba'),r=$('#ba-r');let touched=false;const set=v=>ba.style.setProperty('--x',v+'%');
 r.addEventListener('input',()=>{touched=true;set(r.value)});slide(ba,r,0);
 if(!reduce){set(96);r.value=96;inView([ba],(e,io)=>{if(!e.isIntersecting)return;io.disconnect();const t0=performance.now()+500;const go=t=>{if(touched)return;const s=t-t0,v=s<1500?mix(96,3,ss(0,1500,s)):mix(3,44,ss(2500,3500,s));set(v);r.value=v;if(s<3500)requestAnimationFrame(go)};requestAnimationFrame(go)},{threshold:.4})}
}

/* ---------- what every site gets ---------- */
if($('#gl')){
 const sec=$('#gets'),li=$$('#gl li'),hg=$('#hg'),scr=$$('.scr',hg);let cur=0,timer=0,held=false;
 led($('#led2'),'2:09','AM');led($('#led3'),'0.0');
 // the number is real: how long this page took to show up on this screen
 const fcp=()=>{const p=performance.getEntriesByName('first-contentful-paint')[0];return p?p.startTime/1000:0};
 const fast=()=>{const s=fcp(),el=$('#led3');if(!s||s>3.4){$('#fast-h').textContent='trackers, plugins or page builders';$('#fast-p').textContent='That’s what this site is carrying. Less to load, and less to break.';led(el,'0');return}
  const to=Math.max(.1,s);if(reduce){led(el,to.toFixed(1));return}const t0=performance.now();const go=t=>{const u=Math.min(1,Math.max(0,(t-t0)/700));led(el,(to*u).toFixed(1));if(u<1)requestAnimationFrame(go);else led(el,to.toFixed(1))};requestAnimationFrame(go)};
 const show=i=>{if(i===cur)return;cur=i;li.forEach((x,k)=>x.classList.toggle('on',k===i));scr.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('past',k<i)});hg.classList.toggle('dark',i===3);clearInterval(timer);
  if(i===2){let n=0;const rows=()=>$$('#pages li');const step=()=>{const r=rows();if(!r.length)return;r.forEach((x,k)=>x.classList.toggle('now',k===n%r.length));$('#slug').textContent=r[n%r.length].dataset.slug;n++};step();if(!reduce)timer=setInterval(step,1100)}
  if(i===3)fast()};
 // the phone works its way down the list as the section goes by. Point at a line to see that one
 const walk=()=>{if(held||!hg.offsetWidth)return;const r=sec.getBoundingClientRect(),v=innerHeight;show(Math.min(5,Math.max(0,Math.floor((v*.55-r.top)/(r.height+v*.1)*6))))};
 inView([sec],e=>{if(e.isIntersecting){const s=fcp();if(s&&s<=3.4)$('#fast-l').textContent=`This page took ${Math.max(.1,s).toFixed(1)} seconds to show up here.`;walk();addEventListener('scroll',walk,{passive:true})}else{removeEventListener('scroll',walk);clearInterval(timer)}},{rootMargin:'120px 0px'});
 li.forEach((x,i)=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){held=true;show(i)}});x.addEventListener('click',()=>show(i))});
 $('#gl').addEventListener('pointerleave',()=>{held=false});
}

/* ---------- dispatch board ---------- */
{const bd=$('.board');if(bd&&!reduce){bd.classList.add('wait');inView([bd],(e,io)=>{if(e.isIntersecting){bd.classList.remove('wait');io.disconnect()}},{threshold:.35})}}

/* ---------- get in touch ---------- */
const need=$('#f-need');
if(need){const pick=n=>{const o=[...need.options].find(o=>o.text.startsWith(n));if(o)need.value=o.value};document.addEventListener('click',e=>{const x=e.target.closest('[data-need]');if(x)pick(x.dataset.need)});const q=new URLSearchParams(location.search).get('need');if(q)pick(q)}
const form=$('#quote');
if(form){
 const sent=$('#sent'),v=id=>$(id).value.trim(),ME='(813) 378-6242';
 if(!matchMedia('(pointer:coarse)').matches){const [a,e]=$$('.send .btn');a.classList.replace('go','line');e.classList.replace('line','go');e.after(a)}
 const say=(html,bad)=>{sent.className='full'+(bad?' bad':'');sent.innerHTML=html;sent.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})};
 $$('input',form).forEach(i=>i.addEventListener('input',()=>i.removeAttribute('aria-invalid')));
 form.addEventListener('submit',async e=>{
  e.preventDefault();const via=e.submitter?.dataset.via||(matchMedia('(pointer:coarse)').matches?'text':'email');
  const miss=['#f-name','#f-phone'].map(s=>$(s)).filter(x=>!x.value.trim());miss.forEach(x=>x.setAttribute('aria-invalid','true'));
  if(miss.length){say('Please add your '+(miss.length>1?'name and a phone number':miss[0].id==='f-name'?'name':'phone number')+', so I know who to call.',true);miss[0].focus();return}
  const co=v('#f-co'),note=($('#f-msg')?.value||'').trim(),ask=need.value,first=v('#f-name').split(' ')[0];
  if(form.dataset.endpoint){ // set data-endpoint on the form to deliver requests straight to an inbox
   try{const r=await fetch(form.dataset.endpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});if(!r.ok)throw 0;say('');sent.textContent=`Got it, ${first}. I’ll call you at ${v('#f-phone')}.`;form.reset();return}catch(x){say(`That didn’t go through. Please call or text me at <a href="tel:+18133786242">${ME}</a>.`,true);return}}
  const msg=`Hi Alexander, this is ${v('#f-name')}${co?' with '+co:''}. I’m interested in: ${ask}. My number is ${v('#f-phone')}.${note?' '+note:''}`;
  location.href=via==='text'?`sms:+18133786242?&body=${encodeURIComponent(msg)}`:`mailto:alexander.howard141623@gmail.com?subject=${encodeURIComponent('Website request from '+(co||v('#f-name')))}&body=${encodeURIComponent(msg)}`;
  say(`Your ${via==='text'?'texting':'email'} app should be open with this filled in. Press send and it comes straight to me. Nothing opened? <button type="button" id="copy">Copy the message</button> and text it to <a href="tel:+18133786242">${ME}</a>.`);
  $('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msg);$('#copy').textContent='Copied'}catch(x){$('#copy').textContent='Copying is blocked here'}});
 });
 inView([$('#contact')],e=>{bar.form=e.isIntersecting;bar()},{rootMargin:'0px 0px -35% 0px'});
}
})();
