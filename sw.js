// Mark Sites — one offline cache for every site (v164).
// Opening any site online precaches ALL sites; updates show online
// (network-first for pages/code), saved copies serve offline.
const CACHE = 'mark-sites-v352';
const FILES = [
  "./",
  "./aft-training.webmanifest",
  "./aft-training/app.js",
  "./aft-training/index.html",
  "./aft-training/style.css",
  "./army-swipe.webmanifest",
  "./army-swipe/app.js",
  "./army-swipe/index.html",
  "./army-swipe/lessons.js",
  "./army-swipe/style.css",
  "./army.html",
  "./images/machines/treadmill.jpg",
  "./images/machines/chest-press.jpg",
  "./images/machines/incline-bench.jpg",
  "./images/machines/lat-pulldown.jpg",
  "./images/machines/shoulder-press.jpg",
  "./images/machines/smith-machine.jpg",
  "./images/machines/cable-station.jpg",
  "./images/machines/dumbbell-rack.jpg",
  "./images/machines/leg-press.jpg",
  "./images/machines/leg-extension.jpg",
  "./images/machines/leg-curl.jpg",
  "./images/machines/calf-raise.jpg",
  "./images/machines/hip-abductor.jpg",
  "./images/machines/exercise-bike.jpg",
  "./images/machines/military-backpack.jpg",
  "./images/machines/kettlebell.jpg",
  "./images/machines/exercise-mat.jpg",
  "./images/machines/abdominal-crunch.jpg",
  "./bible.html",
  "./bible-data.js",
  "./bible-web.js",
  "./bible.webmanifest",
  "./icons/bible-180.png",
  "./icons/bible-192.png",
  "./icons/bible-512.png",
  "./army.webmanifest",
  "./asvab-home.html",
  "./asvab-review.js",
  "./asvab-home.webmanifest",
  "./asvab.html",
  "./asvab.webmanifest",
  "./auto-shop.html",
  "./date.html",
  "./date.webmanifest",
  "./econ.html",
  "./econ.webmanifest",
  "./electronics.html",
  "./english.html",
  "./fieldkit.html",
  "./logbook.html",
  "./logbook-icon.png",
  "./fieldkit.webmanifest",
  "./flashcards.webmanifest",
  "./flashcards/app.js",
  "./flashcards/data/ai.js",
  "./flashcards/data/ao.js",
  "./flashcards/data/ar.js",
  "./flashcards/data/auto.js",
  "./flashcards/data/ei.js",
  "./flashcards/data/extra/ai.js",
  "./flashcards/data/extra/ao.js",
  "./flashcards/data/extra/ar.js",
  "./flashcards/data/extra/ei.js",
  "./flashcards/data/extra/gs.js",
  "./flashcards/data/extra/mc.js",
  "./flashcards/data/extra/mk.js",
  "./flashcards/data/extra/pc.js",
  "./flashcards/data/extra/si.js",
  "./flashcards/data/extra/wk.js",
  "./flashcards/data/gs.js",
  "./flashcards/data/guide.js",
  "./flashcards/data/index.js",
  "./flashcards/data/mc.js",
  "./flashcards/data/mk.js",
  "./flashcards/data/pc.js",
  "./flashcards/data/rules-english.js",
  "./flashcards/data/rules-math.js",
  "./flashcards/data/rules.js",
  "./flashcards/data/shop.js",
  "./flashcards/data/si.js",
  "./flashcards/data/wk.js",
  "./flashcards/index.html",
  "./flashcards/styles.css",
  "./games.html",
  "./games-media.js",
  "./games-noah.js",
  "./ged.html",
  "./games.webmanifest",
  "./home.html",
  "./home.webmanifest",
  "./homeschool.html",
  "./homeschool.webmanifest",
  "./icons/aft-training-180.png",
  "./icons/aft-training-192.png",
  "./icons/aft-training-512.png",
  "./icons/army-swipe-180.png",
  "./icons/army-swipe-192.png",
  "./icons/army-swipe-512.png",
  "./icons/asvab-180.png",
  "./icons/asvab-192.png",
  "./icons/asvab-512.png",
  "./icons/date-180.png",
  "./icons/date-192.png",
  "./icons/date-512.png",
  "./icons/fieldkit-180.png",
  "./icons/fieldkit-192.png",
  "./icons/fieldkit-512.png",
  "./icons/flashcards-180.png",
  "./icons/flashcards-192.png",
  "./icons/flashcards-512.png",
  "./icons/games-180.png",
  "./icons/games-192.png",
  "./icons/games-512.png",
  "./icons/home-180.png",
  "./icons/home-192.png",
  "./icons/home-512.png",
  "./icons/homeschool-180.png",
  "./icons/homeschool-192.png",
  "./icons/homeschool-512.png",
  "./icons/ged-180.png",
  "./icons/ged-192.png",
  "./icons/ged-512.png",
  "./icons/econ-180.png",
  "./icons/econ-192.png",
  "./icons/econ-512.png",
  "./ged.webmanifest",
  "./icons/index-180.png",
  "./icons/index-192.png",
  "./icons/index-512.png",
  "./icons/ironclock-180.png",
  "./icons/ironclock-192.png",
  "./icons/ironclock-512.png",
  "./icons/offgrid-180.png",
  "./icons/offgrid-192.png",
  "./icons/offgrid-512.png",
  "./icons/roulette-180.png",
  "./icons/roulette-192.png",
  "./icons/roulette-512.png",
  "./icons/stackhouse-180.png",
  "./icons/stackhouse-192.png",
  "./icons/stackhouse-512.png",
  "./icons/test-180.png",
  "./icons/test-192.png",
  "./icons/test-512.png",
  "./index.html",
  "./index.webmanifest",
  "./ironclock.html",
  "./ironclock.webmanifest",
  "./lifegoal.html",
  "./icons/army-180.png",
  "./icons/army-192.png",
  "./icons/army-512.png",
  "./icons/lifegoal-180.png",
  "./icons/lifegoal-192.png",
  "./icons/lifegoal-512.png",
  "./lifegoal.webmanifest",
  "./math.html",
  "./mechanical.html",
  "./motivation.html",
  "./objects.html",
  "./offgrid.html",
  "./period.html",
  "./period.webmanifest",
  "./icons/period-180.png",
  "./icons/period-192.png",
  "./icons/period-512.png",
  "./offgrid.webmanifest",
  "./offline.js",
  "./roulette.html",
  "./roulette.webmanifest",
  "./science.html",
  "./stackhouse.html",
  "./stackhouse.webmanifest",
  "./tasks.html",
  "./tasks.webmanifest",
  "./icons/tasks-180.png",
  "./icons/tasks-192.png",
  "./icons/tasks-512.png",
  "./test.html",
  "./test.webmanifest",
  "./vision2027.html",
  "./vocab.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(FILES.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => ((key.startsWith('mark-sites-') || key.startsWith('roll-dice-')) && key !== CACHE) || key === 'transformers-cache')
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Directory URLs (flashcards/, aft-training/, site root) map to index.html
function cacheKey(url) {
  if (url.pathname.endsWith('/')) return url.pathname + 'index.html';
  return url.pathname;
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  // Web fonts (aft-training / army-swipe): cache after first online load
  if (url.origin !== self.location.origin) {
    if (url.hostname.endsWith('fontshare.com')) {
      event.respondWith(
        caches.match(event.request, { ignoreSearch: false })
          .then((hit) => hit || fetch(event.request).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
            return res;
          }))
      );
    }
    return;
  }
  const key = cacheKey(url);
  const isIcon = /\.(png|jpg|jpeg|gif|svg|ico)$/i.test(url.pathname);
  if (isIcon) {
    event.respondWith(
      caches.match(key, { ignoreSearch: true })
        .then((hit) => {
          const net = fetch(event.request).then((res) => {
            if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((cache) => cache.put(key, copy)); }
            return res;
          }).catch(() => hit);
          return hit || net;
        })
    );
  } else {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(key, copy));
          }
          return res;
        })
        .catch(() => caches.match(key, { ignoreSearch: true })
          .then((hit) => hit || (event.request.mode === 'navigate' || event.request.destination === 'document'
            ? caches.match('./index.html')
            : new Response('', { status: 504, statusText: 'Offline' }))))
    );
  }
});
