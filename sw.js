// الواجهة: من النت الأول عشان أي تحديث يوصل على طول، ولو مفيش نت تفتح من المحفوظ
var V = 'fu-v16';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(caches.open(V).then(function (c) {
    return fetch(e.request, { cache: 'no-cache' }).then(function (r) {
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }).catch(function () { return c.match(e.request, { ignoreSearch: true }); });
  }));
});
