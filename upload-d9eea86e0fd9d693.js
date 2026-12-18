const C='planner-v5';const CORE=['./','index.html','upload-d204edece5bdabad.png','upload-6ac123fe138fcb0e.png','upload-7aafa23513c6d27c.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)));await self.clients.claim();const cs=await self.clients.matchAll({type:'window'});await Promise.all(cs.map(c=>c.navigate(c.url).catch(()=>{})))})())});
const page=r=>r.mode==='navigate'||/\/(index\.html)?(\?.*)?$/.test(new URL(r.url).pathname+new URL(r.url).search);
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;if(new URL(q.url).origin!==self.location.origin)return;
if(page(q)){e.respondWith(fetch(q.url,{cache:'no-store'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));return}
e.respondWith(caches.match(q).then(hit=>{const net=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>hit);return hit||net}))});
