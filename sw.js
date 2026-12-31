// Erst Netz, sonst Zwischenspeicher: Updates kommen an, offline läuft die letzte Version
const C='slotbahn-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok||r.type==='opaque')e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(m=>m||Response.error())))});
