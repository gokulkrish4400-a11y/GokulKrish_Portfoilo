/* Small local UI helpers. No framework, WebGL or idle rendering loop. */
(function(){
  const paths={
    'arrow-left':'<path d="M19 12H5m7-7-7 7 7 7"/>',
    'arrow-right':'<path d="M5 12h14m-7-7 7 7-7 7"/>',
    'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
    'arrow-down-right':'<path d="m7 7 10 10M7 17h10V7"/>',
    'chevron-right':'<path d="m9 5 7 7-7 7"/>',
    'download':'<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
    'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    'send':'<path d="m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3"/>',
    'map-pin':'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    'briefcase':'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12h18M10 12v3h4v-3"/>',
    'layout-dashboard':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="11" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="18" width="7" height="3" rx="1"/>',
    'box':'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10M8 4l9 5"/>',
    'pen-tool':'<path d="m3 3 16 6-4 6-6 4L3 3Zm0 0 9 9m3 3 6 6-4 1-2-7Z"/><circle cx="12" cy="12" r="1.5"/>',
    'palette':'<path d="M21 12a9 9 0 1 0-9 9h2a2 2 0 0 0 0-4c-2 0-2-3 0-3h4a3 3 0 0 0 3-2Z"/><circle cx="7" cy="10" r=".7"/><circle cx="10" cy="6" r=".7"/><circle cx="15" cy="7" r=".7"/><circle cx="6" cy="15" r=".7"/>',
    'database':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    'users':'<circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M18 3a4 4 0 0 1 0 8m2 4a6 6 0 0 1 2 6"/>',
    'school':'<path d="m3 10 9-7 9 7v11H3V10Zm5 11v-7h8v7M1 10l11-9 11 9"/><path d="M11 6h2v3h-2z"/>',
    'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    'lightbulb':'<path d="M8 16a7 7 0 1 1 8 0v3H8v-3Zm1 6h6"/>',
    'flag':'<path d="M4 22V3c6-5 10 5 16 0v12c-6 5-10-5-16 0"/>',
    'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
    'link':'<path d="m10 8 3-3a4 4 0 0 1 6 6l-3 3M14 16l-3 3a4 4 0 0 1-6-6l3-3m0 6 8-8"/>'
  };
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icons=()=>document.querySelectorAll('i[data-lucide]').forEach(el=>{
    const name=el.getAttribute('data-lucide'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const a of el.attributes)if(a.name!=='data-lucide')svg.setAttribute(a.name,a.value);
    svg.setAttribute('class',((el.getAttribute('class')||'')+' lucide lucide-'+name).trim());
    for(const [key,value] of Object.entries({viewBox:'0 0 24 24',width:'24',height:'24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}))svg.setAttribute(key,value);
    svg.innerHTML=paths[name]||paths.link;el.replaceWith(svg);
  });
  function roleRotation(el,roles,hero){
    if(!el||reduce)return;
    let timer=0,visible=false,index=0;
    const stop=()=>{clearTimeout(timer);timer=0};
    const run=()=>{stop();if(!visible||document.hidden)return;timer=setTimeout(()=>{index=(index+1)%roles.length;el.textContent=roles[index];run()},3500)};
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;run()}).observe(hero);
    document.addEventListener('visibilitychange',run);
  }
  function init(){
    icons();
    // CSS animations are active only when their own section is on screen.
    const motion=[...document.querySelectorAll('.strip,.design-motion')];
    const active=()=>document.documentElement.toggleAttribute('data-page-active',!document.hidden&&!reduce);
    active();document.addEventListener('visibilitychange',active);
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.toggleAttribute('data-in-view',e.isIntersecting)),{rootMargin:'0px'});
    motion.forEach(el=>observer.observe(el));
  }
  window.portfolioUI={icons,roleRotation,init};
})();


(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const hasG=false; /* Gallery changes are immediate. */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
try{portfolioUI.icons()}catch(e){}$('#yr').textContent=new Date().getFullYear();

/* page transitions */
function leave(u){location.href=u}
addEventListener('pageshow',e=>{if(e.persisted){const p=$('#pt');p&&p.classList.remove('in')}});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||$('#lb').open)return;const a=$(`.dock a[data-k="${e.key.toLowerCase()}"]`);if(a){e.preventDefault();leave(a.getAttribute('href'))}});

/* smooth scroll + nav */
const lenis=null; /* Native smooth scrolling. */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t):t.scrollIntoView({behavior:reduce?'auto':'smooth'})}));
const nav=$('#nav');const onS=()=>nav.classList.toggle('sc',scrollY>30);addEventListener('scroll',onS,{passive:true});onS();

/* SIMS gallery */
(function(){const S=[
 {m:"Login Portal",f:"01-login",a:"TrainerHub login portal with email and password fields, Google sign-in and a city skyline background"},
 {m:"Dashboard",f:"02-dashboard",a:"Dashboard with summary cards for permanent and contract trainers, centres, students trained, certificates and an Employee Training Status table (names obscured)"},
 {m:"Campus Dashboard",f:"03-campus-dashboard",a:"Campus Dashboard with batch, centre and date filters, headline numbers, detailed training records and a batch and status overview"},
 {m:"Trainer Profiles",f:"04-trainer-profiles",a:"Trainer Profiles shown as cards with status, grade, subjects and certifications, plus search, bulk upload and add trainer actions (names and IDs obscured)"},
 {m:"Training Management",f:"05-training-management",a:"Training Management table of 570 batches with search, CSV and PDF download, bulk upload and pagination (trainer names obscured)"},
 {m:"Centre Management",f:"06-centre-management",a:"Centre Management table listing centres by ID with status badges, search, edit and delete actions"},
 {m:"Employee Performance",f:"07-employee-performance",a:"Employee Performance view with ID and date filters, certification and module summary cards and a training history table (employee identity obscured)"},
 {m:"NSDC Target",f:"08-nsdc-target",a:"NSDC Target Performance with total target, students achieved, achievement rate and a centre-wise targets table"},
 {m:"User Management",f:"09-user-management",a:"User Management table of system users with roles, status and actions (names and emails obscured)"}];
 const list=$('#csList'),img=$('#csImg'),cap=$('#csCap'),lb=$('#lb'),lbi=$('#lbImg');if(!list||!img)return;let cur=0;
 list.innerHTML=S.map((s,i)=>`<li><button type="button" data-i="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${esc(s.m)}</button></li>`).join('');
 function show(i,anim){cur=(i+S.length)%S.length;const s=S[cur];img.src=`assets/trainerhub/${s.f}.webp`;img.alt=s.a;cap.textContent=`Screen ${cur+1} of ${S.length} — ${s.m}`;
  $$('#csList button').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));
  if(anim&&hasG&&!reduce)gsap.fromTo(img,{opacity:0,x:40,rotationY:-10,transformPerspective:1200},{opacity:1,x:0,rotationY:0,duration:.7,ease:'power3.out'})}
 list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i,true)});
 $('#csPrev').addEventListener('click',()=>show(cur-1,true));$('#csNext').addEventListener('click',()=>show(cur+1,true));
 $('#csZoom').addEventListener('click',()=>{lbi.src=img.src;lbi.alt=img.alt;if(lb.showModal)lb.showModal()});
 $('#lbX').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
})();


})();


/* Reading progress is decorative and never intercepts navigation. */
(function(){const bar=document.querySelector('.scroll-progress');let queued=false;
function draw(){const d=document.documentElement,max=d.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';queued=false}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw()})();

portfolioUI.init();
