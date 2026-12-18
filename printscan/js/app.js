/* app.js — UI for the paper-scan PWA */
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  var state = { pages: [], mode: 'auto', seq: 0, editing: null };
  var pending = {};
  var queue = [];
  var running = false;

  var worker = new Worker('js/worker.js');
  worker.onmessage = function (e) {
    var m = e.data;
    var p = pending[m.id];
    if (!p) return;
    delete pending[m.id];
    if (m.type === 'error') p.reject(new Error(m.message));
    else p.resolve(m);
  };
  worker.onerror = function (ev) {
    Object.keys(pending).forEach(function (k) {
      pending[k].reject(new Error(ev.message || 'worker error'));
      delete pending[k];
    });
  };

  /* ---------------- helpers ---------------- */

  function showBusy(t) { $('#busyText').textContent = t || 'بيظبط…'; $('#busy').hidden = false; }
  function hideBusy() { $('#busy').hidden = true; }

  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, ms || 2200);
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function stamp() {
    var d = new Date();
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  /* ---------------- processing ---------------- */

  function processFile(file) {
    return createImageBitmap(file, { imageOrientation: 'from-image' })
      .catch(function () { return createImageBitmap(file); })
      .then(function (bmp) {
        var id = ++state.seq;
        return new Promise(function (resolve, reject) {
          pending[id] = { resolve: resolve, reject: reject };
          worker.postMessage({ type: 'process', id: id, bitmap: bmp, mode: state.mode }, [bmp]);
        });
      })
      .then(function (res) {
        var lowConf = [];
        res.pages.forEach(function (p, i) {
          var c = document.createElement('canvas');
          c.width = p.w; c.height = p.h;
          var cx = c.getContext('2d');
          cx.putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
          var q = res.stats.quads ? res.stats.quads[i] : null;
          var page = {
            id: 'p' + (++state.seq),
            canvas: c, w: p.w, h: p.h,
            mode: res.mode, ms: res.stats.total, stats: res.stats,
            upscaled: p.upscaled || 1, undo: [],
            file: file, quad: q ? q.map(function (pt) { return [pt[0], pt[1]]; }) : null,
            srcW: res.stats.srcW, srcH: res.stats.srcH,
            conf: res.stats.confidence
          };
          state.pages.push(page);
          if (page.quad && (page.conf < 0.5)) lowConf.push(page);
        });
        renderGrid();
        if (res.mode === 'book' && res.pages.length === 1) toast('لقيت صفحة واحدة بس في الصورة دي');
        if (lowConf.length && !adj.page) openAdjust(lowConf[0], true);
      });
  }

  function pump() {
    if (running || !queue.length) return;
    running = true;
    var first = queue.length;
    var i = 0;
    function step() {
      if (!queue.length) {
        running = false;
        hideBusy();
        return;
      }
      var f = queue.shift();
      i++;
      showBusy(first > 1 ? ('بيظبط ' + i + ' من ' + first + '…') : 'بيظبط الصورة…');
      processFile(f).catch(function (err) {
        console.error(err);
        toast('مش عرفت أقرا الصورة دي');
      }).then(step);
    }
    step();
  }

  function addFiles(files) {
    if (!files || !files.length) return;
    for (var i = 0; i < files.length; i++) {
      if (files[i].type && files[i].type.indexOf('image/') !== 0) continue;
      queue.push(files[i]);
    }
    pump();
  }

  /* ---------------- grid ---------------- */

  function renderGrid() {
    var grid = $('#grid');
    grid.innerHTML = '';
    state.pages.forEach(function (page, idx) {
      var card = document.createElement('div');
      card.className = 'card';
      card.dataset.id = page.id;

      var th = document.createElement('canvas');
      var scale = Math.min(1, 520 / Math.max(page.w, page.h));
      th.width = Math.round(page.w * scale);
      th.height = Math.round(page.h * scale);
      var tctx = th.getContext('2d');
      tctx.imageSmoothingQuality = 'high';
      tctx.drawImage(page.canvas, 0, 0, th.width, th.height);
      card.appendChild(th);

      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = idx + 1;
      card.appendChild(badge);

      var time = document.createElement('span');
      time.className = 'time';
      time.textContent = (page.ms / 1000).toFixed(1) + ' ث';
      card.appendChild(time);

      if (page.mode === 'book') {
        var mb = document.createElement('span');
        mb.className = 'mode';
        mb.textContent = 'كتاب';
        card.appendChild(mb);
      }

      var acts = document.createElement('div');
      acts.className = 'acts';

      var dl = document.createElement('button');
      dl.setAttribute('aria-label', 'تنزيل الصورة');
      dl.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10"/><path d="M8 11l4 4 4-4"/><path d="M5 19h14"/></svg>';
      dl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        page.canvas.toBlob(function (b) { downloadBlob(b, 'scan-' + stamp() + '-' + (idx + 1) + '.jpg'); }, 'image/jpeg', 0.92);
      });

      var del = document.createElement('button');
      del.setAttribute('aria-label', 'مسح');
      del.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      del.addEventListener('click', function (ev) {
        ev.stopPropagation();
        state.pages = state.pages.filter(function (x) { return x.id !== page.id; });
        renderGrid();
      });

      var adjBtn = document.createElement('button');
      adjBtn.setAttribute('aria-label', 'تعديل الأركان');
      adjBtn.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V4h4"/><path d="M16 4h4v4"/><path d="M20 16v4h-4"/><path d="M8 20H4v-4"/></svg>';
      adjBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openAdjust(page, false);
      });

      acts.appendChild(adjBtn);
      acts.appendChild(dl);
      acts.appendChild(del);
      card.appendChild(acts);

      card.addEventListener('click', function () { openEditor(page); });
      grid.appendChild(card);
    });

    $('#emptyState').hidden = state.pages.length > 0;
    $('#clearAll').hidden = state.pages.length === 0;
    $('#pdfBar').hidden = state.pages.length === 0;
    $('#pdfLabel').textContent = 'تصدير PDF' + (state.pages.length ? ' · ' + state.pages.length + ' صفحة' : '');
  }

  /* ---------------- corner adjuster ---------------- */

  var adj = { page: null, quad: null, W: 0, H: 0, drag: -1, scale: 1, busy: false };

  function fitAdjust() {
    if (!adj.page) return;
    var wrap = $('#adjWrap');
    var availW = wrap.clientWidth - 24;
    var availH = wrap.clientHeight - 16;
    var s = Math.min(availW / adj.W, availH / adj.H);
    var stage = $('#adjStage');
    stage.style.width = Math.max(40, Math.round(adj.W * s)) + 'px';
    stage.style.height = Math.max(40, Math.round(adj.H * s)) + 'px';
  }

  function drawAdjust() {
    var cv = $('#adjCanvas');
    var ctx = cv.getContext('2d');
    ctx.drawImage(adj.img, 0, 0, adj.W, adj.H);
    var q = adj.quad;
    if (!q) return;
    var lw = Math.max(2, adj.W / 320);
    // dim outside the quad
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, adj.W, adj.H);
    ctx.moveTo(q[0][0], q[0][1]);
    for (var i = 1; i < 4; i++) ctx.lineTo(q[i][0], q[i][1]);
    ctx.closePath();
    ctx.fillStyle = 'rgba(8,10,14,.55)';
    ctx.fill('evenodd');
    ctx.restore();
    // outline
    ctx.beginPath();
    ctx.moveTo(q[0][0], q[0][1]);
    for (var j = 1; j < 4; j++) ctx.lineTo(q[j][0], q[j][1]);
    ctx.closePath();
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#39d98a';
    ctx.stroke();
    // handles
    var r = Math.max(14, adj.W / 26);
    for (var k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.arc(q[k][0], q[k][1], r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(57,217,138,.28)';
      ctx.fill();
      ctx.lineWidth = lw * 1.2;
      ctx.strokeStyle = '#39d98a';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(q[k][0], q[k][1], r * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }
  }

  function openAdjust(page, auto) {
    if (!page || !page.file) return;
    adj.page = page;
    adj.auto = !!auto;
    $('#adjTitle').textContent = auto ? 'الأركان تقريبية — ظبطيها' : 'اسحبي الأركان';
    $('#adjust').hidden = false;
    createImageBitmap(page.file, { imageOrientation: 'from-image' })
      .catch(function () { return createImageBitmap(page.file); })
      .then(function (bmp) {
        var k = Math.min(1, 3800 / Math.max(bmp.width, bmp.height));
        adj.W = Math.round(bmp.width * k);
        adj.H = Math.round(bmp.height * k);
        adj.img = bmp;
        var cv = $('#adjCanvas');
        cv.width = adj.W; cv.height = adj.H;
        adj.quad = page.quad
          ? page.quad.map(function (p) { return [p[0], p[1]]; })
          : [[adj.W * 0.06, adj.H * 0.06], [adj.W * 0.94, adj.H * 0.06], [adj.W * 0.94, adj.H * 0.94], [adj.W * 0.06, adj.H * 0.94]];
        fitAdjust();
        drawAdjust();
      });
  }

  function adjPoint(ev) {
    var cv = $('#adjCanvas');
    var r = cv.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (adj.W / r.width),
      y: (ev.clientY - r.top) * (adj.H / r.height)
    };
  }

  function adjHit(p) {
    var best = -1, bd = Infinity;
    var tol = adj.W / 14;
    for (var i = 0; i < 4; i++) {
      var dx = adj.quad[i][0] - p.x, dy = adj.quad[i][1] - p.y;
      var d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = i; }
    }
    return bd <= tol ? best : -1;
  }

  function closeAdjust() {
    $('#adjust').hidden = true;
    adj.page = null;
    adj.img = null;
    adj.quad = null;
    adj.drag = -1;
  }

  function applyAdjust() {
    var page = adj.page;
    if (!page || !adj.quad || adj.busy) return;
    adj.busy = true;
    showBusy('بيصحّح من الأركان…');
    var quad = adj.quad.map(function (p) { return [p[0], p[1]]; });
    createImageBitmap(page.file, { imageOrientation: 'from-image' })
      .catch(function () { return createImageBitmap(page.file); })
      .then(function (bmp) {
        var id = ++state.seq;
        return new Promise(function (resolve, reject) {
          pending[id] = { resolve: resolve, reject: reject };
          worker.postMessage({ type: 'warp', id: id, bitmap: bmp, mode: page.mode, quad: quad }, [bmp]);
        });
      })
      .then(function (res) {
        var p = res.pages[0];
        var c = document.createElement('canvas');
        c.width = p.w; c.height = p.h;
        c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
        page.canvas = c; page.w = p.w; page.h = p.h;
        page.quad = quad;
        page.ms = res.stats.total;
        page.stats = res.stats;
        page.undo = [];
        page.conf = 1;
        adj.busy = false;
        hideBusy();
        closeAdjust();
        renderGrid();
        toast('اتظبطت في ' + (res.stats.total / 1000).toFixed(1) + ' ث');
      })
      .catch(function (err) {
        console.error(err);
        adj.busy = false;
        hideBusy();
        toast('مش عرفت أظبط الأركان');
      });
  }

  function initAdjust() {
    var cv = $('#adjCanvas');
    cv.addEventListener('pointerdown', function (ev) {
      if (!adj.quad) return;
      var p = adjPoint(ev);
      var i = adjHit(p);
      if (i < 0) return;
      adj.drag = i;
      cv.setPointerCapture(ev.pointerId);
      ev.preventDefault();
    });
    cv.addEventListener('pointermove', function (ev) {
      if (adj.drag < 0) return;
      var p = adjPoint(ev);
      p.x = Math.max(0, Math.min(adj.W, p.x));
      p.y = Math.max(0, Math.min(adj.H, p.y));
      adj.quad[adj.drag] = [p.x, p.y];
      drawAdjust();
      ev.preventDefault();
    });
    function up(ev) {
      if (adj.drag >= 0) { adj.drag = -1; if (ev) ev.preventDefault(); }
    }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    $('#adjCancel').addEventListener('click', closeAdjust);
    $('#adjDone').addEventListener('click', applyAdjust);
    window.addEventListener('resize', function () { if (adj.page) { fitAdjust(); } });
  }

  /* ---------------- editor ---------------- */

  var ed = {
    page: null, drawing: false, last: null, brushCss: 46, dirty: false
  };

  function fitEditor() {
    var page = ed.page;
    if (!page) return;
    var wrap = $('#edWrap');
    var availW = wrap.clientWidth - 24;
    var availH = wrap.clientHeight - 16;
    var s = Math.min(availW / page.w, availH / page.h);
    var dw = Math.max(40, Math.round(page.w * s));
    var dh = Math.max(40, Math.round(page.h * s));
    var stage = $('#edStage');
    stage.style.width = dw + 'px';
    stage.style.height = dh + 'px';
  }

  function openEditor(page) {
    ed.page = page;
    var cv = $('#edCanvas'), mk = $('#edMask');
    cv.width = page.w; cv.height = page.h;
    mk.width = page.w; mk.height = page.h;
    cv.getContext('2d').drawImage(page.canvas, 0, 0);
    mk.getContext('2d').clearRect(0, 0, page.w, page.h);
    ed.undoStack = page.undo;
    $('#edUndo').disabled = page.undo.length === 0;
    $('#editor').hidden = false;
    requestAnimationFrame(fitEditor);
  }

  function closeEditor() {
    if (!ed.page) return;
    $('#editor').hidden = true;
    ed.page = null;
    renderGrid();
  }

  function pagePoint(ev) {
    var mk = $('#edMask');
    var r = mk.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (ed.page.w / r.width),
      y: (ev.clientY - r.top) * (ed.page.h / r.height)
    };
  }

  function brushPagePx() {
    var mk = $('#edMask');
    var r = mk.getBoundingClientRect();
    return Math.max(6, ed.brushCss * (ed.page.w / r.width));
  }

  function beginStroke(ev) {
    if (!ed.page) return;
    ed.drawing = true;
    ed.dirty = false;
    ed.last = pagePoint(ev);
    var ctx = $('#edMask').getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#fff';
    ctx.fillStyle = '#fff';
    var b = brushPagePx();
    ctx.beginPath();
    ctx.arc(ed.last.x, ed.last.y, b / 2, 0, Math.PI * 2);
    ctx.fill();
    ed.dirty = true;
    ev.preventDefault();
  }

  function moveStroke(ev) {
    if (!ed.drawing || !ed.page) return;
    var p = pagePoint(ev);
    var ctx = $('#edMask').getContext('2d');
    ctx.lineWidth = brushPagePx();
    ctx.beginPath();
    ctx.moveTo(ed.last.x, ed.last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ed.last = p;
    ed.dirty = true;
    ev.preventDefault();
  }

  function endStroke(ev) {
    if (!ed.drawing || !ed.page) return;
    ed.drawing = false;
    if (!ed.dirty) return;
    var page = ed.page;
    var b = brushPagePx();

    // region touched by the stroke
    var mk = $('#edMask');
    var mctx = mk.getContext('2d', { willReadFrequently: true });
    var full = mctx.getImageData(0, 0, page.w, page.h);
    var md = full.data;
    var minx = page.w, miny = page.h, maxx = 0, maxy = 0, any = false;
    for (var y = 0; y < page.h; y++) {
      var row = y * page.w * 4;
      for (var x = 0; x < page.w; x++) {
        if (md[row + x * 4 + 3] > 40) {
          any = true;
          if (x < minx) minx = x; if (x > maxx) maxx = x;
          if (y < miny) miny = y; if (y > maxy) maxy = y;
        }
      }
    }
    if (!any) { mctx.clearRect(0, 0, page.w, page.h); return; }

    var pad = Math.ceil(b / 2) + 10;
    var bx = Math.max(0, minx - pad), by = Math.max(0, miny - pad);
    var bw = Math.min(page.w - bx, maxx - minx + pad * 2), bh = Math.min(page.h - by, maxy - miny + pad * 2);

    var pctx = page.canvas.getContext('2d', { willReadFrequently: true });
    var before = pctx.getImageData(bx, by, bw, bh);

    var t0 = performance.now();
    var changed = window.Inpaint.apply(pctx, mk, { x: bx, y: by, w: bw, h: bh }, page.w, page.h);
    mctx.clearRect(0, 0, page.w, page.h);
    if (!changed) return;

    page.undo.push({ x: bx, y: by, data: before });
    if (page.undo.length > 12) page.undo.shift();
    $('#edUndo').disabled = false;

    var cv = $('#edCanvas');
    var cctx = cv.getContext('2d');
    cctx.drawImage(page.canvas, 0, 0);

    toast('اتشالت في ' + ((performance.now() - t0) / 1000).toFixed(2) + ' ث');
  }

  function undoStroke() {
    var page = ed.page;
    if (!page || !page.undo.length) return;
    var snap = page.undo.pop();
    var pctx = page.canvas.getContext('2d');
    pctx.putImageData(snap.data, snap.x, snap.y);
    var cctx = $('#edCanvas').getContext('2d');
    cctx.clearRect(0, 0, page.w, page.h);
    cctx.drawImage(page.canvas, 0, 0);
    $('#edUndo').disabled = page.undo.length === 0;
  }

  /* ---------------- pdf ---------------- */

  function exportPDF() {
    if (!state.pages.length) return;
    showBusy('بيجهّز الـPDF…');
    var imgs = [];
    var idx = 0;
    function next() {
      if (idx >= state.pages.length) {
        var blob = window.PDFBuilder.build(imgs, { margin: 14 });
        downloadBlob(blob, 'scan-' + stamp() + '.pdf');
        hideBusy();
        toast('الـPDF جاهز — ' + state.pages.length + ' صفحة A4');
        return;
      }
      var page = state.pages[idx++];
      page.canvas.toBlob(function (b) {
        b.arrayBuffer().then(function (buf) {
          imgs.push({ bytes: new Uint8Array(buf), w: page.w, h: page.h });
          next();
        });
      }, 'image/jpeg', 0.9);
    }
    next();
  }

  /* ---------------- wiring ---------------- */

  $('#camBtn').addEventListener('click', function () { $('#camInput').click(); });
  $('#galBtn').addEventListener('click', function () { $('#galInput').click(); });
  $('#camInput').addEventListener('change', function (e) {
    addFiles(e.target.files); e.target.value = '';
  });
  $('#galInput').addEventListener('change', function (e) {
    addFiles(e.target.files); e.target.value = '';
  });

  document.querySelectorAll('.chip').forEach(function (ch) {
    ch.addEventListener('click', function () {
      document.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('is-active'); });
      ch.classList.add('is-active');
      state.mode = ch.dataset.mode;
    });
  });

  $('#clearAll').addEventListener('click', function () {
    state.pages = [];
    renderGrid();
  });

  $('#pdfBtn').addEventListener('click', exportPDF);

  $('#edClose').addEventListener('click', closeEditor);
  $('#edUndo').addEventListener('click', undoStroke);
  $('#brushSize').addEventListener('input', function (e) { ed.brushCss = +e.target.value; });

  var mk = $('#edMask');
  mk.addEventListener('pointerdown', beginStroke);
  mk.addEventListener('pointermove', moveStroke);
  mk.addEventListener('pointerup', endStroke);
  mk.addEventListener('pointercancel', endStroke);

  // brush ring follows the finger
  var ring = $('#brushRing');
  mk.addEventListener('pointerdown', function (e) {
    ring.hidden = false;
    ring.style.width = ed.brushCss + 'px';
    ring.style.height = ed.brushCss + 'px';
    var wrap = $('#edWrap').getBoundingClientRect();
    ring.style.left = (e.clientX - wrap.left) + 'px';
    ring.style.top = (e.clientY - wrap.top) + 'px';
  });
  mk.addEventListener('pointermove', function (e) {
    if (ring.hidden) return;
    var wrap = $('#edWrap').getBoundingClientRect();
    ring.style.left = (e.clientX - wrap.left) + 'px';
    ring.style.top = (e.clientY - wrap.top) + 'px';
  });
  mk.addEventListener('pointerup', function () { ring.hidden = true; });
  mk.addEventListener('pointerleave', function () { ring.hidden = true; });

  window.addEventListener('resize', function () { if (ed.page) fitEditor(); });

  initAdjust();

  // رقم النسخة الظاهر تحت (وبيتأكد من الـservice worker نفسه لو اختلف)
  var APP_VERSION = '2.1';
  var verEl = $('#ver');
  if (verEl) verEl.textContent = 'v' + APP_VERSION;

  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var reloaded = false;
    // أي تحديث مستقبلي: الـsw الجديد بياخد السيطرة -> الصفحة تعمل reload مرة واحدة
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
        // الرقم الظاهر بياخده من الـworker الشغّال نفسه — مصدر الحقيقة للنسخة
        var ask = function () {
          var w = navigator.serviceWorker.controller || reg.active || reg.installing || reg.waiting;
          if (w) w.postMessage({ type: 'version' });
        };
        ask();
        setTimeout(ask, 1200);
        setTimeout(ask, 3000);
        navigator.serviceWorker.addEventListener('controllerchange', ask);
      }).catch(function () {});
      navigator.serviceWorker.addEventListener('message', function (e) {
        if (e.data && e.data.type === 'version' && verEl) {
          verEl.textContent = 'v' + e.data.version;
        }
      });
    });
  }

  // test hook
  window.__scan = state;
  window.__adj = adj;

  renderGrid();
})();
