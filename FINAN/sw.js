const CACHE='cactus-moda-49-pwa-v1';
const FILES=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./mejoras.js','./pedidos45.js','./pedidos45.css','./panel47.js','./panel47.css','./panel48.js','./panel48.css','./panel49.js','./panel49.css','./shelf0.png','./shelf1.png','./shelf2.png','./shelf3.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cactus-moda-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
