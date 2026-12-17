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


/* ===== CONTENT — all from your CV. Edit freely. ===== */
const D={
 roles:["UI/UX Designer","Product Designer","Visual Designer","Senior UI/UX Designer","Dashboard Designer"],
 projects:[
  {t:"SIMS",k:"NSDC & Skill India · Training Partner Portal",m:"forms",u:"https://sims.ethnotech.in",c:"sims.html",cap:"Screenshot — Training Partner Dashboard",img:"assets/sims/02-candidate-registration.webp",alt:"SIMS Training Partner Dashboard showing the Candidate Registration module with CSV upload and required format",x:"A centralized platform that simplifies training partner operations, from candidate registration to certification, within the NSDC and Skill India ecosystem."},
  {t:"TrainerHub",k:"Trainer & Campus Management",m:"dash",u:"https://trainerhub.ethnotech.in",c:"trainerhub.html",img:"assets/trainerhub/02-dashboard.webp",alt:"TrainerHub dashboard with summary cards for trainers, centres, students trained and certificates",cap:"Screenshot — TrainerHub Dashboard",x:"An administrative platform for trainer profiles, campus dashboards, training schedules, centre management and employee performance, brought together in one structured experience."},
  {t:"PaySure",k:"Mobile fintech concept · UPI payments",c:"paysure.html",ph:["assets/paysure/home.webp","assets/paysure/analytics.webp"],cap:"Concept prototype — fictional sample data",x:"A mobile fintech concept connecting everyday UPI payments with spending awareness and financial control — calm payments, clear financial decisions."},
  {t:"tickora",k:"Travel booking concept · Bus, train & flight",c:"tickora.html",pk:"violet",ph:["assets/tickora/home.webp","assets/tickora/digital-ticket.webp"],cap:"Concept prototype — fictional travel and payment data",x:"A mobile booking concept that makes fares, payment states and recovery steps explicit — travel without uncertainty."},
  {visual:true,t:"Visual Design",k:"Social campaigns · Print & event graphics",c:"visual-design.html",cap:"Brochure covers for DIDAC India",covers:["assets/visual/print/thumbs/project-genius-1.jpg","assets/visual/print/thumbs/cfs-1.jpg","assets/visual/print/thumbs/finishing-school-1.jpg"],x:"Explore 18 posters and two reels for Ethnotech Academy and Buddha’s Skill Academy, plus six pages from the CFS brochure, four pamphlets and a DIDAC exhibition backdrop."}],
 stats:[{i:"briefcase",b:"Since 2021",s:"At Ethnotech Academic Solutions"},{i:"layout-dashboard",b:"2 live platforms",s:"SIMS and TrainerHub"},{i:"pen-tool",b:"UI/UX & Product Designer",s:"Interface design, user flows & prototyping"}],
 xp:[{d:"2021 — Present",t:"Assistant Manager – MARCOM | UI/UX & Design",o:"Ethnotech Academic Solutions Pvt. Ltd. · Previously: Senior Design Specialist",l:[
  "Translate business requirements and problem statements into interface concepts, screen layouts and visual design solutions.",
  "Contribute to web-based management platforms and admin interfaces, including training-partner and trainer/campus workflows.",
  "Work on interface requirements for candidate registration, batch management, bulk enrolment, assessments, certificates, trainer profiles, schedules and centre management.",
  "Create corporate and marketing collateral: brochures, pamphlets, acrylic boards, name boards and corporate invitations.",
  "Deliver design training for students and junior trainers, and contribute to faculty development programmes.",
  "Coordinate design requirements with internal teams and keep visual presentation consistent across digital and communication materials."]},
 {d:"2020 — 2021",t:"UI/UX & Graphic Designer",o:"Freelance",l:["Worked on freelance UI/UX and graphic design projects, combining usability with clear visual communication.","Focused on interface layouts, information hierarchy and consistent visual styling.","Created graphic design work with attention to typography, colour and composition."]}],
 skills:[{n:"Design focus",i:"pen-tool",l:["UI/UX & Interface Design","Product & Dashboard Design","Wireframing & Prototyping","User Flows & Screen Structure","Information Hierarchy","Visual & Graphic Design"]},
  {n:"UI/UX & visual tools",i:"palette",l:["Figma","Adobe XD","Photoshop","Illustrator","After Effects","CorelDRAW","Creative Cloud"]},
  {n:"3D design",i:"box",l:["Autodesk Maya","Autodesk 3ds Max","Blender"]},
  {n:"Data & platforms",i:"database",l:["Excel","Power BI","ERPNext","Moodle","TrainerHub"]},
  {n:"Working style",i:"users",l:["Corporate Communication","Design Training & Mentoring","Cross-team Collaboration"]}],
 badges:[
  {f:"adobe-visual-design",t:"Visual Design",i:"Adobe Certified Professional"},
  {f:"adobe-photoshop",t:"Photoshop",i:"Adobe Certified Professional"},
  {f:"adobe-illustrator",t:"Illustrator",i:"Adobe Certified Professional"},
  {f:"adobe-after-effects",t:"After Effects",i:"Adobe Certified Professional"},
  {f:"mos-excel-expert",t:"Excel Expert",i:"Microsoft Office Specialist"},
  {f:"autocad",t:"AutoCAD",i:"Autodesk Certified User"},
  {f:"3ds-max",t:"3ds Max",i:"Autodesk Certified User"},
  {f:"fusion",t:"Fusion",i:"Autodesk Certified User"},
  {f:"inventor",t:"Inventor",i:"Autodesk Certified User"},
  {f:"solidworks",t:"SolidWorks Associate · Design",i:"Dassault Systèmes"},
  {f:"aws-cloud-foundations",t:"Cloud Foundations",i:"AWS Academy · Trained"},
  {f:"unity-essentials",t:"Unity Essentials",i:"Unity"}],
 edu:[{t:"Bachelor’s in Mechanical Engineering",s:"Vels Institute of Science & Technology, Chennai · 2018–2021"},{t:"Diploma in Mechanical Engineering",s:"Sri Venkatachalapathy Polytechnic College, Villupuram · 2016–2018"}],
 socials:[] /* [{label:"LinkedIn",url:"https://…",icon:"linkedin"}] — icons appear only when filled */
};
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const hasG=false; /* Gallery changes are immediate. */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bars=n=>`<div class="chart">${Array.from({length:n},(_,i)=>`<i style="height:${30+((i*37)%65)}%"></i>`).join('')}</div>`;
const MOCK={
 forms:`<div class="tile"><div class="steps"><i class="on"></i><u></u><i class="on"></i><u></u><i></i><u></u><i></i></div></div><div class="tile"><div class="ln s"></div><div class="ln t"></div><div class="ln s"></div><div class="ln t"></div></div><div class="ln b" style="width:30%;height:14px"></div>`,
 dash:`<div class="row3"><div class="tile"><div class="ln s b"></div><div class="ln"></div></div><div class="tile"><div class="ln s v"></div><div class="ln"></div></div><div class="tile"><div class="ln s b"></div><div class="ln"></div></div></div><div class="tile">${bars(10)}</div><div class="tile"><div class="ln"></div><div class="ln s"></div></div>`,
 lms:`<div class="row3"><div class="tile"><div class="ln t b"></div><div class="ln"></div><div class="ln s"></div></div><div class="tile"><div class="ln t v"></div><div class="ln"></div><div class="ln s"></div></div><div class="tile"><div class="ln t b"></div><div class="ln"></div><div class="ln s"></div></div></div><div class="tile"><div class="ln s"></div><div class="ln b" style="width:45%"></div></div>`,
 bi:`<div class="row3"><div class="tile"><div class="ln s b"></div></div><div class="tile"><div class="ln s v"></div></div><div class="tile"><div class="ln s b"></div></div></div><div class="row3" style="grid-template-columns:1.3fr 1fr"><div class="tile">${bars(8)}</div><div class="tile">${bars(5)}</div></div>`};
$('#stack').innerHTML=D.projects.map((p,i)=>`<article class="proj${p.visual?' visual-project':''}" style="--i:${i}"><div><div class="no">0${i+1} / 0${D.projects.length}</div><small>${esc(p.k)}</small><h3>${esc(p.t)}</h3><p>${esc(p.x)}</p><div class="pbtns">${p.c?`<a class="btn solid sm mag" href="${esc(p.c)}">${p.visual?'Explore visual work':'Read case study'} <i data-lucide="arrow-down-right"></i></a>`:''}${p.visual?`<a class="btn sm" href="visual-design.html#cfs-brochure">CFS brochure highlights</a>`:''}${p.u?`<a class="btn sm mag" href="${esc(p.u)}" target="_blank" rel="noopener">Live project <i data-lucide="arrow-up-right"></i></a>`:''}</div></div><div>${p.visual?`<a class="visual-cover" href="visual-design.html" aria-label="View the social campaigns and print gallery">${p.covers.map(q=>`<img src="${esc(q)}" width="400" height="500" alt="" loading="lazy" decoding="async">`).join('')}</a>`:p.ph?`<div class="phart ${p.pk||''} tilt-w">${p.ph.map(q=>`<img src="${esc(q)}" alt="" width="552" height="1252" loading="lazy" decoding="async">`).join('')}</div>`:`<div class="win tilt-w"><div class="bar"><i></i><i></i><i></i><em>${p.u?esc(p.u.replace('https://','')):esc(p.t.toLowerCase())}</em></div>${p.img?`<img class="shot" src="${esc(p.img)}" alt="${esc(p.alt)}" width="1600" height="820" loading="lazy" decoding="async">`:`<div class="body"><div class="side"><b></b><b></b><b></b><b></b></div><div class="main">${MOCK[p.m]}</div></div>`}</div>`}<p class="note">${p.cap?esc(p.cap):'Illustrative layout sketch — not a screenshot'}</p></div></article>`).join('');
$('#stats').innerHTML=D.stats.map(s=>`<div class="tilt stat"><span class="ic"><i data-lucide="${s.i}"></i></span><div><b>${esc(s.b)}</b><span>${esc(s.s)}</span></div></div>`).join('');
$('#xp').innerHTML=D.xp.map(x=>`<div class="tilt"><small>${esc(x.d)}</small><h3>${esc(x.t)}</h3><p class="org">${esc(x.o)}</p><ul>${x.l.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`).join('');
$('#sk').innerHTML=D.skills.map(g=>`<div class="tilt"><h3><i data-lucide="${g.i}"></i>${esc(g.n)}</h3><ul>${g.l.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`).join('');
$('#cred').innerHTML=`<div class="tilt"><h3><i data-lucide="school"></i>Education</h3><ul>${D.edu.map(e=>`<li><b>${esc(e.t)}</b><span>${esc(e.s)}</span></li>`).join('')}</ul></div>`;
D.socials.forEach(s=>$('#socials').insertAdjacentHTML('beforeend',`<a class="soc mag" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}"><i data-lucide="${esc(s.icon||'link')}"></i></a>`));
const tools=["Figma","Adobe XD","Photoshop","Illustrator","After Effects","CorelDRAW","Maya","3ds Max","Blender","Power BI","Moodle","ERPNext"],mq=tools.map(t=>`<span>${t}<i>✦</i></span>`).join('');$('#marq').innerHTML=mq+mq;
$('#yr').textContent=new Date().getFullYear();try{portfolioUI.icons()}catch(e){}

/* Rotate complete role names only while the hero is visible. */
portfolioUI.roleRotation($('#typed'),D.roles,$('#hero'));

/* resizable portrait (drag or arrow keys) */
(function(){const cv=$('#canvas'),g=$('#grab'),root=document.documentElement;let on=false;
 const set=v=>{v=Math.max(.7,Math.min(1.15,v));root.style.setProperty('--s',v);g.setAttribute('aria-valuenow',Math.round(v*100));return v};let cur=1;
 g.addEventListener('pointerdown',e=>{on=true;g.setPointerCapture(e.pointerId);e.preventDefault()});
 g.addEventListener('pointermove',e=>{if(!on)return;const r=cv.getBoundingClientRect(),cx=r.left+r.width/2;cur=set((e.clientX-cx)/(r.width/2)*1.0)});
 g.addEventListener('pointerup',()=>{on=false});g.addEventListener('pointercancel',()=>{on=false});
 g.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){cur=set(cur+.05);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){cur=set(cur-.05);e.preventDefault()}});
 g.addEventListener('dblclick',()=>{cur=set(1)})})();

/* smooth scroll, nav, dock, shortcuts */
const lenis=null; /* Native smooth scrolling. */
function leave(u){location.href=u}
addEventListener('pageshow',e=>{if(e.persisted){const p=$('#pt');p&&p.classList.remove('in')}});
const go=id=>{if(id[0]!=='#'){leave(id);return}const t=$(id);if(!t)return;lenis?lenis.scrollTo(t):t.scrollIntoView({behavior:reduce?'auto':'smooth'});history.replaceState(null,'',id)};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();go(id)}}));
addEventListener('keydown',e=>{if(e.defaultPrevented||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||!/^([hwstpkvaec])$/i.test(e.key)||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const a=$(`.dock a[data-k="${e.key.toLowerCase()}"]`);if(a){e.preventDefault();go(a.getAttribute('href'))}});
const nav=$('#nav');const onS=()=>nav.classList.toggle('sc',scrollY>30);addEventListener('scroll',onS,{passive:true});onS();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.dock a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id||(e.target.id==='skills'||e.target.id==='credentials')&&a.dataset.k==='e'))}),{rootMargin:'-45% 0px -50% 0px'});$$('main section[id]').forEach(s=>io.observe(s));

/* Certification carousel: native scrolling; timer only while visible. */
(function(){const sc=$('#badges'),tr=$('#btrack');if(!sc||!tr)return;
 tr.innerHTML=D.badges.map(b=>`<figure class="tilt bd"><div class="badge-art"><img src="assets/badges/${b.f}.webp" width="360" height="360" alt="${esc(b.i+': '+b.t+' badge')}" loading="lazy" decoding="async"></div><figcaption><b>${esc(b.t)}</b><span>${esc(b.i)}</span></figcaption></figure>`).join('');
 let visible=false,timer=0,pausedUntil=0,hover=false,drag=false,startX=0,startLeft=0;
 const stop=()=>{clearTimeout(timer);timer=0};
 const schedule=()=>{stop();if(reduce||!visible||document.hidden||hover||drag||sc.contains(document.activeElement))return;
  timer=setTimeout(()=>{if(Date.now()>=pausedUntil)step(1,false);schedule()},3200)};
 const pause=()=>{pausedUntil=Date.now()+7000;schedule()};
 function step(direction,user=true){const gap=parseFloat(getComputedStyle(tr).columnGap)||0,width=tr.children[0].getBoundingClientRect().width+gap,max=sc.scrollWidth-sc.clientWidth;
  let next=sc.scrollLeft+direction*width*(user?2:1);if(next>max+1)next=0;if(next<0)next=max;
  sc.scrollTo({left:next,behavior:reduce?'auto':'smooth'});if(user)pause()}
 $('#bPrev').addEventListener('click',()=>step(-1));$('#bNext').addEventListener('click',()=>step(1));
 sc.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;stop()}});
 sc.addEventListener('pointerleave',()=>{hover=false;schedule()});
 ['wheel','touchstart','keydown','focusin'].forEach(event=>sc.addEventListener(event,pause,{passive:true}));
 sc.addEventListener('focusout',schedule);
 sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag=true;startX=e.clientX;startLeft=sc.scrollLeft;sc.classList.add('drag');sc.setPointerCapture(e.pointerId);stop()});
 sc.addEventListener('pointermove',e=>{if(drag)sc.scrollLeft=startLeft-(e.clientX-startX)});
 const end=()=>{if(!drag)return;drag=false;sc.classList.remove('drag');pause()};sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()}).observe(sc);
 document.addEventListener('visibilitychange',schedule);
})();

})();


/* Reading progress is decorative and never intercepts navigation. */
(function(){const bar=document.querySelector('.scroll-progress');let queued=false;
function draw(){const d=document.documentElement,max=d.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';queued=false}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw()})();

portfolioUI.init();
