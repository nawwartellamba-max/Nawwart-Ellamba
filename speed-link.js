/* تحدي السرعة — كارت الوصلة في الصفحة الرئيسية.
   ملف مستقل: بيضيف كارت «تحدي السرعة» فوق اختيار المرحلة،
   من غير أي تعديل في كود التطبيق نفسه. */
(function () {
  "use strict";

  var CSS =
    ".spdbanner{display:flex;align-items:center;gap:14px;margin:6px 0 14px;padding:14px 16px;border-radius:22px;" +
    "background:linear-gradient(135deg,#f08a24,#ffb400 70%,#ffc83d);color:#fff;text-decoration:none;" +
    "box-shadow:0 6px 0 #c46a10;position:relative;overflow:hidden}" +
    ".spdbanner:active{transform:translateY(3px);box-shadow:0 3px 0 #c46a10}" +
    ".spdbanner .spdbolt{flex:none;display:flex;align-items:center;justify-content:center;width:58px;height:58px;" +
    "border-radius:18px;background:#ffffff2e}" +
    ".spdbanner .spdbolt svg{width:34px;height:34px;display:block}" +
    ".spdbanner .spdwords{display:block;min-width:0;flex:1;text-align:start}" +
    ".spdbanner strong{display:block;font-size:22px;line-height:1.25;font-weight:900;text-shadow:0 2px 0 rgba(0,0,0,.14)}" +
    ".spdbanner em{display:block;font-style:normal;font-size:13px;font-weight:700;opacity:.95;margin-top:2px}" +
    ".spdbanner .spdchev{flex:none;font-style:normal;font-size:30px;font-weight:900;opacity:.9;line-height:1;transform:scaleX(-1)}" +
    "[dir=ltr] .spdbanner .spdchev{transform:none}" +
    "@media(min-width:768px){.spdbanner strong{font-size:26px}}";

  var st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  var BOLT =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.6 1.8 4 14.2h5.6L8.4 22.2 20 9.4h-6.2z" fill="#ffc83d" stroke="#251f21" stroke-width="1.7" stroke-linejoin="round"/></svg>';

  function html() {
    var ar = (document.documentElement.lang || "ar") !== "en";
    var title = ar ? "تحدي السرعة" : "Speed Challenge";
    var sub = ar ? "رابعة ابتدائي • عربي وإنجليزي" : "Grade 4 • Arabic & English";
    return (
      '<a class="spdbanner" href="speed.html" aria-label="' + title + '">' +
      '<b class="spdbolt">' + BOLT + "</b>" +
      '<span class="spdwords"><strong>' + title + "</strong><em>" + sub + "</em></span>" +
      '<i class="spdchev">\u203A</i></a>'
    );
  }

  function ensure() {
    var app = document.getElementById("app");
    if (!app) return;
    /* الصفحة الرئيسية بس: اللي فيها اختيار المرحلة */
    var primary = app.querySelector('[data-act="go:primary"]');
    if (!primary) {
      var old = app.querySelector(".spdbanner");
      if (old) old.remove();
      return;
    }
    var grid = primary.closest(".grid");
    if (!grid) return;
    var h2 = grid.previousElementSibling;
    var anchor = h2 && h2.tagName === "H2" ? h2 : grid;
    var existing = app.querySelector(".spdbanner");
    if (existing) {
      if (existing.nextElementSibling !== anchor) anchor.parentNode.insertBefore(existing, anchor);
      return;
    }
    anchor.insertAdjacentHTML("beforebegin", html());
  }

  function boot() {
    var app = document.getElementById("app");
    if (!app) return;
    ensure();
    if (window.MutationObserver) {
      new MutationObserver(ensure).observe(app, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
