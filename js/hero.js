/* ==========================================================================
   Hero: illustrative point cloud, the cloud/render slider and the rotating
   question. The point cloud is generated here (a house on sloping terrain with
   neighbours and trees); it is NOT real lidar. Replace it with a real scan.
   ========================================================================== */
(function () {
  'use strict';

  var box = document.querySelector('[data-compare]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Slider ---------- */
  if (box) {
    var range = box.querySelector('input[type="range"]');
    var setSplit = function () { box.style.setProperty('--split', range.value + '%'); };
    range.addEventListener('input', setSplit);
    setSplit();
  }

  /* ---------- Procedural point cloud ---------- */
  var BAND = '#e6e1d6', LO = 'a39b8c', HI = '4a4640', TOP = '1c1c1a';
  var BUCKETS = 12;

  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function terrain(x, y) { return 0.1 * x + 1.1 * Math.sin(x * 0.15) * Math.cos(y * 0.12) + 0.05 * y; }

  function buildCloud() {
    var r = rng(7), pts = [];
    function add(x, y, z) { pts.push(x, y, z); }
    for (var i = 0; i < 9000; i++) { var x = r() * 70 - 35, y = r() * 48 - 24; add(x, y, terrain(x, y) + (r() - 0.5) * 0.15); }
    function house(cx, cy, w, d, wh, rh, n, win) {
      var b = terrain(cx, cy);
      for (var i = 0; i < n; i++) {
        if (r() < 0.55) {
          var z = r() * wh, x, y, long = r() < 0.5;
          if (long) { x = (r() - 0.5) * w; y = (r() < 0.5 ? -1 : 1) * d / 2; } else { y = (r() - 0.5) * d; x = (r() < 0.5 ? -1 : 1) * w / 2; }
          // Leave window openings in the long walls.
          if (win && long && z > wh * 0.25 && z < wh * 0.7 && ((x > -w * 0.38 && x < -w * 0.15) || (x > w * 0.08 && x < w * 0.38))) continue;
          add(cx + x, cy + y, b + z);
        } else if (rh > 0) {
          var rx = (r() - 0.5) * (w + 1.2), t = r(), side = r() < 0.5 ? -1 : 1;
          add(cx + rx, cy + side * (1 - t) * (d / 2 + 0.6), b + wh + t * rh);
        } else {
          add(cx + (r() - 0.5) * w, cy + (r() - 0.5) * d, b + wh);
        }
      }
    }
    house(0, 0, 12, 8, 5, 3.5, 11000, true);
    house(-20, 10, 7, 6, 4, 0, 1800, false);
    house(19, -12, 7, 5, 6, 2.2, 2000, false);
    [[-10, -12], [-14, -6], [9, 11], [13, 6], [-25, -14], [24, 14], [3, 15], [-28, 4]].forEach(function (p, k) {
      var b = terrain(p[0], p[1]), rad = 2 + (k % 3) * 0.5;
      for (var i = 0; i < 420; i++) {
        var u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
        add(p[0] + rad * s * Math.cos(a), p[1] + rad * s * Math.sin(a), b + 3 + rad + rad * u);
      }
    });
    return new Float32Array(pts);
  }

  function mix(a, b, t) {
    var pa = a.match(/\w\w/g).map(function (x) { return parseInt(x, 16); });
    var pb = b.match(/\w\w/g).map(function (x) { return parseInt(x, 16); });
    return 'rgb(' + pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * t); }).join(',') + ')';
  }
  var COLORS = [];
  for (var k = 0; k < BUCKETS; k++) { var t = k / (BUCKETS - 1); COLORS.push(t < 0.8 ? mix(LO, HI, t / 0.8) : mix(HI, TOP, (t - 0.8) / 0.2)); }

  var cv = box && box.querySelector('canvas.cloud');
  if (!cv) { initQuestions(); return; }

  var CLOUD = buildCloud(), zMin = Infinity, zMax = -Infinity;
  for (var i = 2; i < CLOUD.length; i += 3) { zMin = Math.min(zMin, CLOUD[i]); zMax = Math.max(zMax, CLOUD[i]); }
  var theta = 0.7;

  function draw() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = BAND; ctx.fillRect(0, 0, W, H);
    // Isometric-ish projection; the house sits in the left half (the cloud side).
    var el = 0.62, s = Math.min(W / 58, H / 38) * 1.3, cx = W * 0.27, cy = H * 0.56;
    var ct = Math.cos(theta), st = Math.sin(theta), se = Math.sin(el), ce = Math.cos(el);
    var buckets = [];
    for (var b = 0; b < BUCKETS; b++) buckets.push([]);
    for (var i = 0; i < CLOUD.length; i += 3) {
      var x = CLOUD[i], y = CLOUD[i + 1], z = CLOUD[i + 2], X = x * ct - y * st, Y = x * st + y * ct;
      buckets[Math.min(BUCKETS - 1, Math.floor((z - zMin) / (zMax - zMin) * BUCKETS))].push(cx + X * s, cy + Y * se * s - (z - zMin - 4) * ce * s);
    }
    var ps = Math.max(1, s * 0.1);
    buckets.forEach(function (list, k) {
      ctx.fillStyle = COLORS[k]; ctx.globalAlpha = 0.55 + 0.45 * k / (BUCKETS - 1);
      for (var j = 0; j < list.length; j += 2) ctx.fillRect(list[j], list[j + 1], ps, ps);
    });
    ctx.globalAlpha = 1;
  }

  // Slow rotation only while the hero is on screen, and never with reduced motion.
  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
  }
  function tick() { if (visible) { theta += 0.003; draw(); } requestAnimationFrame(tick); }

  draw();
  window.addEventListener('resize', draw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  if (!reduce) requestAnimationFrame(tick);

  initQuestions();

  /* ---------- Rotating question ---------- */
  function initQuestions() {
    var wrap = document.querySelector('[data-rotate]');
    if (!wrap) return;
    var text = wrap.querySelector('[data-rotate-text]'), dots = wrap.querySelector('[data-rotate-dots]');
    var QS = [
      ['Kaj se vidi skozi okno, ki ga ', 'še ni?'],
      ['Kam bo padala senca ', 'nove stavbe?'],
      ['Kako pokazati hišo ', 's celo okolico?'],
      ['Kako prodati stanovanje ', 'pred prvo steno?']
    ];
    var current = 0, timer;
    function render(k) {
      text.textContent = QS[k][0];
      var soft = document.createElement('span'); soft.className = 'soft'; soft.textContent = QS[k][1];
      text.appendChild(soft);
      Array.prototype.forEach.call(dots.children, function (d, j) { d.setAttribute('aria-current', j === k ? 'true' : 'false'); });
    }
    function show(k) {
      current = k;
      if (reduce) { render(k); return; }
      text.classList.add('is-fading');
      setTimeout(function () { render(k); text.classList.remove('is-fading'); }, 300);
    }
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { show((current + 1) % QS.length); }, 4500); }
    QS.forEach(function (q, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Vprašanje ' + (k + 1));
      b.addEventListener('click', function () { show(k); restart(); });
      dots.appendChild(b);
    });
    render(0);
    restart();
  }
})();
