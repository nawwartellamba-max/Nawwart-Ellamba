/* كاش بسيط: أول تحميل بيحفظ الملفات، وبعدها الصفحة بتشتغل أوفلاين */
var CACHE = 'super-yahia-v15';
var FILES = [
  './',
  './index.html',
  './fonts.css',
  './styles.css',
  './app.js',
  './stories.js',
  './content.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './fonts/baloo-arabic.woff2',
  './fonts/baloo-latin.woff2',
  './fonts/tajawal-arabic.woff2',
  './fonts/tajawal-latin.woff2',
  './hero/yahia-thumbsup.png',
  './hero/yahia-trophy.png',
  './hero/yahia-magnifier.png',
  './hero/yahia-heart.png',
  './hero/yahia-juggle.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('super-yahia-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return caches.match('./index.html'); });
    })
  );
});

