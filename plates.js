/* VELDEN — procedural editorial plates.
   Classic script. Exposes window.MEDIA (manifest) and window.Plates (renderer).
   Swap any plate for photography by setting MEDIA[key].imageUrl = 'path/or/url.jpg'. */
(function () {
  var SANS = '"Inter Tight","Helvetica Neue",Helvetica,Arial,sans-serif';
  var SERIF = 'Georgia,"Times New Roman",serif';

  /* ---------------- manifest ---------------- */
  var MEDIA = {};
  function add(key, motif, variant, ratio, alt) {
    MEDIA[key] = { imageUrl: null, motif: motif, variant: variant, ratio: ratio, alt: alt };
  }
  add('halde-hero', 'halde', 0, 4 / 5, 'Three Halde exhibition posters pasted on a concrete wall');
  add('halde-poster', 'halde', 1, 3 / 4, 'Single Halde poster with the crossbar at position five');
  add('halde-facade', 'halde', 2, 16 / 10, 'Night facade of the salt warehouse with the illuminated H');
  add('halde-ticket', 'halde', 3, 4 / 3, 'Tickets and cards with shifting crossbars');
  add('halde-grid', 'halde', 4, 4 / 5, 'Nine-column poster grid derived from the warehouse nave windows');
  add('halde-signage', 'halde', 5, 4 / 3, 'Enamel wayfinding plaques milled for the Rhine entrance');
  add('halde-season', 'halde', 6, 16 / 10, 'Nine seasonal crossbar heights mapped across the exhibition calendar');
  add('kanaal-hero', 'kanaal', 0, 1, 'Backlit ferry sign reflected in the IJ');
  add('kanaal-specimen', 'kanaal', 1, 16 / 10, 'Kanaal Sans specimen with vertical metrics');
  add('kanaal-sign', 'kanaal', 2, 4 / 5, 'Departure board set in Kanaal Sans Signal');
  add('kanaal-grid', 'kanaal', 3, 4 / 3, 'Glyph grid of Kanaal Sans figures and arrows');
  add('kanaal-pier', 'kanaal', 4, 4 / 5, 'Backlit timetable monolith at Buiksloterweg pier');
  add('kanaal-route', 'kanaal', 5, 4 / 3, 'Six-line ferry network diagram across the IJ');
  add('kanaal-fog', 'kanaal', 6, 16 / 10, 'Optical distance test comparing open counters at 10, 25 and 40 metres');
  add('saltwater-hero', 'saltwater', 0, 5 / 4, 'Tide-ring sleeve with the record half out');
  add('saltwater-series', 'saltwater', 1, 16 / 10, 'Eight sleeves of the Saltwater series');
  add('saltwater-label', 'saltwater', 2, 1, 'Vinyl grooves and the centre label');
  add('saltwater-poster', 'saltwater', 3, 3 / 4, 'Tide chart release poster');
  add('saltwater-spines', 'saltwater', 4, 4 / 5, 'Thirty-six numbered record spines filed in chronological order');
  add('saltwater-rings', 'saltwater', 5, 4 / 3, 'Spring tide and neap tide ring geometry compared side by side');
  add('saltwater-proof', 'saltwater', 6, 16 / 10, 'Press proof sheet with harbour colour swatches and registration marks');
  add('lenz-hero', 'lenz', 0, 3 / 4, 'Ream of paper with kraft band and blind emboss');
  add('lenz-emboss', 'lenz', 1, 16 / 10, 'Close-up of the 1884 lens watermark as a blind emboss');
  add('lenz-fan', 'lenz', 2, 4 / 5, 'Fanned swatch book of Lenz papers');
  add('lenz-band', 'lenz', 3, 4 / 3, 'Boxed reams on moss ground');
  add('lenz-spec', 'lenz', 4, 4 / 5, 'Mill specification sheet listing grammage, grain and sizing');
  add('lenz-ledger', 'lenz', 5, 4 / 3, 'Thread-sewn binding adapted from the 1954 Schopfheim order ledgers');
  add('lenz-streams', 'lenz', 6, 16 / 10, 'Paper grades indexed by the Black Forest streams that feed the mill');
  add('atlas-hero', 'atlas', 0, 4 / 5, 'Cover of Atlas of Small Rooms');
  add('atlas-spread', 'atlas', 1, 16 / 10, 'Open spread with a 1:50 floor plan');
  add('atlas-plans', 'atlas', 2, 4 / 3, 'Four 1:50 room plans compared at identical architectural scale');
  add('atlas-spine', 'atlas', 3, 4 / 5, 'Clothbound spine with debossed folio range and Park Books mark');
  add('atlas-index', 'atlas', 4, 4 / 3, 'Index of 200 rooms ordered by floor area from 3.8 to 11.9 m²');
  add('atlas-scale', 'atlas', 5, 3 / 4, 'Narrow caption column and margin study drawn at 1:50');
  add('atlas-elevation', 'atlas', 6, 16 / 10, 'Cross-section plate showing window aperture and ceiling height');
  add('mono-hero', 'mono', 0, 1, 'Three vessels of the season on clay ground');
  add('mono-pack', 'mono', 1, 4 / 3, 'Packaging with ring stamp and profile drawing');
  add('mono-profile', 'mono', 2, 4 / 5, 'Measured elevation silhouette of the SS22 seasonal vessel');
  add('mono-stamp', 'mono', 3, 4 / 3, 'Circular potter mark impressed into raw stoneware clay');
  add('mono-glaze', 'mono', 4, 4 / 5, 'Cobalt, terracotta and raw clay glaze test tiles');
  add('mono-receipt', 'mono', 5, 4 / 3, 'Numbered studio receipt and care card printed on cotton stock');
  add('mono-grid', 'mono', 6, 16 / 10, 'Four seasonal vessel profiles catalogued across two years');
  add('vrij-hero', 'vrij', 0, 3 / 4, 'Vrij poster with a rotated V');
  add('vrij-poster', 'vrij', 1, 16 / 10, 'Wall of Vrij posters, each at a different angle');
  add('vrij-angles', 'vrij', 2, 4 / 5, 'Rotation index recording twelve musician soundcheck angles');
  add('vrij-stage', 'vrij', 3, 4 / 3, 'High-contrast stage projection typography for TivoliVredenburg');
  add('vrij-riso', 'vrij', 4, 4 / 5, 'Two-drum fluorescent orange and soy black Riso overprint proof');
  add('vrij-pass', 'vrij', 5, 4 / 3, 'Musician and weekend passes cut from poster offcuts');
  add('vrij-schedule', 'vrij', 6, 16 / 10, 'Timetable sheet pairing set times with rotated V markers');
  add('basalt-hero', 'basalt', 0, 5 / 4, 'Basalt Display over hexagonal columns');
  add('basalt-glyphs', 'basalt', 1, 16 / 10, 'Basalt Display glyph specimen');
  add('basalt-widths', 'basalt', 2, 4 / 3, 'Three optical widths — Columnar, Standard and Wide — set at 180 pt');
  add('basalt-grid', 'basalt', 3, 4 / 5, 'Hexagonal construction matrix underlying every counter and stem');
  add('basalt-scale', 'basalt', 4, 4 / 3, 'Size waterfall from 300 pt headline down to deliberate 24 pt fracture');
  add('basalt-specimen', 'basalt', 5, 3 / 4, 'Two-colour Riso specimen broadside printed by Knust Press');
  add('basalt-numerals', 'basalt', 6, 16 / 10, 'Tabular hexagonal numerals and punctuation set');
  add('studio-desk', 'studio', 0, 4 / 5, 'The Amsterdam desk: cutting mat, proofs and pencil');
  for (var a = 0; a < 6; a++) add('archive-' + a, 'field', a, 4 / 3, 'Archive project plate');

  /* ---------------- utils ---------------- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var x = t; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function font(px, w, fam) { return (w || 400) + ' ' + Math.max(1, px).toFixed(1) + 'px ' + (fam || SANS); }
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function text(c, s, x, y, px, col, opt) {
    opt = opt || {}; c.save(); c.font = font(px, opt.w, opt.fam); c.fillStyle = col;
    c.textAlign = opt.align || 'left'; c.textBaseline = opt.base || 'alphabetic';
    if (opt.ls && 'letterSpacing' in c) c.letterSpacing = opt.ls + 'px';
    c.fillText(s, x, y); c.restore();
  }
  function shadow(c, blur, alpha, ox, oy) { c.shadowColor = 'rgba(0,0,0,' + alpha + ')'; c.shadowBlur = blur; c.shadowOffsetX = ox || 0; c.shadowOffsetY = oy || 0; }
  function noShadow(c) { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; }
  function grain(c, w, h, r, amt, dark) {
    var n = Math.min(9000, Math.floor(w * h / (amt || 160)));
    for (var i = 0; i < n; i++) {
      c.fillStyle = (r() > 0.5 ? (dark || 'rgba(0,0,0,') : 'rgba(255,255,255,') + (0.035 + r() * 0.05) + ')';
      c.fillRect(r() * w, r() * h, 1, 1);
    }
  }
  function textLines(c, x, y, w, lines, lh, col, r, thick) {
    c.fillStyle = col;
    for (var i = 0; i < lines; i++) {
      var lw = (i === lines - 1) ? w * (0.3 + r() * 0.4) : w * (0.82 + r() * 0.18);
      c.fillRect(x, y + i * lh, lw, thick || Math.max(1, lh * 0.38));
    }
  }
  function lerpColor(a, b, t) {
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    var ar = pa >> 16, ag = (pa >> 8) & 255, ab = pa & 255, br = pb >> 16, bg = (pb >> 8) & 255, bb = pb & 255;
    return 'rgb(' + Math.round(ar + (br - ar) * t) + ',' + Math.round(ag + (bg - ag) * t) + ',' + Math.round(ab + (bb - ab) * t) + ')';
  }
  function vgrad(c, x, y, w, h, a, b) { var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x, y, w, h); }

  /* ================= HALDE ================= */
  var HAL = { salt: '#ECE9E2', nave: '#151515', signal: '#E5432D', rhine: '#7E8E8A' };
  function haldeH(c, x, y, W, H, pos, col) {
    var pier = W * 0.3, beam = H * 0.13;
    rect(c, x, y, pier, H, col); rect(c, x + W - pier, y, pier, H, col);
    var by = y + (H - beam) * (1 - pos);
    rect(c, x + pier - 0.5, by, W - pier * 2 + 1, beam, col);
  }
  function haldePoster(c, x, y, pw, ph, idx, bg, fg, r, title) {
    rect(c, x, y, pw, ph, bg);
    var m = pw * 0.07;
    c.save(); c.globalAlpha = 0.08; c.strokeStyle = fg; c.lineWidth = 1;
    for (var i = 1; i < 9; i++) { var gx = x + m + (pw - 2 * m) * i / 9; c.beginPath(); c.moveTo(gx, y + m); c.lineTo(gx, y + ph - m); c.stroke(); }
    c.restore();
    haldeH(c, x + m, y + m, pw - 2 * m, ph * 0.56, idx / 8, fg);
    var ty = y + m + ph * 0.56 + ph * 0.07;
    text(c, title || 'Salz & Licht', x + m, ty, pw * 0.085, fg);
    text(c, '0' + (idx + 1) + '/09', x + pw - m, ty, pw * 0.085, fg, { align: 'right' });
    text(c, '14.03 — 22.06.2025', x + m, ty + pw * 0.08, pw * 0.042, fg);
    c.save(); c.globalAlpha = 0.6; textLines(c, x + m, ty + pw * 0.14, (pw - 2 * m) * 0.45, 5, pw * 0.026, fg, r); textLines(c, x + m + (pw - 2 * m) * 0.55, ty + pw * 0.14, (pw - 2 * m) * 0.45, 4, pw * 0.026, fg, r); c.restore();
    text(c, 'Kunsthalle Halde', x + m, y + ph - m * 0.8, pw * 0.036, fg);
    text(c, 'Klybeck, Basel', x + pw - m, y + ph - m * 0.8, pw * 0.036, fg, { align: 'right' });
  }
  function drawHalde(c, w, h, v, r) {
    if (v === 0) {
      vgrad(c, 0, 0, w, h * 0.84, '#B9B6AE', '#A7A49C');
      rect(c, 0, h * 0.84, w, h * 0.16, '#8E8B84');
      grain(c, w, h, r, 90);
      c.save(); c.globalAlpha = 0.18; c.strokeStyle = '#6F6C66';
      for (var j = 1; j < 4; j++) { c.beginPath(); c.moveTo(0, h * 0.21 * j); c.lineTo(w, h * 0.21 * j + 2); c.stroke(); }
      c.restore();
      var pw = Math.min(w * 0.27, h * 0.56 / 1.414), ph = pw * 1.414, gap = pw * 0.13, x0 = (w - pw * 3 - gap * 2) / 2, y0 = Math.min(h * 0.2, h * 0.8 - ph);
      var sets = [[1, HAL.salt, HAL.nave, 'Salz & Licht'], [4, HAL.nave, HAL.salt, 'Nachbild'], [7, HAL.signal, HAL.nave, 'Rheinarbeit']];
      for (var i = 0; i < 3; i++) {
        c.save(); shadow(c, 14, 0.25, 2, 6); rect(c, x0 + i * (pw + gap), y0, pw, ph, '#000'); c.restore();
        haldePoster(c, x0 + i * (pw + gap), y0, pw, ph, sets[i][0], sets[i][1], sets[i][2], r, sets[i][3]);
      }
      c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(0, 0, w * 0.4, h);
    } else if (v === 1) {
      rect(c, 0, 0, w, h, HAL.rhine); grain(c, w, h, r, 80);
      var pw2 = w * 0.62, ph2 = pw2 * 1.2; if (ph2 > h * 0.86) { ph2 = h * 0.86; pw2 = ph2 / 1.2; }
      var px = (w - pw2) / 2, py = (h - ph2) / 2;
      c.save(); shadow(c, 30, 0.3, 0, 14); rect(c, px, py, pw2, ph2, '#000'); c.restore();
      haldePoster(c, px, py, pw2, ph2, 4, HAL.salt, HAL.nave, r, 'Nachbild');
    } else if (v === 2) {
      vgrad(c, 0, 0, w, h, '#0E0F12', '#1C1C1F');
      var fx = w * 0.08, fw = w * 0.84, fy = h * 0.24;
      rect(c, fx, fy, fw, h - fy, '#2A2624');
      c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1;
      for (var by = fy; by < h; by += 7) { c.beginPath(); c.moveTo(fx, by); c.lineTo(fx + fw, by); c.stroke(); }
      var cols = 9, ww = fw / cols;
      for (var k = 0; k < cols; k++) {
        var wx = fx + k * ww + ww * 0.22, wy = fy + (h - fy) * 0.34, wwid = ww * 0.56, wh = (h - fy) * 0.42;
        c.save(); c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + wwid / 2); c.arc(wx + wwid / 2, wy + wwid / 2, wwid / 2, Math.PI, 0); c.lineTo(wx + wwid, wy + wh); c.closePath();
        var lit = r() > 0.25;
        c.fillStyle = lit ? lerpColor('#F3D9A4', '#D9A75E', r()) : '#121212'; if (lit) shadow(c, 22, 0.5); c.fill(); c.restore();
        c.strokeStyle = '#1A1716'; c.lineWidth = 2; c.beginPath(); c.moveTo(wx + wwid / 2, wy); c.lineTo(wx + wwid / 2, wy + wh); c.stroke();
      }
      var hw = Math.min(w * 0.16, h * 0.2), hx = w / 2 - hw / 2, hy = fy + (h - fy) * 0.07;
      c.save(); shadow(c, 26, 0.9); c.shadowColor = 'rgba(255,240,220,0.9)'; haldeH(c, hx, hy, hw, hw * 0.75, 0.62, '#FFF8EC'); c.restore();
      text(c, 'KUNSTHALLE HALDE', w / 2, fy - h * 0.05, Math.max(10, w * 0.022), 'rgba(236,233,226,0.75)', { align: 'center', ls: w * 0.006 });
    } else if (v === 3) {
      rect(c, 0, 0, w, h, '#D8D4CB'); grain(c, w, h, r, 70);
      var items = [[0.1, 0.16, 0.36, 0.2, -0.06, HAL.nave, HAL.salt, 2], [0.5, 0.1, 0.36, 0.2, 0.04, HAL.signal, HAL.nave, 6], [0.18, 0.52, 0.28, 0.34, 0.03, HAL.salt, HAL.nave, 0], [0.55, 0.48, 0.3, 0.36, -0.05, HAL.nave, HAL.signal, 8]];
      items.forEach(function (it, n) {
        var iw = w * it[2], ih = h * it[3];
        c.save(); c.translate(w * it[0] + iw / 2, h * it[1] + ih / 2); c.rotate(it[4]);
        shadow(c, 16, 0.22, 2, 6); rect(c, -iw / 2, -ih / 2, iw, ih, it[5]); noShadow(c);
        var s = Math.min(iw, ih) * 0.5;
        haldeH(c, -iw / 2 + iw * 0.08, -ih / 2 + ih * 0.14, s * 0.9, s * 0.8, it[7] / 8, it[6]);
        text(c, n < 2 ? 'Eintritt · CHF 14' : 'Livia Suter', -iw / 2 + iw * 0.08, ih / 2 - ih * 0.14, Math.max(7, iw * 0.06), it[6]);
        text(c, n < 2 ? 'No. 00' + (412 + n * 37) : 'Direktorin', iw / 2 - iw * 0.08, ih / 2 - ih * 0.14, Math.max(7, iw * 0.06), it[6], { align: 'right' });
        if (n < 2) { c.setLineDash([3, 3]); c.strokeStyle = it[6]; c.globalAlpha = 0.5; c.beginPath(); c.moveTo(iw * 0.28, -ih / 2 + 4); c.lineTo(iw * 0.28, ih / 2 - 4); c.stroke(); }
        c.restore();
      });
    } else if (v === 4) {
      rect(c, 0, 0, w, h, HAL.salt);
      var gm = w * 0.09, gw = w - gm * 2, gh = h - gm * 2;
      c.strokeStyle = 'rgba(229,67,45,0.45)'; c.lineWidth = 1;
      for (var gc = 0; gc <= 9; gc++) { var gx = gm + gw * gc / 9; c.beginPath(); c.moveTo(gx, gm); c.lineTo(gx, h - gm); c.stroke(); }
      for (var gr = 0; gr <= 12; gr++) { var gy = gm + gh * gr / 12; c.beginPath(); c.moveTo(gm, gy); c.lineTo(w - gm, gy); c.stroke(); }
      haldeH(c, gm + gw / 9, gm + gh / 12, gw * 7 / 9, gh * 6 / 12, 0.5, 'rgba(21,21,21,0.88)');
      text(c, '9-column nave grid · F4 Weltformat', gm, h - gm * 0.35, Math.max(9, w * 0.028), HAL.nave);
      text(c, '895 × 1280 mm', w - gm, h - gm * 0.35, Math.max(9, w * 0.028), HAL.signal, { align: 'right' });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#303230'); grain(c, w, h, r, 80);
      var pw5 = w * 0.78, ph5 = h * 0.62, px5 = (w - pw5) / 2, py5 = (h - ph5) / 2;
      c.save(); shadow(c, 22, 0.4, 2, 10); rect(c, px5, py5, pw5, ph5, HAL.salt); c.restore();
      [[px5 + 14, py5 + 14], [px5 + pw5 - 14, py5 + 14], [px5 + 14, py5 + ph5 - 14], [px5 + pw5 - 14, py5 + ph5 - 14]].forEach(function (pt) { c.fillStyle = '#888'; c.beginPath(); c.arc(pt[0], pt[1], 3.5, 0, Math.PI * 2); c.fill(); });
      haldeH(c, px5 + pw5 * 0.08, py5 + ph5 * 0.18, ph5 * 0.52, ph5 * 0.64, 0.75, HAL.nave);
      text(c, 'Saal 1 — 3', px5 + pw5 * 0.48, py5 + ph5 * 0.42, ph5 * 0.16, HAL.nave);
      text(c, 'Bibliothek · Rheinpromenade', px5 + pw5 * 0.48, py5 + ph5 * 0.62, ph5 * 0.09, '#555');
      rect(c, px5 + pw5 * 0.48, py5 + ph5 * 0.74, pw5 * 0.42, 2, HAL.signal);
    } else {
      rect(c, 0, 0, w, h, HAL.nave);
      var sm = w * 0.06, cellW = (w - sm * 2) / 9, topY = h * 0.18, bh6 = h * 0.58;
      for (var si = 0; si < 9; si++) {
        var sx6 = sm + si * cellW + cellW * 0.12, sw6 = cellW * 0.76;
        haldeH(c, sx6, topY, sw6, bh6, si / 8, si === 4 ? HAL.signal : HAL.salt);
        text(c, '0' + (si + 1), sx6 + sw6 / 2, topY + bh6 + h * 0.09, Math.max(9, w * 0.018), si === 4 ? HAL.signal : 'rgba(236,233,226,0.65)', { align: 'center' });
      }
      text(c, 'Season 2025 — Nine crossbar positions', sm, h * 0.1, Math.max(10, w * 0.018), HAL.salt);
      text(c, 'Kunsthalle Halde, Basel', w - sm, h * 0.1, Math.max(10, w * 0.018), 'rgba(236,233,226,0.55)', { align: 'right' });
    }
  }

  /* ================= KANAAL ================= */
  var KAN = { blue: '#1B3FA0', white: '#F7F6F1', yellow: '#F6D23A', night: '#0F1A33' };
  function arrow(c, x, y, s, dir, col) {
    c.save(); c.translate(x, y); c.rotate(dir); c.fillStyle = col;
    c.beginPath(); c.moveTo(-s * 0.5, -s * 0.09); c.lineTo(s * 0.12, -s * 0.09); c.lineTo(s * 0.12, -s * 0.32); c.lineTo(s * 0.5, 0); c.lineTo(s * 0.12, s * 0.32); c.lineTo(s * 0.12, s * 0.09); c.lineTo(-s * 0.5, s * 0.09); c.closePath(); c.fill(); c.restore();
  }
  function drawKanaal(c, w, h, v, r) {
    if (v === 0) {
      vgrad(c, 0, 0, w, h * 0.55, '#8995A6', '#C3C6C8');
      vgrad(c, 0, h * 0.55, w, h * 0.45, '#3F4C5C', '#1D2633');
      c.fillStyle = '#2A3240'; c.fillRect(0, h * 0.5, w, h * 0.05);
      var sw = w * 0.76, sx = (w - sw) / 2, sy = h * 0.14, sh = Math.min(h * 0.3, sw * 0.32);
      rect(c, sx + sw * 0.47, sy + sh, sw * 0.06, h * 0.5 - sy - sh, '#222');
      c.save(); shadow(c, 40, 0.6); c.shadowColor = 'rgba(160,190,255,0.6)'; rect(c, sx, sy, sw, sh, KAN.night); c.restore();
      var nameX = sx + sh * 0.62, minW = sh * 0.95, fs = Math.min(sh * 0.24, (sw - (nameX - sx) - minW) / 6.9);
      arrow(c, sx + sh * 0.32, sy + sh * 0.5, sh * 0.46, 0, KAN.yellow);
      text(c, 'Buiksloterweg', nameX, sy + sh * 0.47, fs, KAN.white);
      text(c, 'every 6 min · 24 h', nameX, sy + sh * 0.74, fs * 0.55, 'rgba(247,246,241,0.6)');
      text(c, '4', sx + sw - sh * 0.42, sy + sh * 0.72, sh * 0.5, KAN.yellow, { align: 'right' });
      text(c, 'min', sx + sw - sh * 0.1, sy + sh * 0.72, sh * 0.14, KAN.yellow, { align: 'right' });
      for (var rf = 0; rf < 14; rf++) {
        var ry = h * 0.58 + rf * sh * 0.07; if (ry > h) break;
        c.fillStyle = 'rgba(77,99,168,' + (0.32 - rf * 0.02).toFixed(3) + ')';
        var jit = Math.sin(rf * 2.3) * sw * 0.03; c.fillRect(sx + jit, ry, sw, sh * 0.035);
        if (rf % 3 === 0) { c.fillStyle = 'rgba(246,210,58,0.25)'; c.fillRect(sx + sh * 0.12 + jit, ry, sh * 0.4, sh * 0.03); }
      }
      c.strokeStyle = 'rgba(255,255,255,0.18)';
      for (var i = 0; i < 70; i++) { var yy = h * 0.57 + r() * h * 0.42, xx = r() * w, ll = 10 + r() * w * 0.12; c.lineWidth = 1 + r(); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + ll, yy); c.stroke(); }
      grain(c, w, h, r, 120);
    } else if (v === 1) {
      rect(c, 0, 0, w, h, KAN.white);
      var gs = h * 0.62, base = h * 0.7, xh = gs * 0.56, cap = gs * 0.72, asc = gs * 0.78, desc = gs * 0.2;
      var lines = [[base - asc, 'ascender 780'], [base - cap, 'cap height 720'], [base - xh, 'x-height 560'], [base, 'baseline 0'], [base + desc, 'descender −200']];
      c.lineWidth = 1;
      lines.forEach(function (L) { c.strokeStyle = 'rgba(27,63,160,0.45)'; c.beginPath(); c.moveTo(w * 0.04, L[0]); c.lineTo(w * 0.96, L[0]); c.stroke(); text(c, L[1], w * 0.96, L[0] - 5, Math.max(9, w * 0.011), KAN.blue, { align: 'right' }); });
      c.save(); c.font = font(gs, 500); c.fillStyle = '#0E0E0E'; c.fillText('Aa', w * 0.07, base); c.restore();
      c.save(); c.font = font(gs * 0.5, 500); c.fillStyle = KAN.blue; c.fillText('4→', w * 0.6, base); c.restore();
      text(c, 'Kanaal Sans Signal — 612 glyphs', w * 0.04, h * 0.08, Math.max(10, w * 0.014), '#0E0E0E');
      text(c, 'Veerdienst Noord, 2024', w * 0.96, h * 0.08, Math.max(10, w * 0.014), '#0E0E0E', { align: 'right' });
    } else if (v === 2) {
      rect(c, 0, 0, w, h, KAN.blue); grain(c, w, h, r, 100);
      var pad = w * 0.08, rows = [['→', 0, '4', 'Buiksloterweg'], ['↗', -Math.PI / 4, '11', 'NDSM-werf'], ['←', Math.PI, '2', 'IJplein'], ['↑', -Math.PI / 2, '17', 'Distelweg'], ['→', 0, '23', 'Pontsteiger']];
      text(c, 'Vertrek  Departures', pad, pad + w * 0.04, w * 0.05, KAN.white);
      var rh = (h - pad * 2 - w * 0.12) / rows.length;
      rows.forEach(function (R, i) {
        var ry = pad + w * 0.12 + i * rh;
        c.strokeStyle = 'rgba(247,246,241,0.35)'; c.beginPath(); c.moveTo(pad, ry); c.lineTo(w - pad, ry); c.stroke();
        arrow(c, pad + rh * 0.3, ry + rh * 0.5, rh * 0.42, R[1], KAN.white);
        text(c, R[3], pad + rh * 0.75, ry + rh * 0.62, rh * 0.32, KAN.white);
        c.fillStyle = KAN.yellow; var pwid = rh * 0.9; c.fillRect(w - pad - pwid, ry + rh * 0.22, pwid, rh * 0.56);
        text(c, R[2] + "'", w - pad - pwid / 2, ry + rh * 0.62, rh * 0.32, KAN.night, { align: 'center' });
      });
    } else if (v === 3) {
      rect(c, 0, 0, w, h, KAN.night);
      var chars = '0123456789→←↑↗AaBbKkNn&@?!'.split(''), cols = 9, rws = Math.ceil(chars.length / cols), cw = w / cols, ch = h / rws;
      c.strokeStyle = 'rgba(247,246,241,0.12)';
      for (var gi = 0; gi < chars.length; gi++) {
        var cx = (gi % cols) * cw, cy = Math.floor(gi / cols) * ch, hot = gi === 4;
        if (hot) rect(c, cx, cy, cw, ch, KAN.yellow);
        c.strokeRect(cx + 0.5, cy + 0.5, cw, ch);
        text(c, chars[gi], cx + cw / 2, cy + ch * 0.68, ch * 0.5, hot ? KAN.night : KAN.white, { align: 'center', w: 500 });
        text(c, 'U+' + (chars[gi].charCodeAt(0).toString(16).toUpperCase()), cx + 6, cy + 14, Math.max(8, ch * 0.08), hot ? KAN.night : 'rgba(247,246,241,0.45)');
      }
    } else if (v === 4) {
      vgrad(c, 0, 0, w, h, '#CBD0D6', '#A8B1BC'); grain(c, w, h, r, 90);
      var mw = w * 0.44, mh = h * 0.82, mx = (w - mw) / 2, my = h * 0.1;
      c.save(); shadow(c, 26, 0.3, 4, 12); rect(c, mx, my, mw, mh, KAN.night); c.restore();
      rect(c, mx, my, mw, mh * 0.22, KAN.blue);
      arrow(c, mx + mw * 0.22, my + mh * 0.11, mw * 0.2, 0, KAN.yellow);
      text(c, 'F3', mx + mw * 0.85, my + mh * 0.15, mw * 0.22, KAN.white, { align: 'right' });
      var stops = [['06:00', '06:06'], ['06:12', '06:18'], ['06:24', '06:30'], ['06:36', '06:42'], ['06:48', '06:54'], ['07:00', '07:06']];
      stops.forEach(function (st, si) {
        var sy4 = my + mh * 0.34 + si * mh * 0.095;
        text(c, st[0], mx + mw * 0.12, sy4, mw * 0.1, KAN.white);
        text(c, '→', mx + mw * 0.48, sy4, mw * 0.1, KAN.yellow, { align: 'center' });
        text(c, st[1], mx + mw * 0.88, sy4, mw * 0.1, 'rgba(247,246,241,0.65)', { align: 'right' });
      });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, KAN.white);
      rect(c, 0, h * 0.36, w, h * 0.28, '#DCE4F5');
      var piers = [[0.14, 0.36, 'NDSM'], [0.36, 0.36, 'Distelweg'], [0.58, 0.36, 'Buiksloterweg'], [0.82, 0.36, 'IJplein']];
      var cs = [w * 0.52, h * 0.64];
      c.strokeStyle = KAN.blue; c.lineWidth = Math.max(2, w * 0.006);
      piers.forEach(function (p5) {
        c.beginPath(); c.moveTo(cs[0], cs[1]); c.quadraticCurveTo((cs[0] + w * p5[0]) / 2, h * 0.5, w * p5[0], h * p5[1]); c.stroke();
        c.fillStyle = KAN.night; c.beginPath(); c.arc(w * p5[0], h * p5[1], 5, 0, Math.PI * 2); c.fill();
        text(c, p5[2], w * p5[0], h * 0.28, Math.max(9, w * 0.024), KAN.night, { align: 'center' });
      });
      c.fillStyle = KAN.yellow; c.beginPath(); c.arc(cs[0], cs[1], 8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = KAN.night; c.lineWidth = 2; c.stroke();
      text(c, 'Centraal Station', cs[0], h * 0.78, Math.max(10, w * 0.028), KAN.night, { align: 'center' });
      text(c, 'IJ Ferry Network · 6 lines', w * 0.06, h * 0.1, Math.max(9, w * 0.022), KAN.blue);
    } else {
      vgrad(c, 0, 0, w, h, '#E6E9ED', '#C9D0D8'); grain(c, w, h, r, 100);
      var dists = [['10 m', 1.0, 0.28], ['25 m', 0.62, 0.56], ['40 m', 0.34, 0.84]];
      dists.forEach(function (d6) {
        var dy = h * d6[2];
        c.save(); c.globalAlpha = d6[1];
        text(c, '4 min → Buiksloterweg', w * 0.06, dy, Math.min(w * 0.065, h * 0.16), KAN.night);
        c.restore();
        text(c, d6[0], w * 0.94, dy, Math.max(10, w * 0.02), KAN.blue, { align: 'right' });
        c.strokeStyle = 'rgba(15,26,51,0.14)'; c.beginPath(); c.moveTo(w * 0.06, dy + h * 0.06); c.lineTo(w * 0.94, dy + h * 0.06); c.stroke();
      });
      text(c, 'Wet perspex fog legibility series', w * 0.06, h * 0.1, Math.max(9, w * 0.018), '#445');
    }
  }

  /* ================= SALTWATER ================= */
  var SWP = [['#2E6F73', '#E7DCC6', '#22282B'], ['#E0735A', '#F2E6D3', '#2B2523'], ['#22282B', '#9CC3C0', '#E7DCC6'], ['#E7DCC6', '#2E6F73', '#22282B'], ['#5B7D8A', '#F0D9B5', '#1E2427'], ['#B9C9C3', '#2E6F73', '#1F2A2C'], ['#D8B48C', '#22282B', '#22282B'], ['#38505A', '#E0735A', '#EDE6DA']];
  function sleeve(c, x, y, s, pal, seed, cat, artist) {
    var r = rng(seed);
    rect(c, x, y, s, s, pal[0]);
    var cx = x + s * (0.38 + r() * 0.24), cy = y + s * (0.4 + r() * 0.2), rings = 9 + Math.floor(r() * 6), gapA = r() * Math.PI * 2, gapW = 0.5 + r() * 0.9;
    c.save(); c.beginPath(); c.rect(x, y, s, s); c.clip(); c.strokeStyle = pal[1];
    for (var i = 0; i < rings; i++) {
      var rad = s * 0.05 + i * s * 0.045 * (1 + 0.35 * Math.sin(i * 0.9 + seed));
      c.lineWidth = Math.max(1, s * (0.004 + 0.012 * Math.abs(Math.sin(i * 1.3 + seed))));
      c.beginPath(); c.arc(cx, cy, rad, gapA + gapW / 2, gapA - gapW / 2 + Math.PI * 2); c.stroke();
    }
    c.restore();
    var t = Math.max(7, s * 0.04);
    text(c, cat, x + s * 0.06, y + s * 0.06 + t, t, pal[2]);
    text(c, artist, x + s * 0.94, y + s * 0.94, t, pal[2], { align: 'right' });
  }
  function vinyl(c, cx, cy, rad, labelCol) {
    c.fillStyle = '#121212'; c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();
    for (var g = rad * 0.38; g < rad * 0.97; g += Math.max(1.4, rad * 0.012)) { c.strokeStyle = 'rgba(255,255,255,' + (0.03 + 0.04 * Math.abs(Math.sin(g))) + ')'; c.lineWidth = 0.7; c.beginPath(); c.arc(cx, cy, g, 0, Math.PI * 2); c.stroke(); }
    var sh = c.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad); sh.addColorStop(0.35, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,0.09)'); sh.addColorStop(0.65, 'rgba(255,255,255,0)');
    c.fillStyle = sh; c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();
    c.fillStyle = labelCol; c.beginPath(); c.arc(cx, cy, rad * 0.33, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#F4F4F2'; c.beginPath(); c.arc(cx, cy, rad * 0.025, 0, Math.PI * 2); c.fill();
  }
  function drawSaltwater(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#DCD3C2'); grain(c, w, h, r, 60);
      var s = Math.min(h * 0.74, w * 0.56), x = w * 0.1, y = (h - s) / 2;
      c.save(); shadow(c, 24, 0.3, 4, 10); vinyl(c, x + s * 0.88, y + s / 2, s * 0.48, '#E0735A'); c.restore();
      vinyl(c, x + s * 0.88, y + s / 2, s * 0.48, '#E0735A');
      text(c, 'SWE 031', x + s * 0.88, y + s / 2 - s * 0.06, s * 0.03, '#2B2523', { align: 'center' });
      text(c, '33⅓', x + s * 0.88, y + s / 2 + s * 0.09, s * 0.03, '#2B2523', { align: 'center' });
      c.save(); shadow(c, 26, 0.32, 3, 12); rect(c, x, y, s, s, '#000'); c.restore();
      sleeve(c, x, y, s, SWP[0], 31, 'SWE 031', 'Ilse Moor — Low Water Studies');
    } else if (v === 1) {
      rect(c, 0, 0, w, h, '#EFEBE3');
      var cols = 4, gap = w * 0.025, ss = Math.min((w - gap * (cols + 1)) / cols, (h - gap * 3) / 2), ox = (w - (ss * cols + gap * (cols - 1))) / 2, oy = (h - (ss * 2 + gap)) / 2;
      for (var i = 0; i < 8; i++) {
        var sx = ox + (i % cols) * (ss + gap), sy = oy + Math.floor(i / cols) * (ss + gap);
        c.save(); shadow(c, 10, 0.18, 1, 4); rect(c, sx, sy, ss, ss, '#000'); c.restore();
        sleeve(c, sx, sy, ss, SWP[i], 24 + i * 7, 'SWE 0' + (24 + i), ['Moor', 'Aalders', 'Kein', 'Lund', 'Faro', 'Okke', 'Tamsin', 'Vos'][i]);
      }
    } else if (v === 2) {
      rect(c, 0, 0, w, h, '#1A1A1A');
      vinyl(c, w * 0.62, h * 0.55, Math.max(w, h) * 0.62, '#E0735A');
      var lr = Math.max(w, h) * 0.62 * 0.33, lx = w * 0.62, ly = h * 0.55;
      c.save(); c.translate(lx, ly); c.font = font(lr * 0.11); c.fillStyle = '#2B2523';
      var str = 'SALTWATER EDITIONS · ROTTERDAM · SIDE A · ';
      for (var k = 0; k < str.length; k++) { c.save(); c.rotate(-Math.PI / 2 + k * (Math.PI * 2 / str.length)); c.fillText(str[k], 0, -lr * 0.8); c.restore(); }
      c.restore();
      text(c, 'Ilse Moor', lx - lr * 0.45, ly - lr * 0.1, lr * 0.13, '#2B2523');
      text(c, 'Low Water Studies', lx - lr * 0.45, ly + lr * 0.12, lr * 0.1, '#2B2523');
    } else if (v === 3) {
      rect(c, 0, 0, w, h, SWP[4][1]); grain(c, w, h, r, 70);
      var m = w * 0.08;
      c.strokeStyle = SWP[4][0]; c.lineWidth = Math.max(1.5, w * 0.004); c.beginPath();
      for (var t = 0; t <= 1; t += 0.005) { var px = m + t * (w - 2 * m), py = h * 0.36 + Math.sin(t * Math.PI * 4.1 + 0.6) * h * 0.12 + Math.sin(t * 19) * h * 0.012; if (t === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.stroke();
      c.save(); c.globalAlpha = 0.35; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(m, h * 0.36); c.lineTo(w - m, h * 0.36); c.stroke(); c.restore();
      for (var hh = 0; hh < 25; hh += 6) text(c, (hh < 10 ? '0' : '') + hh + ':00', m + (w - 2 * m) * hh / 24, h * 0.56, Math.max(8, w * 0.022), SWP[4][2], { align: 'center' });
      sleeve(c, m, h * 0.6, w * 0.34, SWP[4], 77, 'SWE 033', 'Faro');
      text(c, 'New moon', w - m, h * 0.7, w * 0.06, SWP[4][2], { align: 'right' });
      text(c, 'pressed 300', w - m, h * 0.76, w * 0.06, SWP[4][2], { align: 'right' });
      text(c, 'Hoek van Holland · 06:12 high water', m, h * 0.1, Math.max(8, w * 0.028), SWP[4][2]);
    } else if (v === 4) {
      rect(c, 0, 0, w, h, '#E8E3DA');
      var spN = 12, spW = (w * 0.76) / spN, ox4 = w * 0.12, sy4 = h * 0.1, sh4 = h * 0.8;
      for (var si4 = 0; si4 < spN; si4++) {
        var pal4 = SWP[si4 % SWP.length], x4 = ox4 + si4 * spW;
        rect(c, x4, sy4, spW - 2, sh4, pal4[0]);
        c.save(); c.translate(x4 + spW / 2 - 1, sy4 + sh4 * 0.14); c.rotate(Math.PI / 2);
        text(c, 'SWE 0' + (25 + si4), 0, 3, Math.max(7, spW * 0.38), pal4[1]);
        c.restore();
      }
      text(c, 'Spines SWE 025 — 036', ox4, h * 0.96, Math.max(9, w * 0.026), '#22282B');
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#22282B');
      var r5 = Math.min(w * 0.2, h * 0.34);
      [[w * 0.28, 'Spring tide · +2.4 m', '#E7DCC6', 14, 0.35], [w * 0.72, 'Neap tide · +1.1 m', '#E0735A', 8, 1.3]].forEach(function (tp) {
        c.strokeStyle = tp[2];
        for (var k5 = 0; k5 < tp[3]; k5++) {
          c.lineWidth = Math.max(1, r5 * 0.02);
          c.beginPath(); c.arc(tp[0], h * 0.46, r5 * 0.18 + k5 * (r5 * 0.82 / tp[3]), tp[4], Math.PI * 2 - tp[4] * 0.5); c.stroke();
        }
        text(c, tp[1], tp[0], h * 0.88, Math.max(9, w * 0.022), tp[2], { align: 'center' });
      });
    } else {
      rect(c, 0, 0, w, h, '#F4F1EA');
      var pm6 = w * 0.06;
      sleeve(c, pm6, h * 0.14, h * 0.68, SWP[1], 49, 'SWE 036', 'Vos — Salt Flat');
      var swX = pm6 + h * 0.76, swCols = ['#2E6F73', '#E0735A', '#E7DCC6', '#22282B', '#5B7D8A'];
      swCols.forEach(function (col6, ci6) {
        rect(c, swX, h * 0.14 + ci6 * h * 0.13, w - swX - pm6, h * 0.1, col6);
      });
      text(c, 'Drukkerij Raddraaier · Proof #36B · Hoek van Holland harbour sample', pm6, h * 0.92, Math.max(9, w * 0.017), '#333');
    }
  }

  /* ================= LENZ ================= */
  var LZ = { kraft: '#C6AC82', paper: '#F1EDE3', moss: '#5E6B5A', stamp: '#B5392B' };
  function emboss(c, cx, cy, rad, base) {
    c.save(); c.lineWidth = Math.max(1.5, rad * 0.06);
    [[-1, 'rgba(255,255,255,0.85)'], [1, 'rgba(0,0,0,0.16)']].forEach(function (p) {
      var o = p[0] * rad * 0.03; c.strokeStyle = p[1];
      c.beginPath(); c.arc(cx + o, cy + o, rad, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(cx + o, cy + o, rad * 0.52, rad * 0.86, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(cx - rad + o, cy + o); c.lineTo(cx + rad + o, cy + o); c.stroke();
    });
    c.restore();
  }
  function drawLenz(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#D9D4C8'); grain(c, w, h, r, 60);
      var sw = w * 0.66, sx = (w - sw) / 2, top = h * 0.22, sheets = 46, th = h * 0.42;
      c.save(); shadow(c, 30, 0.25, 0, 18); rect(c, sx, top, sw, th, LZ.paper); c.restore();
      for (var i = 0; i < sheets; i++) { var yy = top + th * i / sheets, off = (r() - 0.5) * 3; c.fillStyle = i % 2 ? '#F4F0E7' : '#E8E3D7'; c.fillRect(sx + off, yy, sw, th / sheets + 0.5); }
      rect(c, sx - 2, top - h * 0.02, sw + 4, h * 0.03, '#F6F3EC');
      var bx = sx + sw * 0.62, bw = sw * 0.2;
      rect(c, bx, top - h * 0.02, bw, th + h * 0.02, LZ.kraft);
      c.save(); c.globalAlpha = 0.2; for (var f = 0; f < 60; f++) { c.fillStyle = '#7A5E36'; c.fillRect(bx + r() * bw, top + r() * th, 1, 3 + r() * 8); } c.restore();
      text(c, 'WIESE', bx + bw / 2, top + th * 0.3, bw * 0.16, '#2C2418', { align: 'center', ls: bw * 0.02 });
      text(c, 'Naturweiss', bx + bw / 2, top + th * 0.4, bw * 0.11, '#2C2418', { align: 'center' });
      text(c, '120 g/m²', bx + bw / 2, top + th * 0.62, bw * 0.13, '#2C2418', { align: 'center' });
      text(c, '500', bx + bw / 2, top + th * 0.82, bw * 0.13, '#2C2418', { align: 'center' });
      emboss(c, sx + sw * 0.28, top + th * 0.5, Math.min(sw, th) * 0.18);
    } else if (v === 1) {
      rect(c, 0, 0, w, h, LZ.paper);
      c.save(); c.globalAlpha = 0.07; c.strokeStyle = '#6B5E44';
      for (var k = 0; k < 400; k++) { var fx = r() * w, fy = r() * h, a = r() * Math.PI; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + Math.cos(a) * (4 + r() * 14), fy + Math.sin(a) * (4 + r() * 14)); c.stroke(); }
      c.restore();
      var lg = c.createLinearGradient(0, 0, w, h); lg.addColorStop(0, 'rgba(255,255,255,0.4)'); lg.addColorStop(1, 'rgba(0,0,0,0.06)'); c.fillStyle = lg; c.fillRect(0, 0, w, h);
      emboss(c, w * 0.5, h * 0.48, Math.min(w, h) * 0.3);
      text(c, 'Lenz · seit 1884', w * 0.5, h * 0.9, Math.max(10, w * 0.016), 'rgba(80,70,50,0.55)', { align: 'center' });
    } else if (v === 2) {
      rect(c, 0, 0, w, h, LZ.moss); grain(c, w, h, r, 70);
      var cols = ['#F1EDE3', '#EDE3CF', '#E4D9C1', '#D9CDB4', '#CBB89A', '#C6AC82', '#A88E66', '#8F9A85', '#6E7A6B', '#B5392B', '#E8E4DC', '#D6D1C6'];
      var pvx = w * 0.16, pvy = h * 0.88, len = Math.min(h * 0.74, w * 0.8), sw2 = len * 0.17;
      cols.forEach(function (col, i) {
        c.save(); c.translate(pvx, pvy); c.rotate(-Math.PI / 2 + (i - 1) * 0.085);
        shadow(c, 6, 0.18, 1, 2); rect(c, 0, -sw2 / 2, len, sw2, col); noShadow(c);
        text(c, ['Wiese 80', 'Wiese 120', 'Hasel 90', 'Hasel 140', 'Kleine Wiese', 'Kraft 110', 'Kraft 300', 'Moos 120', 'Moos 250', 'Stempel', 'Nebel 100', 'Stein 160'][i], len * 0.62, sw2 * 0.12, sw2 * 0.22, i > 7 && i < 10 ? '#F1EDE3' : '#2C2418');
        c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.arc(sw2 * 0.4, 0, sw2 * 0.08, 0, Math.PI * 2); c.fill();
        c.restore();
      });
    } else if (v === 3) {
      rect(c, 0, 0, w, h, LZ.moss); grain(c, w, h, r, 60);
      var bw2 = w * 0.36, bh = h * 0.3;
      [[0.1, 0.48, LZ.paper], [0.5, 0.42, '#E9E2D2'], [0.28, 0.12, '#F4F1EA']].forEach(function (b, n) {
        var x = w * b[0], y = h * b[1];
        c.save(); shadow(c, 18, 0.3, 2, 10); rect(c, x, y, bw2, bh, b[2]); c.restore();
        rect(c, x, y + bh * 0.38, bw2, bh * 0.26, LZ.kraft);
        text(c, ['HASEL', 'KLEINE WIESE', 'WIESE'][n], x + bw2 * 0.06, y + bh * 0.55, bh * 0.1, '#2C2418', { ls: 1 });
        text(c, ['90 g/m²', '200 g/m²', '120 g/m²'][n], x + bw2 * 0.94, y + bh * 0.55, bh * 0.08, '#2C2418', { align: 'right' });
        rect(c, x + bw2 * 0.82, y + bh * 0.1, bh * 0.16, bh * 0.16, LZ.stamp);
        emboss(c, x + bw2 * 0.18, y + bh * 0.2, bh * 0.1);
      });
    } else if (v === 4) {
      rect(c, 0, 0, w, h, LZ.paper); grain(c, w, h, r, 90);
      var lm = w * 0.1;
      text(c, 'Papierfabrik Lenz · Schopfheim', lm, h * 0.12, Math.max(9, w * 0.03), '#2C2418');
      var specs = [['Wiese', '80 / 120 / 240 g/m²', 'Short grain'], ['Hasel', '90 / 140 g/m²', 'Long grain'], ['Kleine Wiese', '200 / 300 g/m²', 'Deckle'], ['Moos', '120 / 250 g/m²', 'Dyed pulp'], ['Kraft', '110 / 300 g/m²', 'Unbleached']];
      specs.forEach(function (sp, idx4) {
        var sy = h * 0.24 + idx4 * h * 0.13;
        c.strokeStyle = 'rgba(44,36,24,0.22)'; c.beginPath(); c.moveTo(lm, sy - h * 0.04); c.lineTo(w - lm, sy - h * 0.04); c.stroke();
        text(c, sp[0], lm, sy + h * 0.02, Math.max(10, w * 0.042), '#2C2418');
        text(c, sp[1], w - lm, sy + h * 0.02, Math.max(9, w * 0.028), '#6B5E44', { align: 'right' });
        text(c, sp[2], lm, sy + h * 0.065, Math.max(8, w * 0.024), '#7A6E58');
      });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#2E2B26'); grain(c, w, h, r, 70);
      var bx5 = w * 0.14, by5 = h * 0.16, bw5 = w * 0.72, bh5 = h * 0.68;
      rect(c, bx5, by5, bw5, bh5, LZ.paper);
      rect(c, bx5, by5, bw5 * 0.16, bh5, LZ.kraft);
      c.strokeStyle = LZ.stamp; c.lineWidth = Math.max(2, w * 0.005);
      for (var st5 = 0; st5 < 5; st5++) {
        var y5 = by5 + bh5 * (0.14 + st5 * 0.18);
        c.beginPath(); c.moveTo(bx5 + bw5 * 0.08, y5 - bh5 * 0.04); c.lineTo(bx5 + bw5 * 0.08, y5 + bh5 * 0.04); c.stroke();
      }
      emboss(c, bx5 + bw5 * 0.58, by5 + bh5 * 0.48, Math.min(bw5, bh5) * 0.22);
      text(c, 'Musterbuch 1884—2023', bx5 + bw5 * 0.22, by5 + bh5 * 0.88, Math.max(9, w * 0.026), '#2C2418');
    } else {
      rect(c, 0, 0, w, h, '#EAE5DA');
      var cols6 = ['#F4F0E7', '#EAE2D2', '#DDD2BD', '#C6AC82', '#8F9A85', '#5E6B5A'];
      var names6 = ['Wiese 80', 'Wiese 120', 'Hasel 140', 'Kraft 110', 'Moos 120', 'Moos 250'];
      var sw6 = (w * 0.88) / cols6.length;
      cols6.forEach(function (c6, i6) {
        var x6 = w * 0.06 + i6 * sw6;
        rect(c, x6 + 3, h * 0.14, sw6 - 6, h * 0.68, c6);
        text(c, names6[i6], x6 + sw6 / 2, h * 0.9, Math.max(8, w * 0.015), '#2C2418', { align: 'center' });
      });
      text(c, 'Six core papers · zero printed ink on wrappers', w * 0.06, h * 0.09, Math.max(9, w * 0.018), '#5E5648');
    }
  }

  /* ================= ATLAS ================= */
  function floorPlan(c, x, y, w, h, r, ink) {
    c.save(); c.strokeStyle = ink; c.lineWidth = Math.max(2, w * 0.018); c.strokeRect(x, y, w, h);
    c.lineWidth = Math.max(1, w * 0.008);
    var sx = x + w * (0.35 + r() * 0.3); c.beginPath(); c.moveTo(sx, y); c.lineTo(sx, y + h * 0.55); c.stroke();
    var sy = y + h * (0.5 + r() * 0.2); c.beginPath(); c.moveTo(sx, sy); c.lineTo(x + w, sy); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.arc(sx, y + h * 0.55, w * 0.12, -Math.PI / 2, 0); c.stroke();
    c.beginPath(); c.arc(x, y + h * 0.7, w * 0.14, -Math.PI / 2, 0); c.stroke();
    c.fillStyle = '#F7F6F2'; c.fillRect(x + w * 0.15, y - 3, w * 0.18, 6); c.strokeRect(x + w * 0.15, y - 3, w * 0.18, 6);
    c.strokeRect(x + w * 0.06, y + h * 0.08, w * 0.22, h * 0.32);
    c.beginPath(); c.arc(x + w * 0.72, y + h * 0.8, w * 0.06, 0, Math.PI * 2); c.stroke();
    c.fillStyle = ink; c.fillRect(x, y + h + 10, w * 0.25, 2); c.fillRect(x, y + h + 6, 1.5, 8); c.fillRect(x + w * 0.25, y + h + 6, 1.5, 8);
    c.restore();
  }
  function drawAtlas(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#BFC7CC'); grain(c, w, h, r, 70);
      var bw = w * 0.6, bh = bw * 1.33; if (bh > h * 0.84) { bh = h * 0.84; bw = bh / 1.33; }
      var bx = (w - bw) / 2, by = (h - bh) / 2;
      c.save(); shadow(c, 28, 0.3, 8, 14); rect(c, bx, by, bw, bh, '#000'); c.restore();
      rect(c, bx, by, bw, bh, '#F7F6F2');
      rect(c, bx, by, bw * 0.03, bh, 'rgba(0,0,0,0.06)');
      floorPlan(c, bx + bw * 0.3, by + bh * 0.2, bw * 0.4, bh * 0.28, r, '#111');
      text(c, 'Atlas of', bx + bw * 0.1, by + bh * 0.66, bw * 0.1, '#111', { fam: SERIF });
      text(c, 'Small Rooms', bx + bw * 0.1, by + bh * 0.66 + bw * 0.11, bw * 0.1, '#111', { fam: SERIF });
      text(c, '200 plans under 12 m², drawn at 1:50', bx + bw * 0.1, by + bh * 0.88, bw * 0.034, '#555');
      text(c, 'Park Books', bx + bw * 0.9, by + bh * 0.94, bw * 0.034, '#111', { align: 'right' });
    } else if (v === 1) {
      rect(c, 0, 0, w, h, '#2B2E31');
      var pw = w * 0.42, ph = pw * 1.3; if (ph > h * 0.86) { ph = h * 0.86; pw = ph / 1.3; }
      var cx = w / 2, py = (h - ph) / 2;
      c.save(); shadow(c, 30, 0.5, 0, 16); rect(c, cx - pw, py, pw * 2, ph, '#000'); c.restore();
      rect(c, cx - pw, py, pw * 2, ph, '#F7F6F2');
      var g = c.createLinearGradient(cx - pw * 0.12, 0, cx + pw * 0.12, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(cx - pw * 0.12, py, pw * 0.24, ph);
      floorPlan(c, cx - pw * 0.82, py + ph * 0.18, pw * 0.62, ph * 0.5, r, '#111');
      text(c, '117', cx - pw * 0.88, py + ph * 0.08, pw * 0.035, '#111');
      text(c, 'Kammer, Ticino', cx - pw * 0.82, py + ph * 0.84, pw * 0.04, '#111');
      text(c, '7.6 m²', cx - pw * 0.82, py + ph * 0.89, pw * 0.04, '#777');
      text(c, 'A room for one bed and one window,', cx + pw * 0.14, py + ph * 0.18, pw * 0.05, '#111', { fam: SERIF });
      text(c, 'turned toward the lake.', cx + pw * 0.14, py + ph * 0.18 + pw * 0.065, pw * 0.05, '#111', { fam: SERIF });
      textLines(c, cx + pw * 0.14, py + ph * 0.32, pw * 0.5, 16, pw * 0.032, '#9a9a9a', r, 1.5);
      text(c, '118', cx + pw * 0.88, py + ph * 0.08, pw * 0.035, '#111', { align: 'right' });
    } else if (v === 2) {
      rect(c, 0, 0, w, h, '#F4F3EE');
      var cells = [[0.08, 0.12, '014 · 4.2 m² · Kyoto'], [0.54, 0.12, '048 · 6.8 m² · Basel'], [0.08, 0.56, '112 · 9.1 m² · Zurich'], [0.54, 0.56, '189 · 11.4 m² · Ghent']];
      cells.forEach(function (cl) {
        floorPlan(c, w * cl[0], h * cl[1], w * 0.34, h * 0.28, r, '#151515');
        text(c, cl[2], w * cl[0], h * (cl[1] + 0.37), Math.max(8, w * 0.022), '#555');
      });
    } else if (v === 3) {
      rect(c, 0, 0, w, h, '#9FA9B0'); grain(c, w, h, r, 70);
      var spw = w * 0.22, sph = h * 0.82, spx = (w - spw) / 2, spy = h * 0.09;
      c.save(); shadow(c, 22, 0.32, 6, 10); rect(c, spx, spy, spw, sph, '#F5F4EF'); c.restore();
      c.save(); c.translate(w / 2, spy + sph * 0.14); c.rotate(Math.PI / 2);
      text(c, 'ATLAS OF SMALL ROOMS  —  1:50', 0, spw * 0.08, Math.max(9, spw * 0.22), '#141414');
      c.restore();
      text(c, '416 p.', w / 2, spy + sph - 18, Math.max(9, spw * 0.18), '#666', { align: 'center' });
    } else if (v === 4) {
      rect(c, 0, 0, w, h, '#F7F6F2');
      var im = w * 0.08;
      text(c, 'Index by floor area (m²)', im, h * 0.12, Math.max(10, w * 0.028), '#111');
      var entries = [['001', 'Cabin, Walensee', '3.8 m²', 'p. 14'], ['034', 'Study, Winterthur', '5.4 m²', 'p. 82'], ['091', 'Cell, Disentis', '7.1 m²', 'p. 196'], ['142', 'Atelier, Basel', '9.6 m²', 'p. 298'], ['200', 'Pavilion, Bregenz', '11.9 m²', 'p. 404']];
      entries.forEach(function (en, ei) {
        var ey = h * 0.26 + ei * h * 0.14;
        c.strokeStyle = '#DCDCD6'; c.beginPath(); c.moveTo(im, ey - h * 0.04); c.lineTo(w - im, ey - h * 0.04); c.stroke();
        text(c, en[0], im, ey + h * 0.02, Math.max(9, w * 0.024), '#777');
        text(c, en[1], im + w * 0.12, ey + h * 0.02, Math.max(9, w * 0.028), '#111');
        text(c, en[2], w - im - w * 0.16, ey + h * 0.02, Math.max(9, w * 0.024), '#111', { align: 'right' });
        text(c, en[3], w - im, ey + h * 0.02, Math.max(9, w * 0.024), '#777', { align: 'right' });
      });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#EAECE9');
      var px5 = w * 0.12, pw5 = w * 0.76, py5 = h * 0.08, ph5 = h * 0.84;
      rect(c, px5, py5, pw5, ph5, '#FFFFFF');
      floorPlan(c, px5 + pw5 * 0.1, py5 + ph5 * 0.1, pw5 * 0.44, ph5 * 0.56, r, '#111');
      textLines(c, px5 + pw5 * 0.62, py5 + ph5 * 0.1, pw5 * 0.28, 22, ph5 * 0.026, '#8E8E88', r, 1.5);
      text(c, '1 : 50', px5 + pw5 * 0.1, py5 + ph5 * 0.88, Math.max(9, w * 0.03), '#111');
    } else {
      rect(c, 0, 0, w, h, '#1C1E20');
      var ex = w * 0.1, ey = h * 0.18, ew = w * 0.8, eh = h * 0.62;
      c.strokeStyle = '#F7F6F2'; c.lineWidth = 2; c.strokeRect(ex, ey, ew, eh);
      c.lineWidth = 1; c.strokeStyle = 'rgba(247,246,242,0.35)';
      c.beginPath(); c.moveTo(ex + ew * 0.34, ey); c.lineTo(ex + ew * 0.34, ey + eh); c.moveTo(ex + ew * 0.68, ey); c.lineTo(ex + ew * 0.68, ey + eh); c.stroke();
      rect(c, ex + ew * 0.42, ey + eh * 0.24, ew * 0.18, eh * 0.46, 'rgba(247,246,242,0.14)');
      text(c, 'SECTION A—A · 1:50 · CEILING 2.45 M', ex, h * 0.9, Math.max(9, w * 0.018), 'rgba(247,246,242,0.72)');
    }
  }

  /* ================= MONO ================= */
  function vessel(c, cx, base, s, glaze, clay, r) {
    var pts = [0.32, 0.46, 0.5, 0.38, 0.24, 0.28];
    c.save(); c.beginPath(); c.moveTo(cx - s * pts[0], base);
    c.bezierCurveTo(cx - s * pts[1], base - s * 0.3, cx - s * pts[2], base - s * 0.62, cx - s * pts[4], base - s * 0.95);
    c.lineTo(cx - s * pts[5], base - s * 1.02); c.lineTo(cx + s * pts[5], base - s * 1.02); c.lineTo(cx + s * pts[4], base - s * 0.95);
    c.bezierCurveTo(cx + s * pts[2], base - s * 0.62, cx + s * pts[1], base - s * 0.3, cx + s * pts[0], base); c.closePath();
    c.fillStyle = clay; c.fill(); c.clip();
    c.fillStyle = glaze; c.beginPath(); c.moveTo(cx - s, base - s * 1.1);
    for (var i = 0; i <= 10; i++) c.lineTo(cx - s + i * s * 0.2, base - s * (0.42 + 0.05 * Math.sin(i * 1.7) + r() * 0.03));
    c.lineTo(cx + s, base - s * 1.1); c.closePath(); c.fill();
    var lg = c.createLinearGradient(cx - s * 0.5, 0, cx + s * 0.5, 0); lg.addColorStop(0, 'rgba(255,255,255,0.18)'); lg.addColorStop(0.35, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,0,0,0.25)'); c.fillStyle = lg; c.fillRect(cx - s, base - s * 1.1, s * 2, s * 1.2);
    c.restore();
  }
  function ringStamp(c, cx, cy, rad, col, str) {
    c.save(); c.strokeStyle = col; c.lineWidth = Math.max(1, rad * 0.04); c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.stroke();
    c.translate(cx, cy); c.font = font(rad * 0.22); c.fillStyle = col; c.textAlign = 'center';
    for (var k = 0; k < str.length; k++) { c.save(); c.rotate(k * Math.PI * 2 / str.length); c.fillText(str[k], 0, -rad * 0.68); c.restore(); }
    c.restore();
  }
  function drawMono(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#D9C3A5'); grain(c, w, h, r, 50);
      rect(c, 0, h * 0.72, w, h * 0.28, '#CDB594');
      var s = Math.min(w * 0.17, h * 0.3);
      [[0.25, 0.9, '#2F4B7C'], [0.52, 1.15, '#2F4B7C'], [0.78, 0.8, '#B5553A']].forEach(function (p) {
        c.fillStyle = 'rgba(60,40,20,0.22)'; c.beginPath(); c.ellipse(w * p[0] + s * 0.1, h * 0.76, s * 0.5 * p[1], s * 0.08, 0, 0, Math.PI * 2); c.fill();
        vessel(c, w * p[0], h * 0.76, s * p[1], p[2], '#E9DCC8', r);
      });
      ringStamp(c, w * 0.88, h * 0.16, Math.min(w, h) * 0.08, '#4A3A28', 'MONO·GENT·SS22·');
    } else if (v === 1) {
      rect(c, 0, 0, w, h, '#2F4B7C'); grain(c, w, h, r, 70);
      var bw = w * 0.32, bh = bw;
      [[0.14, 0.3], [0.54, 0.22]].forEach(function (b, n) {
        var x = w * b[0], y = h * b[1];
        c.save(); shadow(c, 20, 0.35, 3, 12); rect(c, x, y, bw, bh, '#EDE4D3'); c.restore();
        c.save(); c.strokeStyle = '#2B2520'; c.lineWidth = 1.2; c.beginPath();
        var cx = x + bw / 2, base = y + bh * 0.82, s = bw * 0.32;
        c.moveTo(cx - s * 0.32, base); c.bezierCurveTo(cx - s * 0.46, base - s * 0.3, cx - s * 0.5, base - s * 0.62, cx - s * 0.24, base - s * 0.95); c.lineTo(cx - s * 0.28, base - s * 1.02);
        c.moveTo(cx + s * 0.32, base); c.bezierCurveTo(cx + s * 0.46, base - s * 0.3, cx + s * 0.5, base - s * 0.62, cx + s * 0.24, base - s * 0.95); c.lineTo(cx + s * 0.28, base - s * 1.02);
        c.stroke(); c.restore();
        text(c, 'mono', x + bw * 0.08, y + bh * 0.14, bw * 0.08, '#2B2520');
        text(c, n ? 'No. 2 / SS22' : 'No. 1 / SS22', x + bw * 0.92, y + bh * 0.14, bw * 0.05, '#2B2520', { align: 'right' });
      });
      ringStamp(c, w * 0.78, h * 0.78, Math.min(w, h) * 0.12, '#EDE4D3', 'MONO·GENT·SS22·');
    } else if (v === 2) {
      rect(c, 0, 0, w, h, '#EDE4D3');
      var cx2 = w / 2, base2 = h * 0.8, s2 = Math.min(w * 0.56, h * 0.58);
      c.strokeStyle = 'rgba(43,37,32,0.2)'; c.setLineDash([3, 3]);
      c.beginPath(); c.moveTo(cx2, h * 0.12); c.lineTo(cx2, h * 0.88); c.moveTo(w * 0.12, base2); c.lineTo(w * 0.88, base2); c.stroke();
      c.setLineDash([]); c.strokeStyle = '#2B2520'; c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(cx2 - s2 * 0.32, base2); c.bezierCurveTo(cx2 - s2 * 0.46, base2 - s2 * 0.3, cx2 - s2 * 0.5, base2 - s2 * 0.62, cx2 - s2 * 0.24, base2 - s2 * 0.95); c.lineTo(cx2 - s2 * 0.28, base2 - s2 * 1.02); c.lineTo(cx2 + s2 * 0.28, base2 - s2 * 1.02); c.lineTo(cx2 + s2 * 0.24, base2 - s2 * 0.95); c.bezierCurveTo(cx2 + s2 * 0.5, base2 - s2 * 0.62, cx2 + s2 * 0.46, base2 - s2 * 0.3, cx2 + s2 * 0.32, base2); c.closePath(); c.stroke();
      text(c, 'Form 01 · H 214 mm · Ø 148 mm', w * 0.08, h * 0.92, Math.max(9, w * 0.028), '#2B2520');
    } else if (v === 3) {
      rect(c, 0, 0, w, h, '#CBB59A'); grain(c, w, h, r, 45);
      c.fillStyle = '#B89E80'; c.beginPath(); c.arc(w / 2, h / 2, Math.min(w, h) * 0.38, 0, Math.PI * 2); c.fill();
      ringStamp(c, w / 2, h / 2, Math.min(w, h) * 0.28, '#5A4632', 'MONO·GENT·SS22·');
    } else if (v === 4) {
      rect(c, 0, 0, w, h, '#E6DFD1');
      var gl = [['Cobalt', '#2F4B7C'], ['Ochre', '#B5553A'], ['Raw clay', '#D9C3A5'], ['Ash', '#7A7872']];
      var tw = w * 0.36, th = h * 0.32;
      gl.forEach(function (g4, gi4) {
        var gx4 = w * (gi4 % 2 ? 0.54 : 0.1), gy4 = h * (gi4 > 1 ? 0.54 : 0.1);
        rect(c, gx4, gy4, tw, th, g4[1]);
        text(c, g4[0], gx4, gy4 + th + 16, Math.max(9, w * 0.028), '#2B2520');
      });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#D5C9B6');
      var rx = w * 0.18, ry = h * 0.1, rw = w * 0.64, rh = h * 0.8;
      c.save(); shadow(c, 18, 0.22, 2, 8); rect(c, rx, ry, rw, rh, '#F7F4EC'); c.restore();
      text(c, 'mono — Ghent', rx + rw * 0.1, ry + rh * 0.14, Math.max(10, rw * 0.065), '#2B2520');
      text(c, 'Edition 014 / 080', rx + rw * 0.9, ry + rh * 0.14, Math.max(9, rw * 0.045), '#6E665A', { align: 'right' });
      textLines(c, rx + rw * 0.1, ry + rh * 0.28, rw * 0.8, 7, rh * 0.055, '#BDB5A6', r, 1.5);
      ringStamp(c, rx + rw * 0.78, ry + rh * 0.78, rw * 0.12, '#B5553A', 'MONO·GENT·SS22·');
    } else {
      rect(c, 0, 0, w, h, '#EFEAE0');
      var seasons = [['SS21', 0.24, '#7A7872'], ['AW21', 0.44, '#2F4B7C'], ['SS22', 0.64, '#B5553A'], ['AW22', 0.84, '#2B2520']];
      seasons.forEach(function (sn, si6) {
        vessel(c, w * (0.16 + si6 * 0.225), h * 0.74, Math.min(w * 0.14, h * 0.42), sn[2], '#E4D6C1', r);
        text(c, sn[0], w * (0.16 + si6 * 0.225), h * 0.86, Math.max(9, w * 0.018), '#2B2520', { align: 'center' });
      });
    }
  }

  /* ================= VRIJ ================= */
  function vrijPoster(c, x, y, pw, ph, ang, bg, fg, r, n) {
    rect(c, x, y, pw, ph, bg);
    c.save(); c.beginPath(); c.rect(x, y, pw, ph); c.clip();
    c.fillStyle = fg; var step = Math.max(4, pw * 0.028);
    for (var yy = y; yy < y + ph * 0.5; yy += step) for (var xx = x; xx < x + pw; xx += step) { var d = (yy - y) / (ph * 0.5); c.beginPath(); c.arc(xx, yy, step * 0.42 * (1 - d) , 0, Math.PI * 2); c.fill(); }
    c.translate(x + pw * 0.5, y + ph * 0.48); c.rotate(ang);
    c.lineWidth = pw * 0.17; c.strokeStyle = fg; c.lineCap = 'square'; c.lineJoin = 'miter';
    c.beginPath(); c.moveTo(-pw * 0.34, -ph * 0.26); c.lineTo(0, ph * 0.2); c.lineTo(pw * 0.34, -ph * 0.26); c.stroke();
    c.restore();
    text(c, 'VRIJ', x + pw * 0.07, y + ph * 0.86, pw * 0.13, fg);
    text(c, '17—19.06', x + pw * 0.93, y + ph * 0.86, pw * 0.07, fg, { align: 'right' });
    text(c, 'free improvisation · Utrecht · ' + (n || 'set 04'), x + pw * 0.07, y + ph * 0.93, pw * 0.04, fg);
  }
  function drawVrij(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#1C1B19');
      var pw = Math.min(w * 0.78, h * 0.62), ph = pw * 1.3, px = (w - pw) / 2, py = (h - ph) / 2;
      c.save(); shadow(c, 26, 0.5, 0, 12); rect(c, px, py, pw, ph, '#000'); c.restore();
      vrijPoster(c, px, py, pw, ph, -0.32, '#FF5A1F', '#141414', r, 'set 04');
    } else if (v === 1) {
      rect(c, 0, 0, w, h, '#8C8A84'); grain(c, w, h, r, 60);
      var n = 5, gap = w * 0.012, pw2 = (w - gap * (n + 1)) / n, ph2 = pw2 * 1.32; if (ph2 > h * 0.8) { ph2 = h * 0.8; pw2 = ph2 / 1.32; }
      var ox = (w - (pw2 * n + gap * (n - 1))) / 2, oy = (h - ph2) / 2;
      var pals = [['#FF5A1F', '#141414'], ['#E9E4D8', '#141414'], ['#141414', '#FF5A1F'], ['#FF5A1F', '#141414'], ['#E9E4D8', '#FF5A1F']];
      for (var i = 0; i < n; i++) vrijPoster(c, ox + i * (pw2 + gap), oy + (i % 2) * 4, pw2, ph2, -0.6 + i * 0.31, pals[i][0], pals[i][1], r, 'set 0' + (i + 1));
    } else if (v === 2) {
      rect(c, 0, 0, w, h, '#E9E4D8');
      var cols2 = 3, rows2 = 4, cw2 = w / cols2, ch2 = h / rows2;
      for (var k2 = 0; k2 < 12; k2++) {
        var cx2 = (k2 % cols2 + 0.5) * cw2, cy2 = (Math.floor(k2 / cols2) + 0.45) * ch2, ang2 = -1.1 + k2 * 0.21;
        c.save(); c.translate(cx2, cy2); c.rotate(ang2);
        c.strokeStyle = k2 % 3 === 1 ? '#FF5A1F' : '#141414'; c.lineWidth = Math.max(3, cw2 * 0.08); c.lineCap = 'square';
        c.beginPath(); c.moveTo(-cw2 * 0.16, -ch2 * 0.14); c.lineTo(0, ch2 * 0.12); c.lineTo(cw2 * 0.16, -ch2 * 0.14); c.stroke();
        c.restore();
        text(c, Math.round(ang2 * 57.3) + '°', cx2, cy2 + ch2 * 0.38, Math.max(8, cw2 * 0.1), '#666', { align: 'center' });
      }
    } else if (v === 3) {
      rect(c, 0, 0, w, h, '#111111');
      c.save(); c.translate(w * 0.72, h * 0.46); c.rotate(0.42);
      c.strokeStyle = '#FF5A1F'; c.lineWidth = w * 0.06; c.lineCap = 'square';
      c.beginPath(); c.moveTo(-w * 0.16, -h * 0.22); c.lineTo(0, h * 0.18); c.lineTo(w * 0.16, -h * 0.22); c.stroke();
      c.restore();
      text(c, 'VRIJ 22', w * 0.08, h * 0.44, h * 0.22, '#F4F4F2');
      text(c, 'CLOUD NINE · SET 07 · 22:30', w * 0.08, h * 0.62, Math.max(10, w * 0.025), '#FF5A1F');
      text(c, 'TIVOLIVREDENBURG UTRECHT', w * 0.08, h * 0.86, Math.max(9, w * 0.02), 'rgba(244,244,242,0.55)');
    } else if (v === 4) {
      rect(c, 0, 0, w, h, '#F2EEE6'); grain(c, w, h, r, 55);
      c.save(); c.translate(w * 0.5, h * 0.46); c.rotate(-0.18);
      c.strokeStyle = 'rgba(255,90,31,0.85)'; c.lineWidth = w * 0.14;
      c.beginPath(); c.moveTo(-w * 0.26, -h * 0.22); c.lineTo(0, h * 0.2); c.lineTo(w * 0.26, -h * 0.22); c.stroke();
      c.rotate(0.14); c.strokeStyle = 'rgba(14,14,14,0.82)';
      c.beginPath(); c.moveTo(-w * 0.26, -h * 0.22); c.lineTo(0, h * 0.2); c.lineTo(w * 0.26, -h * 0.22); c.stroke();
      c.restore();
      text(c, 'Knust Press · Riso Fluo Orange + Black', w * 0.08, h * 0.92, Math.max(9, w * 0.028), '#141414');
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#D5D2CA');
      [[0.14, 0.16, '#FF5A1F', '#141414', 'MUSICIAN'], [0.54, 0.22, '#141414', '#E9E4D8', 'WEEKEND']].forEach(function (ps) {
        var x5 = w * ps[0], y5 = h * ps[1], pw5 = w * 0.32, ph5 = h * 0.64;
        c.save(); shadow(c, 16, 0.25, 2, 8); rect(c, x5, y5, pw5, ph5, ps[2]); c.restore();
        c.fillStyle = '#D5D2CA'; c.beginPath(); c.arc(x5 + pw5 / 2, y5 + 16, 5, 0, Math.PI * 2); c.fill();
        text(c, 'VRIJ', x5 + pw5 * 0.12, y5 + ph5 * 0.42, pw5 * 0.24, ps[3]);
        text(c, ps[4], x5 + pw5 * 0.12, y5 + ph5 * 0.86, Math.max(8, pw5 * 0.1), ps[3]);
      });
    } else {
      rect(c, 0, 0, w, h, '#141414');
      var sets6 = [['19:00', 'Moor / Krijger', '+18°'], ['20:30', 'Suter Quartet', '-41°'], ['22:00', 'Aalders Solo', '+72°'], ['23:30', 'Closing Ensemble', '-12°']];
      sets6.forEach(function (st6, idx6) {
        var sy6 = h * 0.22 + idx6 * h * 0.18;
        c.strokeStyle = 'rgba(233,228,216,0.2)'; c.beginPath(); c.moveTo(w * 0.06, sy6 - h * 0.06); c.lineTo(w * 0.94, sy6 - h * 0.06); c.stroke();
        text(c, st6[0], w * 0.06, sy6 + h * 0.02, Math.max(10, w * 0.024), '#FF5A1F');
        text(c, st6[1], w * 0.24, sy6 + h * 0.02, Math.max(10, w * 0.028), '#E9E4D8');
        text(c, st6[2], w * 0.94, sy6 + h * 0.02, Math.max(10, w * 0.022), 'rgba(233,228,216,0.6)', { align: 'right' });
      });
    }
  }

  /* ================= BASALT ================= */
  function hexPath(c, cx, cy, s) { c.beginPath(); for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; c[i ? 'lineTo' : 'moveTo'](cx + s * Math.cos(a), cy + s * Math.sin(a)); } c.closePath(); }
  function hexField(c, w, h, s, r, light) {
    var hw = Math.sqrt(3) * s, vh = 1.5 * s;
    for (var row = -1; row * vh < h + s; row++) for (var col = -1; col * hw < w + hw; col++) {
      var cx = col * hw + (row % 2 ? hw / 2 : 0), cy = row * vh, t = r();
      hexPath(c, cx, cy, s * 0.96); c.fillStyle = lerpColor(light ? '#9C9A95' : '#1F1F1F', light ? '#C9C6BF' : '#3A3936', t); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 1; c.stroke();
    }
  }
  function basaltText(c, str, x, y, px, col, w, h, s) {
    var off = document.createElement('canvas'), dpr = 1; off.width = Math.ceil(w); off.height = Math.ceil(h);
    var o = off.getContext('2d'); o.font = font(px, 900); o.fillStyle = col; o.textBaseline = 'alphabetic'; o.fillText(str, x, y);
    o.globalCompositeOperation = 'source-atop'; o.strokeStyle = 'rgba(0,0,0,0.28)'; o.lineWidth = Math.max(1, s * 0.08);
    var hw = Math.sqrt(3) * s, vh = 1.5 * s;
    for (var row = -1; row * vh < h + s; row++) for (var col2 = -1; col2 * hw < w + hw; col2++) { hexPath(o, col2 * hw + (row % 2 ? hw / 2 : 0), row * vh, s); o.stroke(); }
    c.drawImage(off, 0, 0, w, h); void dpr;
  }
  function drawBasalt(c, w, h, v, r) {
    if (v === 0) {
      rect(c, 0, 0, w, h, '#161616'); hexField(c, w, h, Math.max(14, w * 0.035), r, false);
      var vg = c.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.5, w * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); c.fillStyle = vg; c.fillRect(0, 0, w, h);
      basaltText(c, 'Bs', w * 0.08, h * 0.8, h * 0.72, '#EDEBE6', w, h, Math.max(8, w * 0.018));
      text(c, 'Basalt Display — Black, Wide, Columnar', w * 0.92, h * 0.1, Math.max(9, w * 0.015), '#EDEBE6', { align: 'right' });
    } else if (v === 1) {
      rect(c, 0, 0, w, h, '#E6E3DC');
      basaltText(c, 'STAFFA 1772', w * 0.05, h * 0.42, h * 0.3, '#151515', w, h, Math.max(5, w * 0.008));
      basaltText(c, 'Rgq&', w * 0.05, h * 0.86, h * 0.36, '#151515', w, h, Math.max(6, w * 0.01));
      c.strokeStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.moveTo(w * 0.05, h * 0.5); c.lineTo(w * 0.95, h * 0.5); c.stroke();
      text(c, '300 pt', w * 0.95, h * 0.1, Math.max(9, w * 0.014), '#151515', { align: 'right' });
      text(c, 'falls apart below 24 pt, on purpose', w * 0.95, h * 0.58, Math.max(9, w * 0.014), '#555', { align: 'right' });
    } else if (v === 2) {
      rect(c, 0, 0, w, h, '#151515');
      var rows2 = [['COLUMNAR', 0.28, 0.72], ['STANDARD', 0.56, 1.0], ['WIDE', 0.84, 1.32]];
      rows2.forEach(function (rw) {
        c.save(); c.translate(w * 0.06, h * rw[1]); c.scale(rw[2], 1);
        text(c, 'FINGAL', 0, 0, h * 0.18, '#EDEBE6', { w: 700 });
        c.restore();
        text(c, rw[0], w * 0.94, h * rw[1], Math.max(9, w * 0.018), '#8A8984', { align: 'right' });
      });
    } else if (v === 3) {
      rect(c, 0, 0, w, h, '#ECEAE4');
      hexField(c, w, h, Math.max(12, w * 0.042), r, true);
      basaltText(c, 'B', w * 0.18, h * 0.82, h * 0.78, '#141414', w, h, Math.max(12, w * 0.042));
      text(c, '60° hexagonal facet matrix', w * 0.08, h * 0.94, Math.max(9, w * 0.028), '#141414');
    } else if (v === 4) {
      rect(c, 0, 0, w, h, '#F4F4F2');
      var sizes = [[0.22, 'HEBRIDES', '180 pt'], [0.44, 'BASALT COLUMNS', '96 pt'], [0.62, 'HEXAGONAL FACETS AT 60°', '48 pt'], [0.76, 'DESIGNED FOR POSTERS AND STONE', '24 pt']];
      sizes.forEach(function (sz, si4) {
        var px4 = h * [0.16, 0.1, 0.06, 0.036][si4];
        text(c, sz[1], w * 0.06, h * sz[0], px4, '#141414', { w: 700 });
        text(c, sz[2], w * 0.94, h * sz[0], Math.max(9, w * 0.018), '#6E6E6B', { align: 'right' });
      });
    } else if (v === 5) {
      rect(c, 0, 0, w, h, '#22211F');
      var px5 = w * 0.14, py5 = h * 0.08, pw5 = w * 0.72, ph5 = h * 0.84;
      c.save(); shadow(c, 24, 0.4, 2, 10); rect(c, px5, py5, pw5, ph5, '#EDE9DF'); c.restore();
      basaltText(c, 'BSLT', px5 + pw5 * 0.08, py5 + ph5 * 0.38, ph5 * 0.24, '#141414', w, h, Math.max(5, w * 0.012));
      rect(c, px5 + pw5 * 0.08, py5 + ph5 * 0.46, pw5 * 0.84, 2, '#FF5A1F');
      textLines(c, px5 + pw5 * 0.08, py5 + ph5 * 0.54, pw5 * 0.84, 8, ph5 * 0.04, '#8A877F', r, 2);
      text(c, 'Velden Type · Retail 01', px5 + pw5 * 0.08, py5 + ph5 * 0.92, Math.max(8, pw5 * 0.05), '#141414');
    } else {
      rect(c, 0, 0, w, h, '#181817');
      var nums = '0123456789'.split('');
      var nw = (w * 0.88) / 5;
      nums.forEach(function (nm, ni) {
        var nx = w * 0.06 + (ni % 5) * nw, ny = h * (ni < 5 ? 0.14 : 0.54);
        c.strokeStyle = 'rgba(237,235,230,0.16)'; c.strokeRect(nx, ny, nw, h * 0.34);
        text(c, nm, nx + nw / 2, ny + h * 0.26, h * 0.22, '#EDEBE6', { align: 'center', w: 700 });
      });
    }
  }

  /* ================= STUDIO DESK ================= */
  function drawStudio(c, w, h, v, r) {
    rect(c, 0, 0, w, h, '#2F5D50');
    c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1; var g = Math.max(10, w * 0.04);
    for (var x = 0; x < w; x += g) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (var y = 0; y < h; y += g) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,0.32)'; for (var x2 = 0; x2 < w; x2 += g * 5) { c.beginPath(); c.moveTo(x2, 0); c.lineTo(x2, h); c.stroke(); }
    [[0.08, 0.1, 0.5, 0.36, -0.04, 'R'], [0.42, 0.3, 0.48, 0.34, 0.05, 'g'], [0.12, 0.54, 0.44, 0.3, 0.02, '&']].forEach(function (p) {
      var pw = w * p[2], ph = h * p[3];
      c.save(); c.translate(w * p[0] + pw / 2, h * p[1] + ph / 2); c.rotate(p[4]);
      shadow(c, 14, 0.3, 2, 6); rect(c, -pw / 2, -ph / 2, pw, ph, '#F4F2EC'); noShadow(c);
      c.font = font(ph * 0.62, 400); c.fillStyle = '#111'; c.fillText(p[5], -pw * 0.42, ph * 0.28);
      c.strokeStyle = 'rgba(229,67,45,0.8)'; c.lineWidth = 1.4; c.beginPath(); c.arc(-pw * 0.18, -ph * 0.05, ph * 0.12, 0, Math.PI * 1.6); c.stroke();
      textLines(c, pw * 0.08, -ph * 0.32, pw * 0.36, 7, ph * 0.075, '#B5B2AA', r, 1.4);
      c.restore();
    });
    c.save(); c.translate(w * 0.62, h * 0.82); c.rotate(-0.5);
    rect(c, -w * 0.3, -5, w * 0.5, 10, '#E8B23A'); rect(c, w * 0.2, -5, w * 0.04, 10, '#E8C9A0');
    c.fillStyle = '#333'; c.beginPath(); c.moveTo(w * 0.24, -2); c.lineTo(w * 0.26, 0); c.lineTo(w * 0.24, 2); c.fill();
    rect(c, -w * 0.33, -5, w * 0.03, 10, '#C9504A'); c.restore();
    c.save(); c.translate(w * 0.86, h * 0.5); c.rotate(Math.PI / 2 - 0.08);
    rect(c, -h * 0.4, -12, h * 0.8, 24, '#D9DCDD');
    for (var t = 0; t < 40; t++) rect(c, -h * 0.4 + t * h * 0.02, -12, 1, t % 5 ? 5 : 10, '#333');
    c.restore();
    grain(c, w, h, r, 90);
  }

  /* ================= ARCHIVE FIELD ================= */
  function drawField(c, w, h, v, r, m) {
    var hue = m.hue || '#333';
    rect(c, 0, 0, w, h, hue); grain(c, w, h, r, 60);
    var ink = '#F4F2EC', letter = (m.label || 'V').charAt(0);
    c.save(); c.globalAlpha = 0.14; c.strokeStyle = ink;
    for (var i = 1; i < 6; i++) { c.beginPath(); c.moveTo(w * i / 6, 0); c.lineTo(w * i / 6, h); c.stroke(); }
    c.restore();
    var layouts = [[0.08, 0.92, 1.1], [0.5, 0.85, 0.9], [0.12, 0.7, 0.7], [0.3, 1.0, 1.2], [0.6, 0.8, 0.8], [0.05, 0.95, 1.0]];
    var L = layouts[v % layouts.length];
    text(c, letter, w * L[0], h * L[1], h * L[2], ink);
    text(c, m.label || '', w * 0.06, h * 0.1, Math.max(9, w * 0.035), ink);
    text(c, String(m.year || ''), w * 0.94, h * 0.1, Math.max(9, w * 0.035), ink, { align: 'right' });
  }

  var DRAW = { halde: drawHalde, kanaal: drawKanaal, saltwater: drawSaltwater, lenz: drawLenz, atlas: drawAtlas, mono: drawMono, vrij: drawVrij, basalt: drawBasalt, studio: drawStudio, field: drawField };

  /* ---------------- renderer ---------------- */
  var PLACEHOLDER_GRAY = '#D4D4D4';
  var registry = [];
  var imgCache = {};
  function drawProcedural(c, key, m, cssW, cssH, extra) {
    var fn = DRAW[m.motif];
    if (fn) {
      try { fn(c, cssW, cssH, m.variant || 0, rng(hash(key)), extra || m); return; } catch (_) {}
    }
    c.fillStyle = PLACEHOLDER_GRAY;
    c.fillRect(0, 0, cssW, cssH);
  }
  function getImg(url, onReady, onFail) {
    var entry = imgCache[url];
    if (entry) {
      if (entry.ready) { onReady(entry.img); }
      else if (entry.failed) { if (onFail) onFail(); }
      else { entry.cbs.push({ ok: onReady, fail: onFail }); }
      return;
    }
    var img = new Image();
    img.crossOrigin = 'anonymous';
    entry = { img: img, ready: false, failed: false, cbs: [{ ok: onReady, fail: onFail }] };
    imgCache[url] = entry;
    img.onload = function () {
      entry.ready = true;
      var cbs = entry.cbs.slice();
      entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.ok) cb.ok(img); });
    };
    img.onerror = function () {
      entry.failed = true;
      var cbs = entry.cbs.slice();
      entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.fail) cb.fail(); });
    };
    img.src = url;
  }
  function drawCover(c, img, cssW, cssH) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.max(cssW / iw, cssH / ih);
    var sw = cssW / scale, sh = cssH / scale;
    var sx = (iw - sw) * 0.5, sy = (ih - sh) * 0.5;
    c.drawImage(img, sx, sy, sw, sh, 0, 0, cssW, cssH);
  }
  function drawTo(canvas, key, cssW, cssH, extra) {
    var m = MEDIA[key]; if (!m || !cssW || !cssH) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
    if (canvas.width !== W) canvas.width = W; if (canvas.height !== H) canvas.height = H;
    var c = canvas.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.__drawn = cssW + 'x' + cssH;
    canvas.__key = key;
    if (m.imageUrl && !(extra && extra.fallback)) {
      c.fillStyle = PLACEHOLDER_GRAY;
      c.fillRect(0, 0, cssW, cssH);
      getImg(m.imageUrl, function (img) {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawCover(ctx, img, cssW, cssH);
      }, function () {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawProcedural(ctx, key, m, cssW, cssH, extra);
      });
    } else {
      drawProcedural(c, key, m, cssW, cssH, extra);
    }
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; flush(); }); }
  function flush() {
    registry = registry.filter(function (it) { return it.canvas.isConnected; });
    registry.forEach(function (it) {
      var b = it.host.getBoundingClientRect(); var w = it.host.clientWidth, h = it.host.clientHeight;
      if (!w || !h || !b.width) return;
      var sig = w + 'x' + h; if (it.canvas.__drawn === sig) return;
      drawTo(it.canvas, it.key, w, h, it.extra);
    });
  }
  var ro = ('ResizeObserver' in window) ? new ResizeObserver(schedule) : null;
  if (!ro) window.addEventListener('resize', schedule);

  function mount(host, key, extra) {
    var m = MEDIA[key]; host.textContent = '';
    host.setAttribute('data-plate', key);
    if (m && m.imageUrl) {
      var img = document.createElement('img');
      img.crossOrigin = 'anonymous';
      img.alt = m.alt || '';
      img.decoding = 'async';
      img.loading = host.id === 'caseHero' ? 'eager' : 'lazy';
      img.onerror = function () {
        if (img.__fallback) return;
        img.__fallback = true;
        if (imgCache[m.imageUrl]) imgCache[m.imageUrl].failed = true;
        host.textContent = '';
        var cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (m && m.alt) || 'Placeholder');
        host.appendChild(cv);
        var fbExtra = extra ? Object.assign({}, extra, { fallback: true }) : { fallback: true };
        var item = { host: host, canvas: cv, key: key, extra: fbExtra };
        registry.push(item); if (ro) ro.observe(host);
        schedule();
      };
      img.src = m.imageUrl;
      host.appendChild(img);
      return img;
    }
    var cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (m && m.alt) || 'Placeholder');
    host.appendChild(cv);
    var item = { host: host, canvas: cv, key: key, extra: extra };
    registry.push(item); if (ro) ro.observe(host);
    schedule();
    return cv;
  }
  function redrawAll() { registry.forEach(function (it) { it.canvas.__drawn = ''; }); schedule(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrawAll);

  window.MEDIA = MEDIA;
  window.Plates = { mount: mount, drawTo: drawTo, redrawAll: redrawAll, flush: flush };
})();
