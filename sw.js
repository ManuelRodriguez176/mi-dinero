// Permite abrir la app sin internet. Con conexión siempre usa la versión más reciente.
const CACHE = "mi-dinero-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
const FONTS = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  // El mismo dominio puede alojar otras apps: solo se borran las cachés propias antiguas.
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("mi-dinero-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const own = url.origin === self.location.origin;
  if (!own && !FONTS.includes(url.origin)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Las fuentes no cambian: primero la copia guardada.
    if (!own) {
      const hit = await cache.match(request);
      if (hit) return hit;
    }
    try {
      const response = await fetch(request);
      if (response.ok || response.type === "opaque") await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const hit = await cache.match(request, { ignoreSearch: own });
      if (hit) return hit;
      throw error;
    }
  })());
});
