const CACHE_NAME = 'avito-list-v2';
const ASSETS = [
  './',
  './index.html',
  './jszip.min.js',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  self.skipWaiting(); // Сразу активируем новый кэш
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((response) => response || fetch(e.request)));
});