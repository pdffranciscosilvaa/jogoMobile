const cacheName="f1-cache";

self.addEventListener("install",e=>{
  e.waitUntil(
    caches.open(cacheName).then(c=>c.addAll([
      "./","index.html","jogo.html","style1.css",
      "formula1_main.js","formula1_class.js"
    ]))
  );
});

self.addEventListener("fetch",e=>{
  e.respondWith(
    caches.match(e.request).then(r=>r||fetch(e.request))
  );
});
