// KMA service worker v2.7: pages load from the network first (so updates arrive), and from the phone when offline
const V="kma-v2.7",SHELL=["./","index.html","volunteer.html","admin.html","manifest.json","manifest-volunteer.json","manifest-admin.json","icon-192.png","icon-512.png","kma-logo-green.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(new Request(u.origin+u.pathname),c))}return res})
    .catch(()=>caches.match(new Request(u.origin+u.pathname)).then(m=>m||caches.match(r,{ignoreSearch:true}))))});
