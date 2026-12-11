/* Case studies + showreel — shared behaviour.
   - Arabic is the baseline markup; EN/FR dictionaries live in
     case-i18n-en.js / case-i18n-fr.js.
   - Language is persisted in localStorage "lang" (shared with the portfolio).
   - Theme is persisted in localStorage "theme" (shared with the portfolio).
   - The motion timeline only boots when #reelStage exists. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var LANGS = ['ar', 'en', 'fr'];
  var current = 'ar';

  /* ---------- Capture the Arabic baseline (used when switching back to AR) ---------- */
  var baseline = {
    title: doc.title,
    desc: (doc.querySelector('meta[name="description"]') || {}).content || '',
    text: new Map(),
    aria: new Map(),
    alt: new Map(),
    titleAttr: new Map()
  };
  doc.querySelectorAll('[data-i18n]').forEach(function (el) {
    baseline.text.set(el, el.innerHTML);
  });
  doc.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    baseline.aria.set(el, el.getAttribute('aria-label') || '');
  });
  doc.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
    baseline.alt.set(el, el.getAttribute('alt') || '');
  });
  doc.querySelectorAll('[data-i18n-title]').forEach(function (el) {
    baseline.titleAttr.set(el, el.getAttribute('title') || '');
  });

  function dict(lang) {
    if (lang === 'ar') return null;
    var t = window.CS_T || {};
    return t[lang] || null;
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'ar';
    current = lang;
    var d = dict(lang);

    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    baseline.text.forEach(function (html, el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (d && Object.prototype.hasOwnProperty.call(d, key)) ? d[key] : html;
    });
    baseline.aria.forEach(function (val, el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (d && Object.prototype.hasOwnProperty.call(d, key)) ? d[key] : val);
    });
    baseline.alt.forEach(function (val, el) {
      var key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', (d && Object.prototype.hasOwnProperty.call(d, key)) ? d[key] : val);
    });
    baseline.titleAttr.forEach(function (val, el) {
      var key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', (d && Object.prototype.hasOwnProperty.call(d, key)) ? d[key] : val);
    });

    doc.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    var titleKey = root.getAttribute('data-title-key') || 'page.cs.title';
    doc.title = (d && Object.prototype.hasOwnProperty.call(d, titleKey)) ? d[titleKey] : baseline.title;

    var meta = doc.querySelector('meta[name="description"]');
    if (meta) {
      var descKey = root.getAttribute('data-desc-key') || 'page.cs.desc';
      meta.setAttribute('content', (d && Object.prototype.hasOwnProperty.call(d, descKey)) ? d[descKey] : baseline.desc);
    }

    try { localStorage.setItem('lang', lang); } catch (e) {}

    var ev;
    try { ev = new CustomEvent('langchange', { detail: { lang: lang } }); }
    catch (e) { ev = doc.createEvent('Event'); ev.initEvent('langchange', false, false); }
    doc.dispatchEvent(ev);
  }

  function initLang() {
    var saved = 'ar';
    try { saved = localStorage.getItem('lang') || 'ar'; } catch (e) {}
    if (LANGS.indexOf(saved) === -1) saved = 'ar';
    apply(saved);
    doc.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
    });
  }

  /* ---------- Theme ---------- */
  function storedTheme() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function applyTheme(next, save) {
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    var meta = doc.getElementById('themeColor');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0B1220' : '#FFFFFF');
    if (save) { try { localStorage.setItem('theme', next); } catch (e) {} }
  }
  function initTheme() {
    var themeBtn = doc.getElementById('themeBtn');
    var saved = storedTheme();
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(dark ? 'dark' : 'light', false);
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark', true);
      });
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onSystem = function (e) { if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light', false); };
      if (mq.addEventListener) mq.addEventListener('change', onSystem);
      else if (mq.addListener) mq.addListener(onSystem);
    }
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var menuBtn = doc.getElementById('menuBtn');
    var nav = doc.getElementById('nav');
    if (!menuBtn || !nav) return;
    function setMenu(open) {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      doc.body.classList.toggle('menu-open', open);
      var openKey = open ? 'menu.close' : 'menu.open';
      var d = dict(current);
      var label = d && d[openKey] ? d[openKey] : (open ? 'إغلاق القائمة' : 'فتح القائمة');
      menuBtn.setAttribute('aria-label', label);
    }
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820 && menuBtn.getAttribute('aria-expanded') === 'true') setMenu(false);
    });
    doc.addEventListener('langchange', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') === 'true');
    });
  }

  /* ---------- Header shadow + reveal ---------- */
  function initReveal() {
    var header = doc.getElementById('siteHeader');
    var reveals = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
    var io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
    var ticking = false;
    function sweep() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        if (header) header.classList.toggle('scrolled', window.scrollY > 8);
        var vh = window.innerHeight;
        reveals.forEach(function (el) {
          if (el.classList.contains('in')) return;
          if (el.getBoundingClientRect().top < vh - 10) {
            el.classList.add('in');
            if (io) io.unobserve(el);
          }
        });
        ticking = false;
      });
    }
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('hashchange', sweep);
    window.addEventListener('load', sweep);
    sweep();
  }

  /* ---------- Year ---------- */
  function initYear() {
    var y = doc.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- Motion showreel (explicit, inspectable timeline) ---------- */
  function initShowreel() {
    var stage = doc.getElementById('reelStage');
    if (!stage) return;

    var scenes = window.REEL_SCENES || [];
    if (!scenes.length) return;
    var duration = scenes.reduce(function (m, s) { return Math.max(m, s.end); }, 0);

    var sceneEls = Array.prototype.slice.call(stage.querySelectorAll('.reel-scene'));
    var scrub = doc.getElementById('reelScrub');
    var timeEl = doc.getElementById('reelTime');
    var btnPlay = doc.getElementById('btnPlay');
    var btnRestart = doc.getElementById('btnRestart');
    var sceneBtns = Array.prototype.slice.call(doc.querySelectorAll('[data-goto]'));

    var t = 0;
    var playing = false;
    var raf = 0;
    var last = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function fmt(sec) {
      if (sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var s = sec - m * 60;
      return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
    }

    function sceneAt(sec) {
      for (var i = 0; i < scenes.length; i++) {
        if (sec >= scenes[i].start && sec < scenes[i].end) return i;
      }
      return sec >= duration ? scenes.length - 1 : 0;
    }

    function paint() {
      if (scrub) scrub.value = String(t);
      if (timeEl) timeEl.textContent = fmt(t) + ' / ' + fmt(duration);
      var idx = sceneAt(t);
      sceneEls.forEach(function (el, i) { el.classList.toggle('active', i === idx); });
      sceneBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(i === idx));
      });
      if (btnPlay) {
        var d = dict(current);
        var key = playing ? 'reel.pause' : 'reel.play';
        var lbl = (d && d[key]) ? d[key] : (playing ? 'إيقاف مؤقت' : 'تشغيل');
        btnPlay.setAttribute('aria-label', lbl);
        var span = btnPlay.querySelector('.lbl');
        if (span) span.textContent = lbl;
      }
    }

    function tick(now) {
      if (!playing) return;
      var dt = (now - last) / 1000;
      last = now;
      t += dt;
      if (t >= duration) { t = duration; playing = false; paint(); return; }
      paint();
      raf = window.requestAnimationFrame(tick);
    }

    function play() {
      if (playing) return;
      if (t >= duration - 0.001) t = 0;
      playing = true;
      last = performance.now();
      paint();
      raf = window.requestAnimationFrame(tick);
    }

    function pause() {
      playing = false;
      if (raf) window.cancelAnimationFrame(raf);
      paint();
    }

    if (btnPlay) {
      btnPlay.addEventListener('click', function () { playing ? pause() : play(); });
    }
    if (btnRestart) {
      btnRestart.addEventListener('click', function () { pause(); t = 0; paint(); });
    }
    if (scrub) {
      scrub.addEventListener('input', function () {
        t = parseFloat(scrub.value) || 0;
        paint();
      });
    }
    sceneBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-goto'), 10) || 0;
        t = scenes[i] ? scenes[i].start + 0.001 : 0;
        paint();
      });
    });

    /* If the visitor prefers reduced motion, show the first frame and let
       them scrub manually; do not autoplay. */
    t = 0;
    paint();

    doc.addEventListener('keydown', function (e) {
      if (e.key === ' ' && (e.target === stage || stage.contains(e.target))) {
        e.preventDefault();
        playing ? pause() : play();
      }
    });
  }

  /* ---------- Boot ---------- */
  initTheme();
  initLang();
  initMenu();
  initReveal();
  initYear();
  initShowreel();
})();
