/* ==========================================================================
   Project detail page: project.html?slug=<slug>
   Reads the same data/projects.json as the landing page.
   ========================================================================== */
(function () {
  'use strict';
  var M = window.Madori;
  var h = M.escapeHTML;

  function getSlug() {
    return new URLSearchParams(window.location.search).get('slug') || '';
  }

  // Normalise a gallery entry: accepts "path.jpg" or { src, alt, caption }.
  function asImage(entry) {
    return typeof entry === 'string' ? { src: entry, alt: '', caption: '' } : (entry || {});
  }

  /* Gallery rhythm: full width, then a pair (wide left + narrow right), repeat.
     Gives the page the same editorial pacing as the landing page list.
     An entry may override its slot with "size" (full | left | right) and its
     crop with "ratio" (e.g. "4 / 5"), so portrait images are not forced into
     a wide 16:9 frame. */
  var SIZE_CLASSES = { full: 'g-full', left: 'g-left', right: 'g-right' };
  function galleryHTML(p) {
    var items = (p.gallery || []).map(asImage);
    return items.map(function (img, i) {
      var pos = i % 3; // 0 = full, 1 = left, 2 = right
      var cls = SIZE_CLASSES[img.size] || (pos === 0 ? 'g-full' : pos === 1 ? 'g-left' : 'g-right');
      var note = img.caption || img.alt || ('Slika ' + (i + 1) + ' iz galerije projekta.');
      return '<figure class="' + cls + '">' +
        M.mediaHTML(img.src, img.alt || p.title, note, img.ratio) +
        (img.caption ? '<figcaption class="label">' + h(img.caption) + '</figcaption>' : '') +
      '</figure>';
    }).join('');
  }

  function render(projects) {
    var root = document.getElementById('project');
    var slug = getSlug();
    var index = projects.findIndex(function (p) { return p.slug === slug; });

    if (index === -1) {
      document.title = 'Projekt ni najden · Madori';
      root.innerHTML =
        '<div class="wrap detail-head">' +
          '<a class="label back-link" href="index.html#projekti">← Vsi projekti</a>' +
          '<h1 class="detail-title" style="margin-top:20px">Projekt ni najden.</h1>' +
        '</div>';
      return;
    }

    var p = projects[index];
    var prev = projects[(index - 1 + projects.length) % projects.length];
    var next = projects[(index + 1) % projects.length];
    document.title = p.title + ' · Madori';

    var description = String(p.description || '')
      .split(/\n\s*\n/)
      .map(function (para) { return '<p>' + h(para) + '</p>'; })
      .join('');

    root.innerHTML =
      '<div class="wrap detail-head">' +
        '<a class="label back-link" href="index.html#projekti">← Vsi projekti</a>' +
        '<div class="grid">' +
          '<h1 class="detail-title">' + h(p.title) + '</h1>' +
        '</div>' +
      '</div>' +

      '<div class="wrap detail-cover">' +
        M.mediaHTML(p.cover, p.coverAlt || p.title, 'Naslovna slika projekta, ležeč format 16:9.') +
      '</div>' +

      '<div class="wrap grid detail-body">' +
        '<aside class="detail-specs" aria-label="Podatki o projektu">' +
          '<p class="label num" style="margin-bottom:14px">' + M.pad(index + 1) + (p.example ? ' · Primer' : '') + '</p>' +
          '<dl class="label">' +
            '<dt>Kraj</dt><dd class="label--ink">' + h(p.location) + '</dd>' +
            '<dt>Model</dt><dd class="label--ink">' + h(M.typeLabel(p.type)) + '</dd>' +
            '<dt>Status</dt><dd class="label--ink">' + h(M.statusLabel(p.status)) + '</dd>' +
            '<dt>Leto</dt><dd class="label--ink">' + h(p.year) + '</dd>' +
          '</dl>' +
        '</aside>' +
        '<div class="detail-text">' + description +
          (p.example ? '<p class="example-note label">Primer. Fotografije so ilustrativne in niso naš izdelek; projekt ni resnično naročilo.</p>' : '') +
        '</div>' +
      '</div>' +

      '<div class="wrap">' +
        '<div class="gallery" aria-label="Galerija">' + galleryHTML(p) + '</div>' +
        '<nav class="pager" aria-label="Drugi projekti">' +
          '<a class="prev" href="project.html?slug=' + encodeURIComponent(prev.slug) + '">' +
            '<span class="label">← Prejšnji</span><span class="pager-title">' + h(prev.title) + '</span></a>' +
          '<a class="next" href="project.html?slug=' + encodeURIComponent(next.slug) + '">' +
            '<span class="label">Naslednji →</span><span class="pager-title">' + h(next.title) + '</span></a>' +
        '</nav>' +
      '</div>';

    M.guardImages(root);
    M.observeReveals(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    M.loadProjects().then(render).catch(function (err) {
      console.error(err);
      document.getElementById('project').innerHTML =
        '<div class="wrap detail-head"><p class="projects-error">' + h(M.LOAD_ERROR) + '</p></div>';
    });
  });
})();
