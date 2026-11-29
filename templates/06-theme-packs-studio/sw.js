const CACHE_NAME = 'sovereign-theme-packs-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './engine/theme-pack-engine.css',
  './engine/theme-pack-engine.js',
  './packs/packs-early-childhood.js',
  './packs/packs-classroom-pedagogy.js',
  './packs/packs-family-rhythm.js',
  './art/ocean-reef.webp',
  './art/ocean-kelp.webp',
  './art/ocean-blue.webp',
  './art/lakefront-dunes.webp',
  './art/conservatory-prairie.webp',
  './art/mars-crater.webp',
  './art/saturn-rings.webp',
  './art/jurassic-valley.webp',
  './art/ice-age-tundra.webp',
  './art/river-bridge.webp',
  './art/global-bandstand.webp',
  './art/pollinator-bed.webp',
  './art/main-street.webp',
  './art/story-lantern-stage.webp',
  './art/cozy-bakery.webp',
  './art/airport-window.webp',
  './art/highway-scenic.webp',
  './art/summer-fireflies.webp',
  './art/winter-cabin.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
