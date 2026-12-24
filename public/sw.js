const CACHE_NAME = 'bep-nha-pwa-v6';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './js/app.js',
  './js/data/ingredients.js',
  './js/data/recipes.js',
  './js/data/detailedGuides.js',
  './js/data/guides_vn_north_central.js',
  './js/data/guides_vn_south_world_asia.js',
  './js/data/guides_western_hotpot.js',
  './js/data/guides_soups_bbq.js',
  './js/utils/storage.js',
  './js/utils/portionEngine.js',
  './js/utils/fridgeEngine.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png',
  './assets/hero_feast.jpg',
  './assets/cuisine_vietnam.jpg',
  './assets/cuisine_world.jpg',
  './assets/cat_noodle_soup.jpg',
  './assets/cat_braise_kho.jpg',
  './assets/cat_stirfry_veg.jpg',
  './assets/cat_soup_canh.jpg',
  './assets/cat_grill_fry.jpg',
  './assets/cat_salad_roll.jpg',
  './assets/cat_lau_hotpot.jpg',
  './assets/cat_bbq_nuong.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Navigation, HTML, CSS, JS, Manifest: Network-first so mobile PWA always gets fresh updates immediately, with full offline fallback
  const isCodeOrDoc =
    request.mode === 'navigate' ||
    /\.(html|css|js|webmanifest)$/i.test(url.pathname);

  if (isCodeOrDoc) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            const cacheKey = request.mode === 'navigate' ? './index.html' : request;
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
          }
          return response;
        })
        .catch(() =>
          request.mode === 'navigate' ? caches.match('./index.html') : caches.match(request)
        )
    );
    return;
  }

  // Images & icons: Cache-first with background refresh for instant mobile loading
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
