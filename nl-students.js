/* نوّرت اللمبة — حساب الطالب وحفظ الدرجات
   ملف مستقل: يتحمّل بعد p3.js، ومش بيغيّر أي ملف قديم.
   - الطالب بيكتب اسمه + كود سري من 4 أرقام (أول مرة بيختار الكود، وبعد كده بيدخل بيهم).
   - كل امتحان يخلصه بيتحفظ باسمه: الدرجة، الصح، الغلط، الوقت، والإجابات.
   - المدرس بيشوف الكل من صفحة teacher.html (مش متوصّلة بالموقع).
*/
(function () {
  'use strict';

  /* خليها true بس في الاختبار المحلي (emulator). في الموقع سيبها false */
  var NL_EMU = false;

  var CFG = {
    apiKey: "AIzaSyDtayCSr0n_vWRywVbQ-EObgZfJoBcb1Bk",
    authDomain: "nawwart-ellamba.firebaseapp.com",
    projectId: "nawwart-ellamba",
    storageBucket: "nawwart-ellamba.firebasestorage.app",
    messagingSenderId: "219593696613",
    appId: "1:219593696613:web:cc23a1c386a4ea3fcb6d8c"
  };
  var SDK_BASE = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var STUDENT_MAIL = '@students.nawwartellamba.app';
  var PENDING_KEY = 'nl-pending-v1';

  var st = {
    app: null, auth: null, db: null, sdk: null,
    user: null, profile: null, name: '', ready: false, sdkPromise: null, busy: false
  };

  /* ---------- أدوات صغيرة ---------- */
  function h(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function short(s, n) {
    s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }
  function txt(v) {
    /* النصوص في الموقع بتكون {ar,en} أو نص */
    if (v == null) return '';
    if (typeof v === 'string') return v;
    var ar = typeof window.lang === 'string' && window.lang === 'ar';
    return v[ar ? 'ar' : 'en'] || v.ar || v.en || '';
  }

  function normName(raw) {
    var s = String(raw || '').trim().replace(/\s+/g, ' ');
    s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
    s = s.replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/\u0640/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
    if (s.normalize) s = s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    s = s.toLowerCase();
    s = s.replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FFa-z0-9 ]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function emailFor(key) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('NO_CRYPTO'));
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('nl1|' + key)).then(function (buf) {
      var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
      return 's' + hex.slice(0, 28) + STUDENT_MAIL;
    });
  }

  /* ---------- Firebase (بيتحمّل أول مرة نحتاجه بس) ---------- */
  function loadSDK() {
    if (st.sdkPromise) return st.sdkPromise;
    st.sdkPromise = Promise.all([
      import(SDK_BASE + 'firebase-app.js'),
      import(SDK_BASE + 'firebase-auth.js'),
      import(SDK_BASE + 'firebase-firestore.js')
    ]).then(function (mods) {
      var appMod = mods[0], authMod = mods[1], fsMod = mods[2];
      st.app = appMod.initializeApp(CFG);
      st.auth = authMod.getAuth(st.app);
      st.db = fsMod.getFirestore(st.app);
      if (NL_EMU) {
        authMod.connectAuthEmulator(st.auth, 'http://127.0.0.1:9099', { disableWarnings: true });
        fsMod.connectFirestoreEmulator(st.db, '127.0.0.1', 8081);
      }
      st.sdk = { auth: authMod, fs: fsMod };
      authMod.onAuthStateChanged(st.auth, function (u) {
        st.user = u || null;
        st.ready = true;
        if (u) {
          /* بنستنى الملف الشخصي الأول — الدرجة بتتحفظ باسمه */
          loadProfile().then(function () {
            flushQueue();
            saveFinishedQuizzes();
          });
        } else {
          st.profile = null; st.name = '';
          refreshBar();
        }
      });
      return st.sdk;
    }).catch(function (e) {
      st.ready = true;
      refreshBar();
      throw e;
    });
    return st.sdkPromise;
  }

  function loadProfile() {
    var fs = st.sdk.fs, uid = st.user.uid;
    return fs.getDoc(fs.doc(st.db, 'students', uid)).then(function (snap) {
      st.profile = snap && snap.exists() ? snap.data() : st.profile;
      refreshBar();
    }).catch(function () { refreshBar(); });
  }

  function ensureProfile(name, key) {
    var fs = st.sdk.fs, uid = st.user.uid;
    var ref = fs.doc(st.db, 'students', uid);
    return fs.getDoc(ref).then(function (snap) {
      if (snap && snap.exists()) {
        st.profile = snap.data();
        return fs.updateDoc(ref, { lastSeen: fs.serverTimestamp() }).catch(function () {});
      }
      st.profile = { name: name, key: key };
      return fs.setDoc(ref, {
        name: name, key: key,
        createdAt: fs.serverTimestamp(), lastSeen: fs.serverTimestamp()
      });
    }).catch(function () {
      st.profile = { name: name, key: key };
      return fs.setDoc(ref, {
        name: name, key: key,
        createdAt: fs.serverTimestamp(), lastSeen: fs.serverTimestamp()
      }).catch(function () {});
    });
  }

  /* ---------- دخول وخروج ---------- */
  function errText(e) {
    var c = (e && e.code) || '';
    var m = (e && e.message) || '';
    if (m === 'NAME_SHORT') return 'اكتب اسمك كامل (حرفين على الأقل).';
    if (m === 'CODE_BAD') return 'الكود لازم 4 أرقام.';
    if (m === 'NAME_TAKEN') return 'الاسم ده متسجل بكود تاني. لو مش انت صاحب الاسم، اكتب اسمك مع حرف زيادة من اسم العيلة (مثال: مريم ع).';
    if (m === 'NO_CRYPTO') return 'المتصفح ده قديم — افتح الموقع من كروم.';
    if (c === 'auth/network-request-failed') return 'محتاج إنترنت. جرّب تاني لما الشبكة ترجع.';
    if (c === 'auth/too-many-requests') return 'محاولات كتير. استنى شوية وجرّب تاني.';
    if (c === 'auth/operation-not-allowed') return 'الدخول بالاسم والكود لسه مش متفعّل. قول للميس إيمان.';
    if (c === 'auth/weak-password') return 'الكود لازم 4 أرقام.';
    if (c === 'permission-denied') return 'مش مسموح للحساب ده يحفظ دلوقتي. قول للميس إيمان.';
    return 'حصلت مشكلة. جرّب تاني.';
  }

  function signInStudent(name, code) {
    var clean = String(name || '').trim().replace(/\s+/g, ' ');
    var key = normName(clean);
    st.name = clean;
    if (key.length < 2) return Promise.reject(new Error('NAME_SHORT'));
    if (!/^\d{4}$/.test(code)) return Promise.reject(new Error('CODE_BAD'));
    return loadSDK().then(function (sdk) {
      return emailFor(key).then(function (email) {
        var pass = 'nl-' + code;
        return sdk.auth.createUserWithEmailAndPassword(st.auth, email, pass).catch(function (e) {
          if (e && e.code === 'auth/email-already-in-use') {
            return sdk.auth.signInWithEmailAndPassword(st.auth, email, pass).catch(function (e2) {
              var c2 = (e2 && e2.code) || '';
              if (c2 === 'auth/invalid-credential' || c2 === 'auth/wrong-password' || c2 === 'auth/user-not-found') {
                throw new Error('NAME_TAKEN');
              }
              throw e2;
            });
          }
          throw e;
        }).then(function (cred) {
          st.user = cred.user;
          return ensureProfile(clean, key).then(function () {
            st.ready = true;
            refreshBar();
            flushQueue();
            saveFinishedQuizzes();
            return cred.user;
          });
        });
      });
    });
  }

  function signOutStudent() {
    if (!st.user || !st.sdk) return Promise.resolve();
    return st.sdk.auth.signOut(st.auth).then(function () {
      st.user = null; st.profile = null; refreshBar();
    });
  }

  /* ---------- شكل الشريط والنوافذ ---------- */
  var CSS = [
    '.nlbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;background:#e9f8f6;border:2px solid #19b5a5;border-radius:16px;padding:7px 12px;margin:0 0 12px;color:#251f21;font-size:15px;line-height:1.4}',
    '.nlwho{display:flex;align-items:center;gap:6px;font-weight:700;min-width:0}',
    '.nlwho b{font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:50vw}',
    '.nlbtns{display:flex;gap:6px;flex-wrap:wrap}',
    '.nlbtn{font:inherit;font-weight:800;border-radius:22px;border:2px solid #19b5a5;background:#fff;color:#0e7f74;padding:8px 16px;cursor:pointer;min-height:42px}',
    '.nlbtn.primary{background:#19b5a5;border-color:#19b5a5;color:#fff;box-shadow:0 3px 0 #0e7f74}',
    '.nlbtn.ghost{border-color:#cfdedb;color:#5d6b69;background:#fff}',
    '.nlbtn:disabled{opacity:.6}',
    '.nlov{position:fixed;inset:0;background:rgba(37,31,33,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999;direction:rtl}',
    '.nlov-card{background:#fffdf8;border-radius:22px;border:3px solid #19b5a5;box-shadow:0 14px 40px rgba(0,0,0,.3);width:100%;max-width:440px;max-height:90vh;overflow:auto;padding:18px;color:#251f21}',
    '.nlov-card h2{margin:0 0 6px;font-size:22px}',
    '.nlhint{margin:0 0 12px;color:#4d5b59;font-size:14px;line-height:1.7}',
    '.nlf{display:block;margin:0 0 12px;font-weight:800;font-size:15px}',
    '.nlf input{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:12px;border-radius:14px;border:2px solid #cfdedb;font:inherit;font-size:17px;background:#fff;color:#251f21}',
    '.nlf input:focus{outline:none;border-color:#19b5a5}',
    '.nlerr{color:#c0392b;font-weight:800;font-size:14px;margin:0 0 10px}',
    '.nlrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}',
    '.nlnote{color:#6b7a78;font-size:13px;line-height:1.7;margin:12px 0 0}',
    '.nlsave{margin:14px 0 0;padding:14px;border-radius:18px;background:#fff8e1;border:2px dashed #ffc83d;text-align:center;color:#251f21}',
    '.nlsave p{margin:0 0 4px;font-weight:800;font-size:16px}',
    '.nlsave small{display:block;color:#5d6b69;font-size:13px;margin:0 0 8px}',
    '.nlsave.ok{background:#e9f8f6;border-color:#19b5a5}',
    '.nlsave.bad{background:#fdecea;border-color:#e8554e}',
    '.nlgrades{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}',
    '.nlgrades th,.nlgrades td{border-bottom:1px solid #e3ecea;padding:8px 6px;text-align:right;vertical-align:top}',
    '.nlgrades th{color:#0e7f74;font-size:13px}',
    '.nlgrades b{color:#0e7f74}',
    '.nlchip{display:inline-block;background:#e9f8f6;border-radius:14px;padding:6px 12px;font-weight:800;font-size:14px;color:#0e7f74;margin:0 6px 6px 0}',
    '.nlempty{color:#5d6b69;font-size:14px;padding:10px 0}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('nl-css')) return;
    var s = document.createElement('style');
    s.id = 'nl-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function barHtml() {
    if (!st.ready) return '<div class="nlbar"><span class="nlwho">حساب الطالب…</span></div>';
    if (st.user) {
      var nm = (st.profile && st.profile.name) || 'طالب';
      return '<div class="nlbar">' +
        '<span class="nlwho"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0e7f74" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg> <b>' + h(nm) + '</b></span>' +
        '<span class="nlbtns">' +
        '<button type="button" class="nlbtn" data-nl="mine">درجاتي</button>' +
        '<button type="button" class="nlbtn ghost" data-nl="logout">خروج</button>' +
        '</span></div>';
    }
    return '<div class="nlbar">' +
      '<span class="nlwho">درجاتك تتحفظ باسمك؟</span>' +
      '<span class="nlbtns"><button type="button" class="nlbtn primary" data-nl="login">سجّل اسمك</button></span></div>';
  }

  function refreshBar() {
    injectCSS();
    var page = document.querySelector('#app .page');
    if (!page) return;
    var cur = page.querySelector('.nlbar');
    var tmp = document.createElement('div');
    tmp.innerHTML = barHtml();
    var node = tmp.firstChild;
    if (cur && cur.parentNode) cur.parentNode.replaceChild(node, cur);
    else page.insertBefore(node, page.firstChild);
  }

  /* ---------- نافذة الدخول ---------- */
  function openLogin() {
    injectCSS();
    if (document.getElementById('nl-login')) return;
    var ov = document.createElement('div');
    ov.className = 'nlov';
    ov.id = 'nl-login';
    ov.innerHTML = '<div class="nlov-card" role="dialog" aria-modal="true" aria-labelledby="nl-login-t">' +
      '<h2 id="nl-login-t">حساب الطالب</h2>' +
      '<p class="nlhint">اكتب اسمك والكود السري (4 أرقام). أول مرة بتختار الكود بنفسك، وبعد كده بتدخل بنفس الاسم والكود.</p>' +
      '<label class="nlf">الاسم<input id="nl-name" type="text" autocomplete="off" maxlength="40" placeholder="مثال: مريم أحمد"></label>' +
      '<label class="nlf">الكود السري (4 أرقام)<input id="nl-code" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="••••"></label>' +
      '<p class="nlerr" id="nl-err" role="alert"></p>' +
      '<div class="nlrow"><button type="button" class="nlbtn primary" data-nl="dologin">دخول</button>' +
      '<button type="button" class="nlbtn ghost" data-nl="close">إلغاء</button></div>' +
      '<p class="nlnote">الكود بيمنع أي طالب تاني يغيّر نتيجتك — متقوليهوش لحد.</p>' +
      '</div>';
    document.body.appendChild(ov);
    var inp = document.getElementById('nl-name');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }

  function closeOverlays() {
    ['nl-login', 'nl-mine'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  function setErr(msg) {
    var e = document.getElementById('nl-err');
    if (e) e.textContent = msg || '';
  }

  function doLogin() {
    if (st.busy) return;
    var nameEl = document.getElementById('nl-name');
    var codeEl = document.getElementById('nl-code');
    var name = nameEl ? nameEl.value : '';
    var code = codeEl ? codeEl.value.replace(/\D/g, '') : '';
    setErr('');
    if (normName(name).length < 2) { setErr(errText(new Error('NAME_SHORT'))); return; }
    if (code.length !== 4) { setErr(errText(new Error('CODE_BAD'))); return; }
    st.busy = true;
    var btn = document.querySelector('#nl-login [data-nl="dologin"]');
    if (btn) { btn.disabled = true; btn.textContent = 'لحظة…'; }
    signInStudent(name, code).then(function () {
      st.busy = false;
      closeOverlays();
      render();
    }).catch(function (e) {
      st.busy = false;
      if (btn) { btn.disabled = false; btn.textContent = 'دخول'; }
      setErr(errText(e));
    });
  }

  /* ---------- درجاتي ---------- */
  function fmtDate(v) {
    if (!v) return '';
    var d = v.toDate ? v.toDate() : (v.seconds ? new Date(v.seconds * 1000) : null);
    if (!d) return '';
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + '<br><small>' + p(d.getHours()) + ':' + p(d.getMinutes()) + '</small>';
  }

  function myResults() {
    var fs = st.sdk.fs;
    var q = fs.query(fs.collection(st.db, 'results'), fs.where('uid', '==', st.user.uid));
    return fs.getDocs(q).then(function (snap) {
      var rows = [];
      snap.forEach(function (d) { var r = d.data(); r._id = d.id; rows.push(r); });
      rows.sort(function (a, b) {
        var ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
        var tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
        return tb - ta;
      });
      return rows;
    });
  }

  function openMine() {
    injectCSS();
    if (!st.user) { openLogin(); return; }
    if (document.getElementById('nl-mine')) return;
    var ov = document.createElement('div');
    ov.className = 'nlov';
    ov.id = 'nl-mine';
    ov.innerHTML = '<div class="nlov-card" role="dialog" aria-modal="true" aria-labelledby="nl-mine-t">' +
      '<h2 id="nl-mine-t">درجاتي</h2>' +
      '<p class="nlhint" id="nl-mine-sub">بنجيب درجاتك…</p>' +
      '<div id="nl-mine-body"></div>' +
      '<div class="nlrow" style="margin-top:12px"><button type="button" class="nlbtn ghost" data-nl="close">إغلاق</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    myResults().then(function (rows) {
      var sub = document.getElementById('nl-mine-sub');
      var body = document.getElementById('nl-mine-body');
      if (!body) return;
      if (!rows.length) {
        if (sub) sub.textContent = 'لسه مفيش امتحانات محفوظة. حلّ امتحان وبعد ما تخلص اضغط «احفظ درجتي».';
        return;
      }
      var best = 0, sum = 0;
      rows.forEach(function (r) { sum += r.percent || 0; if ((r.percent || 0) > best) best = r.percent; });
      var avg = Math.round(sum / rows.length);
      if (sub) sub.textContent = rows.length === 1 ? 'آخر نتيجة محفوظة' : 'آخر ' + rows.length + ' نتيجة محفوظة';
      var html = '<div class="nlchip">عدد الامتحانات: ' + rows.length + '</div>' +
        '<div class="nlchip">متوسطك: ' + avg + '%</div>' +
        '<div class="nlchip">أعلى نتيجة: ' + best + '%</div>' +
        '<table class="nlgrades"><thead><tr><th>الامتحان</th><th>الدرجة</th><th>التاريخ</th></tr></thead><tbody>';
      rows.forEach(function (r) {
        html += '<tr><td>' + h(r.exam || r.examId || '') + '</td>' +
          '<td style="white-space:nowrap"><b><bdi dir="ltr">' + h(r.score) + ' / ' + h(r.total) + '</bdi></b><br><small><bdi dir="ltr">' + h(r.percent) + '%</bdi></small></td>' +
          '<td style="white-space:nowrap">' + fmtDate(r.createdAt) + '</td></tr>';
      });
      html += '</tbody></table>';
      body.innerHTML = html;
    }).catch(function (e) {
      var sub = document.getElementById('nl-mine-sub');
      if (sub) sub.textContent = errText(e);
    });
  }

  /* ---------- حفظ نتائج الامتحانات ---------- */
  var meta = new WeakMap();

  function stateOf(key) {
    try { return typeof window.qs === 'function' ? window.qs(key) : null; } catch (e) { return null; }
  }
  function listOf(key) {
    try { return typeof window.qlist === 'function' ? (window.qlist(key) || []) : []; } catch (e) { return []; }
  }
  function m(q) {
    var v = meta.get(q);
    if (!v) { v = { t0: Date.now(), picks: {}, status: '', msg: '' }; meta.set(q, v); }
    return v;
  }
  function cid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function levelOf(key) {
    var k = String(key || '');
    if (/^p\d/i.test(k)) return 'إعدادي';
    if (/^ar5/i.test(k)) return 'خامس ابتدائي (عربي)';
    if (/^d\d/i.test(k)) return 'خامس ابتدائي';
    if (/^c\d+-\d+$/.test(k) || /^(wind|force|rubber|soil)$/.test(k)) return 'رابع ابتدائي';
    return '';
  }

  function pageInfo(key) {
    var h2 = document.querySelector('#app main .hero h2');
    var sub = document.querySelector('#app main .hero .sub');
    var exam = h2 ? h2.textContent.trim() : '';
    if (!exam && String(key) === 'quiz') exam = 'اختبار عام';
    return { exam: exam || String(key), chapter: sub ? sub.textContent.trim() : '', level: levelOf(key) };
  }

  function buildPayload(key, q, list) {
    var mm = m(q);
    var total = list.length;
    var correct = q.score || 0;
    var answers = [], wrongs = [];
    for (var i = 0; i < total; i++) {
      var it = list[i];
      var pick = mm.picks[i];
      var hasPick = typeof pick === 'number';
      var ok = !!(hasPick && it && pick === it.right);
      answers.push({ i: i, p: hasPick ? pick : -1, ok: ok });
      if (!ok) {
        wrongs.push({
          q: short(txt(it && it.q), 140),
          p: hasPick && it && it.opts && it.opts[pick] ? short(txt(it.opts[pick]), 90) : '—',
          r: short(txt(it && it.opts ? it.opts[it.right] : ''), 90)
        });
      }
    }
    var info = pageInfo(key);
    var secs = Math.max(1, Math.round((Date.now() - (mm.t0 || Date.now())) / 1000));
    if (secs > 86400) secs = 86400;
    return {
      uid: st.user.uid,
      name: (st.profile && st.profile.name) || st.name || '',
      examId: String(key).slice(0, 60),
      exam: short(info.exam, 180),
      chapter: short(info.chapter, 90),
      level: info.level,
      lang: (window.lang === 'ar' ? 'ar' : 'en'),
      score: correct,
      total: total,
      correct: correct,
      wrong: total - correct,
      percent: Math.round(correct * 100 / total),
      seconds: secs,
      a: answers.slice(0, 200),
      wt: wrongs.slice(0, 60)
    };
  }

  function clean(p) {
    var out = {};
    for (var k in p) { if (k !== 'cid') out[k] = p[k]; }
    out.createdAt = st.sdk.fs.serverTimestamp();
    return out;
  }

  function queueAdd(p) {
    try {
      var arr = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      if (!Array.isArray(arr)) arr = [];
      arr.push(p);
      if (arr.length > 60) arr = arr.slice(-60);
      localStorage.setItem(PENDING_KEY, JSON.stringify(arr));
    } catch (e) {}
  }
  function queueDrop(c) {
    try {
      var arr = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      if (!Array.isArray(arr)) return;
      arr = arr.filter(function (p) { return !p || p.cid !== c; });
      localStorage.setItem(PENDING_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  function flushQueue() {
    if (!st.user || !st.sdk) return;
    var arr;
    try { arr = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); } catch (e) { return; }
    if (!Array.isArray(arr) || !arr.length) return;
    var fs = st.sdk.fs;
    var mine = arr.filter(function (p) { return p && p.uid === st.user.uid; });
    if (!mine.length) return;
    mine.reduce(function (chain, p) {
      return chain.then(function () {
        return fs.addDoc(fs.collection(st.db, 'results'), clean(p)).then(function () {
          queueDrop(p.cid);
        }).catch(function () {});
      });
    }, Promise.resolve()).then(function () { refreshSaves(); });
  }

  /* ملف الطالب لازم يكون موجود قبل أي حفظ: قواعد الأمان بتقارن اسم النتيجة باسم الملف */
  function ensureProfileDoc() {
    if (!st.user || !st.sdk) return Promise.resolve();
    if (st.profile && st.profile.name) return Promise.resolve();
    return loadProfile().then(function () {
      if (st.profile && st.profile.name) return;
      if (!st.name) return;
      return ensureProfile(st.name, normName(st.name)).catch(function () {});
    }).catch(function () {});
  }

  function saveNow(key, q, list) {
    if (!q || !list || !list.length) return;
    var mm = m(q);
    if (mm.status === 'saving' || mm.status === 'saved' || mm.busy) return;
    if (!st.user) { mm.status = ''; refreshSaves(); return; }
    if (!st.sdk) { mm.status = 'wait'; refreshSaves(); return; }
    if (!(st.profile && st.profile.name) && !st.name) {
      /* الاسم لسه مجاش — نستنى الملف الشخصي وبعدين نحفظ */
      mm.status = 'wait';
      refreshSaves();
      loadProfile().then(function () { refreshSaves(); saveNow(key, q, list); });
      return;
    }
    var payload = buildPayload(key, q, list);
    payload.cid = cid();
    mm.status = 'saving';
    mm.msg = '';
    mm.busy = 1;
    refreshSaves();
    ensureProfileDoc().then(function () {
      return st.sdk.fs.addDoc(st.sdk.fs.collection(st.db, 'results'), clean(payload));
    }).then(function () {
      mm.busy = 0;
      mm.status = 'saved';
      refreshSaves();
    }).catch(function (e) {
      mm.busy = 0;
      var code = (e && e.code) || '';
      if (code === 'permission-denied' && (mm.tries || 0) < 3) {
        /* أول حفظ بعد التسجيل بيرفض لحد ما ملف الطالب يبقى متاح للقواعد — بنجرّب تاني */
        mm.tries = (mm.tries || 0) + 1;
        mm.status = 'wait';
        mm.msg = '';
        refreshSaves();
        setTimeout(function () {
          mm.status = '';
          ensureProfileDoc().then(function () { saveNow(key, q, list); });
        }, 1500 * mm.tries);
        return;
      }
      if (code === 'permission-denied') {
        mm.status = 'denied';
        mm.msg = errText(e);
      } else {
        queueAdd(payload);
        mm.status = 'queued';
        mm.msg = errText(e);
      }
      refreshSaves();
    });
  }

  function saveBlockHtml(key) {
    var q = stateOf(key);
    if (!q) return '';
    var list = listOf(key);
    if (!list.length || q.i < list.length) return '';
    var mm = m(q);
    var cls = 'nlsave', msg = '', small = '', btn = '';
    if (!st.user) {
      msg = 'تحب تحفظ درجة الامتحان دي في حسابك؟';
      small = 'اكتب اسمك وكود 4 أرقام، وكل امتحان هيتحفظ باسمك.';
      btn = '<button type="button" class="nlbtn primary" data-nl="login">احفظ درجتي</button>';
    } else if (mm.status === 'saving') {
      msg = '⏳ بنحفظ درجتك…';
    } else if (mm.status === 'saved') {
      cls += ' ok';
      msg = '✅ درجتك اتحفظت باسم ' + h((st.profile && st.profile.name) || '');
      small = 'تقدر تشوفها في «درجاتي» فوق.';
    } else if (mm.status === 'queued') {
      cls += ' bad';
      msg = '📶 النت قطع — الدرجة محفوظة على الجهاز';
      small = 'هتترفع لوحدها أول ما النت يرجع.';
    } else if (mm.status === 'denied') {
      cls += ' bad';
      msg = '⚠️ مش قادر أحفظ الدرجة';
      small = h(mm.msg || '') + ' — قول للميس إيمان.';
      btn = '<button type="button" class="nlbtn primary" data-nl="save">جرّب تحفظ تاني</button>';
    } else if (mm.status === 'wait') {
      msg = '⏳ بنجهز حسابك…';
    } else {
      msg = '💾 احفظ درجة الامتحان دي';
      btn = '<button type="button" class="nlbtn primary" data-nl="save">احفظ درجتي</button>';
    }
    return '<div class="' + cls + '" data-k="' + h(key) + '"><p>' + msg + '</p>' +
      (small ? '<small>' + small + '</small>' : '') + btn + '</div>';
  }

  function refreshSaves() {
    var nodes = document.querySelectorAll('.nlsave');
    Array.prototype.forEach.call(nodes, function (n) {
      var k = n.getAttribute('data-k');
      var tmp = document.createElement('div');
      tmp.innerHTML = saveBlockHtml(k);
      var fresh = tmp.firstChild;
      if (fresh && n.parentNode) n.parentNode.replaceChild(fresh, n);
      else if (!fresh && n.parentNode) n.remove();
    });
  }

  function withSaveBlock(key, out) {
    var q = stateOf(key);
    if (!q) return out;
    var list = listOf(key);
    if (!list || !list.length || q.i < list.length) return out;
    var mm = m(q);
    if (!mm.status && st.user && st.sdk) saveNow(key, q, list);
    var block = saveBlockHtml(key);
    var placed = out.replace(/(<p class="bigscore">[\s\S]*?<\/p>)/, function (m) { return m + block; });
    return placed === out ? out + block : placed;
  }

  function saveFinishedQuizzes() {
    if (!st.user || !st.sdk) return;
    var S = window.S || {};
    var qz = S.quiz || {};
    Object.keys(qz).forEach(function (k) {
      var q = qz[k];
      var list = listOf(k);
      if (q && list.length && q.i >= list.length && !m(q).status) saveNow(k, q, list);
    });
    refreshSaves();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el = t && t.closest ? t.closest('[data-nl]') : null;
    if (!el) return;
    var act = el.getAttribute('data-nl');
    if (act === 'login') { ev.preventDefault(); openLogin(); }
    else if (act === 'close') { ev.preventDefault(); closeOverlays(); }
    else if (act === 'dologin') { ev.preventDefault(); doLogin(); }
    else if (act === 'logout') {
      ev.preventDefault();
      signOutStudent().then(function () { render(); });
    } else if (act === 'mine') { ev.preventDefault(); openMine(); }
    else if (act === 'save') {
      ev.preventDefault();
      var box = el.closest('.nlsave');
      var k = box ? box.getAttribute('data-k') : '';
      if (k) saveNow(k, stateOf(k), listOf(k));
    }
  }, false);

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    var t = ev.target;
    if (t && (t.id === 'nl-name' || t.id === 'nl-code')) { ev.preventDefault(); doLogin(); }
  }, false);

  /* بنسجّل إجابة كل سؤال أول ما الطالب يختار (قبل ما الموقع يمسح الاختيار) */
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el = t && t.closest ? t.closest('[data-act="qp"]') : null;
    if (!el) return;
    var key = el.getAttribute('data-k');
    var q = stateOf(key);
    if (!q) return;
    var list = listOf(key);
    var abs = q.idx ? q.idx[q.i] : q.i;
    var it = list[abs];
    if (!it) return;
    var pick = Number(el.getAttribute('data-v'));
    if (isNaN(pick)) return;
    m(q).picks[abs] = pick;
  }, true);

  /* ---------- التشغيل ---------- */
  function init() {
    injectCSS();
    refreshBar();
    if (typeof window.render === 'function' && !window.render.__nl) {
      var prevRender = window.render;
      var wrapped = function () {
        var r = prevRender.apply(this, arguments);
        try { refreshBar(); } catch (e) {}
        return r;
      };
      wrapped.__nl = true;
      window.render = wrapped;
    }
    if (typeof window.quizHtml === 'function' && !window.quizHtml.__nl) {
      var prevQuiz = window.quizHtml;
      var wrappedQ = function (key) {
        var out = prevQuiz.apply(this, arguments);
        try { out = withSaveBlock(key, out); } catch (e) {}
        return out;
      };
      wrappedQ.__nl = true;
      window.quizHtml = wrappedQ;
    }
    /* الـSDK بيتحمّل بعد ما الصفحة تهدى - مش على أول فتحة (كان بينزّل ~٢٥٠ كيلو من جوجل كل مرة) */
    setTimeout(function () { loadSDK().catch(function () {}); }, 2500);
    window.addEventListener('online', function () { flushQueue(); saveFinishedQuizzes(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
