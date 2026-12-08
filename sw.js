const C="anes-v4",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","data.js","data_a1.js","data_a2.js","data_a3.js","data_a4.js","data_a5.js","data_a6.js","data_a7.js","data_t.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
