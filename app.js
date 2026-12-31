/* VELDEN — app. Classic script, hash router, FLIP work field. */
(function () {
  'use strict';
  var D = window.VELDEN_DATA, MEDIA = window.MEDIA, Plates = window.Plates;
  var view = document.getElementById('view');
  var hdr = document.getElementById('hdr');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  var EASE = 'cubic-bezier(.2,.7,.1,1)';
  var GLYPHS = ['¶', '§', '†', '‡', '⁂', '&', '※', '◊'];
  var ROUTE_GLYPH = { home: 0, work: 1, 'case': 2, about: 5, contact: 6 };
  var state = { filter: 'all', view: 'mosaic', sort: 'year', currency: 'EUR', route: null, homeScroll: 0, flipFrom: null, letter: { need: 0, start: 1, budget: 1 } };

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function discLabel(ids) { return ids.map(function (id) { for (var i = 0; i < D.disciplines.length; i++) if (D.disciplines[i].id === id) return D.disciplines[i].label; return id; }).join(', '); }
  function byslug(s) { for (var i = 0; i < D.projects.length; i++) if (D.projects[i].slug === s) return D.projects[i]; return null; }
  function anim(el, kf, opt) { if (RM || !el.animate) return null; try { return el.animate(kf, opt); } catch (e) { return null; } }
  var toastT;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2200); }
  function copy(text, msg) {
    function ok() { toast(msg || 'Copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, fallback); } else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); ok(); }
  }
  function timeIn(tz) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' });
      var parts = f.formatToParts(new Date()), o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      return { hm: o.hour + ':' + o.minute, h: parseInt(o.hour, 10), wd: o.weekday };
    } catch (e) { var d = new Date(); return { hm: ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2), h: d.getHours(), wd: 'Mon' }; }
  }
  function isOpen(desk) { var t = timeIn(desk.tz); var wd = ['Mon', 'Tue', 'Wed', 'Thu'].indexOf(t.wd) >= 0; return wd && t.h >= desk.hours[0] && t.h < desk.hours[1]; }
  function fv(form, n) { return form.elements.namedItem(n); }
  function sup(n) { return '<sup class="c">' + n + '</sup>'; }

  /* ---------- clocks ---------- */
  function tick() {
    var ams = D.studio.desks[0];
    $('#hdrClock').textContent = 'AMS ' + timeIn(ams.tz).hm;
    $$('[data-clock]').forEach(function (el) { el.textContent = timeIn(el.getAttribute('data-clock')).hm; });
    $$('[data-open]').forEach(function (el) {
      var d = D.studio.desks[+el.getAttribute('data-open')]; var o = isOpen(d);
      el.classList.toggle('is-open', o); el.lastChild.textContent = o ? 'at the desk now' : 'away — replies next working morning';
    });
  }
  var clockTimer = setInterval(tick, 1000);
  window.addEventListener('pagehide', function () { clearInterval(clockTimer); });

  /* ---------- logo glyph ---------- */
  var glyphEl = document.getElementById('glyph'), glyphNow = '¶', glyphT;
  function setGlyph(ch) {
    if (!glyphEl || ch === glyphNow) return; glyphNow = ch; clearTimeout(glyphT);
    if (RM) { glyphEl.textContent = ch; return; }
    glyphEl.classList.add('is-out');
    glyphT = setTimeout(function () {
      glyphEl.textContent = ch; glyphEl.classList.remove('is-out'); glyphEl.classList.add('is-in');
      void glyphEl.offsetWidth; glyphEl.classList.remove('is-in');
    }, 150);
  }

  /* ---------- scroll ---------- */
  var scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return; scrollQueued = true;
    requestAnimationFrame(function () {
      scrollQueued = false;
      var y = window.scrollY || window.pageYOffset;
      var isHome = !state.route || state.route.name === 'home';
      hdr.classList.toggle('is-compact', !isHome && y > 60);
      var base = ROUTE_GLYPH[state.route ? state.route.name : 'home'] || 0;
      setGlyph(GLYPHS[(base + Math.floor(y / 640)) % GLYPHS.length]);
      var ctrl = $('.ctrl'); if (ctrl) { var hdrH = hdr ? hdr.getBoundingClientRect().height : 0; ctrl.classList.toggle('is-stuck', ctrl.getBoundingClientRect().top <= hdrH + 0.5 && y > 200); }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal(root) { $$('.rv', root).forEach(function (el) { if (io && !RM) io.observe(el); else el.classList.add('is-in'); }); }

  /* ---------- cursor ---------- */
  var cur = $('#cursor'), curLbl = $('#cursorLbl'), mx = -100, my = -100, cx = -100, cy = -100, curRAF = null, curLabel = '';
  if (FINE) {
    document.documentElement.classList.add('has-cursor');
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY; cur.classList.add('is-on');
      var t = e.target.closest ? e.target : null;
      var lab = t && t.closest('[data-cursor]');
      var label = lab ? lab.getAttribute('data-cursor') : '';
      if (label !== curLabel) {
        curLabel = label; curLbl.textContent = label;
        if (label) { cur.style.setProperty('--cw', (curLbl.scrollWidth + 2) + 'px'); }
        cur.classList.toggle('is-label', !!label);
      }
      cur.classList.toggle('is-link', !label && !!(t && t.closest('a,button,[role="button"],input[type="range"]')));
      if (!curRAF) curRAF = requestAnimationFrame(curLoop);
    }, { passive: true });
    document.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
  }
  function curLoop() {
    cx += (mx - cx) * 0.32; cy += (my - cy) * 0.32;
    cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    if (Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3) curRAF = requestAnimationFrame(curLoop); else curRAF = null;
  }

  /* ---------- menu ---------- */
  var menu = $('#menu'), menuBtn = $('#menuBtn');
  function closeMenu() { if (menu.hidden) return; menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'Menu'; setTimeout(function () { menu.hidden = true; }, 300); }
  menuBtn.addEventListener('click', function () {
    if (menu.hidden) { menu.hidden = false; void menu.offsetWidth; menu.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.textContent = 'Close'; }
    else closeMenu();
  });
  $('.skip').addEventListener('click', function (e) { e.preventDefault(); view.focus(); });

  /* =========================================================
     HOME
     ========================================================= */
  var MOSAIC = [
    { gc: '1 / span 5', mt: '0px' }, { gc: '7 / span 3', mt: '140px' }, { gc: '10 / span 3', mt: '0px' },
    { gc: '2 / span 4', mt: '0px' }, { gc: '7 / span 6', mt: '60px' },
    { gc: '1 / span 3', mt: '80px' }, { gc: '5 / span 4', mt: '0px' }, { gc: '10 / span 3', mt: '180px' }
  ];
  var MOSAIC_M = [
    { gc: '1 / span 4', mt: '0px' }, { gc: '1 / span 2', mt: '0px' }, { gc: '3 / span 2', mt: '64px' },
    { gc: '2 / span 3', mt: '0px' }, { gc: '1 / span 3', mt: '0px' }, { gc: '1 / span 2', mt: '40px' }, { gc: '3 / span 2', mt: '0px' }, { gc: '1 / span 4', mt: '0px' }
  ];

  function countFor(id) { if (id === 'all') return D.projects.length; return D.projects.filter(function (p) { return p.disc.indexOf(id) >= 0; }).length; }

  function renderHome() {
    var desks = D.studio.desks;
    var tiles = D.projects.map(function (p, i) {
      var key = p.plates[0], r = MEDIA[key].ratio;
      return '<a class="tile" href="#case/' + p.slug + '" data-slug="' + p.slug + '" data-disc="' + p.disc.join(' ') + '" data-cursor="View case" style="--r:' + r.toFixed(4) + '">' +
        '<div class="tile__media" data-key="' + key + '"></div>' +
        '<div class="tile__cap"><span class="tile__t">' + esc(p.title) + '</span><span class="tile__y t-meta">' + p.year + ' · ' + p.disc.map(function (d) { return { brand: 'BR', type: 'TY', art: 'AD' }[d]; }).join('/') + '</span>' +
        '<span class="tile__d">' + esc(p.lede) + '</span></div></a>';
    }).join('');
    var filters = [{ id: 'all', label: 'All' }].concat(D.disciplines).map(function (d) {
      return '<button type="button" data-filter="' + d.id + '"' + (state.filter === d.id ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(d.label) + sup(countFor(d.id)) + '</button>';
    }).join('');
    var views = ['mosaic', 'grid', 'strip'].map(function (v) {
      return '<button type="button" data-view="' + v + '"' + (state.view === v ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + v.charAt(0).toUpperCase() + v.slice(1) + '</button>';
    }).join('');
    var dbox = [{ id: 'all', abbr: 'All', label: 'every discipline' }].concat(D.disciplines).map(function (d) {
      return '<button type="button" data-filter="' + d.id + '" data-cursor="Filter"' + (state.filter === d.id ? ' class="is-on"' : '') + ' aria-label="Filter: ' + esc(d.label || d.abbr) + '">' + d.abbr + '<span class="dbox__k">' + countFor(d.id) + '</span></button>';
    }).join('');

    view.innerHTML =
      '<section class="hero">' +
        '<div class="grid12 hero__top t-meta">' +
          '<div class="hero__coords"><div class="lbl">Index</div><div class="muted">' + desks[0].coords + ' — ' + desks[1].coords + '</div><div class="muted tnum">AMS <span data-clock="' + desks[0].tz + '">--:--</span> · BSL <span data-clock="' + desks[1].tz + '">--:--</span></div></div>' +
          '<ul class="hero__now">' + D.currently.map(function (c) { return '<li><span class="muted">' + c.k + '</span><span>' + esc(c.v) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="hero__avail"><i class="dot dot--signal"></i>' + esc(D.studio.availability) + '</div>' +
        '</div>' +
        '<div></div>' +
        '<div class="grid12 hero__base">' +
          '<div class="hero__id"><div class="dbox" role="group" aria-label="Filter work by discipline">' + dbox + '</div>' +
          '<h1 class="t-xl hero__name">Mara Velden</h1></div>' +
          '<div class="hero__line"><p class="t-d">' + esc(D.studio.line) + '</p><a class="arrlink ul" href="#contact">Start a commission <span aria-hidden="true">→</span></a></div>' +
        '</div>' +
      '</section>' +
      '<div class="ctrl grid12" id="ctrl">' +
        '<div class="ctrl__title">Selected work' + sup(D.projects.length) + '</div>' +
        '<div class="ctrl__filters blist" role="group" aria-label="Discipline">' + filters + '</div>' +
        '<div class="ctrl__views blist" role="group" aria-label="Layout">' + views + '</div>' +
      '</div>' +
      '<div class="field" id="field" data-view="' + state.view + '">' + tiles + '</div>' +
      '<div class="strip-nav t-meta' + (state.view === 'strip' ? ' is-on' : '') + '" id="stripNav"><button type="button" data-strip="-1">← previous</button><div class="bar"><i id="stripBar"></i></div><button type="button" data-strip="1">next →</button></div>' +
      '<section class="sec grid12">' +
        '<div class="sec__lbl rv">Practice</div>' +
        '<div class="statement rv"><p class="t-d">Independent since 2014. One desk on the IJ, one on the Rhine, three people and six projects a year. We draw the letters ourselves, so every identity speaks in a voice that belongs to the client — not to a licence.</p>' +
        '<a class="arrlink ul" href="#about">Read the practice <span aria-hidden="true">→</span></a></div>' +
      '</section>' +
      '<section class="sec">' +
        '<div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv">Capabilities</div></div>' +
        '<div class="caps rv">' + D.services.map(function (s, i) {
          return '<div class="caps__row"><div class="caps__k t-d">' + esc(s.label) + '</div><div class="caps__v">' + esc(s.items.join(', ')) + '</div><div class="caps__n">0' + (i + 1) + '</div></div>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="cta"><p class="t-d rv">Have a name that needs a voice? Write before the brief is finished — it is the best time to start.</p>' +
        '<a class="btn-signal rv" href="#contact">Start a commission →</a></section>';

    var field = $('#field');
    $$('.tile__media', field).forEach(function (m) { Plates.mount(m, m.getAttribute('data-key')); });
    applyFilterClasses(field);
    applyMosaic(field);
    bindField(field);

    $$('[data-filter]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-filter'); if (id === state.filter) return;
        var fromHero = !!b.closest('.dbox');
        state.filter = id; syncButtons();
        flip(field, function () { applyFilterClasses(field); applyMosaic(field); });
        if (fromHero) { var hdrH = hdr ? hdr.getBoundingClientRect().height : 0; var top = $('#ctrl').getBoundingClientRect().top + window.scrollY - hdrH; if (top > window.scrollY + 10) window.scrollTo({ top: top, behavior: RM ? 'auto' : 'smooth' }); }
      });
    });
    $$('[data-view]', $('#ctrl')).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view'); if (v === state.view) return;
        state.view = v; syncButtons();
        flip(field, function () { field.setAttribute('data-view', v); field.scrollLeft = 0; applyMosaic(field); $('#stripNav').classList.toggle('is-on', v === 'strip'); });
        updateStripBar();
      });
    });
    $$('[data-strip]', view).forEach(function (b) {
      b.addEventListener('click', function () { field.scrollBy({ left: (+b.getAttribute('data-strip')) * field.clientWidth * 0.7, behavior: RM ? 'auto' : 'smooth' }); });
    });
    field.addEventListener('scroll', updateStripBar, { passive: true });
    updateStripBar();
  }

  function syncButtons() {
    $$('[data-filter]', view).forEach(function (b) { var on = b.getAttribute('data-filter') === state.filter; b.classList.toggle('is-on', on); if (!b.closest('.dbox')) b.setAttribute('aria-pressed', on); });
    $$('#ctrl [data-view]').forEach(function (b) { var on = b.getAttribute('data-view') === state.view; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  }
  function applyFilterClasses(field) {
    $$('.tile', field).forEach(function (t) { var on = state.filter === 'all' || t.getAttribute('data-disc').split(' ').indexOf(state.filter) >= 0; t.classList.toggle('is-out', !on); });
  }
  function applyMosaic(field) {
    var vis = $$('.tile:not(.is-out)', field);
    vis.forEach(function (t, i) {
      var a = MOSAIC[i % MOSAIC.length], b = MOSAIC_M[i % MOSAIC_M.length];
      t.style.setProperty('--gc', a.gc); t.style.setProperty('--mt', a.mt);
      t.style.setProperty('--gcm', b.gc); t.style.setProperty('--mtm', b.mt);
    });
  }
  function updateStripBar() {
    var f = $('#field'), bar = $('#stripBar'); if (!f || !bar) return;
    var max = f.scrollWidth - f.clientWidth, vis = f.clientWidth / Math.max(1, f.scrollWidth);
    bar.style.width = (vis * 100).toFixed(1) + '%';
    bar.style.transform = 'translateX(' + (max > 0 ? (f.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0).toFixed(1) + '%)';
  }

  /* ---- FLIP engine ---- */
  function snapshotCanvas(src, w, h) {
    var c = document.createElement('canvas'); var dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr));
    try {
      var iw = src && (src.naturalWidth || src.width), ih = src && (src.naturalHeight || src.height);
      if (iw && ih) {
        var scale = Math.max(c.width / iw, c.height / ih);
        var sw = c.width / scale, sh = c.height / scale;
        c.getContext('2d').drawImage(src, (iw - sw) * 0.5, (ih - sh) * 0.5, sw, sh, 0, 0, c.width, c.height);
      }
    } catch (e) {}
    return c;
  }
  function flip(field, mutate) {
    var tiles = $$('.tile', field), first = new Map();
    tiles.forEach(function (t) {
      if (t.classList.contains('is-out')) return;
      var m = t.querySelector('.tile__media'); var r = m.getBoundingClientRect();
      first.set(t, { m: r, c: t.querySelector('.tile__cap').getBoundingClientRect() });
    });
    field.classList.remove('is-hovering'); tiles.forEach(function (t) { t.classList.remove('is-hot'); });
    tiles.forEach(function (t) { t.getAnimations && t.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); }); });
    mutate();
    Plates.flush();
    var ghosts = $('#ghosts'), sx = window.scrollX, sy = window.scrollY, n = 0;
    tiles.forEach(function (t) {
      var f = first.get(t), out = t.classList.contains('is-out');
      var media = t.querySelector('.tile__media'), cap = t.querySelector('.tile__cap');
      if (out && f) {
        if (RM) return;
        if (f.m.bottom < -50 || f.m.top > window.innerHeight + 50) return;
        var g = document.createElement('div'); g.className = 'ghost';
        g.style.cssText = 'left:' + (f.m.left + sx) + 'px;top:' + (f.m.top + sy) + 'px;width:' + f.m.width + 'px;height:' + f.m.height + 'px';
        g.appendChild(snapshotCanvas(media.querySelector('img, canvas'), f.m.width, f.m.height));
        ghosts.appendChild(g); void g.offsetWidth;
        g.style.opacity = '0'; g.style.transform = 'scale(.92)';
        setTimeout(function () { g.remove(); }, 520);
        return;
      }
      if (out) return;
      var l = media.getBoundingClientRect();
      if (!f) {
        anim(t, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 120 + (n++) * 45, easing: EASE, fill: 'backwards' });
        return;
      }
      var dx = f.m.left - l.left, dy = f.m.top - l.top, kx = f.m.width / Math.max(1, l.width), ky = f.m.height / Math.max(1, l.height);
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(kx - 1) < 0.005 && Math.abs(ky - 1) < 0.005) return;
      var opts = { duration: 620, easing: EASE };
      anim(t, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], opts);
      anim(media, [{ transform: 'scale(' + kx + ',' + ky + ')' }, { transform: 'none' }], opts);
      anim(cap, [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], opts);
    });
  }

  var routeCleanups = [];
  function flushRouteCleanups() {
    while (routeCleanups.length) {
      try { routeCleanups.pop()(); } catch (_) {}
    }
  }

  function bindField(field) {
    var hot = null, dragging = false, moved = 0, startX = 0, startL = 0;
    field.addEventListener('mousemove', function (e) {
      if (dragging) return;
      var t = e.target.closest('.tile');
      if (t !== hot) { if (hot) hot.classList.remove('is-hot'); hot = t; if (t) t.classList.add('is-hot'); field.classList.toggle('is-hovering', !!t); }
      if (t) {
        var r = t.querySelector('.tile__media').getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width - 0.5) * -16, py = ((e.clientY - r.top) / r.height - 0.5) * -16;
        t.style.setProperty('--px', px.toFixed(1) + 'px'); t.style.setProperty('--py', py.toFixed(1) + 'px');
      }
    });
    field.addEventListener('mouseleave', function () { if (hot) hot.classList.remove('is-hot'); hot = null; field.classList.remove('is-hovering'); });
    field.addEventListener('mousedown', function (e) {
      if (state.view !== 'strip' || e.button !== 0) return;
      dragging = true; moved = 0; startX = e.clientX; startL = field.scrollLeft; field.classList.add('is-drag'); e.preventDefault();
    });
    var onWinMove = function (e) { if (!dragging) return; moved = Math.max(moved, Math.abs(e.clientX - startX)); field.scrollLeft = startL - (e.clientX - startX); };
    var onWinUp = function () { if (!dragging) return; dragging = false; field.classList.remove('is-drag'); };
    window.addEventListener('mousemove', onWinMove);
    window.addEventListener('mouseup', onWinUp);
    routeCleanups.push(function () { window.removeEventListener('mousemove', onWinMove); window.removeEventListener('mouseup', onWinUp); });
    field.addEventListener('wheel', function (e) {
      if (state.view !== 'strip' || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var max = field.scrollWidth - field.clientWidth;
      if ((e.deltaY > 0 && field.scrollLeft < max - 1) || (e.deltaY < 0 && field.scrollLeft > 1)) { field.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    field.addEventListener('click', function (e) {
      var t = e.target.closest('.tile'); if (!t) return;
      if (moved > 6) { e.preventDefault(); moved = 0; return; }
      var r = t.querySelector('.tile__media').getBoundingClientRect();
      state.flipFrom = { slug: t.getAttribute('data-slug'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } };
    });
  }

  /* =========================================================
     WORK — ledger
     ========================================================= */
  function allRows() {
    var rows = D.projects.map(function (p) { return { title: p.title, disc: p.disc, sector: p.sector, city: p.city, year: p.year, slug: p.slug, key: p.plates[0] }; });
    D.archive.forEach(function (a, i) { rows.push({ title: a.title, disc: a.disc, sector: a.sector, city: a.city, year: a.year, slug: null, key: 'archive-' + i, extra: { hue: a.hue, label: a.title, year: a.year } }); });
    return rows;
  }
  function sortRows(rows) {
    var s = state.sort;
    return rows.slice().sort(function (a, b) {
      if (s === 'name') return a.title.localeCompare(b.title);
      if (s === 'discipline') return discLabel(a.disc).localeCompare(discLabel(b.disc)) || b.year - a.year;
      return b.year - a.year || a.title.localeCompare(b.title);
    });
  }
  function renderWork() {
    var rows = allRows();
    var filters = [{ id: 'all', label: 'All' }].concat(D.disciplines).map(function (d) {
      var n = d.id === 'all' ? rows.length : rows.filter(function (r) { return r.disc.indexOf(d.id) >= 0; }).length;
      return '<button type="button" data-wfilter="' + d.id + '"' + (state.filter === d.id ? ' class="is-on"' : '') + '>' + esc(d.label) + sup(n) + '</button>';
    }).join('');
    var sorts = ['year', 'name', 'discipline'].map(function (s) { return '<button type="button" data-sort="' + s + '"' + (state.sort === s ? ' class="is-on"' : '') + '>' + s + '</button>'; }).join('');
    view.innerHTML =
      '<section class="whead grid12"><div class="whead__t"><span aria-hidden="true">⁝</span><h1 class="t-d">All projects' + sup(rows.length) + '</h1></div>' +
      '<p class="whead__d t-d">Twelve years of identities, typefaces and printed things. Eight are written up in full; the rest live in the archive and in the flat files in Basel.</p></section>' +
      '<div class="wbar grid12"><div class="wbar__f blist" role="group" aria-label="Discipline">' + filters + '</div>' +
      '<div class="wbar__s blist" role="group" aria-label="Sort"><span class="muted">Sort</span>' + sorts + '</div></div>' +
      '<div class="ledger" id="ledger" role="list">' +
        '<div class="lrow lrow--head" role="presentation"><span class="l-name">Project</span><span class="l-disc">Discipline</span><span class="l-sec">Sector</span><span class="l-city">City</span><span class="l-year">Year</span></div>' +
        sortRows(rows).map(rowHTML).join('') +
      '</div>';
    var ledger = $('#ledger');
    applyLedgerFilter();
    bindLedger(ledger);
    $$('[data-wfilter]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.filter = b.getAttribute('data-wfilter');
        $$('[data-wfilter]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        flipRows(ledger, applyLedgerFilter);
      });
    });
    $$('[data-sort]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        state.sort = b.getAttribute('data-sort');
        $$('[data-sort]', view).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        flipRows(ledger, function () {
          var map = {}; $$('.lrow[data-key]', ledger).forEach(function (r) { map[r.getAttribute('data-key')] = r; });
          sortRows(allRows()).forEach(function (r) { ledger.appendChild(map[r.key]); });
        });
      });
    });
  }
  function rowHTML(r) {
    var inner = '<span class="l-name"><span>' + esc(r.title) + '</span>' + (r.slug ? '' : '<span class="l-tag">Archive</span>') + '</span>' +
      '<span class="l-disc">' + esc(discLabel(r.disc)) + '</span><span class="l-sec">' + esc(r.sector) + '</span><span class="l-city">' + esc(r.city) + '</span><span class="l-year">' + r.year + '</span>';
    var attrs = ' data-key="' + r.key + '" data-disc="' + r.disc.join(' ') + '" role="listitem"' + (r.extra ? ' data-hue="' + r.extra.hue + '" data-label="' + esc(r.title) + '" data-year="' + r.year + '"' : '');
    return r.slug ? '<a class="lrow" href="#case/' + r.slug + '" data-slug="' + r.slug + '" data-cursor="View case"' + attrs + '>' + inner + '</a>'
      : '<div class="lrow" tabindex="0" data-cursor="Archive"' + attrs + '>' + inner + '</div>';
  }
  function applyLedgerFilter() {
    $$('#ledger .lrow[data-key]').forEach(function (r) { var on = state.filter === 'all' || r.getAttribute('data-disc').split(' ').indexOf(state.filter) >= 0; r.classList.toggle('is-gone', !on); });
  }
  function flipRows(ledger, mutate) {
    var rows = $$('.lrow[data-key]', ledger), first = new Map();
    rows.forEach(function (r) { if (!r.classList.contains('is-gone')) first.set(r, r.getBoundingClientRect().top); });
    mutate();
    var n = 0;
    rows.forEach(function (r) {
      if (r.classList.contains('is-gone')) return;
      var top = r.getBoundingClientRect().top, f = first.get(r);
      if (f === undefined) { anim(r, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60 + (n++) * 25, easing: EASE, fill: 'backwards' }); return; }
      if (Math.abs(f - top) > 0.5) anim(r, [{ transform: 'translateY(' + (f - top) + 'px)' }, { transform: 'none' }], { duration: 560, easing: EASE });
    });
  }
  var pv = { el: null, x: 0, y: 0, tx: 0, ty: 0, raf: null, key: null };
  function bindLedger(ledger) {
    var prev = $('#preview'); pv.el = prev; prev.innerHTML = '<div class="pv"><canvas></canvas></div>';
    var box = prev.firstChild, canvas = box.firstChild, hot = null;
    function show(row) {
      var key = row.getAttribute('data-key'); if (pv.key === key) return; pv.key = key;
      var ratio = MEDIA[key].ratio, w = 300, h = Math.round(w / ratio);
      box.style.height = h + 'px';
      var extra = row.getAttribute('data-hue') ? { hue: row.getAttribute('data-hue'), label: row.getAttribute('data-label'), year: row.getAttribute('data-year') } : null;
      Plates.drawTo(canvas, key, w, h, extra);
      anim(box, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 340, easing: 'ease' });
    }
    ledger.addEventListener('mousemove', function (e) {
      var row = e.target.closest('.lrow[data-key]');
      if (row !== hot) { if (hot) hot.classList.remove('is-hot'); hot = row; if (row) { row.classList.add('is-hot'); show(row); } ledger.classList.toggle('is-hovering', !!row); prev.classList.toggle('is-on', !!row); }
      pv.tx = e.clientX + 24; pv.ty = e.clientY - 40;
      var ph = box.offsetHeight || 220; if (pv.ty + ph > window.innerHeight - 12) pv.ty = window.innerHeight - ph - 12;
      if (pv.tx + 312 > window.innerWidth) pv.tx = e.clientX - 324;
      if (!pv.raf) pv.raf = requestAnimationFrame(pvLoop);
    });
    ledger.addEventListener('mouseleave', function () { if (hot) hot.classList.remove('is-hot'); hot = null; pv.key = null; ledger.classList.remove('is-hovering'); prev.classList.remove('is-on'); });
    ledger.addEventListener('click', function (e) {
      var row = e.target.closest('a.lrow'); if (!row) return;
      if (prev.classList.contains('is-on')) { var r = box.getBoundingClientRect(); state.flipFrom = { slug: row.getAttribute('data-slug'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; }
    });
    ledger.addEventListener('keydown', function (e) { var row = e.target.closest('div.lrow'); if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toast(row.getAttribute('data-label') + ' — in the Basel flat files, not online.'); } });
    ledger.addEventListener('click', function (e) { var row = e.target.closest('div.lrow[data-key]'); if (row) toast(row.getAttribute('data-label') + ' — in the Basel flat files, not online.'); });
  }
  function pvLoop() {
    if (!pv.el) { pv.raf = null; return; }
    pv.x += (pv.tx - pv.x) * 0.2; pv.y += (pv.ty - pv.y) * 0.2;
    pv.el.style.transform = 'translate3d(' + pv.x.toFixed(1) + 'px,' + pv.y.toFixed(1) + 'px,0)';
    if (Math.abs(pv.tx - pv.x) > 0.3 || Math.abs(pv.ty - pv.y) > 0.3) pv.raf = requestAnimationFrame(pvLoop); else pv.raf = null;
  }

  /* =========================================================
     CASE
     ========================================================= */
  function plateFig(key, cls, cap, figNo) {
    var m = MEDIA[key], r = m ? m.ratio : 1.333;
    var capHtml = '';
    if (cap !== false && m) {
      capHtml = figNo
        ? '<figcaption><span>' + esc(m.alt) + '</span><span class="ig-no">Fig. ' + figNo + '</span></figcaption>'
        : '<figcaption>' + esc(m.alt) + '</figcaption>';
    }
    return '<figure class="' + (cls || '') + '"><div class="plate" data-key="' + key + '" style="aspect-ratio:' + r.toFixed(4) + '"></div>' + capHtml + '</figure>';
  }
  function renderEdRuled(ed) {
    if (!ed) return '';
    return '<section class="ed-ruled rv">' +
      '<div class="ed-ruled__top grid12">' +
        '<div class="ed-ruled__scope"><div class="ed-ruled__k">Scope</div><ul>' + ed.scope.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ed-ruled__feat"><div class="ed-ruled__k">Featured</div><ul>' + ed.featured.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ed-ruled__yr"><div class="ed-ruled__k">Year</div><ul><li class="tnum">' + esc(ed.yearLabel) + '</li></ul></div>' +
      '</div>' +
      '<div class="ed-ruled__hr"></div>' +
      '<div class="ed-ruled__main grid12">' +
        '<div class="ed-ruled__lbl">' + esc(ed.label) + '</div>' +
        '<div class="ed-ruled__col">' +
          '<p class="ed-ruled__thesis">' + esc(ed.thesis) + '</p>' +
          '<div class="ed-ruled__sub">' + ed.cols.map(function (c) {
            return '<div class="ed-ruled__item"><h3>' + esc(c.title) + '</h3><p>' + esc(c.body) + '</p></div>';
          }).join('') + '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }
  function renderEdTrio(ed) {
    if (!ed) return '';
    return '<section class="ed-trio rv">' +
      '<div class="ed-trio__top grid12">' +
        '<h2 class="ed-trio__h">' + esc(ed.headline) + '</h2>' +
        '<div class="ed-trio__kick">' + ed.kicker.map(function (k) { return '<div>' + esc(k) + '</div>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="ed-trio__cols grid12">' +
        '<div class="ed-trio__c"><h3>Context</h3><p>' + esc(ed.context) + '</p></div>' +
        '<div class="ed-trio__c"><h3>Challenge</h3><p>' + esc(ed.challenge) + '</p></div>' +
        '<div class="ed-trio__c"><h3>Our work</h3><ul class="ed-trio__list">' + ed.work.map(function (w) {
          return '<li><span class="ed-trio__x" aria-hidden="true">×</span><span>' + esc(w) + '</span></li>';
        }).join('') + '</ul></div>' +
      '</div>' +
    '</section>';
  }
  function renderEdTrifold(ed, keys) {
    if (!ed) return '';
    var platesHtml = keys && keys.length ? '<div class="ed-tri__plates">' + keys.map(function (k) {
      var m = MEDIA[k];
      return '<figure><div class="plate" data-key="' + k + '"></div>' + (m ? '<figcaption>' + esc(m.alt) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>' : '';
    return '<section class="ed-trifold rv"><div class="ed-tri__sheet">' +
      '<div class="ed-tri__top grid12">' +
        '<div class="ed-tri__essay"><h3>' + esc(ed.title) + '</h3>' + ed.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div>' +
        '<p class="ed-tri__pull">' + esc(ed.pull) + '</p>' +
      '</div>' +
      platesHtml +
      '<div class="ed-tri__notes">' + ed.notes.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div>' +
    '</div></section>';
  }
  function renderEdSpread(ed) {
    if (!ed) return '';
    return '<section class="ed-spread rv"><div class="ed-sp__grid">' +
      '<div class="ed-sp__left">' +
        '<div><div class="ed-sp__range">' + esc(ed.range) + '</div><h2 class="ed-sp__title">' + esc(ed.title) + '</h2></div>' +
        '<div class="ed-sp__foot"><span class="muted">' + esc(ed.folio) + '</span><div><div>' + esc(ed.codeTitle) + '</div><div class="ed-sp__code">' + esc(ed.code) + '</div></div></div>' +
      '</div>' +
      '<div class="ed-sp__right">' +
        '<div class="ed-sp__top">' +
          '<div><div class="ed-sp__k">Abstract</div><p class="ed-sp__abs">' + esc(ed.abstract) + '</p></div>' +
          '<div><div class="ed-sp__k">Notes</div><ul class="ed-sp__fn">' + ed.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<div class="ed-sp__epi">' + ed.epigraph.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' +
        '<div class="ed-sp__bot">' +
          '<div><div class="ed-sp__k">Keywords</div><div class="ed-sp__kw">' + ed.keywords.map(function (k) { return '<div>' + esc(k) + '</div>'; }).join('') + '</div></div>' +
          '<div class="ed-sp__essay">' + ed.essay.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="ed-sp__col">' + esc(ed.colophon) + '</div></div>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }
  function renderIgBento(keys) {
    if (!keys || keys.length < 3) return '';
    var m0 = MEDIA[keys[0]], m1 = MEDIA[keys[1]], m2 = MEDIA[keys[2]];
    return '<div class="ig-bento grid12 rv">' +
      '<figure class="ig-fig ig-bento__a"><div class="plate" data-key="' + keys[0] + '"></div><figcaption><span>' + esc(m0.alt) + '</span><span class="ig-no">Fig. 01</span></figcaption></figure>' +
      '<div class="ig-bento__stack">' +
        '<figure class="ig-fig"><div class="plate" data-key="' + keys[1] + '"></div><figcaption><span>' + esc(m1.alt) + '</span><span class="ig-no">Fig. 02</span></figcaption></figure>' +
        '<figure class="ig-fig"><div class="plate" data-key="' + keys[2] + '"></div><figcaption><span>' + esc(m2.alt) + '</span><span class="ig-no">Fig. 03</span></figcaption></figure>' +
      '</div>' +
    '</div>';
  }
  function renderIgTriptych(keys) {
    if (!keys || keys.length < 3) return '';
    return '<div class="ig-triptych grid12 rv">' + keys.map(function (k, idx) {
      var m = MEDIA[k];
      return '<figure class="ig-fig"><div class="plate" data-key="' + k + '"></div><figcaption><span>' + esc(m.alt) + '</span><span class="ig-no">Fig. 0' + (idx + 1) + '</span></figcaption></figure>';
    }).join('') + '</div>';
  }
  function renderIgOffset(keys) {
    if (!keys || keys.length < 2) return '';
    return '<div class="ig-offset grid12 rv">' +
      plateFig(keys[0], 'ig-fig ig-offset__a', true, '01') +
      plateFig(keys[1], 'ig-fig ig-offset__b', true, '02') +
    '</div>';
  }
  function renderCase(slug) {
    var p = byslug(slug);
    if (!p) {
      view.innerHTML = '<section class="chead grid12"><div class="chead__t"><h1 class="t-d">Not in the index.</h1></div><div class="chead__l"><p class="t-d">That project is either in the flat files or never happened.</p><a class="dotlink" href="#work" style="margin-top:20px"><i class="dot"></i>back to all projects</a></div></section><div style="height:40vh"></div>';
      return;
    }
    var i = D.projects.indexOf(p), next = D.projects[(i + 1) % D.projects.length], prevP = D.projects[(i - 1 + D.projects.length) % D.projects.length];
    var ed = p.editorial || {};
    var lay = p.layout || 'A';
    var meta = [['Client', p.client], ['Discipline', discLabel(p.disc)], ['Role', p.meta.role], ['Team', p.meta.team], ['Duration', p.meta.duration], ['City, year', p.city + ', ' + p.year]];
    var sec = function (s, cols, padTop) {
      if (!s) return '';
      return '<div class="cbody"' + (padTop === false ? ' style="padding-top:0"' : '') + '><div class="cblock grid12 rv"><div class="sec__lbl lbl">' + esc(s.label) + '</div>' +
        (cols ? '<div class="cblock__cols">' : '<div class="cblock__p' + (s.body.length === 1 ? ' t-d' : '') + '">') + s.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div></div></div>';
    };
    var quoteHtml = p.quote ? '<div class="quote grid12 rv"><blockquote><p class="t-d">“' + esc(p.quote.text) + '”</p><cite>' + esc(p.quote.by) + '</cite></blockquote></div>' : '';
    var specHtml = p.specimen ? '<section class="spec rv" aria-label="Type specimen"><div class="spec__head"><span>Specimen — ' + esc(p.specimen.name) + '</span><span>hover to open the spacing</span></div>' +
      '<div class="spec__glyph" aria-hidden="true">' + esc(p.specimen.glyph) + '</div>' +
      '<div class="spec__set">' + esc(p.specimen.set) + '</div>' +
      '<p class="spec__sample t-d" id="specSample" contenteditable="true" spellcheck="false" aria-label="Editable sample text">' + esc(p.specimen.sample) + '</p>' +
      '<label class="spec__range"><span>size</span><input type="range" min="16" max="72" value="28" id="specSize" aria-label="Sample size"><span class="tnum" id="specVal">28 px</span></label></section>' : '';
    var swatchHtml = p.swatches ? '<section class="swatches rv"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl" style="grid-column:1/-1">( colour ) click to copy</div></div><div class="grid12">' +
      p.swatches.map(function (s) { return '<div><button type="button" class="sw" data-hex="' + s.hex + '" data-cursor="Copy" style="background:' + s.hex + ';width:100%;display:block" aria-label="Copy ' + s.name + ' ' + s.hex + '"></button><div class="sw-cap"><span>' + esc(s.name) + '</span><span class="muted tnum">' + s.hex + '</span></div></div>'; }).join('') +
      '</div></section>' : '';
    var outsHtml = p.outcomes ? '<section class="outs rv"><div class="grid12">' + p.outcomes.map(function (o) { return '<div><div class="n">' + esc(o.n) + '</div><div class="k">' + esc(o.label) + '</div></div>'; }).join('') + '</div></section>' : '';

    var html =
      '<section class="chead grid12"><div class="chead__t"><h1 class="t-d">' + esc(p.title) + '</h1><span class="muted">' + p.year + ' — ' + esc(p.sector) + '</span></div>' +
      '<p class="chead__l t-d">' + esc(p.lede) + '</p></section>' +
      '<dl class="cmeta grid12">' + meta.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="chero"><div class="plate" id="caseHero" data-key="' + p.plates[0] + '"></div></div>';

    if (lay === 'A') {
      html +=
        sec(p.sections[0], false, true) +
        renderEdRuled(ed.ruled) +
        '<div class="pair grid12 rv" style="padding:0 var(--m)">' + plateFig(p.plates[1], 'pair__a') + plateFig(p.plates[2], 'pair__b') + '</div>' +
        sec(p.sections[1], true, false) +
        renderEdTrio(ed.trio) +
        quoteHtml +
        specHtml +
        renderEdTrifold(ed.trifold, [p.plates[3], p.plates[4], p.plates[5]]) +
        sec(p.sections[2], false, false) +
        renderEdSpread(ed.spread) +
        '<div class="wide rv">' + plateFig(p.plates[6], '', true) + '</div>';
    } else if (lay === 'B') {
      html +=
        '<div style="height:96px"></div>' +
        renderEdTrio(ed.trio) +
        renderIgBento([p.plates[1], p.plates[2], p.plates[3]]) +
        sec(p.sections[0], false, false) +
        renderEdSpread(ed.spread) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        specHtml +
        renderEdRuled(ed.ruled) +
        renderEdTrifold(ed.trifold, [p.plates[4], p.plates[5], p.plates[6]]) +
        sec(p.sections[2], false, false);
    } else if (lay === 'C') {
      html +=
        '<div style="height:96px"></div>' +
        renderEdSpread(ed.spread) +
        sec(p.sections[0], false, false) +
        renderIgOffset([p.plates[1], p.plates[2]]) +
        renderEdRuled(ed.ruled) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        renderIgTriptych([p.plates[3], p.plates[4], p.plates[5]]) +
        specHtml +
        renderEdTrio(ed.trio) +
        sec(p.sections[2], false, false) +
        '<div class="wide rv">' + plateFig(p.plates[6], '', true) + '</div>';
    } else {
      html +=
        sec(p.sections[0], false, true) +
        renderEdTrifold(ed.trifold, [p.plates[1], p.plates[2], p.plates[3]]) +
        renderEdTrio(ed.trio) +
        sec(p.sections[1], true, false) +
        quoteHtml +
        renderIgBento([p.plates[4], p.plates[5], p.plates[6]]) +
        specHtml +
        renderEdSpread(ed.spread) +
        sec(p.sections[2], false, false) +
        renderEdRuled(ed.ruled);
    }

    html += swatchHtml + outsHtml +
      '<section class="credits grid12 rv"><div class="sec__lbl">Credits</div><ul>' + p.credits.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></section>' +
      '<a class="next" href="#case/' + next.slug + '" data-cursor="Next case" data-next="' + next.slug + '"><div class="next__in grid12"><div class="next__l">( next )</div><div class="next__t t-xl">' + esc(next.title) + '</div><div class="next__p" data-key="' + next.plates[0] + '"></div></div></a>' +
      '<div class="next__prev t-meta"><a href="#case/' + prevP.slug + '">← ' + esc(prevP.title) + '</a><a href="#work">all projects ⁝</a></div>';
    view.innerHTML = html;
    $$('[data-key]', view).forEach(function (el) { Plates.mount(el, el.getAttribute('data-key')); });
    var size = $('#specSize');
    if (size) size.addEventListener('input', function () { $('#specSample').style.fontSize = size.value + 'px'; $('#specVal').textContent = size.value + ' px'; });
    $$('.sw', view).forEach(function (b) { b.addEventListener('click', function () { copy(b.getAttribute('data-hex'), b.getAttribute('data-hex') + ' copied'); }); });
    var nx = $('.next', view);
    nx.addEventListener('click', function () { var r = $('.next__p', nx).getBoundingClientRect(); state.flipFrom = { slug: nx.getAttribute('data-next'), rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; });
  }

  /* =========================================================
     ABOUT
     ========================================================= */
  var PAL = ['#E1FD62', '#FF4B4B', '#22FA3C', '#BC7AFF', '#018D70', '#BBEAFE', '#FEBDFB', '#ABABAB'];
  function renderAbout() {
    view.innerHTML =
      '<section class="ahead grid12"><div class="ahead__s"><p class="t-d">Most identities are typefaces in disguise. I started drawing letters because every brief I was handed already had one — buried in a building, a timetable, a ledger from 1884. The work is finding it, drawing it properly and then getting out of the way.</p>' +
        '<p class="muted" style="margin-top:22px">Mara Velden, founder. Studied at the Basel School of Design and Type & Media in The Hague.</p></div>' +
        '<div class="ahead__p" data-key="studio-desk"></div><div class="ahead__cap">The Amsterdam desk, Czaar Peterstraat.</div></section>' +
      '<section class="pillars"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv" style="grid-column:1/-1">Pillars</div></div><div class="grid12">' +
        D.pillars.map(function (p) { return '<article class="rv"><div class="pn">' + p.n + '</div><h3 class="t-d">' + esc(p.title) + '</h3><p>' + esc(p.body) + '</p></article>'; }).join('') + '</div></section>' +
      '<section class="mono-sec grid12"><div class="sec__lbl rv">Monogram</div><div class="mono-txt rv"><p>The studio mark is set on a grid of 3-pixel-radius cells, the smallest round our signage fabricators can mill.</p><p class="muted">Move across it. Each cell carries one of the eight inks we keep on the Riso in Basel.</p></div>' +
        '<div class="mono-cv rv" id="monoCv" data-cursor="Ink"><canvas aria-label="Interactive studio monogram MV"></canvas></div></section>' +
      '<section class="aledger"><div class="grid12" style="margin-bottom:22px"><div class="sec__lbl rv" style="grid-column:1/-1">Ledger</div></div><div class="ledger rv" id="aled">' +
        '<div class="lrow lrow--head"><span class="a-y">Year</span><span class="a-e">Entry</span><span class="a-p">Place</span></div>' +
        D.ledger.map(function (l) { return '<div class="lrow"><span class="a-y">' + l.year + '</span><span class="a-e">' + esc(l.event) + '</span><span class="a-p">' + esc(l.place) + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="clients grid12"><div class="sec__lbl rv">Worked with</div><p class="t-d rv">' + esc(D.clients.join(', ')) + '.</p></section>';
    Plates.mount($('.ahead__p', view), 'studio-desk');
    var led = $('#aled');
    led.addEventListener('mouseover', function (e) {
      var row = e.target.closest('.lrow:not(.lrow--head)');
      $$('.lrow', led).forEach(function (x) { x.classList.toggle('is-hot', x === row); });
      led.classList.toggle('is-hovering', !!row);
    });
    led.addEventListener('mouseleave', function () { led.classList.remove('is-hovering'); $$('.lrow', led).forEach(function (x) { x.classList.remove('is-hot'); }); });
    monogram($('#monoCv'));
  }
  function monogram(host) {
    var cv = host.querySelector('canvas'), ctx = cv.getContext('2d'), cells = [], cols = 0, rows = 0, cw = 0, W = 0, H = 0, raf = null, px = -999, py = -999;
    function build() {
      W = host.clientWidth; H = host.clientHeight; if (!W || !H) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = W < 500 ? 36 : 56; cw = W / cols; rows = Math.floor(H / cw);
      var off = document.createElement('canvas'); off.width = cols; off.height = rows; var o = off.getContext('2d');
      o.fillStyle = '#000'; o.textBaseline = 'alphabetic'; o.font = '400 ' + Math.round(rows * 0.95) + 'px "Inter Tight","Helvetica Neue",Arial,sans-serif'; o.textAlign = 'center';
      o.fillText('MV', cols / 2, rows * 0.84);
      var data = o.getImageData(0, 0, cols, rows).data; cells = [];
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) { var a = data[(y * cols + x) * 4 + 3]; cells.push({ x: x, y: y, on: a > 90, heat: 0, col: PAL[(x * 7 + y * 3) % PAL.length] }); }
      draw();
    }
    function rr(x, y, s, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + s, y, x + s, y + s, r); ctx.arcTo(x + s, y + s, x, y + s, r); ctx.arcTo(x, y + s, x, y, r); ctx.arcTo(x, y, x + s, y, r); ctx.closePath(); }
    function draw() {
      ctx.clearRect(0, 0, W, H); var active = false, oy = (H - rows * cw) / 2, gap = Math.max(1, cw * 0.12), s = cw - gap;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i], ccx = c.x * cw + cw / 2, ccy = oy + c.y * cw + cw / 2, d = Math.hypot(ccx - px, ccy - py), target = d < cw * 5 ? 1 - d / (cw * 5) : 0;
        if (target > c.heat) c.heat = target; else c.heat *= 0.94;
        if (c.heat > 0.01) active = true; else c.heat = 0;
        var fill;
        if (c.on) fill = c.heat > 0.05 ? '#FFFFFF' : '#171111';
        else fill = c.heat > 0.05 ? 'rgba(23,17,17,' + (0.08 + c.heat * 0.14).toFixed(3) + ')' : 'rgba(23,17,17,0.06)';
        ctx.fillStyle = fill; rr(c.x * cw + gap / 2, oy + c.y * cw + gap / 2, s, Math.min(3, s / 3)); ctx.fill();
      }
      raf = active ? requestAnimationFrame(draw) : null;
    }
    host.addEventListener('pointermove', function (e) { var r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; if (!raf) raf = requestAnimationFrame(draw); });
    host.addEventListener('pointerleave', function () { px = py = -999; if (!raf) raf = requestAnimationFrame(draw); });
    build();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (host.isConnected) build(); });
    var t;
    var onResize = function () { clearTimeout(t); t = setTimeout(function () { if (host.isConnected) build(); }, 150); };
    window.addEventListener('resize', onResize);
    routeCleanups.push(function () { clearTimeout(t); if (raf) { cancelAnimationFrame(raf); raf = null; } window.removeEventListener('resize', onResize); });
  }

  /* =========================================================
     CONTACT
     ========================================================= */
  function renderContact() {
    var L = D.letter, st = state.letter, desks = D.studio.desks;
    function chip(name, val, list) { return '<button type="button" class="chip" data-chip="' + name + '" data-cursor="Change" aria-label="Change ' + name + ', currently ' + esc(list[val]) + '"><span class="chip__v">' + esc(list[val]) + '</span><span class="chip__i" aria-hidden="true">↻</span></button>'; }
    view.innerHTML =
      '<section class="khead grid12"><h1 class="khead__t t-d">Start before the brief is finished. Write a letter.</h1>' +
        '<p class="khead__s"><i class="dot dot--signal"></i>' + esc(D.studio.availability) + '</p></section>' +
      '<section class="letter grid12" id="letter"><div class="sec__lbl">Letter</div><div class="letter__body">' +
        '<form class="letter__text" id="letterForm" novalidate>Hello Mara, my name is <span class="fld" data-f="name"><input name="name" placeholder="your name" autocomplete="name" aria-label="Your name"></span> and I work at <span class="fld" data-f="org"><input name="org" placeholder="organisation" autocomplete="organization" aria-label="Organisation"></span>. ' +
          'We are looking for ' + chip('need', st.need, L.needs) + ' and would like to begin ' + chip('start', st.start, L.starts) + '. ' +
          'Our budget is around ' + chip('budget', st.budget, L.budgets[state.currency]) + ' <span class="cur blist" role="group" aria-label="Currency">' + ['EUR', 'CHF', 'USD'].map(function (c) { return '<button type="button" data-cur="' + c + '"' + (c === state.currency ? ' class="is-on"' : '') + '>' + c + '</button>'; }).join('') + '</span>. ' +
          'You can reach me at <span class="fld is-email" data-f="email"><input name="email" type="email" placeholder="email address" autocomplete="email" aria-label="Email address"></span>.' +
          '<div class="letter__actions"><button type="submit" class="btn-signal">Send the letter →</button><button type="button" class="dotlink" id="copyLetter"><i class="dot"></i>copy as plain text</button><span class="muted t-meta">or write to ' + D.studio.email + '</span></div>' +
        '</form>' +
        '<div class="letter__done" id="letterDone"></div>' +
      '</div></section>' +
      '<section class="desks"><div class="grid12">' + desks.map(function (d, i) {
        return '<div><div class="desk__h"><span class="lbl">' + d.city + '</span><span class="muted t-meta">' + d.coords + '</span></div><div class="desk__t" data-clock="' + d.tz + '">--:--</div>' +
          '<div>' + esc(d.address) + '</div><div class="desk__s" data-open="' + i + '"><i class="dot"></i><span></span></div></div>';
      }).join('') + '</div></section>' +
      '<section class="faq grid12"><div class="sec__lbl">Before you write</div><div class="faq__list">' + D.faq.map(function (f, i) {
        return '<div class="faq__i"><button type="button" class="faq__q t-d" aria-expanded="false" aria-controls="fa' + i + '"><span>' + esc(f.q) + '</span><span class="pm" aria-hidden="true">+</span></button><div class="faq__a" id="fa' + i + '"><div><p>' + esc(f.a) + '</p></div></div></div>';
      }).join('') + '</div></section>';

    var form = $('#letterForm');
    $$('.fld input', form).forEach(function (inp) {
      function size() { var n = Math.max((inp.value || inp.placeholder).length, 4); inp.style.width = (n + 1) + 'ch'; }
      inp.addEventListener('input', function () { size(); inp.parentNode.classList.remove('is-bad'); }); size();
    });
    $$('[data-chip]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-chip'), list = k === 'need' ? L.needs : k === 'start' ? L.starts : L.budgets[state.currency];
        st[k] = (st[k] + 1) % list.length; rollChip(b, list[st[k]], k);
      });
    });
    $$('[data-cur]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        state.currency = b.getAttribute('data-cur');
        $$('[data-cur]', form).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        rollChip($('[data-chip="budget"]', form), L.budgets[state.currency][st.budget], 'budget');
      });
    });
    $('#copyLetter').addEventListener('click', function () { copy(letterText(form), 'Letter copied — paste it into any mail client'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      var name = fv(form,'name').value.trim(), email = fv(form,'email').value.trim();
      if (!name) bad.push('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.push('email');
      $$('.fld', form).forEach(function (f) { f.classList.toggle('is-bad', bad.indexOf(f.getAttribute('data-f')) >= 0); });
      if (bad.length) { var first = fv(form, bad[0]); first.focus(); anim(first.parentNode, [{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 300, easing: 'ease' }); return; }
      fileLetter(form);
    });
    $$('.faq__q', view).forEach(function (q) {
      q.addEventListener('click', function () { var it = q.parentNode, open = !it.classList.contains('is-open'); it.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open); });
    });
    tick();
  }
  function rollChip(b, val, k) {
    var v = b.querySelector('.chip__v'); b.setAttribute('aria-label', 'Change ' + k + ', currently ' + val);
    if (RM) { v.textContent = val; return; }
    v.classList.add('is-out');
    setTimeout(function () { v.textContent = val; v.classList.remove('is-out'); v.classList.add('is-in'); void v.offsetWidth; v.classList.remove('is-in'); }, 150);
  }
  function letterText(form) {
    var L = D.letter, st = state.letter;
    return 'Hello Mara,\n\nMy name is ' + (fv(form,'name').value.trim() || '[name]') + ' and I work at ' + (fv(form,'org').value.trim() || '[organisation]') + '. We are looking for ' + L.needs[st.need] + ' and would like to begin ' + L.starts[st.start] + '. Our budget is around ' + L.budgets[state.currency][st.budget] + '. You can reach me at ' + (fv(form,'email').value.trim() || '[email]') + '.\n';
  }
  function fileLetter(form) {
    var sec = $('#letter'), done = $('#letterDone'), txt = letterText(form);
    var no = 140 + (Array.prototype.reduce.call(fv(form,'name').value, function (a, ch) { return a + ch.charCodeAt(0); }, 0) % 860);
    var basel = timeIn('Europe/Zurich').h < 12;
    var d = new Date(), date = d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear();
    done.innerHTML = '<div class="filed pre"><div class="filed__no"><span>Filed Letter No. 0' + no + '</span><span>' + date + '</span></div>' +
      '<p class="t-d">Thank you, ' + esc(fv(form,'name').value.trim().split(' ')[0]) + '. Your letter is on the ' + (basel ? 'Basel' : 'Amsterdam') + ' desk. Expect a reply within two working days, written by the person who would draw your project.</p>' +
      '<p class="filed__q">' + esc(txt).replace(/\n/g, '<br>') + '</p>' +
      '<div class="filed__a"><button type="button" class="arrlink ul" id="again">Write another <span>→</span></button><button type="button" class="dotlink" id="copyFiled"><i class="dot"></i>keep a copy</button></div></div>';
    sec.classList.add('is-filed');
    var card = $('.filed', done); void card.offsetWidth; card.classList.remove('pre');
    $('#copyFiled').addEventListener('click', function () { copy(txt, 'Copy kept on your clipboard'); });
    $('#again').addEventListener('click', function () { sec.classList.remove('is-filed'); form.reset(); $$('.fld input', form).forEach(function (i) { i.dispatchEvent(new Event('input')); }); fv(form,'name').focus(); });
    var top = sec.getBoundingClientRect().top + window.scrollY - 90; if (top < window.scrollY) window.scrollTo({ top: top, behavior: RM ? 'auto' : 'smooth' });
  }

  function renderExhibitions() {
    var EXH = [
      {
        id: 'halde-matter',
        code: 'EX-01',
        status: 'Current',
        title: 'Halde Kunsthalle: Matter & Margin',
        venue: 'Halde Kunsthalle, Hall II',
        city: 'Basel',
        dates: 'Oct 2026 — Feb 2027',
        role: 'Co-curator, Exhibition Graphics & Catalogue',
        isbn: '978-3-907412-18-4',
        caseSlug: 'halde-kunsthalle',
        rooms: ['01 Entry / Colophon Wall', '02 Paper & Weight', '03 Reading Alcove'],
        wallText: 'Forty-two printed editions, architectural rubbings, and raw mill sheets arranged at waist height on unvarnished birch tables. Wall typography is set exclusively in 14pt Kanaal Sans so the paper edges carry the scale.',
        plan: [
          { x: 12, y: 12, w: 72, h: 96, lbl: '01' },
          { x: 92, y: 12, w: 128, h: 96, lbl: '02', accent: true },
          { x: 228, y: 12, w: 80, h: 96, lbl: '03' }
        ]
      },
      {
        id: 'atlas-rooms',
        code: 'EX-02',
        status: 'Upcoming',
        title: 'Atlas of Small Rooms',
        venue: 'Maas Reading Pavilion',
        city: 'Rotterdam',
        dates: 'Apr — Jul 2027',
        role: 'Curator & Spatial Typography',
        isbn: '978-90-833410-9-2',
        caseSlug: 'atlas-of-small-rooms',
        rooms: ['01 Scale 1:20 Models', '02 Light Studies', '03 Folding Editions'],
        wallText: 'An exhibition examining domestic thresholds under twelve square metres across Northern Europe. Visitors walk through three timber bays calibrated to the exact proportions of the rooms documented in the monograph.',
        plan: [
          { x: 12, y: 12, w: 94, h: 52, lbl: '01' },
          { x: 114, y: 12, w: 94, h: 96, lbl: '02', accent: true },
          { x: 216, y: 12, w: 92, h: 96, lbl: '03' },
          { x: 12, y: 72, w: 94, h: 36, lbl: 'Entry' }
        ]
      },
      {
        id: 'dutch-grid',
        code: 'EX-03',
        status: 'Current',
        title: 'Printed Matter: Grid Proofs 1968–2026',
        venue: 'Amstel Print Cabinet',
        city: 'Amsterdam',
        dates: 'Nov 2026 — Jan 2027',
        role: 'Guest Curator & Wall Essay',
        isbn: '978-90-5006-412-0',
        caseSlug: 'papierfabrik-lenz',
        rooms: ['01 Paste-Up Boards', '02 Press Sheets', '03 Contemporary Proofs'],
        wallText: 'Tracing six decades of Dutch editorial grids through working paste-ups, blue-line mechanicals, and uncut press sheets — showing the pencil marks and margin notes normally trimmed off before binding.',
        plan: [
          { x: 12, y: 12, w: 144, h: 46, lbl: '01' },
          { x: 164, y: 12, w: 144, h: 46, lbl: '02' },
          { x: 12, y: 66, w: 296, h: 42, lbl: '03', accent: true }
        ]
      },
      {
        id: 'vrij-pavilion',
        code: 'EX-04',
        status: 'Archive',
        title: 'Vrij Festival: Temporary Signage System',
        venue: 'Noord Wharf, Shed 4',
        city: 'Amsterdam',
        dates: 'Jun 2025',
        role: 'Art Direction & Wayfinding',
        isbn: '978-90-833410-4-7',
        caseSlug: 'vrij-festival',
        rooms: ['01 Main Concourse', '02 Sound Stage', '03 Print Desk'],
        wallText: 'Reusable steel-frame wayfinding panels screenprinted in one pass of slate-cobalt ink on salvaged plywood, designed to dismantle into flat shipping crates after the closing night.',
        plan: [
          { x: 12, y: 12, w: 180, h: 96, lbl: '01' },
          { x: 200, y: 12, w: 108, h: 46, lbl: '02', accent: true },
          { x: 200, y: 66, w: 108, h: 42, lbl: '03' }
        ]
      },
      {
        id: 'basalt-specimen',
        code: 'EX-05',
        status: 'Archive',
        title: 'Basalt & Kanaal: Living Specimen Room',
        venue: 'Kunsthalle Project Space',
        city: 'Basel',
        dates: 'Feb — Apr 2025',
        role: 'Typeface Release & Installation',
        isbn: '978-3-907412-09-2',
        caseSlug: 'basalt-display',
        rooms: ['01 Large-Format Proofs', '02 Greek Cut Drawings'],
        wallText: 'Two continuous 12-metre broadsheet proofs hung from brass clips, documenting every optical size from 6pt footnote to 180pt poster headline alongside original ink-on-vellum glyph corrections.',
        plan: [
          { x: 12, y: 12, w: 190, h: 96, lbl: '01', accent: true },
          { x: 210, y: 12, w: 98, h: 96, lbl: '02' }
        ]
      }
    ];
    function planSvg(rects) {
      return '<svg class="exh__svg" viewBox="0 0 320 120" role="img" aria-label="Gallery floorplan">' +
        rects.map(function (b) {
          return '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" fill="' + (b.accent ? 'rgba(30,58,95,0.10)' : 'none') + '" stroke="' + (b.accent ? '#1E3A5F' : '#171513') + '" stroke-width="1"/>' +
            '<text x="' + (b.x + 8) + '" y="' + (b.y + 18) + '" fill="' + (b.accent ? '#1E3A5F' : '#686158') + '" font-size="10" font-family="Inter Tight, sans-serif">' + esc(b.lbl) + '</text>';
        }).join('') + '</svg>';
    }
    var statuses = ['All', 'Current', 'Upcoming', 'Archive'];
    view.innerHTML =
      '<section class="exh-head wrap grid12">' +
        '<div class="exh-head__l"><div class="lbl">Curatorial Ledger</div><h1 class="t-xl" style="margin-top:14px">Exhibitions</h1></div>' +
        '<div class="exh-head__r"><p class="t-d">Selected exhibitions, spatial typography commissions, and printed catalogues curated between Amsterdam, Basel, and Rotterdam.</p>' +
        '<div class="exh-filters" role="group" aria-label="Filter by status">' +
        statuses.map(function (st, idx) {
          var cnt = st === 'All' ? EXH.length : EXH.filter(function (x) { return x.status === st; }).length;
          return '<button type="button" class="exh-fbtn' + (idx === 0 ? ' is-on' : '') + '" data-exh-f="' + st + '">' + st + '<sup class="c">' + cnt + '</sup></button>';
        }).join('') + '</div></div>' +
      '</section>' +
      '<section class="exh-list wrap" id="exhList">' +
      EXH.map(function (e, i) {
        return '<article class="exh-item rv' + (i === 0 ? ' is-open' : '') + '" data-status="' + esc(e.status) + '">' +
          '<button type="button" class="exh-row grid12" aria-expanded="' + (i === 0 ? 'true' : 'false') + '">' +
            '<span class="exh-code tnum">' + esc(e.code) + '</span>' +
            '<span class="exh-title t-d">' + esc(e.title) + '</span>' +
            '<span class="exh-venue muted">' + esc(e.venue) + ', ' + esc(e.city) + '</span>' +
            '<span class="exh-dates tnum muted">' + esc(e.dates) + '</span>' +
            '<span class="exh-badge exh-badge--' + e.status.toLowerCase() + '">' + esc(e.status) + '</span>' +
          '</button>' +
          '<div class="exh-detail grid12">' +
            '<div class="exh-plan"><div class="lbl" style="margin-bottom:10px">Gallery Floorplan</div>' + planSvg(e.plan) +
            '<ul class="exh-rooms">' + e.rooms.map(function (rm) { return '<li class="t-meta muted">' + esc(rm) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="exh-copy"><div class="lbl" style="margin-bottom:10px">Wall Text &amp; Colophon</div>' +
            '<p class="exh-wall">' + esc(e.wallText) + '</p>' +
            '<dl class="exh-meta"><div><dt class="lbl">Role</dt><dd>' + esc(e.role) + '</dd></div><div><dt class="lbl">Catalogue ISBN</dt><dd class="tnum">' + esc(e.isbn) + '</dd></div></dl>' +
            '<a class="arrlink ul" href="#case/' + esc(e.caseSlug) + '">Open related project monograph <span aria-hidden="true">→</span></a></div>' +
          '</div>' +
        '</article>';
      }).join('') +
      '</section>';

    $$('[data-exh-f]', view).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-exh-f');
        $$('[data-exh-f]', view).forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        $$('.exh-item', view).forEach(function (item) {
          item.classList.toggle('is-hidden', f !== 'All' && item.getAttribute('data-status') !== f);
        });
      });
    });
    $$('.exh-row', view).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var art = btn.closest('.exh-item');
        var open = !art.classList.contains('is-open');
        art.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  function parse() {
    var h = (location.hash || '#home').replace(/^#\/?/, '');
    var parts = h.split('/');
    var name = parts[0] || 'home';
    if (['home', 'work', 'case', 'exhibitions', 'about', 'contact'].indexOf(name) < 0) name = 'home';
    var slug = null;
    if (parts[1]) {
      try { slug = decodeURIComponent(parts[1]); } catch (_) { slug = parts[1]; }
    }
    return { name: name, slug: slug };
  }
  var routing = false, pendingRoute = false;
  function route() {
    if (routing) { pendingRoute = true; return; }
    var r = parse(), prev = state.route;
    if (prev && prev.name === 'home') state.homeScroll = window.scrollY;
    closeMenu();
    var shared = r.name === 'case' && state.flipFrom && state.flipFrom.slug === r.slug && !RM ? state.flipFrom : null;
    state.flipFrom = null;
    var first = !prev;
    routing = true;
    if (pv.el) { pv.el.classList.remove('is-on'); pv.key = null; }
    curLabel = ''; cur.classList.remove('is-label', 'is-link');
    function swap() {
      flushRouteCleanups();
      state.route = r;
      document.body.classList.toggle('is-home', r.name === 'home');
      if (r.name === 'home') renderHome(); else if (r.name === 'work') renderWork(); else if (r.name === 'case') renderCase(r.slug); else if (r.name === 'exhibitions') renderExhibitions(); else if (r.name === 'about') renderAbout(); else renderContact();
      $$('.nav a').forEach(function (a) { var n = a.getAttribute('data-nav'); a.classList.toggle('is-on', n === r.name || (r.name === 'case' && n === 'work')); });
      document.title = titleFor(r);
      var y = (r.name === 'home' && prev && prev.name === 'case') ? state.homeScroll : 0;
      window.scrollTo(0, y);
      glyphNow = null; onScroll();
      reveal(view);
      tick();
      Plates.flush();
      if (shared) {
        var hero = $('#caseHero');
        view.classList.remove('is-leaving', 'pre-enter');
        if (hero) {
          var l = hero.getBoundingClientRect(), f = shared.rect;
          var kx = f.width / l.width, ky = f.height / l.height;
          anim(hero, [{ transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px) scale(' + kx + ',' + ky + ')' }, { transform: 'none' }], { duration: 760, easing: EASE });
          $$('.chead, .cmeta', view).forEach(function (el, i) { anim(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 220 + i * 80, easing: EASE, fill: 'backwards' }); });
        }
      } else if (!first && !RM) {
        view.classList.remove('is-leaving'); view.classList.add('pre-enter'); void view.offsetWidth; view.classList.remove('pre-enter');
      } else { view.classList.remove('is-leaving'); }
      routing = false;
      if (pendingRoute) { pendingRoute = false; if (parse().name !== r.name || parse().slug !== r.slug) route(); }
    }
    if (first || shared || RM) swap();
    else { view.classList.add('is-leaving'); setTimeout(swap, 160); }
  }
  function titleFor(r) {
    if (r.name === 'case') { var p = byslug(r.slug); return (p ? p.title + ' — ' : '') + 'Mara Velden'; }
    return { home: 'Mara Velden — Brand, Type & Art Direction', work: 'All projects — Mara Velden', exhibitions: 'Exhibitions — Mara Velden', about: 'Practice — Mara Velden', contact: 'Write a letter — Mara Velden' }[r.name];
  }
  /* =========================================================
     INTRO PIXEL LOADER
     ========================================================= */
  function runLoader(onDone) {
    var el = $('#loader');
    if (!el) { onDone(); return; }
    var track = $('#loaderTrack'), pctEl = $('#loaderPct'), msgEl = $('#loaderMsg'), sprEl = $('#loaderSprite');
    var COLS = 20;
    var cells = [];
    for (var i = 0; i < COLS; i++) {
      var px = document.createElement('span');
      px.className = 'loader__px';
      track.appendChild(px);
      cells.push(px);
    }
    var sprDots = [];
    for (var s = 0; s < 25; s++) {
      var dot = document.createElement('i');
      sprEl.appendChild(dot);
      sprDots.push(dot);
    }
    var FRAMES = [
      // 0: pixel 'A' (kerning)
      [0,1,1,1,0, 1,0,0,0,1, 1,1,1,1,1, 1,0,0,0,1, 1,0,0,0,1],
      // 1: pixel ink drop
      [0,0,1,0,0, 0,1,1,1,0, 1,1,1,1,1, 1,1,0,1,1, 0,1,1,1,0],
      // 2: pixel grid / margin
      [1,0,1,0,1, 0,0,0,0,0, 1,0,1,0,1, 0,0,0,0,0, 1,0,1,0,1],
      // 3: pixel mug / cooking
      [0,1,0,1,0, 1,1,1,1,0, 1,1,1,1,1, 1,1,1,1,0, 0,1,1,0,0],
      // 4: pixel check (ready)
      [0,0,0,0,0, 0,0,0,0,1, 0,0,0,1,0, 1,0,1,0,0, 0,1,0,0,0]
    ];
    var LINES = [
      'Kerning the pixels by hand...',
      'Warming up the pink ink...',
      'Arguing over 1px of margin...',
      'Cooking up the index...',
      'Ready.'
    ];
    function drawSprite(idx) {
      var f = FRAMES[idx % FRAMES.length];
      for (var k = 0; k < 25; k++) sprDots[k].classList.toggle('is-on', !!f[k]);
    }
    var lastLine = -1;
    function setLine(idx) {
      if (idx === lastLine) return;
      lastLine = idx;
      drawSprite(idx);
      msgEl.classList.add('is-swap');
      setTimeout(function () {
        msgEl.textContent = LINES[idx];
        msgEl.classList.remove('is-swap');
      }, 110);
    }

    document.body.classList.add('is-loading');
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      for (var j = 0; j < COLS; j++) { cells[j].classList.add('is-on'); cells[j].classList.remove('is-tip'); }
      pctEl.textContent = '100%';
      setLine(4);
      setTimeout(function () {
        document.body.classList.remove('is-loading');
        el.classList.add('is-done');
        onDone();
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 600);
      }, RM ? 80 : 240);
    }

    el.addEventListener('click', finish);
    window.addEventListener('keydown', function onKey(e) {
      if (finished) { window.removeEventListener('keydown', onKey); return; }
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.removeEventListener('keydown', onKey);
        finish();
      }
    });

    if (RM) { drawSprite(4); finish(); return; }

    drawSprite(0);
    // Stepped playful rhythm (20 pixel steps over ~1.95s)
    var step = 0;
    var delays = [95, 75, 80, 120, 70, 75, 90, 130, 65, 75, 85, 115, 70, 75, 95, 125, 70, 75, 85, 100];
    function advance() {
      if (finished) return;
      step++;
      var pct = Math.min(100, Math.round((step / COLS) * 100));
      pctEl.textContent = (pct < 10 ? '0' : '') + pct + '%';
      for (var j = 0; j < COLS; j++) {
        cells[j].classList.toggle('is-on', j < step - 1 || step >= COLS);
        cells[j].classList.toggle('is-tip', j === step - 1 && step < COLS);
      }
      if (pct < 26) setLine(0);
      else if (pct < 52) setLine(1);
      else if (pct < 78) setLine(2);
      else if (pct < 100) setLine(3);
      if (step < COLS) setTimeout(advance, delays[step] || 85);
      else finish();
    }
    setTimeout(advance, 140);
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(updateStripBar, 120); });
  route();
  tick();
  runLoader(function () {
    Plates.flush();
    reveal(view);
  });
  window.VELDEN = { state: state, route: route };
})();
