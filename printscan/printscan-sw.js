/* sw.js — offline app shell.
   الكاش بيتغير اسمه مع كل نسخة (printscan-<version>) عشان المتصفح يحس إن فيه تحديث،
   والتفعيل بيمسح نسخ printscan- القديمة بس (مش أي كاش تاني على نفس الدومين). */
var VERSION = '3.2';
var CACHE = 'printscan-v' + VERSION;
var PREFIX = 'printscan-';
var ASSETS = [
  './', 'index.html', 'css/app.css',
  'js/app.js', 'js/pipeline.js', 'js/worker.js', 'js/pdf.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf(PREFIX) === 0 && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'version') {
    e.source && e.source.postMessage({ type: 'version', version: VERSION });
  }
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  // الصفحة نفسها: من الشبكة الأول، والكاش احتياطي — عشان أي نشر جديد يبان على طول
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put('index.html', copy); }).catch(function () {});
        return resp;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  // باقي الملفات: من الكاش الأول (سريع وأوفلاين)، والشبكة لو مش موجود
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        return resp;
      }).catch(function () { return caches.match('index.html'); });
    })
  );
});
