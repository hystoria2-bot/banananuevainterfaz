const CACHE_NAME = 'banana-rush-mobile-v36-visual-assets';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './banana-rush-main-v36.js',
  './visual-assets.js',
  './v36-ui.css',
  './v36-ui.js',
  './banana-rush-main-v15.css',
  './enhancements.css',
  './music.js',
  './effects.js',
  './enhancements.js',
  './Banana-Rush-Bounce.mp3',
  './level1-background.png',
  './level1-ground-left.png',
  './level1-ground-middle.png',
  './level1-ground-right.png',
  './level1-ground-short.png',
  './level1-floating-platform.png',
  './level2-background.png',
  './level2-ground-left-v33.png',
  './level2-ground-middle.png',
  './level2-ground-right.png',
  './level2-platform-short.png',
  './level2-platform-medium.png',
  './level2-platform-long.png',
  './level3-background.png',
  './level3-ground-left.png',
  './level3-ground-middle.png',
  './level3-ground-right.png',
  './level3-ground-short.png',
  './level3-floating-platform.png',
  './level4-background.png',
  './level4-ground-left.png',
  './level4-ground-middle.png',
  './level4-ground-right.png',
  './level4-ground-short.png',
  './level4-platform-medium.png',
  './level4-platform-long.png',
  './level5-background.png',
  './level5-ground-left.png',
  './level5-ground-middle.png',
  './level5-ground-right.png',
  './level5-ground-short.png',
  './level5-floating-platform.png',
  './level6-background.png',
  './level6-ground-left.png',
  './level6-ground-middle.png',
  './level6-ground-right.png',
  './level6-ground-short.png',
  './level6-floating-platform.png',
  './level7-background.png',
  './level7-ground-left.png',
  './level7-ground-middle.png',
  './level7-ground-right.png',
  './level7-ground-short.png',
  './level7-floating-platform.png',
  './level8-background.png',
  './level8-ground-left.png',
  './level8-ground-middle.png',
  './level8-ground-right.png',
  './level8-ground-short.png',
  './level8-floating-platform.png',
  './level9-background.png',
  './level9-ground-left.png',
  './level9-ground-middle.png',
  './level9-ground-right.png',
  './level9-ground-short.png',
  './level9-floating-platform.png',
  './level10-background.png',
  './level10-ground-left.png',
  './level10-ground-middle.png',
  './level10-ground-right.png',
  './level10-ground-short.png',
  './level10-floating-platform.png',
  './visual-assets/enemy-1.png',
  './visual-assets/enemy-2.png',
  './visual-assets/enemy-3.png',
  './visual-assets/enemy-4.png',
  './visual-assets/enemy-5.png',
  './visual-assets/enemy-6.png',
  './visual-assets/level-1.png',
  './visual-assets/level-10.png',
  './visual-assets/level-2.png',
  './visual-assets/level-3.png',
  './visual-assets/level-4.png',
  './visual-assets/level-5.png',
  './visual-assets/level-6.png',
  './visual-assets/level-7.png',
  './visual-assets/level-8.png',
  './visual-assets/level-9.png',
  './visual-assets/player-hurt.png',
  './visual-assets/player-idle-1.png',
  './visual-assets/player-idle-2.png',
  './visual-assets/player-jump-1.png',
  './visual-assets/player-jump-2.png',
  './visual-assets/player-run-1.png',
  './visual-assets/player-run-2.png',
  './visual-assets/player-run-3.png',
  './visual-assets/player-run-4.png',
  './visual-assets/player-run-5.png',
  './visual-assets/player-run-6.png',
  './visual-assets/player-run-7.png',
  './visual-assets/player-run-8.png',
  './visual-assets/player-victory.png',
  './visual-assets/power-double.png',
  './visual-assets/power-life.png',
  './visual-assets/power-shield.png',
  './visual-assets/power-speed.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html')),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    })),
  );
});
