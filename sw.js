const VERSAO = "v1";
const CACHE_APP = "app-" + VERSAO;
const CACHE_IMAGENS = "imagens-" + VERSAO;
const ARQUIVOS = [
  "./", "index.html", "styles.css", "app.js", "data.js",
  "manifest.webmanifest", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_APP).then((cache) => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(
        chaves.filter((c) => c !== CACHE_APP && c !== CACHE_IMAGENS).map((c) => caches.delete(c))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const req = evento.request;
  if (req.method !== "GET") return;
  const mesmaOrigem = new URL(req.url).origin === self.location.origin;

  if (mesmaOrigem) {
    // Arquivos do app: usa o cache e atualiza em segundo plano.
    evento.respondWith(
      caches.match(req).then((emCache) => {
        const rede = fetch(req).then((resp) => {
          if (resp.ok) caches.open(CACHE_APP).then((c) => c.put(req, resp.clone()));
          return resp;
        }).catch(() => emCache);
        return emCache || rede;
      })
    );
    return;
  }

  if (req.destination === "image") {
    // Fotos: guarda depois da primeira visita para funcionar offline.
    evento.respondWith(
      caches.match(req).then((emCache) => emCache || fetch(req).then((resp) => {
        if (resp.ok || resp.type === "opaque") {
          caches.open(CACHE_IMAGENS).then((c) => c.put(req, resp.clone()));
        }
        return resp;
      }))
    );
  }
});
