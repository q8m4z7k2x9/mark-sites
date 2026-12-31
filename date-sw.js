// Roll the Dice — offline cache (v64). Only handles this app's files;
// every other page on the site passes straight through untouched.
const CACHE = 'roll-dice-v64';
const FILES = [
  './date.html',
  './date.webmanifest',
  './icons/date-180.png',
  './icons/date-192.png',
  './icons/date-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(FILES.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('roll-dice-') && key !== CACHE)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function isDiceFile(url) {
  return FILES.some((f) => url.pathname.endsWith(f.slice(1)));
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !isDiceFile(url)) {
    return; // not ours: normal network, no caching
  }
  // Page: network first so updates show online; saved copy when offline.
  // Icons/manifest: saved copy first, network as backup.
  const isPage = url.pathname.endsWith('/date.html');
  if (isPage) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put('./date.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./date.html', { ignoreSearch: true })
            .then((hit) => hit || new Response('Offline and no saved copy yet. Open this page once while online.', { status: 503, headers: { 'Content-Type': 'text/plain' } })))
    );
  } else {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true })
        .then((hit) => hit || fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return res;
        }))
    );
  }
});
