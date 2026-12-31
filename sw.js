const CACHE_NAME = 'revital-daycare-v6';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/year-round-care',
  '/year-round-care.html',
  '/seasonal-camps',
  '/seasonal-camps.html',
  '/enrichment',
  '/enrichment.html',
  '/gallery',
  '/gallery.html',
  '/assets/css/style.css',
  '/assets/js/site-settings.js',
  '/assets/js/site.js',
  '/assets/img/favicon.png',
  '/assets/img/logo.png',
  '/assets/img/logo-green.png',
  '/assets/css/legacy.css',
  '/assets/js/legacy.js',
  '/images/staff-children.webp',
  '/images/og-image.webp',
  '/images/preschool-classroom.webp',
  '/images/outdoor-playground.webp',
  '/images/art-space.webp',
  '/images/reading-corner.webp',
  '/images/children-playing.webp',
  '/images/story-time.webp',
  '/images/nature-exploration.webp',
  '/images/team-revital.webp',
  '/images/team-itamar.webp',
  '/learning-in-action/index.html',
  '/learning-in-action/assets/css/styles.css',
  '/learning-in-action/assets/js/main.js',
  '/learning-in-action/assets/images/exploring-nature/01.jpg',
  '/learning-in-action/favicon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  event.respondWith(
    event.request.mode === 'navigate'
      ? fetch(event.request).then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        }).catch(() => caches.match(event.request).then(cached => cached || caches.match('/')))
      : caches.match(event.request).then(cached => {
          const network = fetch(event.request).then(response => {
            if (response.ok) {
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
            }
            return response;
          }).catch(error => {
            if (cached) return cached;
            throw error;
          });
          return cached || network;
        })
  );
});
