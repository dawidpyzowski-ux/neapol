// Podnieś VERSION po każdej zmianie plików (np. napoli-v4), aby iPhone pobrał nową wersję.
const VERSION='napoli-v3';
const TILE_CACHE='tiles-v2';
const MAX_TILES=1500;
const CORE=['./','./index.html','./style.css','./app.js','./data.js','./manifest.json','./icons/icon-180.png','./icons/icon-512.png',
 './vendor/leaflet/leaflet.js','./vendor/leaflet/leaflet.css'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==TILE_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const isTile=u=>/tile\.openstreetmap\.org|basemaps\.cartocdn\.com/.test(u.hostname);
async function trim(){const c=await caches.open(TILE_CACHE);const k=await c.keys();for(let i=0;i<k.length-MAX_TILES;i++) await c.delete(k[i]);}
function timeout(ms,p){return new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)});});}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const url=new URL(e.request.url);
  if(isTile(url)){
    // kafelki: najpierw cache; zapisujemy TYLKO poprawne odpowiedzi (wcześniej błędy zapisywały się na stałe = „szara mapa”)
    e.respondWith(caches.open(TILE_CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{ if(res&&res.ok){c.put(e.request,res.clone()); trim();} return res; }))));
    return;
  }
  if(url.origin!==location.origin) return; // inne domeny – bez ingerencji
  // pliki aplikacji: sieć z limitem 3 s, w razie problemu cache (aplikacja nie „wisi” przy słabym zasięgu)
  e.respondWith(timeout(3000,fetch(e.request)).then(res=>{ if(res&&res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));} return res; })
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
