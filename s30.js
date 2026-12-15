/* share button - shares the app link (Web Share API on phones, copy link elsewhere) */
(function () {
  var LINK = 'https://nawwartellamba-max.github.io/Nawwart-Ellamba/';
  var st = document.createElement('style');
  st.textContent =
    '.shbtn{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px 0 14px;border-radius:24px;' +
    'border:2px solid #f08a24;background:#fff;color:#c46a10;font:inherit;font-weight:700;cursor:pointer;' +
    'margin-inline-start:auto;line-height:1}' +
    '.shbtn:active{transform:translateY(1px)}' +
    '.shbtn svg{flex:none;width:20px;height:20px}' +
    '.shtoast{position:fixed;inset-inline:0;bottom:96px;margin:auto;width:max-content;max-width:88vw;z-index:60;' +
    'padding:10px 18px;border-radius:22px;background:#251f21;color:#fff;font:inherit;font-weight:700;' +
    'box-shadow:0 6px 20px rgba(0,0,0,.28);opacity:0;transform:translateY(8px);transition:opacity .2s,transform .2s}' +
    '.shtoast.on{opacity:1;transform:none}';
  document.head.appendChild(st);

  function isAr() {
    try { return typeof lang !== 'undefined' && lang === 'ar'; } catch (e) { return false; }
  }
  function txt(en, ar) { return isAr() ? ar : en; }

  var toastTimer = null;
  function toast(msg) {
    var t = document.querySelector('.shtoast');
    if (!t) { t = document.createElement('div'); t.className = 'shtoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg;
    void t.offsetWidth;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  function copyLink() {
    var done = function () { toast(txt('Link copied', '\u0627\u062a\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643 \u2713')); };
    var fail = function () { window.prompt(txt('Copy this link', '\u0627\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643'), LINK); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(LINK).then(done).catch(function () {
        try {
          var ta = document.createElement('textarea');
          ta.value = LINK; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px';
          document.body.appendChild(ta); ta.select();
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          ok ? done() : fail();
        } catch (e) { fail(); }
      });
    } else {
      try {
        var ta2 = document.createElement('textarea');
        ta2.value = LINK; ta2.setAttribute('readonly', ''); ta2.style.cssText = 'position:fixed;top:-1000px';
        document.body.appendChild(ta2); ta2.select();
        var ok2 = document.execCommand('copy');
        document.body.removeChild(ta2);
        ok2 ? done() : fail();
      } catch (e2) { fail(); }
    }
  }

  function share() {
    var data = {
      title: txt('Nawwart El-Lamba', '\u0646\u0648\u0651\u0631\u062a \u0627\u0644\u0644\u0645\u0628\u0629'),
      text: txt('Interactive science lessons for primary and preparatory grades.', '\u062f\u0631\u0648\u0633 \u0639\u0644\u0648\u0645 \u062a\u0641\u0627\u0639\u0644\u064a\u0629 \u0644\u0644\u0645\u0631\u062d\u0644\u0629 \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a\u0629 \u0648\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u064a\u0629.'),
      url: LINK
    };
    if (navigator.share) {
      navigator.share(data).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyLink();
      });
    } else {
      copyLink();
    }
  }

  function icon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/>' +
      '<circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  }

  function inject() {
    var row = document.querySelector('.lang');
    if (!row) return;
    var old = row.querySelector('.shbtn');
    if (old) old.remove();
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'shbtn';
    b.setAttribute('aria-label', txt('Share the app link', '\u0634\u0627\u0631\u0643 \u0644\u064a\u0646\u0643 \u0627\u0644\u062a\u0637\u0628\u064a\u0642'));
    b.innerHTML = icon() + '<span>' + txt('Share', '\u0634\u0627\u0631\u0643') + '</span>';
    b.addEventListener('click', share);
    row.appendChild(b);
  }

  if (typeof render === 'function') {
    var orig = render;
    render = function () { orig.apply(this, arguments); inject(); };
  }
  inject();
})();
