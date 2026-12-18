/* pdf.js — tiny A4 PDF writer (JPEG pages, no dependencies) */
(function (global) {
  'use strict';

  function Writer() { this.chunks = []; this.len = 0; }
  Writer.prototype.push = function (b) { this.chunks.push(b); this.len += b.length; };
  Writer.prototype.ascii = function (s) {
    var b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 0xff;
    this.push(b);
  };

  function pad(num, size) {
    var s = String(num);
    while (s.length < size) s = '0' + s;
    return s;
  }

  /* images: [{bytes: Uint8Array (JPEG), w, h}] */
  function build(images, opts) {
    opts = opts || {};
    var A4W = 595.276, A4H = 841.89;
    var margin = opts.margin != null ? opts.margin : 16;
    var n = images.length;
    var w = new Writer();
    var offsets = {};
    var objNum = 0;

    function begin() { objNum++; offsets[objNum] = w.len; w.ascii(objNum + ' 0 obj\n'); }
    function end() { w.ascii('endobj\n'); }

    w.ascii('%PDF-1.4\n');
    w.push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

    // 1: catalog
    begin();
    w.ascii('<< /Type /Catalog /Pages 2 0 R >>\n');
    end();

    // 2: page tree
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    begin();
    w.ascii('<< /Type /Pages /Count ' + n + ' /Kids [' + kids.join(' ') + '] >>\n');
    end();

    var boxW = A4W - margin * 2, boxH = A4H - margin * 2;

    for (var p = 0; p < n; p++) {
      var img = images[p];
      var pageNum = 3 + p * 3, contentNum = pageNum + 1, imgNum = pageNum + 2;

      var s = Math.min(boxW / img.w, boxH / img.h);
      var dw = img.w * s, dh = img.h * s;
      var x = (A4W - dw) / 2, y = (A4H - dh) / 2;

      // page
      begin();
      w.ascii('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + A4W.toFixed(2) + ' ' + A4H.toFixed(2) + ']' +
        ' /Resources << /XObject << /Im0 ' + imgNum + ' 0 R >> /ProcSet [/PDF /ImageC] >>' +
        ' /Contents ' + contentNum + ' 0 R >>\n');
      end();

      // content stream
      var content = 'q\n' + dw.toFixed(2) + ' 0 0 ' + dh.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm\n/Im0 Do\nQ\n';
      begin();
      w.ascii('<< /Length ' + content.length + ' >>\nstream\n');
      w.ascii(content);
      w.ascii('endstream\n');
      end();

      // image
      begin();
      w.ascii('<< /Type /XObject /Subtype /Image /Width ' + img.w + ' /Height ' + img.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.bytes.length + ' >>\nstream\n');
      w.push(img.bytes);
      w.ascii('\nendstream\n');
      end();
    }

    var total = objNum;
    var xrefPos = w.len;
    var xref = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var k = 1; k <= total; k++) xref += pad(offsets[k], 10) + ' 00000 n \n';
    w.ascii(xref);
    w.ascii('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n');

    return new Blob(w.chunks, { type: 'application/pdf' });
  }

  global.PDFBuilder = { build: build };
})(self);
