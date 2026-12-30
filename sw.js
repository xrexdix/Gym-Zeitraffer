// Macht die App offline nutzbar. Online kommt immer die neueste Version.
const C = 'gym-zeitraffer-1.2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gym-zeitraffer-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.searchParams.has('t')) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(u.href, { cache: 'no-store' }).then(r => {
      if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('index.html', k)); }
      return r;
    }).catch(() => caches.match('index.html')));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
