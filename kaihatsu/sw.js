// 通信できるときは常に最新版、圏外のときだけ保存した版を使う
const C='kaihatsu-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 e.respondWith(fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(q,c)))}return r}).catch(()=>caches.open(C).then(x=>x.match(q)).then(r=>r||Response.error())))});
