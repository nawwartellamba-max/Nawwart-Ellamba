/* worker.js — runs the whole pipeline off the main thread */
importScripts('pipeline.js');

self.onmessage = function (e) {
  var msg = e.data;
  if (!msg || (msg.type !== 'process' && msg.type !== 'warp')) return;
  try {
    var bmp = msg.bitmap;
    var k = Math.min(1, Pipeline.MAX_SRC / Math.max(bmp.width, bmp.height));
    var W = Math.max(1, Math.round(bmp.width * k));
    var H = Math.max(1, Math.round(bmp.height * k));
    var cv = new OffscreenCanvas(W, H);
    var ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bmp, 0, 0, W, H);
    if (bmp.close) bmp.close();

    var t0 = performance.now();
    var img = ctx.getImageData(0, 0, W, H);
    var readMs = performance.now() - t0;

    var res = msg.type === 'warp'
      ? Pipeline.processQuad(img.data, W, H, msg.quad, msg.mode)
      : Pipeline.process(img.data, W, H, msg.mode);

    var transfer = [];
    var pages = res.pages.map(function (p) {
      transfer.push(p.data.buffer);
      return { data: p.data, w: p.w, h: p.h, upscaled: p.upscaled };
    });
    res.stats.read = readMs;
    res.stats.srcW = W;
    res.stats.srcH = H;
    self.postMessage({ type: 'done', id: msg.id, pages: pages, mode: res.mode, stats: res.stats }, transfer);
  } catch (err) {
    self.postMessage({ type: 'error', id: msg.id, message: String(err && err.message || err) });
  }
};
