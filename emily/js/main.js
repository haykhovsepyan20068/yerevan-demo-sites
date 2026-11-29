(function () {
  var root = document.documentElement, body = document.body;
  function setLang(l) {
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    document.title = body.dataset['title' + (l === 'hy' ? 'Hy' : 'En')];
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', body.dataset['desc' + (l === 'hy' ? 'Hy' : 'En')]);
    document.querySelectorAll('.hot').forEach(function (h) { h.setAttribute('aria-label', h.dataset[l]); });
    if (current) showLabel(current);
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var current = null;
  var capt = document.querySelector('.capt');
  function showLabel(h) {
    capt.innerHTML = '<span class="en"></span><span class="hy" lang="hy"></span>';
    capt.querySelector('.en').textContent = h.dataset.en;
    capt.querySelector('.hy').textContent = h.dataset.hy;
  }
  function activate(h) {
    document.querySelectorAll('.hot.on').forEach(function (x) { if (x !== h) x.classList.remove('on'); });
    h.classList.add('on'); current = h; showLabel(h);
  }
  document.querySelectorAll('.hot').forEach(function (h) {
    h.addEventListener('pointerenter', function () { activate(h); });
    h.addEventListener('focus', function () { activate(h); });
    h.addEventListener('click', function () { activate(h); });
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(h); } });
  });
  var spec = document.querySelector('.hot.spec');
  if (spec) { current = spec; showLabel(spec); }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  var saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
  setLang(saved === 'hy' ? 'hy' : 'en');
  var art = document.getElementById('art'), svg = art && art.querySelector('.art-svg');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (art && svg && !still) {
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      svg.style.setProperty('--rx', (x * 8).toFixed(2) + 'deg');
      svg.style.setProperty('--ry', (-y * 6).toFixed(2) + 'deg');
    });
    art.addEventListener('pointerleave', function () { svg.style.setProperty('--rx', '0deg'); svg.style.setProperty('--ry', '0deg'); });
  }
})();
