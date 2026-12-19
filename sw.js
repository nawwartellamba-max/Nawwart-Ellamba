var V = 'nl-v9';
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
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  /* أبلكيشنات الأولاد (سوبر محمد وسوبر يحيي) برّه الموقع ده تمامًا: مفيش تدخّل ولا كاش منهم هنا */
  if (/\/super-mohamed\/|\/super-yahia\//.test(u.pathname)) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res.status === 200) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
    return res;
  }).catch(function () {
    return caches.match(r, { ignoreSearch: true }).then(function (m) { return m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()); });
  }));
});
