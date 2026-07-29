const CACHE='alem-dos-dias-expansao-final-v1';
const FILES=[
  './',
  'index.html',
  'css/base.css',
  'css/menu.css',
  'css/hud.css',
  'css/dialogue.css',
  'css/mobile.css',
  'css/animations.css',
  'css/journal.css',
  'css/minigames.css',
  'css/expansion.css',
  'css/maps-expansion.css',
  'css/final-expansion.css',
  'css/polish.css',
  'js/main.js',
  'js/expansion/bootstrap.js',
  'js/expansion/SaveMigration.js',
  'js/expansion/PerformanceManager.js',
  'js/expansion/AccessibilityManager.js',
  'js/expansion/AmbientLayer.js',
  'js/expansion/FinalHub.js',
  'js/scenes/HouseScene.js',
  'js/scenes/WorldScene.js',
  'js/data/worldMaps.js',
  'js/data/npcs.js',
  'js/data/minigames.js',
  'js/minigames/MinigameManager.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    })
  );
});
