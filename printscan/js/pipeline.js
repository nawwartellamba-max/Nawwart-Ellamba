/* pipeline.js — core image algorithms for the paper-scan app.
   Runs inside a Web Worker. No dependencies. */
(function (global) {
  'use strict';

  var MAX_SRC = 3800;    // working source longest side
  var MAX_OUT = 2500;    // produced page longest side
  var DETECT_SIDE = 900; // detection working longest side

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function now() { return (typeof performance !== 'undefined' ? performance.now() : Date.now()); }

  /* ================= geometry ================= */

  function homography(src, dst) {
    // solve H (8 unknowns) mapping src -> dst
    var A = [], b = [];
    for (var i = 0; i < 4; i++) {
      var x = src[i][0], y = src[i][1], u = dst[i][0], v = dst[i][1];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    for (var c = 0; c < 8; c++) {
      var p = c;
      for (var r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (p !== c) { var t = A[p]; A[p] = A[c]; A[c] = t; var tb = b[p]; b[p] = b[c]; b[c] = tb; }
      var piv = A[c][c] || 1e-12;
      for (var r2 = c + 1; r2 < 8; r2++) {
        var f = A[r2][c] / piv;
        if (!f) continue;
        for (var c2 = c; c2 < 8; c2++) A[r2][c2] -= f * A[c][c2];
        b[r2] -= f * b[c];
      }
    }
    var h = new Float64Array(8);
    for (var k = 7; k >= 0; k--) {
      var s = b[k];
      for (var m = k + 1; m < 8; m++) s -= A[k][m] * h[m];
      h[k] = s / (A[k][k] || 1e-12);
    }
    return h;
  }

  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }

  function quadArea(q) {
    var s = 0;
    for (var i = 0; i < 4; i++) {
      var j = (i + 1) % 4;
      s += q[i][0] * q[j][1] - q[j][0] * q[i][1];
    }
    return Math.abs(s) / 2;
  }

  function isConvex(q) {
    var sign = 0;
    for (var i = 0; i < 4; i++) {
      var a = q[i], b = q[(i + 1) % 4], c = q[(i + 2) % 4];
      var cr = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
      if (Math.abs(cr) < 1e-6) continue;
      var sg = cr > 0 ? 1 : -1;
      if (sign === 0) sign = sg; else if (sg !== sign) return false;
    }
    return true;
  }

  /* ================= basic image ops ================= */

  function grayDownsample(src, W, H, maxSide) {
    var step = Math.max(1, Math.ceil(Math.max(W, H) / maxSide));
    var w = Math.floor(W / step), h = Math.floor(H / step);
    var g = new Float32Array(w * h);
    for (var y = 0; y < h; y++) {
      var sy = y * step;
      for (var x = 0; x < w; x++) {
        var i = (sy * W + x * step) * 4;
        g[y * w + x] = src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114;
      }
    }
    return { g: g, w: w, h: h, step: step };
  }

  function boxBlur(src, w, h, r) {
    if (r < 1) return src.slice ? src.slice() : new Float32Array(src);
    var tmp = new Float32Array(w * h), out = new Float32Array(w * h);
    var d = r * 2 + 1, x, y, sum;
    for (y = 0; y < h; y++) {
      var row = y * w;
      sum = 0;
      for (x = -r; x <= r; x++) sum += src[row + clamp(x, 0, w - 1)];
      for (x = 0; x < w; x++) {
        tmp[row + x] = sum / d;
        sum += src[row + clamp(x + r + 1, 0, w - 1)] - src[row + clamp(x - r, 0, w - 1)];
      }
    }
    for (x = 0; x < w; x++) {
      sum = 0;
      for (y = -r; y <= r; y++) sum += tmp[clamp(y, 0, h - 1) * w + x];
      for (y = 0; y < h; y++) {
        out[y * w + x] = sum / d;
        sum += tmp[clamp(y + r + 1, 0, h - 1) * w + x] - tmp[clamp(y - r, 0, h - 1) * w + x];
      }
    }
    return out;
  }

  function morph(src, w, h, r, isMax) {
    var tmp = new Float32Array(w * h), out = new Float32Array(w * h), x, y, k, v;
    for (y = 0; y < h; y++) {
      var row = y * w;
      for (x = 0; x < w; x++) {
        var best = isMax ? -1e9 : 1e9;
        for (k = -r; k <= r; k++) { v = src[row + clamp(x + k, 0, w - 1)]; if (isMax ? v > best : v < best) best = v; }
        tmp[row + x] = best;
      }
    }
    for (x = 0; x < w; x++) {
      for (y = 0; y < h; y++) {
        var best2 = isMax ? -1e9 : 1e9;
        for (k = -r; k <= r; k++) { v = tmp[clamp(y + k, 0, h - 1) * w + x]; if (isMax ? v > best2 : v < best2) best2 = v; }
        out[y * w + x] = best2;
      }
    }
    return out;
  }

  function otsu(g) {
    var hist = new Float64Array(256), n = g.length, i;
    for (i = 0; i < n; i++) hist[clamp(g[i] | 0, 0, 255)]++;
    var total = n, sum = 0;
    for (i = 0; i < 256; i++) sum += i * hist[i];
    var sumB = 0, wB = 0, best = 0, thr = 128;
    for (i = 0; i < 256; i++) {
      wB += hist[i];
      if (!wB) continue;
      var wF = total - wB;
      if (!wF) break;
      sumB += i * hist[i];
      var mB = sumB / wB, mF = (sum - sumB) / wF;
      var between = wB * wF * (mB - mF) * (mB - mF);
      if (between > best) { best = between; thr = i; }
    }
    return thr;
  }

  function percentile(hist, total, frac) {
    var acc = 0, target = total * frac;
    for (var i = 0; i < 256; i++) { acc += hist[i]; if (acc >= target) return i; }
    return 255;
  }

  /* ================= connected components ================= */

  function components(mask, w, h) {
    var lab = new Int32Array(w * h).fill(-1);
    var stack = new Int32Array(w * h);
    var comps = [];
    for (var i = 0; i < w * h; i++) {
      if (!mask[i] || lab[i] >= 0) continue;
      var id = comps.length;
      var sp = 0; stack[sp++] = i; lab[i] = id;
      var area = 0, minx = w, maxx = -1, miny = h, maxy = -1;
      while (sp) {
        var p = stack[--sp];
        var px = p % w, py = (p - px) / w;
        area++;
        if (px < minx) minx = px; if (px > maxx) maxx = px;
        if (py < miny) miny = py; if (py > maxy) maxy = py;
        if (px > 0 && mask[p - 1] && lab[p - 1] < 0) { lab[p - 1] = id; stack[sp++] = p - 1; }
        if (px < w - 1 && mask[p + 1] && lab[p + 1] < 0) { lab[p + 1] = id; stack[sp++] = p + 1; }
        if (py > 0 && mask[p - w] && lab[p - w] < 0) { lab[p - w] = id; stack[sp++] = p - w; }
        if (py < h - 1 && mask[p + w] && lab[p + w] < 0) { lab[p + w] = id; stack[sp++] = p + w; }
      }
      comps.push({ id: id, area: area, minx: minx, miny: miny, maxx: maxx, maxy: maxy });
    }
    return { lab: lab, comps: comps };
  }

  function boundaryPoints(lab, w, h, id) {
    var pts = [];
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var p = y * w + x;
        if (lab[p] !== id) continue;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1 ||
            lab[p - 1] !== id || lab[p + 1] !== id || lab[p - w] !== id || lab[p + w] !== id) {
          pts.push([x, y]);
        }
      }
    }
    return pts;
  }

  function convexHull(pts) {
    if (pts.length < 3) return pts.slice();
    var s = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cross(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lower = [], i;
    for (i = 0; i < s.length; i++) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], s[i]) <= 0) lower.pop();
      lower.push(s[i]);
    }
    var upper = [];
    for (i = s.length - 1; i >= 0; i--) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], s[i]) <= 0) upper.pop();
      upper.push(s[i]);
    }
    lower.pop(); upper.pop();
    return lower.concat(upper);
  }

  function lineFromPoints(pts) {
    var n = pts.length, mx = 0, my = 0, i;
    for (i = 0; i < n; i++) { mx += pts[i][0]; my += pts[i][1]; }
    mx /= n; my /= n;
    var sxx = 0, syy = 0, sxy = 0;
    for (i = 0; i < n; i++) {
      var dx = pts[i][0] - mx, dy = pts[i][1] - my;
      sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
    }
    var th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    var dx2 = Math.cos(th), dy2 = Math.sin(th);
    var a = -dy2, b = dx2;
    return [a, b, -(a * mx + b * my)];
  }

  function intersect(l1, l2) {
    var det = l1[0] * l2[1] - l2[0] * l1[1];
    if (Math.abs(det) < 1e-9) return null;
    return [(l1[1] * l2[2] - l2[1] * l1[2]) / det, (l1[2] * l2[0] - l2[2] * l1[0]) / det];
  }

  function pointLineDist(p, l) {
    return Math.abs(l[0] * p[0] + l[1] * p[1] + l[2]);
  }

  // corners of a blob: extreme points, then refined by fitted edge lines
  function quadFromBlob(lab, w, h, id, bbox) {
    var pts = boundaryPoints(lab, w, h, id);
    if (pts.length < 8) return null;
    var hull = convexHull(pts);
    if (hull.length < 4) return null;

    var tl = null, tr = null, br = null, bl = null;
    var aTL = 1e18, aTR = -1e18, aBR = -1e18, aBL = 1e18;
    for (var i = 0; i < hull.length; i++) {
      var p = hull[i], s = p[0] + p[1], d = p[0] - p[1];
      if (s < aTL) { aTL = s; tl = p; }
      if (s > aBR) { aBR = s; br = p; }
      if (d > aTR) { aTR = d; tr = p; }
      if (d < aBL) { aBL = d; bl = p; }
    }
    var quad = [tl, tr, br, bl];
    if (!tl || !tr || !br || !bl || !isConvex(quad)) return null;

    // refine each edge with a total-least-squares fit
    var diag = Math.sqrt((bbox.maxx - bbox.minx) * (bbox.maxx - bbox.minx) + (bbox.maxy - bbox.miny) * (bbox.maxy - bbox.miny));
    var band = Math.max(2, diag * 0.035);
    var edges = [], k;
    for (k = 0; k < 4; k++) {
      var p0 = quad[k], p1 = quad[(k + 1) % 4];
      var l0 = lineFromPoints([p0, p1]);
      var sel = [];
      for (var j = 0; j < hull.length; j++) {
        if (pointLineDist(hull[j], l0) < band) sel.push(hull[j]);
      }
      edges.push(sel.length >= 6 ? lineFromPoints(sel) : l0);
    }
    var refined = [
      intersect(edges[3], edges[0]),
      intersect(edges[0], edges[1]),
      intersect(edges[1], edges[2]),
      intersect(edges[2], edges[3])
    ];
    for (k = 0; k < 4; k++) if (!refined[k]) return quad;
    if (!isConvex(refined)) return quad;
    var ar = quadArea(refined), ar0 = quadArea(quad);
    if (ar < ar0 * 0.6 || ar > ar0 * 1.6) return quad;
    return refined;
  }

  /* ================= detection ================= */

  function detect(src, W, H, forceMode) {
    var t0 = now();
    var ds = grayDownsample(src, W, H, DETECT_SIDE);
    var g = ds.g, w = ds.w, h = ds.h;
    g = boxBlur(g, w, h, 1);

    var thr = otsu(g);
    var mn = 255, mx = 0, i;
    for (i = 0; i < w * h; i++) { if (g[i] < mn) mn = g[i]; if (g[i] > mx) mx = g[i]; }
    if (thr < mn + (mx - mn) * 0.25) thr = mn + (mx - mn) * 0.42;

    // hysteresis: strong paper seeds, then grow through dimmer (shadowed) paper
    var mask = new Uint8Array(w * h);
    var lo = Math.max(mn + 18, thr * 0.55);
    var stack = new Int32Array(w * h), sp = 0;
    for (i = 0; i < w * h; i++) if (g[i] > thr) { mask[i] = 1; stack[sp++] = i; }
    while (sp) {
      var p = stack[--sp];
      var px = p % w, py = (p - px) / w;
      if (px > 0 && !mask[p - 1] && g[p - 1] > lo) { mask[p - 1] = 1; stack[sp++] = p - 1; }
      if (px < w - 1 && !mask[p + 1] && g[p + 1] > lo) { mask[p + 1] = 1; stack[sp++] = p + 1; }
      if (py > 0 && !mask[p - w] && g[p - w] > lo) { mask[p - w] = 1; stack[sp++] = p - w; }
      if (py < h - 1 && !mask[p + w] && g[p + w] > lo) { mask[p + w] = 1; stack[sp++] = p + w; }
    }

    var cc = components(mask, w, h);
    var big = cc.comps.filter(function (c) { return c.area > w * h * 0.05; })
      .sort(function (a, b) { return b.area - a.area; });

    var scaleX = W / w, scaleY = H / h;
    function toFull(q) {
      return q.map(function (p) { return [p[0] * scaleX, p[1] * scaleY]; });
    }

    var result = { mode: 'flat', quads: [], seam: 0.5, debug: {} };

    if (!big.length) {
      result.quads = [[[0, 0], [W, 0], [W, H], [0, H]]];
      result.mode = 'flat';
      result.debug.fallback = 'no-blob';
      result.time = now() - t0;
      return result;
    }

    // two big blobs side by side => open book
    if (big.length >= 2 && forceMode !== 'flat') {
      var a = big[0], b = big[1];
      var side = (a.maxx < b.minx || b.maxx < a.minx) && a.area > w * h * 0.08 && b.area > w * h * 0.08;
      if (side) {
        var qa = quadFromBlob(cc.lab, w, h, a.id, a);
        var qb = quadFromBlob(cc.lab, w, h, b.id, b);
        if (qa && qb) {
          var left = a.minx < b.minx ? qa : qb;
          var right = a.minx < b.minx ? qb : qa;
          result.mode = 'book';
          result.quads = [toFull(left), toFull(right)];
          result.time = now() - t0;
          result.debug.twoBlobs = true;
          return result;
        }
      }
    }

    var main = big[0];
    var quad = quadFromBlob(cc.lab, w, h, main.id, main);
    if (!quad) quad = [[main.minx, main.miny], [main.maxx, main.miny], [main.maxx, main.maxy], [main.minx, main.maxy]];
    var bw = main.maxx - main.minx, bh = main.maxy - main.miny;
    var fullQuad = toFull(quad);

    if (quadArea(fullQuad) < W * H * 0.04) {
      result.quads = [[[0, 0], [W, 0], [W, H], [0, H]]];
      result.debug.fallback = 'tiny-quad';
      result.time = now() - t0;
      return result;
    }

    // single blob that looks like a spread: find the gutter
    var aspect = bw / Math.max(1, bh);
    if (forceMode === 'book' || (forceMode !== 'flat' && aspect > 1.02)) {
      var y0 = Math.floor(main.miny + bh * 0.15), y1 = Math.ceil(main.maxy - bh * 0.15);
      var x0 = Math.floor(main.minx + bw * 0.34), x1 = Math.ceil(main.minx + bw * 0.66);
      var colMeans = [], best = 1e9, bestX = -1;
      for (var x = x0; x < x1; x++) {
        var s = 0, n = 0;
        for (var y = y0; y < y1; y += 2) { s += g[y * w + x]; n++; }
        var mv = s / Math.max(1, n);
        colMeans.push(mv);
        if (mv < best) { best = mv; bestX = x; }
      }
      var ref = [];
      for (var xr = main.minx + bw * 0.08; xr < main.minx + bw * 0.25; xr += 2) {
        var s2 = 0, n2 = 0;
        for (var yr = y0; yr < y1; yr += 2) { s2 += g[yr * w + (xr | 0)]; n2++; }
        ref.push(s2 / Math.max(1, n2));
      }
      ref.sort(function (p, q2) { return p - q2; });
      var refMed = ref[ref.length >> 1] || 255;
      var isBook = forceMode === 'book' || (best < refMed * 0.62 && bestX > 0);
      result.debug.seamRatio = +(best / Math.max(1, refMed)).toFixed(3);
      if (isBook) {
        var seam = (bestX - main.minx) / bw;
        if (forceMode === 'book' && best >= refMed * 0.75) seam = 0.5;
        seam = clamp(seam, 0.3, 0.7);
        result.mode = 'book';
        result.seam = seam;
        var tl = fullQuad[0], tr = fullQuad[1], br = fullQuad[2], bl = fullQuad[3];
        var topP = [tl[0] + (tr[0] - tl[0]) * seam, tl[1] + (tr[1] - tl[1]) * seam];
        var botP = [bl[0] + (br[0] - bl[0]) * seam, bl[1] + (br[1] - bl[1]) * seam];
        result.quads = [[tl, topP, botP, bl], [topP, tr, br, botP]];
        result.time = now() - t0;
        return result;
      }
    }

    result.mode = 'flat';
    result.quads = [fullQuad];
    result.time = now() - t0;
    return result;
  }

  /* ================= perspective warp ================= */

  function lerpPt(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }

  function bilinear(src, W, H, x, y, out, o) {
    if (x < 0) x = 0; else if (x > W - 1.001) x = W - 1.001;
    if (y < 0) y = 0; else if (y > H - 1.001) y = H - 1.001;
    var x0 = x | 0, y0 = y | 0;
    var fx = x - x0, fy = y - y0;
    var i00 = (y0 * W + x0) * 4, i10 = i00 + 4, i01 = i00 + W * 4, i11 = i01 + 4;
    var w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
    out[o] = src[i00] * w00 + src[i10] * w10 + src[i01] * w01 + src[i11] * w11;
    out[o + 1] = src[i00 + 1] * w00 + src[i10 + 1] * w10 + src[i01 + 1] * w01 + src[i11 + 1] * w11;
    out[o + 2] = src[i00 + 2] * w00 + src[i10 + 2] * w10 + src[i01 + 2] * w01 + src[i11 + 2] * w11;
    out[o + 3] = 255;
  }

  function warp(src, W, H, quad, crop) {
    crop = crop || { l: 0, r: 0, t: 0, b: 0 };
    var wTop = dist(quad[0], quad[1]), wBot = dist(quad[3], quad[2]);
    var hL = dist(quad[0], quad[3]), hR = dist(quad[1], quad[2]);
    var owF = Math.max(wTop, wBot), ohF = Math.max(hL, hR);
    // ISO paper is 1:sqrt(2): snap near-page-shaped quads so print scale is true
    var ISO = 1.41421;
    if (ohF >= owF) {
      var rp = ohF / owF;
      if (rp > 1.10 && rp < 1.80) ohF = owF * ISO;
    } else {
      var rl = owF / ohF;
      if (rl > 1.10 && rl < 1.80) owF = ohF * ISO;
    }
    var k = Math.min(1, MAX_OUT / Math.max(owF, ohF));
    var ow = Math.max(16, Math.round(owF * k * (1 - crop.l - crop.r)));
    var oh = Math.max(16, Math.round(ohF * k * (1 - crop.t - crop.b)));

    // cropped quad corners in source space
    function qp(u, v) {
      var top = lerpPt(quad[0], quad[1], u);
      var bot = lerpPt(quad[3], quad[2], u);
      return lerpPt(top, bot, v);
    }
    var srcQ = [qp(crop.l, crop.t), qp(1 - crop.r, crop.t), qp(1 - crop.r, 1 - crop.b), qp(crop.l, 1 - crop.b)];
    var dstQ = [[0, 0], [ow, 0], [ow, oh], [0, oh]];
    var h = homography(dstQ, srcQ); // dst -> src

    var out = new Uint8ClampedArray(ow * oh * 4);
    var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], gg = h[6], hh = h[7];
    var o = 0;
    for (var y = 0; y < oh; y++) {
      var nx = a * 0 + b * y + c, ny = d * 0 + e * y + f, dn = gg * 0 + hh * y + 1;
      var sxStep = a, syStep = d, dnStep = gg;
      for (var x = 0; x < ow; x++, o += 4) {
        var inv = 1 / dn;
        bilinear(src, W, H, nx * inv, ny * inv, out, o);
        nx += sxStep; ny += syStep; dn += dnStep;
      }
    }
    return { data: out, w: ow, h: oh };
  }

  /* ================= enhancement ================= */

  function bilinearUp(sm, sw, sh, out, w, h) {
    var sx = sw / w, sy = sh / h;
    for (var y = 0; y < h; y++) {
      var fy = (y + 0.5) * sy - 0.5;
      if (fy < 0) fy = 0; if (fy > sh - 1.001) fy = sh - 1.001;
      var y0 = fy | 0, wy = fy - y0, y1 = Math.min(sh - 1, y0 + 1);
      for (var x = 0; x < w; x++) {
        var fx = (x + 0.5) * sx - 0.5;
        if (fx < 0) fx = 0; if (fx > sw - 1.001) fx = sw - 1.001;
        var x0 = fx | 0, wx = fx - x0, x1 = Math.min(sw - 1, x0 + 1);
        var v00 = sm[y0 * sw + x0], v10 = sm[y0 * sw + x1], v01 = sm[y1 * sw + x0], v11 = sm[y1 * sw + x1];
        out[y * w + x] = (v00 * (1 - wx) + v10 * wx) * (1 - wy) + (v01 * (1 - wx) + v11 * wx) * wy;
      }
    }
  }

  function enhance(data, w, h, opts) {
    opts = opts || {};
    var N = w * h, i, p;
    var L = new Float32Array(N);
    for (i = 0, p = 0; i < N; i++, p += 4) L[i] = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;

    // 1. light edge-preserving denoise (grain in flat areas only)
    var B1 = boxBlur(L, w, h, 1);
    var Ld = new Float32Array(N);
    var noiseT = 7;
    for (i = 0; i < N; i++) {
      var dv = L[i] - B1[i];
      Ld[i] = (dv < noiseT && dv > -noiseT) ? B1[i] : L[i];
    }

    // 2. paper-brightness map: closing at 1/8 scale (removes text, keeps paper level)
    var ds = 8;
    var sw = Math.max(4, Math.round(w / ds)), sh = Math.max(4, Math.round(h / ds));
    var small = new Float32Array(sw * sh);
    var cnt = new Float32Array(sw * sh);
    for (var y = 0; y < h; y++) {
      var ry = ((y * sh / h) | 0) * sw;
      for (var x = 0; x < w; x++) {
        var si = ry + ((x * sw / w) | 0);
        small[si] += Ld[y * w + x]; cnt[si]++;
      }
    }
    for (i = 0; i < small.length; i++) small[i] /= Math.max(1, cnt[i]);
    var r = Math.max(1, Math.round(sw / 45));
    var sm = morph(small, sw, sh, r, true);
    sm = morph(sm, sw, sh, r, false);
    sm = boxBlur(sm, sw, sh, 1);
    var bg = new Float32Array(N);
    bilinearUp(sm, sw, sh, bg, w, h);

    // 3. white balance from paper pixels
    var histL = new Float64Array(256);
    for (i = 0; i < N; i++) histL[clamp(Ld[i] | 0, 0, 255)]++;
    var p75 = percentile(histL, N, 0.75);
    var sr = 0, sg = 0, sb = 0, sn = 0;
    for (i = 0, p = 0; i < N; i++, p += 4) {
      if (Ld[i] >= p75) { sr += data[p]; sg += data[p + 1]; sb += data[p + 2]; sn++; }
    }
    sr /= sn; sg /= sn; sb /= sn;
    var lum = (sr * 0.299 + sg * 0.587 + sb * 0.114) || 1;
    var wbr = clamp(lum / (sr || 1), 0.75, 1.35);
    var wbg = clamp(lum / (sg || 1), 0.75, 1.35);
    var wbb = clamp(lum / (sb || 1), 0.75, 1.35);

    // 4. divide out the illumination, then build the corrected gray
    var L2 = new Float32Array(N);
    var hist2 = new Float64Array(256);
    for (i = 0, p = 0; i < N; i++, p += 4) {
      var gain = 245 / Math.max(bg[i], 8);
      var rr = data[p] * wbr * gain;
      var gg2 = data[p + 1] * wbg * gain;
      var bb = data[p + 2] * wbb * gain;
      if (rr > 255) rr = 255; if (gg2 > 255) gg2 = 255; if (bb > 255) bb = 255;
      data[p] = rr; data[p + 1] = gg2; data[p + 2] = bb;
      var lv = rr * 0.299 + gg2 * 0.587 + bb * 0.114;
      L2[i] = lv;
      hist2[clamp(lv | 0, 0, 255)]++;
    }

    // 5. levels: ink percentile -> 0, paper percentile -> 255
    var pLow = percentile(hist2, N, 0.012);
    var pHigh = percentile(hist2, N, 0.90);
    if (pHigh < pLow + 40) pHigh = pLow + 40;
    var range = pHigh - pLow;
    var lut = new Uint8ClampedArray(256);
    for (i = 0; i < 256; i++) {
      var v = (i - pLow) * 255 / range;
      // gentle S-curve for a crisp print look
      if (v > 0 && v < 255) {
        var t = v / 255;
        t = t * t * (3 - 2 * t) * 0.35 + t * 0.65;
        v = t * 255;
      }
      lut[i] = v;
    }

    // 6. adaptive unsharp mask
    var Bl = boxBlur(L2, w, h, 1);
    var sharpMetric = 0;
    for (i = 0; i < N; i += 7) sharpMetric += Math.abs(L2[i] - Bl[i]);
    sharpMetric /= Math.ceil(N / 7);
    var amount = clamp(1.15 - sharpMetric / 26, 0.35, 0.95);

    var outData = data; // in place
    for (i = 0, p = 0; i < N; i++, p += 4) {
      var dlt = (L2[i] - Bl[i]) * amount;
      outData[p] = lut[clamp(data[p] | 0, 0, 255)] + dlt;
      outData[p + 1] = lut[clamp(data[p + 1] | 0, 0, 255)] + dlt;
      outData[p + 2] = lut[clamp(data[p + 2] | 0, 0, 255)] + dlt;
    }

    return { sharp: sharpMetric, amount: amount, pLow: pLow, pHigh: pHigh, wb: [wbr, wbg, wbb] };
  }

  function upscale(data, w, h, minSide) {
    var longest = Math.max(w, h);
    if (longest >= minSide) return null;
    var f = Math.min(2.0, minSide / longest);
    var nw = Math.round(w * f), nh = Math.round(h * f);
    var out = new Uint8ClampedArray(nw * nh * 4);
    var sx = w / nw, sy = h / nh;
    for (var y = 0; y < nh; y++) {
      var fy = (y + 0.5) * sy - 0.5;
      if (fy < 0) fy = 0; if (fy > h - 1.001) fy = h - 1.001;
      var y0 = fy | 0, wy = fy - y0, y1 = Math.min(h - 1, y0 + 1);
      for (var x = 0; x < nw; x++) {
        var fx = (x + 0.5) * sx - 0.5;
        if (fx < 0) fx = 0; if (fx > w - 1.001) fx = w - 1.001;
        var x0 = fx | 0, wx = fx - x0, x1 = Math.min(w - 1, x0 + 1);
        var o = (y * nw + x) * 4;
        for (var c = 0; c < 3; c++) {
          var v00 = data[(y0 * w + x0) * 4 + c], v10 = data[(y0 * w + x1) * 4 + c];
          var v01 = data[(y1 * w + x0) * 4 + c], v11 = data[(y1 * w + x1) * 4 + c];
          out[o + c] = (v00 * (1 - wx) + v10 * wx) * (1 - wy) + (v01 * (1 - wx) + v11 * wx) * wy;
        }
        out[o + 3] = 255;
      }
    }
    return { data: out, w: nw, h: nh, factor: f };
  }

  /* ================= full pipeline ================= */

  function process(src, W, H, mode) {
    var t0 = now();
    var det = detect(src, W, H, mode);
    var tDetect = now() - t0;

    var pages = [], tWarp = 0, tEnh = 0;
    for (var i = 0; i < det.quads.length; i++) {
      var q = det.quads[i];
      var crop = { l: 0.004, r: 0.004, t: 0.004, b: 0.004 };
      if (det.mode === 'book') {
        // trim a little more on the gutter side so the crease shadow goes away
        if (i === 0) crop.r = 0.012; else crop.l = 0.012;
      }
      var tw = now();
      var wp = warp(src, W, H, q, crop);
      tWarp += now() - tw;
      var te = now();
      var stats = enhance(wp.data, wp.w, wp.h, {});
      tEnh += now() - te;
      var up = upscale(wp.data, wp.w, wp.h, 1700);
      pages.push({
        data: up ? up.data : wp.data, w: up ? up.w : wp.w, h: up ? up.h : wp.h,
        upscaled: up ? up.factor : 1
      });
    }
    return {
      pages: pages,
      mode: det.mode,
      stats: {
        detect: tDetect, warp: tWarp, enhance: tEnh, total: now() - t0,
        quads: det.quads, seam: det.seam, debug: det.debug
      }
    };
  }

  global.Pipeline = {
    process: process,
    detect: detect,
    warp: warp,
    enhance: enhance,
    MAX_SRC: MAX_SRC,
    MAX_OUT: MAX_OUT
  };
})(self);
