/* تحديث 2027-01-02: توزيع مكان الإجابة الصح في أسئلة رابعة إنجليزي + منع تكرار تحميل بنك أسئلة سادسة — كاش nl-v16 */
/* نوّرت اللمبة - service worker
   - index.html: من الشبكة الأول (عشان أي تحديث يوصل فورًا)، ومن الكاش لو مفيش نت.
   - باقي الملفات (JS/CSS/صور): من الكاش فورًا، وبنحدّثها في الخلفية.
   - التثبيت بيحفظ الملفات الأساسية بس؛ ملفات الصفوف بتتحفظ أول ما تُفتح.
   لأي حد بيعدّل الموقع: لو غيّرت ملف JS ومحتاج التغيير يوصل فورًا لكل الناس،
   غيّر رقم V تحت - ده بيمسح الكاش القديم مرة واحدة. */
var V = 'nl-v16';
var SHELL = [
  './', 'index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'nl-bulb-logo.png', 'downloads.json',
  's01.js', 's27.js', 's28.js', 'lazy.js?v=2', 's29.js?v=2', 'g4n.js', 'nl-students.js?v=3', 's30.js', 'nl-qbalance.js?v=1', 'speed-link.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    /* بنمسح كاشات الموقع ده بس (nl-) - الكاش على مستوى الأصل كله،
       وفيه تطبيقات تانية بتشترك في نفس الأصل (سوبر عمر/محمد/يحيى/printscan). */
    return Promise.all(ks.filter(function (k) { return k.indexOf('nl-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function put(req, res) {
  if (res && res.status === 200 && res.type === 'basic') {
    var cp = res.clone();
    caches.open(V).then(function (c) { c.put(req, cp); });
  }
  return res;
}

self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;

  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) {
      if (res && res.status === 200) {
        var cp = res.clone();
        caches.open(V).then(function (c) { c.put('index.html', cp); });
      }
      return res;
    }).catch(function () {
      return caches.match('index.html', { ignoreSearch: true }).then(function (m) { return m || Response.error(); });
    }));
    return;
  }

  e.respondWith(caches.match(r).then(function (hit) {
    var net = fetch(r).then(function (res) { return put(r, res); }).catch(function () { return hit || Response.error(); });
    return hit || net;
  }));
});
