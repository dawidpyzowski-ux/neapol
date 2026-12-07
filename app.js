(function(){
const view=document.getElementById('view'), tabs=document.getElementById('dayTabs');
let page='plan', dayIdx=0, foodCat=localStorage.getItem('foodCat')||'all', mapObj=null;
const todayISO=new Date().toLocaleDateString('sv-SE');
const ti=DAYS.findIndex(d=>d.date===todayISO);
if(ti>=0) dayIdx=ti; else if(localStorage.getItem('dayIdx')) dayIdx=+localStorage.getItem('dayIdx');

const enc=encodeURIComponent;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=v=>v==null?'':(v===0?'0 €':(Math.round(v*100)/100).toString().replace('.',',')+' €');
// Karta konkretnego miejsca (nazwa + adres), a nie pinezka ze współrzędnych
const gPlace=q=>`https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const gRoute=(q,mode)=>`https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=${mode}`;
const aPlace=q=>`https://maps.apple.com/?q=${enc(q)}`;
const modeOf=it=>it.cat==='Transport'?'transit':'walking';

function renderTabs(){
  const show=page==='plan'||page==='map';
  tabs.style.display=show?'flex':'none';
  tabs.innerHTML=DAYS.map((d,i)=>`<button class="${i===dayIdx?'active':''} ${d.date===todayISO?'today':''}" data-i="${i}"><b>${d.short}</b>${d.label.split(' ')[1]}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{dayIdx=+b.dataset.i;localStorage.setItem('dayIdx',dayIdx);render();});
  const a=tabs.querySelector('.active'); if(a&&show) a.scrollIntoView({inline:'center',block:'nearest'});
}
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes();};
const toMin=t=>{const m=/(\d\d):(\d\d)/.exec(t);return m?(+m[1])*60+(+m[2]):null;};
const pinIcon=(label,cls)=>L.divIcon({className:'',html:`<div class="pin ${cls}">${label}</div>`,iconSize:[26,26],iconAnchor:[13,13]});

function buildMap(el,day,interactive){
  if(mapObj){mapObj.remove();mapObj=null;}
  const m=L.map(el,{zoomControl:interactive,scrollWheelZoom:interactive});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
  const pts=[];
  L.marker([HOME.lat,HOME.lng],{icon:pinIcon('🏠','home')}).addTo(m).bindPopup(`<b>${esc(HOME.name)}</b><br><a href="${gPlace(HOME.q)}" target="_blank">Otwórz w Google Maps</a>`);
  day.items.forEach((it,k)=>{
    if(it.lat==null) return; pts.push([it.lat,it.lng]);
    L.marker([it.lat,it.lng],{icon:pinIcon(k+1,'c-'+it.cat)}).addTo(m)
     .bindPopup(`<b>${k+1}. ${esc(it.title)}</b><br>${esc(it.from)}–${esc(it.to)}<br>${esc(it.place)}<br><a href="${gPlace(it.q||it.place)}" target="_blank">📍 Miejsce</a> · <a href="${gRoute(it.q||it.place,modeOf(it))}" target="_blank">🧭 Trasa</a>`);
  });
  if(pts.length>1) L.polyline(pts,{color:'#1F3864',weight:2,opacity:.5,dashArray:'4 6'}).addTo(m);
  m.fitBounds(L.latLngBounds(pts.length?pts:[[HOME.lat,HOME.lng]]).pad(0.15),{maxZoom:16});
  mapObj=m; setTimeout(()=>m.invalidateSize(),150);
}

function renderPlan(){
  const d=DAYS[dayIdx], total=d.items.reduce((s,i)=>s+(i.price||0),0), isToday=d.date===todayISO, nm=nowMin();
  view.className='';
  view.innerHTML=`<h1>${esc(d.label)} – ${esc(d.title)}</h1>
   <div class="cost">Koszt dnia ok. ${fmt(total)} / os. · ${fmt(total*2)} za 2 os.</div>
   <div class="info i-walk"><b>🚶 Wyjście z noclegu</b>${esc(d.walk)}</div>
   <div class="info i-ac"><b>🎟 Artecard dziś</b>${esc(d.artecard)}</div>
   <details class="infobox"><summary>Pamiętaj i pogoda</summary>
     <div class="info i-rem"><b>📌 Pamiętaj</b>${esc(d.remember)}</div>
     <div class="info i-wx"><b>☁ Pogoda</b>${esc(d.weather)}</div></details>
   <div class="minimap" id="minimap"></div>
   ${d.items.map((it,k)=>{
     const f=toMin(it.from),t=toMin(it.to);
     const now=isToday&&f!=null&&t!=null&&nm>=f&&nm<(t<f?t+1440:t);
     const q=it.q||it.place;
     return `<div class="item ${now?'now':''}">
      <div class="num c-${it.cat}">${k+1}</div>
      <div class="body">
       <div class="time">${esc(it.from)} – ${esc(it.to)} · ${esc(it.cat)}${now?' · 🔴 TERAZ':''}</div>
       <div class="title">${esc(it.title)}</div>
       <div class="place">📍 ${esc(it.place)}</div>
       <div class="tags">
        ${it.price!=null?`<span class="tag">💶 ${fmt(it.price)} / os.</span>`:''}
        ${it.acText?`<span class="tag ac-${it.ac}">🎟 ${esc(it.acText)}</span>`:''}
        ${it.res&&/^(TAK|NIE kupuj|Zalecana|Bilet)/.test(it.res)?`<span class="tag res">${esc(it.res)}</span>`:''}
        ${it.rating?`<span class="tag">⭐ ${esc(it.rating)}</span>`:''}
       </div>
       ${it.how&&it.how!=='–'?`<div class="how">${esc(it.how)}</div>`:''}
       ${it.notes?`<div class="notes">ℹ️ ${esc(it.notes)}</div>`:''}
       ${it.desc?`<button class="more">▸ Dlaczego warto</button><div class="desc">${esc(it.desc)}</div>`:''}
       <div class="btns">
        <a class="btn" target="_blank" href="${gPlace(q)}">📍 Miejsce</a>
        <a class="btn" target="_blank" href="${gRoute(q,modeOf(it))}">🧭 Trasa</a>
        <a class="btn alt" target="_blank" href="${aPlace(q)}">Apple Maps</a>
        ${it.link?`<a class="btn alt" target="_blank" href="${it.link}">🎟 Bilety / info</a>`:''}
       </div></div></div>`;}).join('')}`;
  view.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const it=b.closest('.item');it.classList.toggle('open');b.textContent=(it.classList.contains('open')?'▾':'▸')+' Dlaczego warto';});
  buildMap(document.getElementById('minimap'),d,false);
  const n=view.querySelector('.item.now'); if(n) setTimeout(()=>n.scrollIntoView({block:'center'}),300);
}
function renderMap(){ view.className='mapmode'; view.innerHTML='<div id="bigmap"></div>'; buildMap(document.getElementById('bigmap'),DAYS[dayIdx],true); }

function renderFood(){
  view.className='';
  const st=JSON.parse(localStorage.getItem('food')||'{}');
  const all=FOOD.flatMap(c=>c.items), done=all.filter(i=>st[i.id]).length;
  const cats=foodCat==='all'?FOOD:FOOD.filter(c=>c.id===foodCat);
  view.innerHTML=`<h1>Lokalne smaki</h1>
   <div class="cost">Spróbowane: <b>${done}</b> z ${all.length}</div>
   <div class="progress"><div style="width:${Math.round(done/all.length*100)}%"></div></div>
   <div class="cats"><button data-c="all" class="${foodCat==='all'?'active':''}">Wszystko</button>${FOOD.map(c=>{const n=c.items.filter(i=>st[i.id]).length;return `<button data-c="${c.id}" class="${foodCat===c.id?'active':''}">${c.icon} ${esc(c.name)} ${n}/${c.items.length}</button>`;}).join('')}</div>
   ${cats.map(c=>`<h2>${c.icon} ${esc(c.name)}</h2>`+c.items.map(i=>`
    <label class="food ${st[i.id]?'done':''}"><input type="checkbox" data-id="${i.id}" ${st[i.id]?'checked':''}>
     <div><div class="t">${esc(i.n)}</div><div class="d">${esc(i.d)}</div>
      <div class="w">📍 Gdzie: ${esc(i.w)} · <a href="${gPlace(i.q)}" target="_blank">mapa ›</a></div>
      ${st[i.id]?`<div class="when">Spróbowane ${esc(st[i.id])}</div>`:''}</div></label>`).join('')).join('')}`;
  view.querySelectorAll('.cats button').forEach(b=>b.onclick=()=>{foodCat=b.dataset.c;localStorage.setItem('foodCat',foodCat);renderFood();});
  view.querySelectorAll('.food input').forEach(c=>c.onchange=()=>{
    if(c.checked){const n=new Date();st[c.dataset.id]=n.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'})+' '+n.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'});}
    else delete st[c.dataset.id];
    localStorage.setItem('food',JSON.stringify(st)); const y=window.scrollY; renderFood(); window.scrollTo(0,y);
  });
}
function renderTodo(){
  view.className='';
  const st=JSON.parse(localStorage.getItem('todo')||'{}');
  view.innerHTML=`<h1>Do zrobienia przed wyjazdem</h1>`+TODO.map(t=>`
   <label class="todo ${st[t.id]?'done':''}"><input type="checkbox" data-id="${t.id}" ${st[t.id]?'checked':''}>
    <div><div class="t">${esc(t.t)}</div><div class="d">${esc(t.d)}</div><a href="${t.l}" target="_blank">Otwórz stronę ›</a></div></label>`).join('');
  view.querySelectorAll('input').forEach(c=>c.onchange=()=>{st[c.dataset.id]=c.checked;localStorage.setItem('todo',JSON.stringify(st));c.closest('.todo').classList.toggle('done',c.checked);});
}
function renderCard(){
  view.className='';
  view.innerHTML=`<h1>Campania Artecard 3 giorni</h1>
   <div class="legend"><span class="tag ac-free">DARMOWE</span><span class="tag ac-discount">ZNIŻKA</span><span class="tag ac-transport">W cenie</span><span class="tag ac-out">Poza kartą</span></div>`+
   ARTECARD.map(r=>`<div class="ac-row"><b>${esc(r[0])}</b><br>${esc(r[1])}</div>`).join('')+
   `<div class="btns"><a class="btn" target="_blank" href="${L.artecard}">Strona Artecard</a></div>`;
}
function render(){
  if(mapObj&&page!=='plan'&&page!=='map'){mapObj.remove();mapObj=null;}
  renderTabs();
  ({plan:renderPlan,map:renderMap,food:renderFood,todo:renderTodo,card:renderCard})[page]();
  document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  if(page!=='map'&&page!=='food') window.scrollTo(0,0);
}
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>{page=b.dataset.page;render();window.scrollTo(0,0);});
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
})();
