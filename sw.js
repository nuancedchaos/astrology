// Lets the installed app open without a connection after the first visit.
// Bump VERSION whenever index.html changes so phones pick up the new copy.
const VERSION = 'bat-2026-12-07';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './lib/astronomy.browser.min.js', './lib/tz.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Network first (so updates show up), falling back to the saved copy when offline.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
