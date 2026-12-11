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

/* tickora screens */
(function(){const G=[
 {tab:"Discovery",t:"Make the comparable price visible early.",s:"The total is repeated across results and filters, supporting comparison before a seat is selected.",notes:[["All-in fare results","Violet Express shows a total of Rs 1,049, with mandatory charges included."],["Consistent comparison","The filter uses the same total-fare basis as the results."],["Review observation","The hierarchy prioritises departure, arrival and total fare. That keeps key trade-offs visible on each option."]],i:[
  {f:"results",t:"01 / Results",d:"Two services with total fares",a:"Bengaluru to Chennai results listing Violet Express and Moonline Travels with all-in total fares"},
  {f:"filters",t:"02 / Filters",d:"Departure, comfort and price",a:"Filter your journey screen with departure, comfort and sort options"},
  {f:"match",t:"03 / Match",d:"A focused result after filtering",a:"Best match screen showing one journey with the lowest total fare"}]},
 {tab:"Trip preparation",t:"Resolve the seat and boarding details.",s:"A selected sleeper, a named pickup point and an arrival instruction turn an option into a specific journey.",notes:[["Why it matters","The UI carries the total forward while the traveller confirms the practical details."],["Next to validate","Can a first-time user identify an available sleeper and understand the pickup landmark without help?"]],i:[
  {f:"choose-seat",t:"Choose a seat",d:"Availability is shown with text and state markers.",a:"Choose your seat screen with a sleeper seat map and legend"},
  {f:"seat-selected",t:"Selection confirmed",d:"L12 is highlighted and repeated in a status label.",a:"Seat map with seat L12 highlighted and an L12 selected label"},
  {f:"boarding-dropoff",t:"Boarding and drop-off",d:"Silk Board - Gate B includes a landmark and arrive-by time.",a:"Boarding and drop-off screen with a pickup point, landmark and arrive-by time"}]},
 {tab:"Checkout",t:"Explain the amount before asking for payment.",s:"The review screen separates base fare, taxes and booking fee, then exposes cancellation terms.",notes:[["A visible breakdown","Rs 949 base fare + Rs 60 taxes + Rs 40 booking fee = Rs 1,049 total."],["Terms before commitment","The sample policy shows a Rs 190 deduction and an Rs 859 refund."],["Prototype amounts","These are prototype amounts and illustrative policy terms. They are not live operator pricing or refund promises."]],i:[
  {f:"review-booking",t:"Review booking",d:"Traveller, service and fare together",a:"Review your booking screen with a fare breakdown and total payable"},
  {f:"cancellation-policy",t:"Cancellation policy",d:"A refund amount before cancellation",a:"Cancellation policy screen showing ticket total, deduction and refund"},
  {f:"payment-method",t:"Payment method",d:"UPI and the final payable amount",a:"Pay securely screen with UPI selected and the final amount"}]},
 {tab:"Payment recovery",t:"Treat pending, failed and reversed as distinct states.",s:"The design changes the next action to match the transaction state instead of showing one generic error.",notes:[],i:[
  {f:"checking",t:"Checking",d:"Avoid a second payment while a status check is active.",a:"Checking payment screen with a do-not-pay-again notice"},
  {f:"pending",t:"Pending",d:"Check status or ask for help; the booking is not yet confirmed.",a:"Payment pending screen with check payment status and get payment help actions"},
  {f:"failed",t:"Failed",d:"Retry after failure is confirmed, or track a debit.",a:"Payment unsuccessful screen saying the booking is safe to retry"},
  {f:"reversal",t:"Reversal",d:"Show the amount, original account and bank-confirmation stage.",a:"Payment reversal screen with expected date and progress checklist"}]},
 {tab:"After booking",t:"Keep the ticket and boarding instructions close.",s:"Confirmation leads to a digital ticket, an offline-save state and a separate boarding guide.",notes:[],i:[
  {f:"booking-confirmed",t:"Booking confirmed",d:"A clear destination and service summary",a:"Booking confirmed screen: You're going to Chennai"},
  {f:"digital-ticket",t:"Digital ticket",d:"Passenger, sleeper, route and booking reference",a:"Digital ticket with passenger, seat, route and booking reference, marked as a demo ticket"},
  {f:"offline-saved",t:"Offline ticket saved",d:"A visible acknowledgement of the saved copy",a:"Ticket saved screen confirming an offline copy"},
  {f:"boarding-point",t:"Boarding point",d:"Gate, landmark and arrive-by instruction",a:"Find your boarding point screen with an illustrative map"}]},
 {tab:"Cancellation & refund",t:"Show the refund before releasing the seat.",s:"Cancellation is split into preview, confirmation, initiation and tracking, with the same Rs 859 amount carried through.",notes:[],i:[
  {f:"cancel-preview",t:"Preview",d:"Paid Rs 1,049, less Rs 150 and Rs 40 in charges",a:"Cancel your booking screen with a refund breakdown"},
  {f:"cancel-confirm",t:"Confirm",d:"A destructive action paired with a keep-ticket option",a:"Confirm cancellation screen with cancel and keep ticket buttons"},
  {f:"cancel-initiated",t:"Initiated",d:"The refund amount and destination account",a:"Booking cancelled screen: Rs 859 refund on its way"},
  {f:"refund-track",t:"Track",d:"Completed, current and waiting stages",a:"Track your refund screen with a stage timeline"}]}];
 const tabs=$('#tabs'),grid=$('#pg2'),gt=$('#gt'),gs=$('#gs'),gn=$('#gnotes'),lb=$('#lb'),lbi=$('#lbImg');if(!tabs)return;let cur=-1;
 tabs.innerHTML=G.map((g,k)=>`<button type="button" data-k="${k}" aria-pressed="false">${esc(g.tab)}</button>`).join('');
 function show(k,anim){if(k===cur)return;cur=k;const g=G[k];$$('#tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));gt.textContent=g.t;gs.textContent=g.s;
  gn.innerHTML=g.notes.map(n=>`<div class="tilt"><h3>${esc(n[0])}</h3><p>${esc(n[1])}</p></div>`).join('');gn.style.display=g.notes.length?'':'none';
  grid.innerHTML=g.i.map(s=>`<div class="tilt pcard"><button class="pz" type="button" data-f="${s.f}" data-a="${esc(s.a)}" aria-label="Enlarge ${esc(s.t)} screen"><span class="ph"><img src="assets/tickora/${s.f}.webp" width="390" height="844" alt="${esc(s.a)}" loading="lazy" decoding="async"></span></button><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('');
  if(anim&&hasG&&!reduce)gsap.from([...gn.children,...grid.children],{y:40,rotationX:-18,opacity:0,stagger:.07,duration:.7,ease:'power3.out'})}
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k,true)});show(0,false);
 grid.addEventListener('click',e=>{const b=e.target.closest('.pz');if(!b)return;lbi.src=`assets/tickora/${b.dataset.f}.webp`;lbi.alt=b.dataset.a;if(lb.showModal)lb.showModal()});
 $('#lbX').addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
})();


})();


/* Reading progress is decorative and never intercepts navigation. */
(function(){const bar=document.querySelector('.scroll-progress');let queued=false;
function draw(){const d=document.documentElement,max=d.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';queued=false}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw()})();

portfolioUI.init();
