const CACHE_NAME = 'fitbestia-v23';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/css/app.css',
  './assets/img/logo.jpg',
  './assets/img/mannequin-front.jpg',
  './assets/img/mannequin-back.jpg',
  './assets/img/exercises/bench.jpg',
  './assets/img/exercises/fly.jpg',
  './assets/img/exercises/curl.jpg',
  './assets/img/exercises/skullcrusher.jpg',
  './assets/img/exercises/squat.jpg',
  './assets/img/exercises/deadlift-classic.jpg',
  './assets/img/exercises/incline-db-press.jpg',
  './assets/img/exercises/ohp-barbell.jpg',
  './assets/img/exercises/barbell-row.jpg',
  './assets/img/exercises/lat-pulldown.jpg',
  './assets/js/icons.js',
  './assets/js/storage.js',
  './assets/js/api.js',
  './assets/js/foods_db.js',
  './assets/js/coach.js',
  './assets/js/meals_data.js',
  './assets/js/prep.js',
  './assets/js/calculator.js',
  './assets/js/planner.js',
  './assets/js/atlas.js',
  './assets/js/workouts.js',
  './assets/js/scanner.js',
  './assets/js/charts.js',
  './assets/js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET' || url.pathname.includes('/api/') || url.pathname.endsWith('.php')) {
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
