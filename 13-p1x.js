/* الصف الأول الإعدادي — بنك امتحان آخر المنهج / End-of-term exam bank
   يُبنى تلقائيًا من أسئلة الدروس: 3 أسئلة من كل درس، فيغطي الوحدات الأربع كلها. */
(function () {
  var out = [];
  (window.P1UNITS || []).forEach(function (u) {
    (u.l || []).forEach(function (l) {
      (l.q || []).slice(0, 3).forEach(function (q) { out.push(q); });
    });
  });
  window.P1EXAM = out;
})();
