var V = 'nl-v12';
var SHELL = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'icon-32.png', 'icon-192.png', 'icon-512.png', 'favicon.ico', 'apple-touch-icon.png', 'nl-bulb-think.png', 'nl-bulb-happy.png', 'nl-bulb-sad.png', 'nl-bulb-logo.png', 'downloads.json'];
for (var i = 1; i <= 29; i++) SHELL.push('s' + (i < 10 ? '0' : '') + i + '.js');
SHELL.push('ar4q.js');
SHELL.push('ar5q.js');
SHELL.push('lazy.js');
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('nl-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  /* أبلكيشنات الأولاد (سوبر محمد وسوبر يحيي) برّه الموقع ده تمامًا: مفيش تدخّل ولا كاش منهم هنا */
  if (/\/super-mohamed\/|\/super-yahia\//.test(u.pathname)) return;
  function fromCache(req) {
    return caches.match(req, { ignoreSearch: true }).then(function (m) {
      if (m) return m;
      return r.mode === 'navigate' ? caches.match('index.html') : Response.error();
    });
  }
  e.respondWith(fetch(r).then(function (res) {
    /* لو السيرفر ردّ بصفحة خطأ (500 أو أكتر) أو صفحة مش موجودة للتنقل، نرجع النسخة المحفوظة
       بدل ما الطالب يشوف صفحة خطأ - كده الأبلكيشن المثبت بيفتح عادى وقت أى عطل مؤقت */
    if (res && res.status < 500) {
      if (res.status === 200) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
      return res;
    }
    return fromCache(r);
  }).catch(function () { return fromCache(r); }));
});
