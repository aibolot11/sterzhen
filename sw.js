// Сначала сеть, без неё последняя сохранённая версия. Записи пользователя сюда не попадают.
const C = 'sterzhen-2';
const FILES = ['./', 'index.html', 'adhan.js', 'kg2027.js', 'news.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sterzhen-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || Response.error())));
});
