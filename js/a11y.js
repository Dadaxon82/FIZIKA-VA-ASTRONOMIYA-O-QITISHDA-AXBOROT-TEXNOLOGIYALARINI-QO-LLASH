/* ILIMZIYO a11y: nomsiz forma elementlariga ko'rinib turgan matnni nom qilib
   bog'laydi (aria-labelledby — matn allaqachon tarjima qilingani uchun RU/EN'da
   ham to'g'ri o'qiladi) va scroll bo'ladigan hududlarni klaviaturadan
   fokuslanadigan qiladi (WCAG 1.3.1, 4.1.2, 2.1.1). */
(function () {
  'use strict';
  var n = 0;
  var SHORT = function (e) {
    var t = e && (e.textContent || '').trim();
    return t && t.length <= 120 && !e.querySelector('input,select,textarea,button') ? e : null;
  };
  function named(el) {
    return (el.labels && el.labels.length) || el.getAttribute('aria-label') ||
      el.getAttribute('aria-labelledby') || el.getAttribute('title');
  }
  function prevText(el) {
    for (var s = el.previousElementSibling, i = 0; s && i < 3; s = s.previousElementSibling, i++) {
      if (SHORT(s)) return s;
    }
    return null;
  }
  function findLabel(el) {
    var row = el.closest('.rubric-row, tr');
    if (row) {
      var first = row.firstElementChild;
      if (first && !first.contains(el) && SHORT(first)) return first;
    }
    var l = prevText(el) || (el.parentElement && prevText(el.parentElement));
    if (l) return l;
    for (var box = el.parentElement; box && box !== document.body; box = box.parentElement) {
      var hs = box.querySelectorAll('h1,h2,h3,h4,h5,h6');
      for (var i = hs.length - 1; i >= 0; i--) {
        if (hs[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) return hs[i];
      }
    }
    return null;
  }
  function labelControls() {
    document.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(function (el) {
      if (named(el)) return;
      var l = findLabel(el);
      if (!l) return;
      if (!l.id) l.id = 'a11y-lbl-' + (++n);
      el.setAttribute('aria-labelledby', l.id);
    });
  }
  function focusScrollables() {
    document.querySelectorAll('body *').forEach(function (el) {
      if (el.hasAttribute('tabindex') || el.querySelector('a[href],button,input,select,textarea,[tabindex]')) return;
      var cs = getComputedStyle(el);
      var x = /auto|scroll/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1;
      var y = /auto|scroll/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1;
      if (x || y) el.setAttribute('tabindex', '0');
    });
  }

  /* Kontrast: eski to'q dizayndan qolgan ochiq ranglar (inline style) och fonda,
     yoki och sahifa ranglari to'q panelda 4.5:1 dan past bo'lsa, rang o'sha
     tusda yetarli darajada to'qlashtiriladi/ochlashtiriladi. Mavzu (data-theme)
     almashganda asl ranglar tiklanib, qayta hisoblanadi. */
  function rgba(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c);
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  function lum(c) {
    var v = c.slice(0, 3).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function adjust(fg, bg, need) {
    var target = lum(bg) < 0.18 ? [255, 255, 255] : [0, 0, 0], out = fg;
    for (var t = 0.1; t <= 1.001 && ratio(out, bg) < need + 0.05; t += 0.1) out = mix(fg, target, t);
    return out;
  }
  window.ILIMZIYO_A11Y = { ratio: ratio, adjust: adjust, rgba: rgba };
  var bgCache;
  function bgOf(el) {
    if (bgCache.has(el)) return bgCache.get(el);
    var cs = getComputedStyle(el), own = rgba(cs.backgroundColor), res;
    if (cs.backgroundImage !== 'none') res = null; // gradient/rasm: fonni bilib bo'lmaydi
    else if (own && own[3] >= 1) res = own;
    else {
      var under = el.parentElement ? bgOf(el.parentElement) : [255, 255, 255, 1];
      res = under && own && own[3] > 0 ? mix(under, own, own[3]).concat(1) : under;
    }
    bgCache.set(el, res);
    return res;
  }
  /* Asl style saqlanadi (data-a11y-s / data-a11y-n): js/i18n-content.js
     tarjima kalitini shu asl qiymatdan hisoblaydi. */
  function restore(el) {
    if (el.style.getPropertyPriority('color') === 'important') {
      if (el.hasAttribute('data-a11y-n')) el.removeAttribute('style');
      else el.setAttribute('style', el.getAttribute('data-a11y-s'));
    }
    el.removeAttribute('data-a11y-c'); el.removeAttribute('data-a11y-s'); el.removeAttribute('data-a11y-n');
  }
  function fixEl(el) {
    if (el.hasAttribute('data-a11y-c') && el.style.getPropertyPriority('color') !== 'important') { // sahifa skripti rangni o'zi almashtirdi
      el.removeAttribute('data-a11y-c'); el.removeAttribute('data-a11y-s'); el.removeAttribute('data-a11y-n');
    }
    if (el.hasAttribute('data-a11y-c') || el.closest('svg')) return;
    var hasText = false;
    for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim()) { hasText = true; break; }
    if (!hasText) return;
    var cs = getComputedStyle(el), anim = /[1-9]/.test(cs.transitionDuration), tr = el.style.transition, had = el.hasAttribute('style');
    if (anim) el.style.transition = 'none'; // o'tish animatsiyasi o'rtasidagi rang emas, yakuniy rang o'lchanadi
    var bg = bgOf(el), fg = rgba(cs.color);
    if (anim) { el.style.transition = tr; if (!had && !el.getAttribute('style')) el.removeAttribute('style'); }
    if (!bg || !fg || fg[3] === 0) return;
    if (fg[3] < 1) fg = mix(bg, fg, fg[3]);
    var size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
    var need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    if (ratio(fg, bg) >= need) return;
    var out = adjust(fg, bg, need);
    var orig = el.getAttribute('style');
    if (!orig) el.setAttribute('data-a11y-n', ''); else el.setAttribute('data-a11y-s', orig);
    el.setAttribute('data-a11y-c', '');
    el.style.setProperty('color', 'rgb(' + out.join(',') + ')', 'important');
  }
  var SKIP = 'script,style,canvas,noscript';
  function fixContrast() {
    bgCache = new Map();
    document.querySelectorAll('[data-a11y-c]').forEach(restore);
    document.querySelectorAll('body *').forEach(function (el) { if (!el.matches(SKIP)) fixEl(el); });
    mo && mo.takeRecords();
  }
  /* Simulyatorlar va tugmalar ranglarni keyinroq JS orqali o'zgartiradi:
     faqat o'zgargan elementlar qayta tekshiriladi. */
  var mo = window.MutationObserver && new MutationObserver(function (recs) {
    bgCache = new Map();
    var seen = new Set();
    recs.forEach(function (r) {
      var el = r.target.nodeType === 1 ? r.target : r.target.parentElement;
      if (el && !seen.has(el)) { seen.add(el); if (!el.matches(SKIP)) fixEl(el); }
      if (r.type === 'childList') r.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1 || n.matches(SKIP)) return;
        fixEl(n);
        n.querySelectorAll('*').forEach(function (d) { if (!d.matches(SKIP)) fixEl(d); });
      });
    });
    mo.takeRecords();
  });
  function run() {
    labelControls(); focusScrollables(); fixContrast();
    if (mo && !run.on) { run.on = 1; mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] }); }
  }
  if (window.MutationObserver) new MutationObserver(function () { fixContrast(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  var t;
  window.addEventListener('load', function () { run(); setTimeout(run, 800); });
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(focusScrollables, 300); });
})();
