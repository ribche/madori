/* ==========================================================================
   Landing page: project list + contact form.
   ========================================================================== */
(function () {
  'use strict';
  var M = window.Madori;

  /* ---------- Projects ---------- */
  function renderProjects() {
    var list = document.getElementById('project-list');
    if (!list) return;

    M.loadProjects().then(function (projects) {
      list.innerHTML = projects.map(function (p, i) {
        var h = M.escapeHTML;
        var note = 'Naslovna slika projekta "' + p.title + '".';
        return (
          '<li class="project">' +
            '<a href="project.html?slug=' + encodeURIComponent(p.slug) + '">' +
              M.mediaHTML(p.cover, p.coverAlt || p.title, note) +
              '<div class="project-info">' +
                '<span class="label num">' + M.pad(i + 1) + (p.example ? ' · Primer' : '') + '</span>' +
                '<h3 class="project-title">' + h(p.title) + '</h3>' +
                '<dl class="project-meta label">' +
                  '<dt>Kraj</dt><dd class="label--ink">' + h(p.location) + '</dd>' +
                  '<dt>Model</dt><dd class="label--ink">' + h(M.typeLabel(p.type)) + '</dd>' +
                  '<dt>Status</dt><dd class="label--ink">' + h(M.statusLabel(p.status)) + '</dd>' +
                  '<dt>Leto</dt><dd class="label--ink">' + h(p.year) + '</dd>' +
                '</dl>' +
              '</div>' +
            '</a>' +
          '</li>'
        );
      }).join('');
      M.guardImages(list);
      M.observeReveals(list);
    }).catch(function (err) {
      console.error(err);
      list.innerHTML = '<li><p class="projects-error">' + M.escapeHTML(M.LOAD_ERROR) + '</p></li>';
    });
  }

  /* ---------- Contact form ----------
     If the form's action attribute holds an endpoint URL, submit with fetch
     (works with Formspree-style services that accept FormData and reply JSON).
     With no endpoint, explain where to write instead of failing silently. */
  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('form-status');
    var button = form.querySelector('button[type="submit"]');

    function say(msg, isError) {
      status.textContent = msg;
      status.classList.toggle('is-error', !!isError);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        var firstInvalid = form.querySelector(':invalid');
        say('Prosimo, izpolnite vsa polja in vpišite veljaven e-poštni naslov.', true);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var endpoint = form.getAttribute('action');
      if (!endpoint) {
        say('Obrazec še ni povezan. Pišite nam na ' + M.CONTACT_EMAIL + '.', true);
        return;
      }

      button.disabled = true;
      say('Pošiljam ...');
      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        say('Hvala. Sporočilo je poslano.');
      }).catch(function () {
        say('Sporočila ni bilo mogoče poslati. Pišite nam na ' + M.CONTACT_EMAIL + '.', true);
      }).then(function () {
        button.disabled = false;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderProjects();
    initForm();
  });
})();
