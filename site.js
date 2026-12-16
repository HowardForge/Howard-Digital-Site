{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const W='stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const PH='<path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="';

const hdr=$('hdr');
if(hdr)addEventListener('scroll',()=>hdr.classList.toggle('shade',scrollY>10),{passive:true});

if($('rib')){
 const rib=['AC repair','Brandon','Water heaters','Riverview','Drain cleaning','Tampa','New AC systems','Plant City','Leak repair','Valrico','Heating','Seffner','Repiping','Lithia','Duct work','Wesley Chapel'];
 $('rib').innerHTML=[...rib,...rib].map(t=>`<span>${t}</span><span>&#9679;</span>`).join('');
}

if($('pct')&&!reduce){
 const el=$('pct');let t0=null;
 const run=t=>{if(t0===null)t0=t;const k=Math.min(1,(t-t0)/1400);el.textContent=Math.round(27*(1-(1-k)**3));if(k<1)requestAnimationFrame(run)};
 el.textContent='0';requestAnimationFrame(run);
}

const money=n=>'$'+Math.round(n).toLocaleString('en-US');
if($('c-calls')){
 const calls=$('c-calls'),book=$('c-book'),job=$('c-job'),margin=$('c-margin');
 let shown=0,anim=0;
 const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
 const calc=()=>{
  [calls,book,job,margin].forEach(fill);
  const c=+calls.value,b=+book.value/100,j=+job.value,m=+margin.value/100;
  $('o-calls').textContent=c;$('o-book').textContent=book.value+'%';$('o-job').textContent=money(j);$('o-margin').textContent=margin.value+'%';
  const missed=Math.round(c*4.33),lost=Math.round(missed*b),mo=c*4.33*b*j;
  $('r-yr').textContent=money(mo*12);
  $('dots').innerHTML=Array.from({length:missed},(_,i)=>`<i class="${i<lost?'l':''}"></i>`).join('');
  const keep=j*m,n=Math.ceil(2800/keep);
  $('pay').innerHTML=`You keep about ${money(keep)} on a ${money(j)} job. At that rate, a $2,800 Service-Area Site is covered by the profit from roughly <b>${n} booked job${n>1?'s':''}</b>.`;
  cancelAnimationFrame(anim);
  if(reduce){shown=mo;$('r-mo').textContent=money(mo);return}
  const from=shown,t0=performance.now();
  const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/450));shown=from+(mo-from)*(1-(1-k)**3);$('r-mo').textContent=money(shown);if(k<1)anim=requestAnimationFrame(step)};
  anim=requestAnimationFrame(step);
 };
 [calls,book,job,margin].forEach(r=>r.addEventListener('input',calc));
 calc();
}

if($('ba')){
 const ba=$('ba'),bar=$('ba-r');
 bar.addEventListener('input',()=>ba.style.setProperty('--x',bar.value+'%'));
 if(!reduce){
  let v=50,dir=-1,ticks=0;
  const hint=setInterval(()=>{v+=dir*2;if(v<=28)dir=1;if(v>=72)dir=-1;ticks++;if(ticks>40&&v===50){clearInterval(hint)}ba.style.setProperty('--x',v+'%');bar.value=v},30);
  const stop=()=>clearInterval(hint);
  bar.addEventListener('pointerdown',stop,{once:true});bar.addEventListener('keydown',stop,{once:true});
 }
}

if($('feats')){
 const feats=[
  [svg(PH+'#FF7A26"/>'),'One tap to call','Your number sits at the top of every page, ready to dial from any phone.'],
  [svg(`<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3" ${W}/>`),'Quote requests at 2 a.m.','A short form that lands in your inbox, so after-hours leads don’t go to the next shop.'],
  [svg(`<path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z" ${W}/><circle cx="12" cy="9" r="2.4" fill="#FF7A26"/>`),'A page for every service and town','So “water heater Riverview” finds you, not the company across town.'],
  [svg('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#FF7A26"/>'),'Fast on a phone','Pages that load quickly on one bar of signal in a hot attic.'],
  [svg(`<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" ${W}/>`),'Ready for Google','Clean titles, descriptions and your Google Business Profile tied in from day one.'],
  [svg(`<rect x="5" y="10" width="14" height="11" rx="2" ${W}/><path d="M8 10V7a4 4 0 0 1 8 0v3" ${W}/>`),'You own all of it','Your site, domain and hosting are in your name. No hostage situations.']
 ];
 $('feats').innerHTML=feats.map(f=>`<div class="feat"><i>${f[0]}</i><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');
}

if($('plans')){
 const clock='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#FF7A26" stroke-width="2.4" fill="none"/><path d="M12 7v5l3 2" stroke="#FF7A26" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
 const plans=[
  {n:'Starter Site',f:'For shops with no site yet',p:'$1,500',w:'Live in 2 to 3 weeks',l:['Up to 6 pages','Quote or booking form','Google Business Profile link','Basic local SEO']},
  {n:'Service-Area Site',f:'For most HVAC and plumbing shops',p:'$2,800',w:'Live in 3 to 4 weeks',star:1,l:['10 to 15 pages','A page per service and town','Reviews and specials pages','Visitor and lead tracking']},
  {n:'Large Site',f:'For big service areas',p:'$4,500',from:1,w:'Live in 4 to 6 weeks',l:['20+ pages','Every service, every town','Everything in Service-Area','Quoted for your page count']}
 ];
 $('plans').innerHTML=plans.map(x=>`<div class="plan${x.star?' feat2':''}">${x.star?'<span class="badge">MOST POPULAR</span>':''}<h3>${x.n}</h3><p class="for">${x.f}</p><div class="amt">${x.from?'<small>From</small>':''}${x.p}</div><div class="when">${clock}${x.w}</div><ul>${x.l.map(i=>`<li>${i}</li>`).join('')}</ul><a class="btn ${x.star?'go':'line'}" href="#contact" data-need="${x.n}">Start with a free check</a></div>`).join('');
}

if($('steps')){
 const steps=[
  [svg(PH+'#fff"/>'),'Quick call','We talk through your services, the towns you cover and what isn’t working now.'],
  [svg(`<path d="M5 3h14v18H5zM9 8h6M9 12h6" ${W}/>`),'Plan and price','You get a clear plan and a flat price. A 50% deposit books your start date.'],
  [svg(`<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3" ${W}/>`),'Build and review','I build it, you review it. Two rounds of changes are included.'],
  [svg(`<path d="M5 19c0-4 2-9 7-14 1 5 4 7 7 7-3 3-8 6-14 7z" ${W}/>`),'Launch','Your site goes live on your own domain, with a short how-to video.'],
  [svg(`<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" ${W}/>`),'Keep it working','Add a care plan and I handle updates, backups and edits.']
 ];
 $('steps').innerHTML=steps.map(s=>`<li><div class="n">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></li>`).join('');
}

if($('r1')){
 const pg=(a,c)=>a.map((t,i)=>`<span class="pg ${c}" style="animation-delay:${i*60}ms">${t}</span>`).join('');
 $('r1').innerHTML=pg(['Home'],'h')+pg(['About','Reviews','Financing','Contact'],'c');
 $('r2').innerHTML=pg(['AC repair','AC install','Heating','Ducts','Indoor air','Maintenance','Thermostats','Commercial'],'s')+'<span class="pg m">+ more</span>';
 $('r3').innerHTML=pg(['Tampa','Brandon','Riverview','Valrico','Seffner','Plant City','Lithia','Wesley Chapel'],'c')+'<span class="pg m">+ more</span>';
}

if($('qs')){
 const qs=[
  ['Do I own my website?','Yes. Your site, domain and hosting are in your name. If we ever stop working together, everything stays with you.'],
  ['What does hosting cost?','You pay your hosting company directly, usually a few dollars a month. I set it up with you so it’s done right.'],
  ['Can you just fix my current site?','Yes. The Website Cleanup fixes what’s broken and adds call and quote buttons for a flat $450. Upgrade within 60 days and the full $450 goes toward your new site.'],
  ['What do you need from me?','Your logo, a few photos of your team, trucks or work, and your list of services and towns.'],
  ['How do payments work?','Builds start with a 50% deposit, and the rest is due at launch. The Cleanup is paid up front. Care plans are billed monthly.'],
  ['What if I need changes after launch?','A care plan covers updates and edits every month. Without one, I quote changes as they come up.']
 ];
 $('qs').innerHTML=qs.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
}

const need=$('f-need');
if(need){
 const pick=n=>{const o=[...need.options].find(o=>o.text.startsWith(n));if(o)need.value=o.value};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-need]');if(b)pick(b.dataset.need)});
 const q=new URLSearchParams(location.search).get('need');
 if(q)pick(q);
}

const form=$('quote'),sent=$('sent');
if(form)form.addEventListener('submit',e=>{
 e.preventDefault();
 sent.style.display='block';
 if(!$('f-name').value.trim()||!$('f-phone').value.trim()){sent.textContent='Please add your name and a phone number.';return}
 const v=id=>$(id).value.trim();
 const body=['Name: '+v('f-name'),'Company: '+v('f-co'),'Phone: '+v('f-phone'),'Email: '+v('f-email'),'Website: '+v('f-site'),'Looking for: '+need.value,'','Notes: '+v('f-msg')].join('\n');
 location.href='mailto:alexander.howard141623@gmail.com?subject='+encodeURIComponent('Website request from '+v('f-name'))+'&body='+encodeURIComponent(body);
 sent.textContent='Your email app should open with your request filled in. Just press Send. Prefer to talk? Call or text (813) 378-6242.';
});
}
