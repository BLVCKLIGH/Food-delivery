const $=(s,r=document)=>r.querySelector(s);
const money=n=>"R"+n.toFixed(2);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pic=(src,e,alt)=>`<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${e}'}))">`;
const initials=n=>n.replace(/[^A-Za-z0-9 ]/g,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const badge=r=>`<span class="badge" style="--bc:${r.color}" title="${esc(r.name)}">${r.logo?`<img src="${r.logo}" alt="${esc(r.name)} logo" onerror="this.replaceWith(document.createTextNode('${initials(r.name)}'))">`:initials(r.name)}</span>`;
let cart=JSON.parse(localStorage.getItem("fd_cart2")||"{}");
let extrasAsked=false;
const f={q:"",cat:"All",max:200,sort:"popular",rest:0};

/* ---------- cart ---------- */
const extrasFor=f=>(FOODEX[f.id]??EXCAT[f.c]??[]).map(id=>({id,...EX[id]}));
const mkKey=(id,ex)=>id+(ex.length?"_"+ex.join("+"):"");
const items=()=>Object.entries(cart).map(([k,l])=>{const food=FOODS.find(x=>x.id==l.id),ex=l.ex.map(i=>EX[i]);
  return {...food,key:k,qty:l.qty,ex:l.ex,exNames:ex.map(e=>e.n),unit:food.price+ex.reduce((s,e)=>s+e.p,0)}});
const total=()=>items().reduce((s,i)=>s+i.unit*i.qty,0);
const save=()=>{localStorage.setItem("fd_cart2",JSON.stringify(cart));drawCart()};
function add(id,ex=[]){const e=[...ex].sort(),k=mkKey(id,e);cart[k]=cart[k]||{id,ex:e,qty:0};cart[k].qty++;save();toast("Added to cart")}
function qty(k,d){cart[k].qty+=d;if(cart[k].qty<=0)delete cart[k];save()}
function setLineExtras(k,ex){const l=cart[k];if(!l)return;const e=[...ex].sort(),nk=mkKey(l.id,e);if(nk==k)return;delete cart[k];cart[nk]=cart[nk]||{id:l.id,ex:e,qty:0};cart[nk].qty+=l.qty}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),1500)}
function drawCart(){
  const it=items();
  $("#cartCount").textContent=it.reduce((s,i)=>s+i.qty,0);
  $("#cartTotal").textContent=money(total());
  $("#cartList").innerHTML=it.length?it.map(i=>`<div class="line"><div><b>${i.n}</b>${i.exNames.length?`<div class="muted">+ ${i.exNames.join(", ")}</div>`:""}<div class="muted">${money(i.unit)} each</div></div>
   <div class="qty"><button data-q="${i.key}" data-d="-1" aria-label="Decrease">-</button>${i.qty}<button data-q="${i.key}" data-d="1" aria-label="Increase">+</button></div></div>`).join(""):'<p class="muted">Your cart is empty. Add something tasty from the menu.</p>';
  if($("#view-checkout").classList.contains("on"))drawSummary();
}
function drawSummary(){
  const it=items();
  $("#sumBox").innerHTML=it.length?it.map(i=>`<div class="line"><span>${i.qty} x ${i.n}${i.exNames.length?`<div class="muted">+ ${i.exNames.join(", ")}</div>`:""}</span><b>${money(i.unit*i.qty)}</b></div>`).join("")+`<div class="line"><span>Total</span><b>${money(total())}</b></div>`:'<p class="muted">Nothing to order yet. <a href="#menu"><u>Browse the menu</u></a>.</p>';
}
const openCart=o=>{$("#drawer").classList.toggle("open",o);$("#scrim").classList.toggle("show",o)};

/* ---------- renderers ---------- */
const stars=r=>"★ "+r.toFixed(1);
const foodCard=x=>`<article class="card"><div class="thumb">${pic(x.img,x.e,x.n)}${badge(RESTS.find(r=>r.id==x.r))}</div><div class="body"><h3>${x.n}</h3>
 <div class="muted">${x.c} - ${RESTS.find(r=>r.id==x.r).name}</div><p class="muted">${x.d}</p>
 <div class="row" style="margin-top:auto"><span class="price">${money(x.price)}</span><button class="btn sm" data-add="${x.id}">Add to cart</button></div></div></article>`;
function renderRests(){
  const q=$("#restSearch").value.toLowerCase();
  const list=RESTS.filter(r=>r.name.toLowerCase().includes(q));
  $("#restGrid").innerHTML=list.length?list.map(r=>`<article class="card"><div class="thumb">${pic(r.img,r.e,r.name)}${badge(r)}</div><div class="body"><h3>${r.name}</h3>
   <div class="muted">${r.cuisine} - ${stars(r.rating)} - ${r.time}</div>
   <div class="row" style="margin-top:auto"><span class="tag ${r.open?"ok":"off"}">${r.open?"Open":"Closed"}</span><button class="btn sm ghost" data-rest="${r.id}">View menu</button></div></div></article>`).join(""):'<p class="muted">No restaurants match that name.</p>';
}
function renderHome(){
  $("#heroArt").innerHTML=HERO.map(h=>`<span>${pic(h.img,h.e,"Food photo")}</span>`).join("");
  $("#homeCats").innerHTML=CATS.map(c=>`<button class="chip" data-cat="${c.n}">${c.e} ${c.n}</button>`).join("");
  $("#featGrid").innerHTML=[...FOODS].sort((a,b)=>b.pop-a.pop).slice(0,4).map(foodCard).join("");
  renderRests();
}
function renderMenu(){
  let l=FOODS.filter(x=>x.n.toLowerCase().includes(f.q.toLowerCase())&&(f.cat=="All"||x.c==f.cat)&&x.price<=f.max&&(!f.rest||x.r==f.rest));
  l.sort((a,b)=>f.sort=="rating"?b.rating-a.rating:f.sort=="low"?a.price-b.price:b.pop-a.pop);
  $("#foodGrid").innerHTML=l.length?l.map(foodCard).join(""):'<p class="muted">No food matches your filters. Try a higher price or another category.</p>';
  $("#restFilter").innerHTML=f.rest?`Showing ${RESTS.find(r=>r.id==f.rest).name} only. <a href="#menu" data-rest="0"><u>Show all restaurants</u></a>`:"";
  $("#cat").value=f.cat;
}

/* ---------- router ---------- */
function route(){
  clearInterval(trackTimer);
  const h=(location.hash.slice(1)||"home");
  const v=["home","menu","checkout","order"].includes(h)?h:"home";
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id=="view-"+v));
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("on",a.dataset.nav==v));
  if(v=="menu")renderMenu();
  if(v=="checkout")drawSummary();
  if(v=="order")renderOrder();
  openCart(false);scrollTo(0,0);
}
/* ---------- order tracking (simulated, no backend) ---------- */
let trackTimer=0;
const STAGES=[
 {k:"Order received",d:"The restaurant has your order.",at:0,i:"📝"},
 {k:"Preparing",d:"Your food is being made fresh.",at:12,i:"👨‍🍳"},
 {k:"Out for delivery",d:"Your driver is on the way to you.",at:45,i:"🛵"},
 {k:"Delivered",d:"Enjoy your meal!",at:110,i:"✅"}];
const ETA_MIN=28,TOTAL=110; /* demo: 28 "minutes" are played back in 110 real seconds */
const DRIVERS=[["Thabo M.","Honda Dio","CA 482 GP"],["Lerato K.","Yamaha Cygnus","GP 77 KZ"],["Sipho N.","Honda Dio","DX 19 YZ GP"],["Zanele D.","Vespa Primavera","BL 305 GP"]];
const ROUTE="M70,205 C170,205 190,70 310,95 S470,205 530,70";
function renderOrder(){
  const o=JSON.parse(localStorage.getItem("fd_order")||"null");
  if(!o){$("#orderBox").innerHTML='<p>No recent order. <a href="#menu"><u>Start an order</u></a>.</p>';return}
  o.placed=o.placed||Date.now();
  const dr=DRIVERS[+o.id%DRIVERS.length];
  $("#orderBox").innerHTML=`<div class="ok-msg">Order confirmed. Thank you, ${esc(o.name)}!</div>
  <div class="box track"><div class="row"><div><h3 id="trkTitle"></h3><p class="muted" id="trkSub"></p></div><div class="eta" id="trkEta"></div></div>
   <ol class="steps"><li class="trkline"><i id="trkFill"></i></li>${STAGES.map(g=>`<li class="step"><span class="dot">${g.i}</span><b>${g.k}</b></li>`).join("")}</ol>
   <svg class="map" viewBox="0 0 600 260" role="img" aria-label="Delivery route map">
    <rect width="600" height="260" fill="#eef1ea"/><path d="M0,150 H600 M0,40 H600 M120,0 V260 M400,0 V260" stroke="#fff" stroke-width="10" fill="none"/>
    <path d="M0,230 L220,0" stroke="#fff" stroke-width="7" fill="none"/>
    <path d="${ROUTE}" fill="none" stroke="#c9c3bc" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>
    <path id="trkDone" d="${ROUTE}" fill="none" stroke="#e0402a" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(70,205)"><circle r="15" fill="#1d1b1a"/><text y="6" text-anchor="middle" font-size="16">🍴</text></g>
    <g transform="translate(530,70)"><circle r="15" fill="#1f6b4a"/><text y="6" text-anchor="middle" font-size="16">🏠</text></g>
    <g id="trkBike"><circle r="17" fill="#fff" stroke="#e0402a" stroke-width="3"/><text y="6" text-anchor="middle" font-size="18">🛵</text></g>
   </svg>
   <div class="drv" id="trkDrv"><span class="avatar">${initials(dr[0])}</span><div><b>${dr[0]}</b><div class="muted">${dr[1]} - ${dr[2]}</div></div><a class="btn sm ghost" href="tel:+27110000000">Call driver</a></div>
   <p class="muted" id="trkWait">A driver is assigned once your food is ready.</p>
   <p class="muted small">Demo tracking: progress is simulated in your browser.</p></div>
  <div class="two"><div class="box"><h3>Items</h3>${o.items.map(i=>`<div class="line"><span>${i.qty} x ${esc(i.n)}${(i.exNames||[]).length?`<div class="muted">+ ${esc(i.exNames.join(", "))}</div>`:""}</span><b>${money((i.unit??i.price)*i.qty)}</b></div>`).join("")}
  <div class="line"><b>Total</b><b>${money(o.total)}</b></div></div>
  <div class="box"><h3>Your details</h3><p>${esc(o.name)}</p><p>${esc(o.phone)}</p><p>${esc(o.addr)}</p>${o.note?`<p class="muted">Note: ${esc(o.note)}</p>`:""}<p class="muted">Order #${esc(o.id)}${o.rest?" - "+esc(o.rest):""}</p>
  <a class="btn sm" style="margin-top:.8rem" href="#menu">Order something else</a></div></div>`;
  const path=$("#trkDone"),len=path.getTotalLength();
  const tick=()=>{
    const s=(Date.now()-o.placed)/1000;
    let k=0;STAGES.forEach((g,i)=>{if(s>=g.at)k=i});
    const frac=k>=3?0:Math.min(1,(s-STAGES[k].at)/(STAGES[k+1].at-STAGES[k].at));
    $("#trkFill").style.width=Math.min(100,(k+frac)/3*100)+"%";
    document.querySelectorAll(".step").forEach((el,i)=>{el.classList.toggle("done",i<k||k==3);el.classList.toggle("now",i==k&&k<3)});
    $("#trkTitle").textContent=STAGES[k].k;$("#trkSub").textContent=STAGES[k].d;
    $("#trkEta").textContent=k==3?"Delivered":"Arriving in ~"+Math.max(1,Math.ceil((TOTAL-s)/TOTAL*ETA_MIN))+" min";
    const t=k<2?0:k==2?(s-STAGES[2].at)/(STAGES[3].at-STAGES[2].at):1;
    const pt=path.getPointAtLength(t*len);
    $("#trkBike").setAttribute("transform",`translate(${pt.x},${pt.y})`);
    path.setAttribute("stroke-dasharray",`${t*len} ${len}`);
    $("#trkDrv").style.display=k>=2?"":"none";$("#trkWait").style.display=k>=2?"none":"";
    if(k==3)clearInterval(trackTimer);
  };
  tick();clearInterval(trackTimer);trackTimer=setInterval(tick,500);
}

/* ---------- extras pop-up ---------- */
function closeExtras(){const m=$(".mscrim");if(m)m.remove();document.removeEventListener("keydown",escClose)}
const escClose=e=>{if(e.key=="Escape")closeExtras()};
function openExtras(groups,o){
  closeExtras();
  const m=document.createElement("div");m.className="mscrim";
  m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><h3 id="mTitle">${esc(o.title)}</h3><p class="muted">${esc(o.sub)}</p>
  <div class="mgroups">${groups.map((g,gi)=>`<fieldset><legend>${esc(g.label)}</legend>${extrasFor(g.food).map(x=>`<label class="opt"><input type="checkbox" data-g="${gi}" value="${x.id}" ${g.sel.includes(x.id)?"checked":""}><span>${x.n}</span><b>+${money(x.p)}</b></label>`).join("")}</fieldset>`).join("")}</div>
  <div class="mfoot"><span>Extras: <b id="mSum">R0.00</b></span><div class="mbtns"><button type="button" class="btn ghost sm" data-skip>${esc(o.skip)}</button><button type="button" class="btn sm" data-ok>${esc(o.ok)}</button></div></div></div>`;
  const pick=gi=>[...m.querySelectorAll(`input[data-g="${gi}"]:checked`)].map(i=>i.value);
  const sum=()=>{m.querySelector("#mSum").textContent=money(groups.reduce((t,g,gi)=>t+pick(gi).reduce((s,id)=>s+EX[id].p,0)*g.qty,0))};
  m.addEventListener("change",sum);
  m.addEventListener("click",e=>{
    if(e.target===m)closeExtras();
    else if(e.target.closest("[data-skip]")){closeExtras();o.onSkip()}
    else if(e.target.closest("[data-ok]")){const sel=groups.map((g,gi)=>pick(gi));closeExtras();o.onOk(sel)}
  });
  document.body.appendChild(m);document.addEventListener("keydown",escClose);sum();m.querySelector("[data-ok]").focus();
}
function askExtras(id){
  const food=FOODS.find(x=>x.id==id);
  if(!extrasFor(food).length)return add(id);
  openExtras([{food,label:`${food.n} (${money(food.price)})`,sel:[],qty:1}],
   {title:"Any extras with that?",sub:"Extra chips, buns, sauces and more. Tick what you want.",skip:"No thanks",ok:"Add to cart",onSkip:()=>add(id),onOk:s=>add(id,s[0])});
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-add],[data-q],[data-rest],[data-cat],[data-scroll]");if(!t)return;
  if(t.dataset.add)askExtras(+t.dataset.add);
  else if(t.dataset.q)qty(t.dataset.q,+t.dataset.d);
  else if(t.dataset.rest!==undefined){f.rest=+t.dataset.rest;if(location.hash=="#menu")renderMenu();else location.hash="menu"}
  else if(t.dataset.cat){f.cat=t.dataset.cat;location.hash="menu";renderMenu()}
  else if(t.dataset.scroll){setTimeout(()=>document.getElementById(t.dataset.scroll).scrollIntoView({behavior:"smooth"}),50)}
});
$("#cartBtn").onclick=()=>openCart(true);$("#closeCart").onclick=()=>openCart(false);$("#scrim").onclick=()=>openCart(false);
$("#clearBtn").onclick=()=>{cart={};save()};
$("#goCheckout").onclick=()=>openCart(false);
$("#restSearch").oninput=renderRests;
$("#cat").innerHTML='<option>All</option>'+CATS.map(c=>`<option>${c.n}</option>`).join("");
$("#q").oninput=e=>{f.q=e.target.value;renderMenu()};
$("#cat").onchange=e=>{f.cat=e.target.value;renderMenu()};
$("#max").oninput=e=>{f.max=+e.target.value;$("#maxLbl").textContent="R"+f.max;renderMenu()};
$("#sort").onchange=e=>{f.sort=e.target.value;renderMenu()};

/* ---------- order form + validation ---------- */
$("#orderForm").onsubmit=e=>{
  e.preventDefault();
  const v={name:$("#name").value.trim(),phone:$("#phone").value.trim(),addr:$("#addr").value.trim(),note:$("#note").value.trim()};
  const err={};
  if(v.name.length<2)err.name="Enter your full name.";
  if(!/^[0-9+\s()-]{9,15}$/.test(v.phone))err.phone="Enter a valid phone number (9-15 digits).";
  if(v.addr.length<8)err.addr="Enter your full delivery address.";
  document.querySelectorAll("[data-e]").forEach(d=>d.textContent=err[d.dataset.e]||"");
  if(!items().length)return toast("Your cart is empty");
  if(Object.keys(err).length)return;
  const go=()=>{
    localStorage.setItem("fd_order",JSON.stringify({...v,items:items(),total:total(),id:Date.now().toString().slice(-6),placed:Date.now(),rest:[...new Set(items().map(i=>RESTS.find(r=>r.id==i.r).name))].join(" & ")}));
    cart={};extrasAsked=false;save();$("#orderForm").reset();location.hash="order";
  };
  const lines=items().filter(i=>extrasFor(i).length);
  if(!extrasAsked&&lines.length){
    extrasAsked=true;
    openExtras(lines.map(i=>({food:i,label:`${i.qty} x ${i.n}`,sel:i.ex,qty:i.qty})),
     {title:"Still want extras?",sub:"Last chance to add extra chips, buns or sauces before we send your order.",skip:"No thanks, place order",ok:"Update & place order",
      onSkip:go,onOk:sel=>{lines.forEach((l,n)=>setLineExtras(l.key,sel[n]));save();go()}});
    return;
  }
  go();
};
addEventListener("hashchange",route);
renderHome();drawCart();route();
