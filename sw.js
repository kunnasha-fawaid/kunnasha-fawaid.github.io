const C='fawaid-pub-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
const f=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),put=r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r};
if(f)return e.respondWith(caches.match(q).then(r=>r||fetch(q).then(put)));
if(u.origin!==location.origin)return;
e.respondWith(fetch(q.mode==='navigate'?new Request(q.url,{cache:'no-cache'}):q).then(put).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
