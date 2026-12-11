const CACHE_NAME = 'supremacia-masculina-v1';
const URLS_TO_CACHE = [
  '/supremacia-masculina-pwa/',
  '/supremacia-masculina-pwa/index.html',
  '/supremacia-masculina-pwa/manifest.json',
  '/supremacia-masculina-pwa/icono-negro.jpg',
  '/supremacia-masculina-pwa/logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
