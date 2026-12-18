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
        res.pages.forEach(function (p) {
          var c = document.createElement('canvas');
          c.width = p.w; c.height = p.h;
          var cx = c.getContext('2d');
          cx.putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
          state.pages.push({
            id: 'p' + (++state.seq),
            canvas: c, w: p.w, h: p.h,
            mode: res.mode, ms: res.stats.total, stats: res.stats,
            upscaled: p.upscaled || 1, undo: []
          });
        });
        renderGrid();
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

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  // test hook
  window.__scan = state;

  renderGrid();
})();
