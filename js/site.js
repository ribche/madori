/* ==========================================================================
   Shared helpers for index.html and project.html.
   Exposes a single global: window.Madori
   ========================================================================== */
(function () {
  'use strict';

  // Placeholder contact address; also change it in index.html.
  var CONTACT_EMAIL = 'info@madori.si';
  var DATA_URL = 'data/projects.json';

  // Enable reveal animations only when the user has not asked for reduced
  // motion and the browser can observe scrolling. Without this class every
  // image is simply visible (no-JS and reduced-motion safe).
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canReveal = !reduceMotion && 'IntersectionObserver' in window;
  if (canReveal) document.documentElement.classList.add('motion');

  // Note: the observer watches each frame's PARENT, not the frame itself.
  // The frame starts fully clipped (clip-path), and a clipped element has no
  // visible area, so observing it directly would never fire.
  var pending = new WeakMap(); // parent element -> [reveal frames]
  var observer = canReveal
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          (pending.get(entry.target) || []).forEach(function (el) { el.classList.add('is-in'); });
          pending.delete(entry.target);
          observer.unobserve(entry.target); // reveal once, never re-hide
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 })
    : null;

  /** Start watching any .reveal elements inside root (call after rendering). */
  function observeReveals(root) {
    if (!observer) return;
    (root || document).querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
      var parent = el.parentElement;
      var list = pending.get(parent);
      if (list) { if (list.indexOf(el) === -1) list.push(el); return; }
      pending.set(parent, [el]);
      observer.observe(parent);
    });
  }

  var TYPE_LABELS = { exterior: 'Zunanjost', interior: 'Notranjost', both: 'Zunanjost in notranjost' };
  var STATUS_LABELS = { built: 'Zgrajeno', planned: 'V načrtu' };

  function typeLabel(t) { return TYPE_LABELS[t] || t || ''; }
  function statusLabel(s) { return STATUS_LABELS[s] || s || ''; }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** Two-digit project number: 1 -> "01". */
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /**
   * Build an image frame. If `src` is empty, or the file fails to load,
   * a labelled placeholder is shown instead, so missing renders never
   * look like a broken page.
   */
  function mediaHTML(src, alt, note, ratio) {
    var style = ratio ? ' style="--ratio: ' + ratio + '"' : '';
    if (!src) return placeholderHTML(note, style);
    return '<div class="media reveal"' + style + '>' +
      '<img src="' + escapeHTML(src) + '" alt="' + escapeHTML(alt) + '" loading="lazy" decoding="async" ' +
      'data-note="' + escapeHTML(note || '') + '">' +
      '</div>';
  }

  function placeholderHTML(note, style) {
    return '<div class="media placeholder reveal"' + (style || '') + ' role="img" aria-label="Placeholder: ' + escapeHTML(note || 'slika projekta') + '">' +
      '<span class="placeholder-tag">Placeholder</span>' +
      '<span class="placeholder-note">' + escapeHTML(note || 'Tu bo render projekta.') + '</span>' +
      '</div>';
  }

  /** Swap images that fail to load for a placeholder frame. */
  function guardImages(root) {
    (root || document).querySelectorAll('.media img').forEach(function (img) {
      img.addEventListener('error', function () {
        var frame = img.parentElement;
        var tmp = document.createElement('div');
        tmp.innerHTML = placeholderHTML(img.dataset.note || img.alt, frame.getAttribute('style') ? ' style="' + frame.getAttribute('style') + '"' : '');
        var ph = tmp.firstChild;
        ph.classList.add('is-in');
        frame.replaceWith(ph);
      }, { once: true });
    });
  }

  /** Load data/projects.json. Rejects with a readable message. */
  function loadProjects() {
    return fetch(DATA_URL, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (data) {
      return Array.isArray(data) ? data : (data.projects || []);
    });
  }

  var LOAD_ERROR =
    'Projektov ni bilo mogoče naložiti. Če stran odpiraš neposredno iz datoteke (file://), ' +
    'jo zaženi prek lokalnega strežnika, npr. "python3 -m http.server" (glej README.md).';

  /* ---------- Header hairline after scrolling ---------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Desktop-only layout ----------
     The page is designed at 1280px. In a narrower window, scale the whole
     page down (CSS zoom) instead of reflowing it into a phone layout. */
  function fitWidth() {
    var w = document.documentElement.clientWidth;
    document.body.style.zoom = w < 1280 ? String(w / 1280) : '';
  }

  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    fitWidth();
    window.addEventListener('resize', fitWidth);
    initHeader();
    initYear();
    observeReveals(document);
  });

  window.Madori = {
    CONTACT_EMAIL: CONTACT_EMAIL,
    loadProjects: loadProjects,
    LOAD_ERROR: LOAD_ERROR,
    mediaHTML: mediaHTML,
    guardImages: guardImages,
    observeReveals: observeReveals,
    typeLabel: typeLabel,
    statusLabel: statusLabel,
    escapeHTML: escapeHTML,
    pad: pad
  };
})();
