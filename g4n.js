(function () {
  var f = "nawwart-lamba-sci-9x4k2m", p = "https://abacus.jasoncameron.dev/", TMO = 5000;
  var m = {
    visits: ["Times the site was opened", "عدد مرات فتح الموقع"],
    visitors: ["Browsers counted once (not people)", "عدد المتصفحات (كل متصفح يتحسب مرة واحدة)"],
    lessons: ["Lessons opened", "الدروس اللي اتفتحت"],
    quizopen: ["Quizzes opened", "مرات فتح الاختبارات"],
    answers: ["Quiz questions answered", "الأسئلة اللي اتجاوبت"]
  };
  var nt = {
    en: "Each browser is counted once. A student who opens the site in another browser, in private mode, or after clearing browser data is counted again, so this number is usually bigger than the number of students.",
    ar: "كل متصفح يتحسب مرة واحدة بس. الطالب اللي يفتح من متصفح تاني، أو من وضع التصفح المتخفي، أو يمسح بيانات المتصفح، يتحسب تاني. عشان كده الرقم ده غالبًا أكبر من عدد الطلاب."
  };
  function L(t, e) { try { if (e === void 0) return localStorage.getItem(t); localStorage.setItem(t, e); return 1 } catch (u) { return null } }
  function S(t, e) { try { if (e === void 0) return sessionStorage.getItem(t); sessionStorage.setItem(t, e); return 1 } catch (u) { return null } }
  function ok(g) { try { var s = g(); s.setItem("nl-t", "1"); var v = s.getItem("nl-t") === "1"; s.removeItem("nl-t"); return v } catch (e) { return !1 } }
  var LS = ok(function () { return window.localStorage }), SS = ok(function () { return window.sessionStorage });
  var c = location.hash === "#stats";
  c && L("nl-me", "1");
  var h = L("nl-me") === "1";

  /* the counter now counts every browser, every session - the device is never switched off */
  function o(t) { try { fetch(p + "hit/" + f + "/" + t, { keepalive: !0 }).catch(function () { }) } catch (e) { } }
  if (SS && !S("nl-s")) { S("nl-s", "1"); o("visits") }
  if (LS && !L("nl-v")) { L("nl-v", "1"); o("visitors") }
  document.addEventListener("click", function (t) {
    var e = t.target.closest && t.target.closest("[data-act]");
    if (e) {
      var u = e.getAttribute("data-act") || "";
      /^go:[cf]\d+-\d+$/.test(u) ? o("lessons") : u === "tab:quiz" ? o("quizopen") : e.classList.contains("qopt") && !e.disabled && o("answers")
    }
  }, !0);

  /* last numbers this browser saw */
  var CK = "nl-st-c";
  function cacheGet() { try { var o2 = JSON.parse(L(CK) || "{}"); return o2 && typeof o2 === "object" ? o2 : {} } catch (e) { return {} } }
  function cacheSet(o2) { try { L(CK, JSON.stringify(o2)) } catch (e) { } }

  /* wait up to TMO for the number; a late answer still fills the row in */
  function get(k, cb) {
    var done = !1, tm = null;
    function fin(v, fail) { if (done) return; done = !0; if (tm) clearTimeout(tm); cb(v, fail) }
    tm = setTimeout(function () { fin(null, !0) }, TMO);
    try {
      fetch(p + "get/" + f + "/" + k).then(function (r) {
        if (!r.ok) throw 0; return r.json()
      }).then(function (j) {
        var v = j && typeof j.value === "number" ? j.value : null;
        if (done) { if (v !== null) cb(v, !1) } else fin(v, !1)
      }).catch(function () { fin(null, !0) });
    } catch (e) { fin(null, !0) }
  }

  function d() {
    var old = document.getElementById("nl-st");
    if (old) old.remove();
    var e = document.documentElement.lang === "ar";
    var u = document.createElement("div");
    u.id = "nl-st";
    u.style.cssText = "position:fixed;inset:0;z-index:99;background:#fff;overflow:auto;padding:20px;font:18px/1.7 Arial,sans-serif;direction:" + (e ? "rtl" : "ltr");
    u.innerHTML = '<h2 style="color:#0f8c80">' + (e ? "إحصائيات الموقع" : "Site statistics") + '</h2>' +
      '<div id="nls"></div>' +
      '<p id="nlst" style="font-size:13px;color:#666;margin:6px 0 10px"></p>' +
      '<p id="nln" style="font-size:15px;line-height:1.55;color:#555;background:#fff8e6;border-radius:14px;padding:10px 14px;margin:10px 0"></p>' +
      '<p style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 0">' +
      '<button type="button" id="nlr" style="min-height:46px;padding:0 22px;border-radius:23px;border:2px solid #19b5a5;background:#19b5a5;color:#fff;font:inherit;font-weight:700">' + (e ? "تحديث" : "Refresh") + '</button>' +
      '<button type="button" id="nlx" style="min-height:46px;padding:0 22px;border-radius:23px;border:2px solid #19b5a5;background:#fff;color:#0f8c80;font:inherit;font-weight:700">' + (e ? "ارجعي للموقع" : "Back to the site") + '</button>' +
      '</p>';
    document.body.appendChild(u);
    u.querySelector("#nln").textContent = nt[e ? "ar" : "en"];
    u.querySelector("#nlx").onclick = function () { u.remove(); try { history.replaceState({ v: view }, "", location.pathname) } catch (t) { } };

    var y = u.querySelector("#nls");
    var cache = cacheGet();
    Object.keys(m).forEach(function (i) {
      var l = document.createElement("p");
      l.style.cssText = "background:#e8f9f6;border-radius:16px;padding:10px 16px;margin:8px 0";
      var v0 = cache[i] && typeof cache[i].v === "number" ? cache[i].v : "…";
      l.innerHTML = m[i][e ? 1 : 0] + ': <b style="font-size:28px;color:#0f8c80" id="n-' + i + '">' + v0 + "</b>";
      y.appendChild(l);
    });

    var st = u.querySelector("#nlst");
    function stamp() {
      var cc = cacheGet(), t = 0;
      Object.keys(cc).forEach(function (k) { if (cc[k] && cc[k].t > t) t = cc[k].t });
      if (!t) { st.textContent = ""; return }
      var dd = new Date(t), hh = dd.getHours(), mm = dd.getMinutes();
      st.textContent = (e ? "آخر تحديث: " : "Last updated: ") + (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
    }

    function row(k, v, fail) {
      var b = document.getElementById("n-" + k);
      if (!b) return;
      if (v !== null) { b.textContent = v; return }
      var cc = cacheGet();
      b.textContent = cc[k] && typeof cc[k].v === "number" ? cc[k].v : "—";
    }

    function load() {
      var pend = Object.keys(m).length;
      var r = u.querySelector("#nlr");
      if (r) { r.disabled = !0; r.style.opacity = ".6" }
      function tick() {
        if (--pend > 0) return;
        stamp();
        var r2 = u.querySelector("#nlr");
        if (r2) { r2.disabled = !1; r2.style.opacity = "1" }
      }
      Object.keys(m).forEach(function (k) {
        get(k, function (v, fail) {
          if (v !== null) { var cc = cacheGet(); cc[k] = { v: v, t: Date.now() }; cacheSet(cc) }
          row(k, v, fail);
          tick();
        });
      });
    }

    stamp();
    load();
    u.querySelector("#nlr").onclick = load;
  }

  var n;
  function place() { n && (n.style.bottom = document.querySelector(".pwa-install") ? "76px" : "14px") }
  function b() {
    if (n || L("nl-me") !== "1") return;
    n = document.createElement("button");
    n.type = "button"; n.id = "nl-sb";
    n.style.cssText = "position:fixed;bottom:14px;left:14px;z-index:50;background:#0f8c80;color:#fff;border:0;border-radius:20px;padding:8px 14px;font:700 14px Arial,sans-serif;opacity:.92;box-shadow:0 2px 8px rgba(0,0,0,.25)";
    n.textContent = "الإحصائيات / Stats";
    n.onclick = d;
    document.body.appendChild(n);
    place();
    try { new MutationObserver(place).observe(document.body, { childList: !0 }) } catch (e) { }
  }

  var s = 0, g = 0;
  document.addEventListener("click", function (t) {
    if (t.target.closest && t.target.closest(".brand")) {
      var e = Date.now();
      s = e - g < 1500 ? s + 1 : 1; g = e;
      if (s >= 5) { s = 0; L("nl-me", "1"); h = !0; b(); d() }
    }
  }, !0);

  try {
    var x = render;
    history.replaceState({ v: view }, "");
    render = function () { x(); try { (!history.state || history.state.v !== view) && history.pushState({ v: view }, "") } catch (t) { } };
    window.addEventListener("popstate", function (t) { view = t.state && t.state.v || "home", x(), window.scrollTo(0, 0) });
  } catch (t) { }
  b();
  c && d();
})();
