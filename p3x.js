/* الصف الثالث الإعدادي — بنك امتحان آخر المنهج / End-of-term exam bank
   أسئلة من كل درس: خمسة أسئلة موزعة على الدرس (أوله ووسطه وآخره) لتغطية كل نقاطه. */
(function () {
  var out = [];
  (window.P3UNITS || []).forEach(function (u) {
    (u.l || []).forEach(function (l) {
      var qs = l.q || [], n = qs.length, want = 5;
      if (!n) return;
      if (n <= want) { qs.forEach(function (q) { out.push(q); }); return; }
      var picks = [], used = {};
      for (var i = 0; i < want; i++) {
        var idx = Math.round(i * (n - 1) / (want - 1));
        while (used[idx] && idx < n - 1) idx++;
        used[idx] = 1;
        picks.push(qs[idx]);
      }
      picks.forEach(function (q) { out.push(q); });
    });
  });
  window.P3EXAM = out;
})();
