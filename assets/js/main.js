/* =========================================================================
   Lwazi Vaseline — portfolio interactions (cinematic edition)
   Progressive enhancement: fully usable with JS disabled.
   All motion respects prefers-reduced-motion.
   ========================================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Optional hero video (uses hero.mp4 if present) ----------
     If assets/video/hero.mp4 exists, swap the hero <img> for a looping, muted,
     autoplaying video (poster = the image). Skipped when reduced motion is on. */
  (function heroVideo() {
    var img = document.querySelector('.hero__img[data-video]');
    if (!img || reduce) return;
    var src = img.getAttribute('data-video');
    // Probe the file cheaply; only build the <video> if it actually loads.
    var probe = document.createElement('video');
    probe.muted = true;
    probe.addEventListener('loadeddata', function () {
      var v = document.createElement('video');
      v.className = img.className;              // inherit .hero__img (+ parallax hook)
      v.setAttribute('data-parallax', img.getAttribute('data-parallax') || '0.25');
      v.src = src; v.poster = img.getAttribute('src');
      v.autoplay = true; v.loop = true; v.muted = true; v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      img.replaceWith(v);
      v.play().catch(function () {});
    }, { once: true });
    probe.src = src; // 404 → error event → nothing happens, image stays
  })();

  /* ---------- Header scroll state + scroll progress ---------- */
  var header = document.querySelector('[data-header]');
  var progress = document.getElementById('scrollProgress');

  var onScroll = function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (progress) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });
  }

  /* ---------- Scroll reveal (with stagger) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Stagger children within a [data-stagger] container
        var parent = el.closest('[data-stagger]');
        if (parent) {
          var sibs = Array.prototype.slice.call(parent.querySelectorAll('.reveal'));
          var idx = sibs.indexOf(el);
          el.style.transitionDelay = Math.max(0, idx) * 90 + 'ms';
        }
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Parallax (rAF-throttled) ---------- */
  if (!reduce && document.querySelector('[data-parallax]') && window.matchMedia('(min-width: 700px)').matches) {
    var ticking = false;
    var applyParallax = function () {
      var vh = window.innerHeight;
      // Re-query each run so a hero <img>→<video> swap still gets parallax.
      document.querySelectorAll('[data-parallax]').forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.2;
        // offset relative to element center vs viewport center
        var offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(applyParallax); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', applyParallax);
    applyParallax();
  }

  /* ---------- Animated counters ---------- */
  var counterWraps = document.querySelectorAll('[data-counters]');
  var runCounters = function (wrap) {
    wrap.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = target + suffix; return; }
      var start = null, dur = 1400;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  if (counterWraps.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      counterWraps.forEach(runCounters);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { runCounters(e.target); cio.unobserve(e.target); } });
      }, { threshold: 0.4 });
      counterWraps.forEach(function (w) { cio.observe(w); });
    }
  }

  /* ---------- Card spotlight (pointer-follow) ---------- */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.querySelector('.contact__form');
  if (!form) return;
  var statusEl = document.getElementById('formStatus');

  var setError = function (field, msg) {
    var wrap = field.closest('.field');
    var errEl = wrap ? wrap.querySelector('.field__error') : null;
    if (wrap) wrap.classList.toggle('field--invalid', !!msg);
    if (errEl) errEl.textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  var validateField = function (field) {
    var value = (field.value || '').trim();
    if (field.hasAttribute('required') && !value) { setError(field, 'This field is required.'); return false; }
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(field, 'Please enter a valid email address.'); return false;
    }
    setError(field, ''); return true;
  };

  form.querySelectorAll('input, textarea, select').forEach(function (field) {
    field.addEventListener('blur', function () { validateField(field); });
    field.addEventListener('input', function () { if (field.getAttribute('aria-invalid') === 'true') validateField(field); });
  });

  form.addEventListener('submit', function (e) {
    var hp = form.querySelector('[name="_gotcha"]');
    if (hp && hp.value) { e.preventDefault(); return; }

    var valid = true, firstInvalid = null;
    form.querySelectorAll('[required]').forEach(function (field) {
      if (!validateField(field)) { valid = false; if (!firstInvalid) firstInvalid = field; }
    });

    if (!valid) {
      e.preventDefault();
      if (statusEl) { statusEl.textContent = 'Please fix the highlighted fields.'; statusEl.className = 'form__status is-error'; }
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    // Placeholder handler guard
    if (form.getAttribute('action').indexOf('your-form-id') !== -1) {
      e.preventDefault();
      if (statusEl) { statusEl.textContent = 'Form handler not configured yet — please email instead. (Dev note: set the form action.)'; statusEl.className = 'form__status is-error'; }
    }
  });
})();
