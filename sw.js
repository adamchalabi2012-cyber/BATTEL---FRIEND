const C='zone-v12';
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',...['app','auth','database'].map(n=>`https://www.gstatic.com/firebasejs/10.14.1/firebase-${n}-compat.js`)];
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png',...LIB];
const HOSTS=['cdnjs.cloudflare.com','cdn.jsdelivr.net','www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
const save=(k,x)=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(k,y))}return x};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{cache:'reload'}).then(r=>{if(r.ok||r.type=='opaque')return c.put(u,r)}).catch(()=>0)))));self.skipWaiting()});
// يحذف نسخ اللعبة القديمة فقط، وليس تخزين تطبيقاتك الأخرى على نفس الموقع
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zone-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(u.origin==location.origin){const net=fetch(r,{cache:'no-cache'}).then(x=>save(r.url.split('?')[0],x));e.waitUntil(net.catch(()=>0));
  // إذا كان الإنترنت ضعيفا تفتح النسخة المحفوظة بعد 3 ثوان
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m?Promise.race([net,new Promise(s=>setTimeout(s,3000,m))]).catch(()=>m):net))}
 else if(HOSTS.includes(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>save(r,x))))});
