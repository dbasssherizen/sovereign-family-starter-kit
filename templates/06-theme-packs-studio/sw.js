const CACHE_NAME = 'sovereign-theme-packs-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './arcade/',
  './arcade/index.html',
  './forge/',
  './forge/index.html',
  './cosmic-game/characters.json',
  './engine/theme-pack-engine.css',
  './engine/theme-pack-engine.js',
  './packs/packs-early-childhood.js',
  './packs/packs-classroom-pedagogy.js',
  './packs/packs-family-rhythm.js',
  './audio/spotted.mp3',
  './audio/scene_complete.mp3',
  './audio/try_again.mp3',
  './audio/already_found.mp3',
  './audio/power_activated.mp3',
  './audio/all_powers.mp3',
  './audio/breathe_in.mp3',
  './audio/breathe_out.mp3',
  './audio/pack_ocean-sanctuary.mp3',
  './audio/pack_great-lakes-naturalists.mp3',
  './audio/pack_cosmic-explorers.mp3',
  './audio/pack_prehistoric-time-travelers.mp3',
  './audio/pack_mini-engineers.mp3',
  './audio/pack_world-rhythms.mp3',
  './audio/pack_school-garden-pollinators.mp3',
  './audio/pack_neighborhood-helpers.mp3',
  './audio/pack_world-folktales-theater.mp3',
  './audio/pack_kitchen-chemistry-bakery.mp3',
  './audio/pack_road-trip-flight-explorer.mp3',
  './audio/pack_calm-bedtime-seasons.mp3',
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
  const url = new URL(event.request.url);
  const isHtml = event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isHtml) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request, { ignoreSearch: true }))
    );
    return;
  }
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
