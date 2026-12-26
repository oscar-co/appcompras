// Las rutas son relativas a este archivo: valen en la raíz o en una subcarpeta (/appcompras/).
const CACHE_PREFIX = "shopping-list-cache-";
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const NETWORK_TIMEOUT_MS = 3000;
const SLOW_NETWORK_MS = 10000;
let slowNetworkUntil = 0;
const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./main.js",
  "./storage.js",
  "./ui.js",
  "./events.js",
  "./theme.js",
  "./manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  // Solo borra cachés de esta app: el dominio puede alojar otras.
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Primero la red, para ver siempre la última versión. Sin conexión, o si tarda
// demasiado, se usa la copia guardada.
self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;

  const network = fetch(request, { cache: "no-cache" });
  const saved = network.then(async response => {
    if (response.ok) {
      const copy = response.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, copy);
    }
  });
  event.waitUntil(saved.catch(() => {}));
  event.respondWith(networkFirst(request, network));
});

async function networkFirst(request, network) {
  // Si la red acaba de fallar por lenta, no se vuelve a esperar por cada archivo.
  const wait = Date.now() < slowNetworkUntil ? 0 : NETWORK_TIMEOUT_MS;
  const timeout = new Promise(resolve => setTimeout(resolve, wait));
  const response = await Promise.race([network.catch(() => undefined), timeout]);
  if (response) return response;
  slowNetworkUntil = Date.now() + SLOW_NETWORK_MS;

  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreSearch: true });
  return cached || network;
}
