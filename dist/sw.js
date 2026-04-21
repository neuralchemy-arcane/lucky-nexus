const CACHE_NAME = 'lucky-nexus-v2';

const FILES = [
  './',
  './index.html',
  './assets/index-hWWTeWag.js',
  './assets/index-Ci1R3ftN.css',
  './data/lotto_data.json',
  './data/plus1_data.json',
  './data/plus2_data.json',
  './data/powerball_data.json',
  './icon-192.png',
  './icon-512.png',
  './logo.png',
  './noise-texture.jpg',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (!res || res.status !== 200) return res;
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        return res;
      }).catch(() => cached);
    })
  );
});
