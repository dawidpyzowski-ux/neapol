// Zmień numer wersji po każdej aktualizacji plików, aby iPhone pobrał nową wersję.
const VERSION='napoli-v1';
const CORE=['./','./index.html','./style.css','./app.js','./data.js','./manifest.json','./icons/icon-180.png','./icons/icon-512.png',
 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  // Kafelki mapy: z cache, a jeśli brak – pobierz i zapisz (mapa obejrzana online działa potem offline)
  if(url.hostname.endsWith('tile.openstreetmap.org')){
    e.respondWith(caches.open('tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;}))));
    return;
  }
  // Pliki aplikacji: najpierw sieć (świeże dane), offline – cache
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));return res;}).catch(()=>caches.match(e.request)));
});
