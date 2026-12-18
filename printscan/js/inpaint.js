/* inpaint.js — brush-driven watermark removal.
   Diffusion fill from the hole boundary + pull toward the local paper tone + grain match. */
(function (global) {
  'use strict';

  function inpaintRegion(ctx, maskCanvas, bbox, w, h) {
    var x0 = Math.max(0, Math.floor(bbox.x)), y0 = Math.max(0, Math.floor(bbox.y));
    var x1 = Math.min(w, Math.ceil(bbox.x + bbox.w)), y1 = Math.min(h, Math.ceil(bbox.y + bbox.h));
    var bw = x1 - x0, bh = y1 - y0;
    if (bw < 2 || bh < 2) return null;

    var img = ctx.getImageData(x0, y0, bw, bh);
    var d = img.data;
    var n = bw * bh;
    var mctx = maskCanvas.getContext('2d', { willReadFrequently: true });
    var md = mctx.getImageData(x0, y0, bw, bh).data;

    var known = new Uint8Array(n);
    var unknownCount = 0, i, x, y;
    for (i = 0; i < n; i++) {
      if (md[i * 4 + 3] > 12) { known[i] = 0; unknownCount++; } else known[i] = 1;
    }
    if (!unknownCount) return null;

    var R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n);
    for (i = 0; i < n; i++) { R[i] = d[i * 4]; G[i] = d[i * 4 + 1]; B[i] = d[i * 4 + 2]; }

    // ---- paper tone around the hole (used to clean leftover ink/smudge)
    var hist = new Float64Array(256), kn = 0;
    for (i = 0; i < n; i++) {
      if (!known[i]) continue;
      var lv0 = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;
      hist[lv0 | 0]++; kn++;
    }
    var acc = 0, cut = kn * 0.65, thresh = 200;
    for (i = 0; i < 256; i++) { acc += hist[i]; if (acc >= cut) { thresh = i; break; } }
    var pr = 0, pg = 0, pb = 0, pn = 0;
    for (i = 0; i < n; i++) {
      if (!known[i]) continue;
      var lv1 = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;
      if (lv1 >= thresh) { pr += d[i * 4]; pg += d[i * 4 + 1]; pb += d[i * 4 + 2]; pn++; }
    }
    if (pn > 4) { pr /= pn; pg /= pn; pb /= pn; } else { pr = pg = pb = 245; }
    var paperLum = pr * 0.299 + pg * 0.587 + pb * 0.114;

    // ---- boundary-ordered diffusion fill
    var queue = new Int32Array(n);
    var queued = new Uint8Array(n);
    var head = 0, tail = 0;
    for (y = 0; y < bh; y++) {
      for (x = 0; x < bw; x++) {
        var p = y * bw + x;
        if (known[p]) continue;
        if ((x > 0 && known[p - 1]) || (x < bw - 1 && known[p + 1]) ||
            (y > 0 && known[p - bw]) || (y < bh - 1 && known[p + bw])) {
          queue[tail++] = p; queued[p] = 1;
        }
      }
    }

    while (head < tail) {
      var q = queue[head++];
      if (known[q]) continue;
      var px = q % bw, py = (q - px) / bw;
      var sr = 0, sg = 0, sb = 0, sw = 0;
      for (var dy = -1; dy <= 1; dy++) {
        var ny = py + dy;
        if (ny < 0 || ny >= bh) continue;
        for (var dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          var nx = px + dx;
          if (nx < 0 || nx >= bw) continue;
          var nb = ny * bw + nx;
          if (!known[nb]) continue;
          var wt = (dx && dy) ? 0.6 : 1.0;
          sr += R[nb] * wt; sg += G[nb] * wt; sb += B[nb] * wt; sw += wt;
        }
      }
      if (sw > 0) { R[q] = sr / sw; G[q] = sg / sw; B[q] = sb / sw; }
      known[q] = 1;
      if (px > 0 && !known[q - 1] && !queued[q - 1]) { queue[tail++] = q - 1; queued[q - 1] = 1; }
      if (px < bw - 1 && !known[q + 1] && !queued[q + 1]) { queue[tail++] = q + 1; queued[q + 1] = 1; }
      if (py > 0 && !known[q - bw] && !queued[q - bw]) { queue[tail++] = q - bw; queued[q - bw] = 1; }
      if (py < bh - 1 && !known[q + bw] && !queued[q + bw]) { queue[tail++] = q + bw; queued[q + bw] = 1; }
    }

    // ---- relax the front (removes the seam where fills meet)
    for (var it = 0; it < 14; it++) {
      for (y = 1; y < bh - 1; y++) {
        for (x = 1; x < bw - 1; x++) {
          var pp = y * bw + x;
          if (!queued[pp]) continue;
          var ar = 0, ag = 0, ab = 0;
          ar = R[pp - 1] + R[pp + 1] + R[pp - bw] + R[pp + bw];
          ag = G[pp - 1] + G[pp + 1] + G[pp - bw] + G[pp + bw];
          ab = B[pp - 1] + B[pp + 1] + B[pp - bw] + B[pp + bw];
          R[pp] = R[pp] * 0.3 + (ar * 0.25) * 0.7;
          G[pp] = G[pp] * 0.3 + (ag * 0.25) * 0.7;
          B[pp] = B[pp] * 0.3 + (ab * 0.25) * 0.7;
        }
      }
    }

    // ---- pull darker-than-paper leftovers toward the paper tone, keep light detail
    for (i = 0; i < n; i++) {
      if (!queued[i]) continue;
      var lum = R[i] * 0.299 + G[i] * 0.587 + B[i] * 0.114;
      if (lum < paperLum - 2) {
        var k = 0.85;
        R[i] += (pr - R[i]) * k;
        G[i] += (pg - G[i]) * k;
        B[i] += (pb - B[i]) * k;
      }
    }

    // ---- match the local grain so the patch is not suspiciously smooth
    var mean = 0, m2 = 0, cn = 0;
    for (i = 0; i < n; i++) {
      if (queued[i]) continue;
      var lv = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114);
      mean += lv; m2 += lv * lv; cn++;
    }
    var sigma = 0;
    if (cn > 8) {
      mean /= cn;
      sigma = Math.sqrt(Math.max(0, m2 / cn - mean * mean));
      sigma = Math.min(sigma * 0.6, 7);
    }
    var rnd = 12345;
    for (i = 0; i < n; i++) {
      var nr = 0;
      if (sigma > 0.6 && queued[i]) {
        rnd = (rnd * 1103515245 + 12345) & 0x7fffffff;
        nr = ((rnd / 0x7fffffff) - 0.5) * 2 * sigma;
      }
      d[i * 4] = R[i] + nr;
      d[i * 4 + 1] = G[i] + nr;
      d[i * 4 + 2] = B[i] + nr;
      d[i * 4 + 3] = 255;
    }

    ctx.putImageData(img, x0, y0);
    return { x: x0, y: y0, w: bw, h: bh };
  }

  global.Inpaint = { apply: inpaintRegion };
})(self);
