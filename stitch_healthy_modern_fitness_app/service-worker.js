const CACHE_NAME = 'healthy-app-cache-v5';
const ASSETS_TO_CACHE = [
  './',
  'index.html',
  'style.css',
  'data.js',
  'app.js',
  'manifest.json',
  'icons/icon.svg',
  'audio/alarm.wav'
];

// Install Event - Pre-cache all essential offline assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching all static assets...');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up any outdated caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheKeys => {
      return Promise.all(
        cacheKeys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Serve cached assets when offline, load Google Fonts dynamically
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Stale-While-Revalidate or Cache-First strategy
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          // Fetch a fresh version in the background to update the cache (Stale-While-Revalidate)
          fetch(event.request)
            .then(freshResponse => {
              if (freshResponse && freshResponse.status === 200) {
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, freshResponse));
              }
            })
            .catch(() => { /* Ignore offline fetch errors */ });
            
          return cachedResponse;
        }

        // Fallback to network
        return fetch(event.request).then(response => {
          // If it's a dynamic asset we want to cache on the fly (e.g. Google Fonts & Unsplash images)
          if (response && response.status === 200 && (
            url.origin.includes('fonts.googleapis.com') ||
            url.origin.includes('fonts.gstatic.com') ||
            url.origin.includes('images.unsplash.com')
          )) {
            const responseCopy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseCopy));
          }
          return response;
        });
      })
  );
});
