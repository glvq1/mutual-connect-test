// Service worker de la borne chauffeur (TEST) : garde la page en cache, les envois vers Apps Script passent en direct.
const CACHE = 'mutual-chauffeur-test-v2';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'logo-mutual.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.indexOf('mutual-chauffeur-test-') === 0 && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET' || !url.pathname.includes('/chauffeur/')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
