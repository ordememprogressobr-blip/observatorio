// Rede primeiro; sem internet, usa a cópia guardada
const C="cre-v4",ARQ=["./","index.html","css/estilo.css","js/dados.js","js/app.js","manifest.webmanifest","img/cre.png","img/emblema.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||e.request.url.includes("/api/"))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
