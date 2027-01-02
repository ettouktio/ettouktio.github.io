/* Portfolio service worker — offline after the first visit (cache-first, network updates) */
const CACHE = 'portfolio-v11';
const ASSETS = [
  './',
  'index.html',
  '404.html',
  'case-studies.html',
  'showreel.html',
  'diagrams.html',
  'assets/case-study.css',
  'i18n.js',
  'assets/case-app.js',
  'assets/case-i18n-en.js',
  'assets/case-i18n-fr.js',
  'favicon.svg',
  'site.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'assets/og-cover.png',
  'assets/showreel-poster.svg',
  'assets/uml-diagrams.svg',
  'assets/daily-command-center.png',
  'assets/daily-command-center-card.png',
  'assets/daily-command-center-detail.png',
  'assets/digital-product-workspace.png',
  'assets/digital-product-workspace-card.png',
  'assets/digital-product-workspace-detail.png',
  'assets/dhikr-counter.png',
  'assets/dhikr-counter-detail.png',
  'assets/uml-diagrams-detail.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&family=Tajawal:wght@400;500;700;800&display=swap'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const network = fetch(e.request)
        .then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(e.request, res.clone()));
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
