const C='zone-v10',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{cache:'reload'}).then(r=>{if(r.ok||r.type=='opaque')return c.put(u,r)}).catch(()=>0)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
 if(new URL(r.url).origin==location.origin)e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r)));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if((x.ok||x.type=='opaque')&&r.url.includes('cdnjs')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})))});
