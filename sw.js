const CACHE = "fogliopef-02d35bc01e1f";
const PRECACHE = ["/offline.html", "/en/offline.html", "/es/offline.html", "/de/offline.html", "/style.css", "/logo-header.svg", "/logo-footer.svg", "/icon-192.png", "/icon-512.png", "/icon-512-maskable.png", "/apple-touch-icon.png", "/favicon-512.png", "/favicon.svg"];

function paginaOffline(percorso) {
  if (percorso === "/en" || percorso.indexOf("/en/") === 0) return "/en/offline.html";
  if (percorso === "/es" || percorso.indexOf("/es/") === 0) return "/es/offline.html";
  if (percorso === "/de" || percorso.indexOf("/de/") === 0) return "/de/offline.html";
  return "/offline.html";
}

self.addEventListener("install", function (evento) {
  evento.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(PRECACHE);
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(caches.keys().then(function (chiavi) {
    return Promise.all(chiavi.filter(function (chiave) {
      return chiave !== CACHE;
    }).map(function (chiave) {
      return caches.delete(chiave);
    }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener("fetch", function (evento) {
  var richiesta = evento.request;
  if (richiesta.method !== "GET") return;
  var url = new URL(richiesta.url);
  if (url.origin !== self.location.origin) return;
  if (/\.(xlsx|xls|mp4)$/i.test(url.pathname) || url.pathname.indexOf("/video/") === 0) return;
  if (richiesta.mode === "navigate") {
    evento.respondWith(fetch(richiesta).catch(function () {
      return caches.match(paginaOffline(url.pathname));
    }));
    return;
  }
  if (PRECACHE.indexOf(url.pathname) !== -1) {
    evento.respondWith(caches.match(richiesta).then(function (trovata) {
      return trovata || fetch(richiesta);
    }));
  }
});
