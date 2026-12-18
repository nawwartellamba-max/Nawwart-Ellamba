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
    var sc = new Float32Array(w * h);
    for (var y = 0; y < h; y++) {
      var sy = y * step;
      for (var x = 0; x < w; x++) {
        var i = (sy * W + x * step) * 4;
        var r = src[i], gg = src[i + 1], b = src[i + 2];
        var lum = r * 0.299 + gg * 0.587 + b * 0.114;
        var mx = r > gg ? (r > b ? r : b) : (gg > b ? gg : b);
        var mn = r < gg ? (r < b ? r : b) : (gg < b ? gg : b);
        var sat = mx > 8 ? (mx - mn) / mx : 0;
        g[y * w + x] = lum;
        // paper is bright AND desaturated: coloured backgrounds are penalised
        sc[y * w + x] = lum * (1 - 0.85 * sat);
      }
    }
    return { g: g, score: sc, w: w, h: h, step: step };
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
  // returns { quad, conf } — conf is 0..1 (how page-like the shape is)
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

    var diag = Math.sqrt((bbox.maxx - bbox.minx) * (bbox.maxx - bbox.minx) + (bbox.maxy - bbox.miny) * (bbox.maxy - bbox.miny));
    var band = Math.max(2, diag * 0.035);
    var edges = [], resid = 0, rcount = 0, k, j;
    for (k = 0; k < 4; k++) {
      var p0 = quad[k], p1 = quad[(k + 1) % 4];
      var l0 = lineFromPoints([p0, p1]);
      var sel = [];
      for (j = 0; j < hull.length; j++) if (pointLineDist(hull[j], l0) < band) sel.push(hull[j]);
      if (sel.length >= 6) {
        var lf = lineFromPoints(sel);
        edges.push(lf);
        for (j = 0; j < sel.length; j++) { var dd = pointLineDist(sel[j], lf); resid += dd * dd; rcount++; }
      } else edges.push(l0);
    }
    var refined = [
      intersect(edges[3], edges[0]),
      intersect(edges[0], edges[1]),
      intersect(edges[1], edges[2]),
      intersect(edges[2], edges[3])
    ];
    var out = quad;
    for (k = 0; k < 4; k++) if (!refined[k]) { refined = null; break; }
    if (refined && isConvex(refined)) {
      var ar = quadArea(refined), ar0 = quadArea(quad);
      if (ar > ar0 * 0.55 && ar < ar0 * 1.8) out = refined;
    }

    // straightness of the four sides
    var rms = rcount ? Math.sqrt(resid / rcount) / Math.max(1, diag) : 0.2;
    var conf = 1 - clamp((rms - 0.004) / 0.05, 0, 1) * 0.8;

    // corner angles: a page has four roughly right angles
    var minAng = 180;
    for (k = 0; k < 4; k++) {
      var a1 = out[(k + 3) % 4], c0 = out[k], b1 = out[(k + 1) % 4];
      var v1 = [a1[0] - c0[0], a1[1] - c0[1]], v2 = [b1[0] - c0[0], b1[1] - c0[1]];
      var l1 = Math.hypot(v1[0], v1[1]) || 1, l2 = Math.hypot(v2[0], v2[1]) || 1;
      var cosA = clamp((v1[0] * v2[0] + v1[1] * v2[1]) / (l1 * l2), -1, 1);
      var ang = Math.acos(cosA) * 180 / Math.PI;
      if (ang < minAng) minAng = ang;
    }
    conf *= clamp((minAng - 25) / 25, 0, 1) * 0.5 + 0.5;

    return { quad: out, conf: clamp(conf, 0, 1), rms: rms, minAng: minAng };
  }

  // darkest column inside a blob (the book's gutter)
  function findGutter(sc, w, bbox, y0, y1) {
    var best = 1e9, bestX = -1, cols = [];
    var x0 = Math.max(0, bbox.minx + 2), x1 = Math.min(w - 1, bbox.maxx - 2);
    for (var x = x0; x <= x1; x++) {
      var s = 0, n = 0;
      for (var y = y0; y < y1; y += 2) { s += sc[y * w + x]; n++; }
      var v = s / Math.max(1, n);
      cols.push(v);
      if (v < best) { best = v; bestX = x; }
    }
    if (!cols.length) return null;
    var sorted = cols.slice().sort(function (a, b) { return a - b; });
    var med = sorted[sorted.length >> 1] || 1;
    return { x: bestX, ratio: best / Math.max(1, med) };
  }

  /* ================= detection ================= */

  // cue A: bright + desaturated pixels (paper on a darker or coloured desk)
  function maskBright(sc, w, h) {
    var mn = 255, mx = 0, i;
    for (i = 0; i < w * h; i++) { if (sc[i] < mn) mn = sc[i]; if (sc[i] > mx) mx = sc[i]; }
    var thr = otsu(sc), cov = 0;
    for (i = 0; i < w * h; i++) if (sc[i] > thr) cov++;
    if (cov > w * h * 0.86) {
      thr = mn + (mx - mn) * 0.66;
      cov = 0;
      for (i = 0; i < w * h; i++) if (sc[i] > thr) cov++;
    }
    if (thr < mn + (mx - mn) * 0.2) thr = mn + (mx - mn) * 0.3;

    var mask = new Uint8Array(w * h);
    var lo = Math.max(mn + 6, thr * 0.72);
    var stack = new Int32Array(w * h), sp = 0;
    for (i = 0; i < w * h; i++) if (sc[i] > thr) { mask[i] = 1; stack[sp++] = i; }
    while (sp) {
      var p = stack[--sp], px = p % w, py = (p - px) / w;
      if (px > 0 && !mask[p - 1] && sc[p - 1] > lo) { mask[p - 1] = 1; stack[sp++] = p - 1; }
      if (px < w - 1 && !mask[p + 1] && sc[p + 1] > lo) { mask[p + 1] = 1; stack[sp++] = p + 1; }
      if (py > 0 && !mask[p - w] && sc[p - w] > lo) { mask[p - w] = 1; stack[sp++] = p - w; }
      if (py < h - 1 && !mask[p + w] && sc[p + w] > lo) { mask[p + w] = 1; stack[sp++] = p + w; }
    }
    return mask;
  }

  // cue B: where the fine detail is (a page in focus is full of text edges,
  // the desk / wall behind it is usually smooth or out of focus)
  function maskDetail(g, w, h) {
    var mag = new Float32Array(w * h), x, y, i;
    for (y = 1; y < h - 1; y++) {
      for (x = 1; x < w - 1; x++) {
        i = y * w + x;
        var gx = (g[i - w + 1] + 2 * g[i + 1] + g[i + w + 1]) - (g[i - w - 1] + 2 * g[i - 1] + g[i + w - 1]);
        var gy = (g[i + w - 1] + 2 * g[i + w] + g[i + w + 1]) - (g[i - w - 1] + 2 * g[i - w] + g[i - w + 1]);
        mag[i] = Math.abs(gx) + Math.abs(gy);
      }
    }
    var hist = new Float64Array(1024), total = 0;
    for (i = 0; i < w * h; i++) { var b = mag[i] > 1023 ? 1023 : mag[i] | 0; hist[b]++; total++; }
    var acc = 0, cut = 0;
    for (i = 0; i < 1024; i++) { acc += hist[i]; if (acc >= total * 0.90) { cut = i; break; } }
    cut = Math.max(cut, 18);
    var e = new Float32Array(w * h);
    for (i = 0; i < w * h; i++) e[i] = mag[i] > cut ? 1 : 0;
    var r = Math.max(3, Math.round(w * 0.022));
    var dens = boxBlur(e, w, h, r);
    for (i = 0; i < w * h; i++) dens[i] *= 255;
    return dens;
  }

  function norm255(arr, w, h, loFrac, hiFrac) {
    var hist = new Float64Array(256), i, n = w * h;
    for (i = 0; i < n; i++) hist[clamp(arr[i] | 0, 0, 255)]++;
    var lo = percentile(hist, n, loFrac), hi = percentile(hist, n, hiFrac);
    if (hi <= lo) hi = lo + 1;
    var out = new Float32Array(n);
    for (i = 0; i < n; i++) out[i] = clamp((arr[i] - lo) * 255 / (hi - lo), 0, 255);
    return out;
  }

  // both cues together: paper is bright AND carries the fine detail
  function maskCombined(sc, dens, w, h) {
    var bright = norm255(sc, w, h, 0.08, 0.95);
    var detail = norm255(dens, w, h, 0.05, 0.98);
    var comb = new Float32Array(w * h), i;
    for (i = 0; i < w * h; i++) comb[i] = bright[i] * (0.28 + 0.72 * detail[i] / 255);

    var mn = 255, mx = 0;
    for (i = 0; i < w * h; i++) { if (comb[i] < mn) mn = comb[i]; if (comb[i] > mx) mx = comb[i]; }
    var thr = otsu(comb), cov = 0;
    for (i = 0; i < w * h; i++) if (comb[i] > thr) cov++;
    if (cov > w * h * 0.8 || cov < w * h * 0.03) thr = mn + (mx - mn) * 0.5;

    var mask = new Uint8Array(w * h);
    var lo = thr * 0.62;
    var stack = new Int32Array(w * h), sp = 0;
    for (i = 0; i < w * h; i++) if (comb[i] > thr) { mask[i] = 1; stack[sp++] = i; }
    while (sp) {
      var p = stack[--sp], px = p % w, py = (p - px) / w;
      if (px > 0 && !mask[p - 1] && comb[p - 1] > lo) { mask[p - 1] = 1; stack[sp++] = p - 1; }
      if (px < w - 1 && !mask[p + 1] && comb[p + 1] > lo) { mask[p + 1] = 1; stack[sp++] = p + 1; }
      if (py > 0 && !mask[p - w] && comb[p - w] > lo) { mask[p - w] = 1; stack[sp++] = p - w; }
      if (py < h - 1 && !mask[p + w] && comb[p + w] > lo) { mask[p + w] = 1; stack[sp++] = p + w; }
    }
    return mask;
  }

  // one blob that is a spread: find the gutter and split the mask there
  function splitByGutter(mask, sc, w, h, main, W, H, forceMode) {
    var bw = main.maxx - main.minx, bh = main.maxy - main.miny;
    var y0 = Math.floor(main.miny + bh * 0.12), y1 = Math.ceil(main.maxy - bh * 0.12);
    var gut = findGutter(sc, w, main, y0, y1);
    if (!gut || bw < 20) return null;
    if (gut.x <= main.minx + bw * 0.04 || gut.x >= main.maxx - bw * 0.04) return null;
    if (forceMode !== 'book' && gut.ratio > 0.74) return null;
    if (forceMode !== 'book' && bw / Math.max(1, bh) < 0.9) return null;

    var gw = Math.max(2, Math.round(bw * 0.012));
    var m2 = new Uint8Array(mask);
    for (var yy = 0; yy < h; yy++) {
      for (var xx = Math.max(0, gut.x - gw); xx <= Math.min(w - 1, gut.x + gw); xx++) m2[yy * w + xx] = 0;
    }
    var cc2 = components(m2, w, h);
    var halves = cc2.comps.filter(function (c) { return c.area > w * h * 0.015; })
      .sort(function (p1, p2) { return p1.minx - p2.minx; });
    if (halves.length < 2) return null;
    var L = halves[0], R = halves[halves.length - 1];
    if ((R.maxx - R.minx) < bw * 0.12 || (L.maxx - L.minx) < bw * 0.12) return null;
    var qL = quadFromBlob(cc2.lab, w, h, L.id, L);
    var qR = quadFromBlob(cc2.lab, w, h, R.id, R);
    if (!qL || !qR) return null;

    var sx = W / w, sy = H / h;
    function toFull(q) { return q.map(function (p) { return [p[0] * sx, p[1] * sy]; }); }

    var ratio = Math.min(L.area, R.area) / Math.max(1, Math.max(L.area, R.area));
    if (ratio < 0.45) {
      // one side is only a sliver (the other page is cut off by the frame or badly blurred):
      // keep the real page instead of emitting a 200px strip
      var win = L.area > R.area ? qL : qR;
      return {
        mode: forceMode === 'book' ? 'book' : 'flat', quads: [toFull(win.quad)], seam: 0.5, confidence: win.conf,
        debug: { split: 'sliver', single: true, gutterRatio: +gut.ratio.toFixed(3), ratio: +ratio.toFixed(2) }
      };
    }

    return {
      mode: 'book',
      quads: [toFull(qL.quad), toFull(qR.quad)],
      seam: clamp((gut.x - main.minx) / bw, 0.02, 0.98),
      confidence: Math.min(qL.conf, qR.conf),
      debug: { split: 'gutter', gutterRatio: +gut.ratio.toFixed(3), ratio: +ratio.toFixed(2) }
    };
  }

  function maskFromDensity(dens, w, h) {
    var t = otsu(dens);
    if (t < 14) t = 14;
    var mask = new Uint8Array(w * h);
    for (var i = 0; i < w * h; i++) mask[i] = dens[i] > t ? 1 : 0;
    return mask;
  }

  // a quad that is basically the whole frame means "no crop happened" -> distrust it
  function cropPenalty(quads, W, H, conf) {
    var img = W * H;
    for (var i = 0; i < quads.length; i++) {
      var a = quadArea(quads[i]) / img;
      if (a > 0.92) conf = Math.min(conf, 0.12);
      else if (a > 0.80) conf = Math.min(conf, 0.45);
    }
    return conf;
  }

  function analyseMask(mask, sc, w, h, W, H, forceMode) {
    var cc = components(mask, w, h);
    var big = cc.comps.filter(function (c) { return c.area > w * h * 0.03; })
      .sort(function (a, b) { return b.area - a.area; });
    var res = { mode: 'flat', quads: [], seam: 0.5, confidence: 0, debug: {} };
    var FULL = [[0, 0], [W, 0], [W, H], [0, H]];
    if (!big.length) {
      res.quads = [FULL];
      res.debug.fallback = 'no-blob';
      return res;
    }
    var sx = W / w, sy = H / h;
    function toFull(q) { return q.map(function (p) { return [p[0] * sx, p[1] * sy]; }); }

    // two clearly separate pages
    if (big.length >= 2 && forceMode !== 'flat') {
      var a = big[0], b = big[1];
      var side = (a.maxx < b.minx || b.maxx < a.minx) && a.area > w * h * 0.06 && b.area > w * h * 0.06;
      if (side) {
        var qa = quadFromBlob(cc.lab, w, h, a.id, a);
        var qb = quadFromBlob(cc.lab, w, h, b.id, b);
        if (qa && qb && Math.min(a.area, b.area) / Math.max(a.area, b.area) < 0.35) {
          var solo = a.area > b.area ? qa : qb;
          var sq = [toFull(solo.quad)];
          return {
            mode: 'book', quads: sq, seam: 0.5,
            confidence: cropPenalty(sq, W, H, solo.conf),
            debug: { twoBlobs: true, single: true, covRatio: (a.area + b.area) / (w * h) }
          };
        }
        if (qa && qb) {
          var left = a.minx < b.minx ? qa : qb;
          var right = a.minx < b.minx ? qb : qa;
          var tq = [toFull(left.quad), toFull(right.quad)];
          return {
            mode: 'book', quads: tq,
            seam: 0.5, confidence: cropPenalty(tq, W, H, Math.min(left.conf, right.conf)),
            debug: { twoBlobs: true, covRatio: (a.area + b.area) / (w * h) }
          };
        }
      }
    }

    var main = big[0];
    var covRatio = main.area / (w * h);

    var book = splitByGutter(mask, sc, w, h, main, W, H, forceMode);
    if (book) {
      book.confidence = cropPenalty(book.quads, W, H, book.confidence);
      book.debug.covRatio = +covRatio.toFixed(3);
      return book;
    }

    var q = quadFromBlob(cc.lab, w, h, main.id, main);
    var quad = q ? q.quad : [[main.minx, main.miny], [main.maxx, main.miny], [main.maxx, main.maxy], [main.minx, main.maxy]];

    // a visible crease near one side means a second page is bleeding in: trim it off
    if (forceMode !== 'book') {
      var gy0 = Math.floor(main.miny + (main.maxy - main.miny) * 0.12);
      var gy1 = Math.ceil(main.maxy - (main.maxy - main.miny) * 0.12);
      var g2 = findGutter(sc, w, main, gy0, gy1);
      if (g2 && g2.ratio < 0.66) {
        var tw = quad[1][0] - quad[0][0], bwid = quad[2][0] - quad[3][0];
        if (Math.abs(tw) > 4 && Math.abs(bwid) > 4) {
          var tT = (g2.x - quad[0][0]) / tw, tB = (g2.x - quad[3][0]) / bwid;
          var tAvg = (tT + tB) / 2;
          if (tAvg > 0.06 && tAvg < 0.42) {
            quad = [lerpPt(quad[0], quad[1], tT + 0.012), quad[1], quad[2], lerpPt(quad[3], quad[2], tB + 0.012)];
            res.debug.trim = 'left';
          } else if (tAvg > 0.58 && tAvg < 0.94) {
            quad = [quad[0], lerpPt(quad[0], quad[1], tT - 0.012), lerpPt(quad[3], quad[2], tB - 0.012), quad[3]];
            res.debug.trim = 'right';
          }
        }
      }
    }
    var fq = toFull(quad);
    var conf = cropPenalty([fq], W, H, q ? q.conf : 0.2);
    if (covRatio > 0.9) conf = Math.min(conf, 0.15);
    if (quadArea(fq) < W * H * 0.05) { fq = FULL; conf = Math.min(conf, 0.1); res.debug.fallback = 'tiny-quad'; }
    res.quads = [fq];
    res.confidence = conf;
    res.debug.covRatio = +covRatio.toFixed(3);
    res.debug.rms = q ? +q.rms.toFixed(4) : null;
    res.debug.minAng = q ? Math.round(q.minAng) : null;
    return res;
  }

  function detect(src, W, H, forceMode) {
    var t0 = now();
    var ds = grayDownsample(src, W, H, DETECT_SIDE);
    var w = ds.w, h = ds.h;
    var g = boxBlur(ds.g, w, h, 1);
    var sc = boxBlur(ds.score, w, h, 1);

    var maskA = maskBright(sc, w, h);
    var A = analyseMask(maskA, sc, w, h, W, H, forceMode);
    A.cue = 'bright';
    global.Pipeline.lastMask = { mask: maskA, w: w, h: h };

    if (A.confidence >= 0.55 && (A.debug.covRatio || 0) < 0.8) {
      A.time = now() - t0;
      return A;
    }
    var dens = maskDetail(g, w, h);
    var maskB = maskFromDensity(dens, w, h);
    global.Pipeline.lastMask = { mask: maskB, w: w, h: h };
    var B = analyseMask(maskB, sc, w, h, W, H, forceMode);
    B.cue = 'combined';
    var out = (B.confidence > A.confidence || (A.debug.covRatio || 0) > 0.8) ? B : A;
    out.debug.alt = { bright: +A.confidence.toFixed(2), detail: +B.confidence.toFixed(2) };
    out.time = now() - t0;
    return out;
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

  /* ---- deskew: find the dominant text-line angle, then rotate ---- */

  function deskewAngle(data, w, h) {
    var k = Math.min(1, 420 / Math.max(w, h));
    var sw = Math.max(16, Math.round(w * k)), sh = Math.max(16, Math.round(h * k));
    var g = new Float32Array(sw * sh);
    var xr = w / sw, yr = h / sh;
    for (var y = 0; y < sh; y++) {
      var sy = Math.min(h - 1, (y * yr) | 0);
      for (var x = 0; x < sw; x++) {
        var sx = Math.min(w - 1, (x * xr) | 0);
        var i = (sy * w + sx) * 4;
        g[y * sw + x] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      }
    }
    var best = 0, bestScore = -1, zeroScore = 0;
    for (var a = -5; a <= 5.01; a += 0.5) {
      var tn = Math.tan(a * Math.PI / 180);
      var rows = new Float32Array(sh);
      for (var yy = 0; yy < sh; yy++) {
        var sum = 0, cnt = 0;
        for (var xx = 0; xx < sw; xx += 2) {
          var ys = Math.round(yy + (xx - sw / 2) * tn);
          if (ys < 0 || ys >= sh) continue;
          sum += g[ys * sw + xx]; cnt++;
        }
        rows[yy] = cnt ? sum / cnt : 255;
      }
      var m = 0;
      for (var r = 0; r < sh; r++) m += rows[r];
      m /= sh;
      var v = 0;
      for (r = 0; r < sh; r++) { var d = rows[r] - m; v += d * d; }
      if (Math.abs(a) < 0.01) zeroScore = v;
      if (v > bestScore) { bestScore = v; best = a; }
    }
    // only trust a clear peak, otherwise leave the page as it is
    if (!zeroScore || bestScore < zeroScore * 1.35) return 0;
    return best;
  }

  function rotateImg(data, w, h, deg) {
    var a = deg * Math.PI / 180;
    var ca = Math.cos(a), sa = Math.sin(a);
    var out = new Uint8ClampedArray(w * h * 4);
    var cx = (w - 1) / 2, cy = (h - 1) / 2;
    for (var y = 0; y < h; y++) {
      var dy = y - cy;
      for (var x = 0; x < w; x++) {
        var dx = x - cx;
        var sxf = ca * dx + sa * dy + cx;
        var syf = -sa * dx + ca * dy + cy;
        if (sxf < 0) sxf = 0; else if (sxf > w - 1) sxf = w - 1;
        if (syf < 0) syf = 0; else if (syf > h - 1) syf = h - 1;
        var x0 = sxf | 0, y0 = syf | 0;
        var x1 = x0 < w - 1 ? x0 + 1 : x0, y1 = y0 < h - 1 ? y0 + 1 : y0;
        var fx = sxf - x0, fy = syf - y0;
        var o = (y * w + x) * 4;
        var p00 = (y0 * w + x0) * 4, p10 = (y0 * w + x1) * 4;
        var p01 = (y1 * w + x0) * 4, p11 = (y1 * w + x1) * 4;
        for (var c = 0; c < 3; c++) {
          out[o + c] = (data[p00 + c] * (1 - fx) + data[p10 + c] * fx) * (1 - fy) +
                       (data[p01 + c] * (1 - fx) + data[p11 + c] * fx) * fy;
        }
        out[o + 3] = 255;
      }
    }
    return out;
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
      // a trimmed crease leaves a few dark pixels of the other page at the edge
      if (det.debug && det.debug.trim === 'left') crop.l = 0.014;
      if (det.debug && det.debug.trim === 'right') crop.r = 0.014;
      if (det.mode === 'book') {
        // trim a little more on the gutter side so the crease shadow goes away
        if (i === 0) crop.r = 0.012; else crop.l = 0.012;
      }
      var tw = now();
      var wp = warp(src, W, H, q, crop);
      var ang = deskewAngle(wp.data, wp.w, wp.h);
      if (Math.abs(ang) >= 0.8) wp.data = rotateImg(wp.data, wp.w, wp.h, ang);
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
      confidence: det.confidence,
      stats: {
        confidence: det.confidence,
        srcW: W, srcH: H,
        detect: tDetect, warp: tWarp, enhance: tEnh, total: now() - t0,
        quads: det.quads, seam: det.seam, debug: det.debug
      }
    };
  }

  function processQuad(src, W, H, quad, mode) {
    var t0 = now();
    var crop = { l: 0.004, r: 0.004, t: 0.004, b: 0.004 };
    var wp = warp(src, W, H, quad, crop);
    var te = now();
    enhance(wp.data, wp.w, wp.h, {});
    var tEnh = now() - te;
    var up = upscale(wp.data, wp.w, wp.h, 1700);
    return {
      pages: [{ data: up ? up.data : wp.data, w: up ? up.w : wp.w, h: up ? up.h : wp.h, upscaled: up ? up.factor : 1 }],
      mode: mode || 'flat',
      confidence: 1,
      stats: { confidence: 1, detect: 0, warp: te - t0, enhance: tEnh, total: now() - t0, quads: [quad] }
    };
  }

  global.Pipeline = {
    __dbg: { deskewAngle: deskewAngle, rotateImg: rotateImg },
    process: process,
    processQuad: processQuad,
    detect: detect,
    warp: warp,
    enhance: enhance,
    MAX_SRC: MAX_SRC,
    MAX_OUT: MAX_OUT
  };
})(self);
