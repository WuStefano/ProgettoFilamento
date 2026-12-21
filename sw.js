const CACHE_NAME = 'filament-tracker-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Passa sempre dalla rete per avere i dati cloud aggiornati
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
