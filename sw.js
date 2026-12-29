const C="factory-v1",V="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png",V+"app.js",V+"auth.js",V+"firestore.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||(u.origin!==location.origin&&u.hostname!=="www.gstatic.com"))return;
 const net=()=>fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
 e.respondWith(u.origin===location.origin?net().catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(m=>m||net()))});
