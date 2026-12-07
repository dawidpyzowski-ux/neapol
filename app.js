(function(){
const view=document.getElementById('view');
const tabs=document.getElementById('dayTabs');
let page='plan', dayIdx=0, mapObj=null;

// Wybór dnia startowego: dziś, jeśli jesteśmy w trakcie wyjazdu
const todayISO=new Date().toLocaleDateString('sv-SE');
const ti=DAYS.findIndex(d=>d.date===todayISO);
if(ti>=0) dayIdx=ti;
const saved=localStorage.getItem('dayIdx'); if(ti<0 && saved) dayIdx=+saved;

const fmt=v=>v==null?'':(v===0?'0 €':v.toFixed(2).replace('.',',').replace(',00','')+' €');
const gmaps=(i,mode)=>`https://www.google.com/maps/dir/?api=1&destination=${i.lat},${i.lng}&travelmode=${mode}`;
const amaps=i=>`https://maps.apple.com/?daddr=${i.lat},${i.lng}&dirflg=${i.cat==='Transport'?'r':'w'}`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function renderTabs(){
  tabs.innerHTML=DAYS.map((d,i)=>`<button class="${i===dayIdx?'active':''} ${d.date===todayISO?'today':''}" data-i="${i}"><b>${d.short}</b>${d.label.split(' ')[1]}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{dayIdx=+b.dataset.i;localStorage.setItem('dayIdx',dayIdx);if(page!=='plan'&&page!=='map')page='plan';render();});
  tabs.style.display=(page==='plan'||page==='map')?'flex':'none';
  const a=tabs.querySelector('.active'); if(a) a.scrollIntoView({inline:'center',block:'nearest'});
}
function nowMin(){const n=new Date();return n.getHours()*60+n.getMinutes();}
function toMin(t){const m=/(\d\d):(\d\d)/.exec(t);return m?(+m[1])*60+(+m[2]):null;}

function pinIcon(label,cls){return L.divIcon({className:'',html:`<div class="pin ${cls}">${label}</div>`,iconSize:[26,26],iconAnchor:[13,13]});}
function buildMap(el,day,interactive){
  if(mapObj){mapObj.remove();mapObj=null;}
  const m=L.map(el,{zoomControl:interactive,attributionControl:true,dragging:true,scrollWheelZoom:interactive});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
  const pts=[];
  L.marker([HOME.lat,HOME.lng],{icon:pinIcon('🏠','home')}).addTo(m).bindPopup(`<b>${esc(HOME.name)}</b>`);
  day.items.forEach((it,k)=>{
    if(it.lat==null) return;
    pts.push([it.lat,it.lng]);
    L.marker([it.lat,it.lng],{icon:pinIcon(k+1,'c-'+it.cat)}).addTo(m)
     .bindPopup(`<b>${k+1}. ${esc(it.title)}</b><br>${esc(it.from)}–${esc(it.to)}<br>${esc(it.place)}<br><a href="${gmaps(it,it.cat==='Transport'?'transit':'walking')}" target="_blank">📍 Nawiguj</a>`);
  });
  if(pts.length>1) L.polyline(pts,{color:'#1F3864',weight:2,opacity:.5,dashArray:'4 6'}).addTo(m);
  const bounds=L.latLngBounds(pts.length?pts:[[HOME.lat,HOME.lng]]);
  m.fitBounds(bounds.pad(0.15),{maxZoom:16});
  mapObj=m; setTimeout(()=>m.invalidateSize(),150);
}

function renderPlan(){
  const d=DAYS[dayIdx];
  const total=d.items.reduce((s,i)=>s+(i.price||0),0);
  const isToday=d.date===todayISO, nm=nowMin();
  view.className='';
  view.innerHTML=`
   <h1>${esc(d.label)} – ${esc(d.title)}</h1>
   <div class="cost">Koszt dnia ok. ${fmt(total)} / os. · ${fmt(total*2)} za 2 os.</div>
   <div class="info i-walk"><b>🚶 Wyjście z noclegu</b>${esc(d.walk)}</div>
   <div class="info i-ac"><b>🎟 Artecard dziś</b>${esc(d.artecard)}</div>
   <details class="infobox"><summary>Pamiętaj i pogoda</summary>
     <div class="info i-rem"><b>📌 Pamiętaj</b>${esc(d.remember)}</div>
     <div class="info i-wx"><b>☁ Pogoda</b>${esc(d.weather)}</div>
   </details>
   <div class="minimap" id="minimap"></div>
   <div class="timeline">${d.items.map((it,k)=>{
     const f=toMin(it.from),t=toMin(it.to);
     const now=isToday&&f!=null&&t!=null&&nm>=f&&nm<(t<f?t+1440:t);
     return `<div class="item ${now?'now':''}" id="it${k}">
      <div class="num c-${it.cat}">${k+1}</div>
      <div class="body">
       <div class="time">${esc(it.from)} – ${esc(it.to)} · ${esc(it.cat)}${now?' · 🔴 TERAZ':''}</div>
       <div class="title">${esc(it.title)}</div>
       <div class="place">📍 ${esc(it.place)}</div>
       <div class="tags">
        ${it.price!=null?`<span class="tag">💶 ${fmt(it.price)} / os.</span>`:''}
        ${it.acText?`<span class="tag ac-${it.ac}">🎟 ${esc(it.acText)}</span>`:''}
        ${it.res&&/^TAK|NIE kupuj|Zalecana|Bilet/.test(it.res)?`<span class="tag res">${esc(it.res)}</span>`:''}
        ${it.rating?`<span class="tag">⭐ ${esc(it.rating)}</span>`:''}
       </div>
       ${it.how&&it.how!=='–'?`<div class="how">${esc(it.how)}</div>`:''}
       ${it.notes?`<div class="notes">ℹ️ ${esc(it.notes)}</div>`:''}
       ${it.desc?`<button class="more" data-k="${k}">▸ Dlaczego warto</button><div class="desc">${esc(it.desc)}</div>`:''}
       <div class="btns">
        ${it.lat!=null?`<a class="btn" target="_blank" href="${gmaps(it,it.cat==='Transport'?'transit':'walking')}">📍 Google Maps</a><a class="btn alt" target="_blank" href="${amaps(it)}">Apple Maps</a>`:''}
        ${it.link?`<a class="btn alt" target="_blank" href="${it.link}">🎟 Bilety / info</a>`:''}
       </div>
      </div></div>`;}).join('')}</div>`;
  view.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const it=b.closest('.item');it.classList.toggle('open');b.textContent=(it.classList.contains('open')?'▾':'▸')+' Dlaczego warto';});
  buildMap(document.getElementById('minimap'),d,false);
  const nowEl=view.querySelector('.item.now'); if(nowEl) setTimeout(()=>nowEl.scrollIntoView({block:'center'}),300);
}
function renderMap(){
  view.className='mapmode';
  view.innerHTML='<div id="bigmap"></div>';
  buildMap(document.getElementById('bigmap'),DAYS[dayIdx],true);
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
   `<div class="btns"><a class="btn" target="_blank" href="https://www.campaniartecard.it/campania-3-days/?lang=en">Strona Artecard</a></div>`;
}
function render(){
  if(mapObj&&page!=='plan'&&page!=='map'){mapObj.remove();mapObj=null;}
  renderTabs();
  ({plan:renderPlan,map:renderMap,todo:renderTodo,card:renderCard})[page]();
  document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  if(page!=='map') window.scrollTo(0,0);
}
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>{page=b.dataset.page;render();});
render();

if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(reg=>{
    reg.addEventListener('updatefound',()=>{const nw=reg.installing;nw&&nw.addEventListener('statechange',()=>{if(nw.state==='activated') location.reload();});});
  });
}
})();
