/* نوّرت اللمبة — توزيع مكان الإجابة الصح في أسئلة رابعة ابتدائي (دروس + اختبار الصف)
   المشكلة: معظم أسئلة بنك رابعة الإجابة الصح فيها أول اختيار، فالطالب يحس إن الإجابة دايمًا الأولى.
   السكريبت ده بيعيد ترتيب الاختيارات بشكل ثابت (نفس الترتيب كل مرة) بحيث مكان الإجابة الصح
   يتوزّع على الاختيارات كلها.
   - مابيغيّرش نص أي إجابة: نفس الاختيارات ونفس الإجابة الصح، الترتيب بس اللي بيتغيّر.
   - مابيلمسش أسئلة صح/غلط (True/False) ولا الأسئلة اللي اختياراتها اتنين.
   - دروس العربي بتيجي من بنك ar4q المتوازن أصلًا، فمابنلمسهاش. */
(function () {
  if (typeof qlist !== 'function') return;
  var prev = qlist;
  var G4 = /^c\d+-\d+$/;

  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 1000003; }
    return h;
  }
  function isTF(ops) {
    if (ops.length !== 2) return false;
    var a = String(ops[0]).trim(), b = String(ops[1]).trim();
    return /^(true|false)$/i.test(a) && /^(true|false)$/i.test(b);
  }
  function rebalance(id, list) {
    var off = hash(id) % 3;
    var k = 0;
    return list.map(function (q) {
      var ops = (q.opts || []).slice();
      if (ops.length < 3 || isTF(ops)) return q;
      var right = q.right;
      if (!(right >= 0 && right < ops.length)) return q;
      var correct = ops[right];
      var others = ops.filter(function (_, i) { return i !== right; });
      var target = (k + off) % ops.length;
      k++;
      var out = [], oi = 0;
      for (var i = 0; i < ops.length; i++) out.push(i === target ? correct : others[oi++]);
      var copy = {};
      for (var key in q) if (Object.prototype.hasOwnProperty.call(q, key)) copy[key] = q[key];
      copy.opts = out;
      copy.right = target;
      return copy;
    });
  }

  qlist = function (id) {
    var list = prev.apply(this, arguments);
    if (!list || !list.length) return list;
    id = String(id);
    /* اختبار الصف كله (quiz) نفس البنك في العربي والإنجليزي، فبيتوازن في الحالتين. */
    if (id === 'quiz') return rebalance(id, list);
    if (lang === 'ar' || !G4.test(id)) return list;
    return rebalance(id, list);
  };
})();
