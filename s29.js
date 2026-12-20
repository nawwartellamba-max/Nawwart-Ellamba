(function () {
  var DL = [];
  var st = document.createElement('style');
  st.textContent = '.dlbox{margin:12px 0;display:flex;flex-direction:column;gap:8px}.dlbtn{display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 16px;border-radius:26px;background:#14b3a2;color:#fff;font-weight:800;text-decoration:none;box-shadow:0 4px 0 #0e8a7d;line-height:1.4}.dlbtn:active{transform:translateY(2px)}.dlbtn svg{flex:none;width:26px;height:26px}';
  document.head.appendChild(st);
  function clean(f) { f = String(f || '').replace(/^\/+/, ''); return /%/.test(f) ? f : encodeURI(f); }
  function inject() {
    var old = document.querySelector('.dlbox'); if (old) old.remove();
    if (!/^c\d+-\d+$/.test(view)) return;
    var items = DL.filter(function (x) { return x && x.lesson === view && x.file; });
    var tabs = document.querySelector('main .tabs');
    if (!items.length || !tabs) return;
    var box = document.createElement('div'); box.className = 'dlbox';
    items.forEach(function (x) {
      var a = document.createElement('a'); a.className = 'dlbtn'; a.href = clean(x.file); a.setAttribute('download', '');
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>';
      var s = document.createElement('span'); s.textContent = (lang === 'ar' ? 'تحميل' : 'Download') + (x.title ? ': ' + x.title : ''); a.appendChild(s); box.appendChild(a);
    });
    tabs.insertAdjacentElement('afterend', box);
  }
  var orig = render;
  render = function () { orig.apply(this, arguments); inject(); };
  try {
    fetch('downloads.json?v=' + Date.now()).then(function (r) { return r.ok ? r.json() : []; }).then(function (j) { if (Array.isArray(j)) { DL = j; inject(); } }).catch(function () {});
  } catch (e) {}
  inject();
})();
(function () {
  var ev = null, box = null, sheet = null;
  function ar() { try { return window.lang === 'ar'; } catch (e) { return true } }
  function T(a, e) { return ar() ? a : e; }
  function standalone() {
    try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; } catch (e) { return false }
  }
  function dismissed() { try { return sessionStorage.getItem('nl-inst-x') === '1'; } catch (e) { return false } }
  function hide() { if (box) { box.remove(); box = null; } document.body.style.paddingBottom = ''; }
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isAndroid() { return /Android/i.test(navigator.userAgent); }
  function steps() {
    if (isIOS()) return [
      T('اضغطي زر المشاركة (المربع اللي فيه سهم) تحت في سفاري.', 'Tap the Share button at the bottom of Safari.'),
      T('اختاري «إضافة إلى الشاشة الرئيسية».', 'Choose "Add to Home Screen".'),
      T('اضغطي «إضافة» — هتلاقي أيقونة نورت اللمبة على شاشتك.', 'Tap "Add" and the app icon appears on your home screen.')
    ];
    if (isAndroid()) return [
      T('اضغطي الثلاث نقط (⋮) في أعلى كروم.', 'Tap the three dots at the top of Chrome.'),
      T('اختاري «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Choose "Install app" or "Add to Home screen".'),
      T('لو مش لاقية الاختيار ده، يبقى التطبيق متثبت عندك خلاص — افتحيه من الشاشة الرئيسية.', 'If you do not see it, the app is probably already installed - open it from your home screen.')
    ];
    if (/Safari/.test(navigator.userAgent) && !/Chrome|CriOS|Edg|OPR|Android/.test(navigator.userAgent)) return [
      T('في سفاري: من قائمة «ملف» اختاري «إضافة إلى Dock».', 'In Safari: choose File, then Add to Dock.'),
      T('أو افتحي الموقع في كروم أو إيدج عشان تقدري تثبتيه كتطبيق.', 'Or open the site in Chrome or Edge to install it as an app.')
    ];
    return [
      T('في كروم أو إيدج: اضغطي أيقونة التثبيت في شريط العنوان (مربع فيه سهم لتحت).', 'In Chrome or Edge: click the install icon in the address bar.'),
      T('أو من قائمة المتصفح (⋮) اختاري «تثبيت».', 'Or open the browser menu and choose "Install".')
    ];
  }
  function openSheet() {
    if (sheet) return;
    var list = steps().map(function (x, i) {
      return '<li style="margin:8px 0">' + x + '</li>';
    }).join('');
    sheet = document.createElement('div');
    sheet.setAttribute('data-inst', 'sheet');
    sheet.style.cssText = 'position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:18px';
    sheet.innerHTML = '<div style="background:#fff;border-radius:22px;padding:18px 18px 20px;max-width:420px;width:100%;box-shadow:0 10px 30px rgba(0,0,0,.25);direction:' + (ar() ? 'rtl' : 'ltr') + '">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px">' +
      '<b style="font-size:19px;color:#0f8c80">' + T('ثبّتي الموقع كتطبيق', 'Install the app') + '</b>' +
      '<button type="button" data-inst="close" aria-label="' + T('إغلاق', 'Close') + '" style="border:0;background:#eef7f6;color:#0f8c80;font:inherit;font-weight:800;border-radius:20px;min-width:42px;min-height:42px;cursor:pointer">✕</button>' +
      '</div>' +
      '<ol style="margin:0;padding-inline-start:22px;font-size:16px;line-height:1.6;color:#251f21">' + list + '</ol>' +
      '<p style="margin:14px 0 0;font-size:14px;color:#666">' + T('التطبيق مجاني، من غير إعلانات، ومساحته صغيرة.', 'The app is free, has no ads and takes very little space.') + '</p>' +
      '</div>';
    sheet.addEventListener('click', function (e) {
      var t = e.target;
      if (t === sheet || (t.closest && t.closest('[data-inst="close"]'))) closeSheet();
    });
    document.body.appendChild(sheet);
  }
  function show() {
    if (standalone() || dismissed() || box) return;
    box = document.createElement('div');
    box.className = 'pwa-install';
    box.style.cssText = 'position:fixed;inset-inline:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;gap:8px;min-height:52px;border-radius:26px;background:#f08a24;color:#fff;font-weight:800;font-size:17px;box-shadow:0 4px 0 #c46a10,0 6px 18px rgba(0,0,0,.25);padding-inline-start:18px';
    var main = document.createElement('button');
    main.type = 'button';
    main.setAttribute('data-inst', 'main');
    main.style.cssText = 'flex:1;min-height:52px;border:0;background:transparent;color:#fff;font:inherit;font-weight:800;font-size:17px;text-align:start;cursor:pointer';
    main.textContent = T('ثبّتي كتطبيق • Install app', 'Install app');
    main.addEventListener('click', function () {
      if (ev) { var p = ev; ev = null; try { p.prompt(); } catch (e) { } return; }
      openSheet();
    });
    var x = document.createElement('button');
    x.type = 'button';
    x.setAttribute('data-inst', 'x');
    x.setAttribute('aria-label', T('إخفاء', 'Hide'));
    x.style.cssText = 'border:0;background:transparent;color:#fff;font:inherit;font-weight:800;font-size:20px;min-width:48px;min-height:52px;cursor:pointer;opacity:.9';
    x.textContent = '✕';
    x.addEventListener('click', function () {
      try { sessionStorage.setItem('nl-inst-x', '1'); } catch (e) { }
      hide();
    });
    box.appendChild(main); box.appendChild(x);
    document.body.appendChild(box);
    document.body.style.paddingBottom = '84px';
    var gone = false;
    function autoHide() { if (!gone) { gone = true; hide(); } }
    var y0 = window.pageYOffset || 0;
    window.addEventListener('scroll', function () {
      if (Math.abs((window.pageYOffset || 0) - y0) > 120) autoHide();
    }, { passive: true });
    setTimeout(autoHide, 10000);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; show(); });
  window.addEventListener('appinstalled', function () { ev = null; hide(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
