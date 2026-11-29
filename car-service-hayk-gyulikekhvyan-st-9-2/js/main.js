(function () {
  var root = document.documentElement, body = document.body;
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var DHY = ['Երկ', 'Երք', 'Չրք', 'Հնգ', 'Ուրբ', 'Շբթ', 'Կիր'];
  var current = null, capt = document.querySelector('.capt');
  function show(h) {
    if (!capt) return;
    capt.innerHTML = '<span class="en"></span><span class="hy" lang="hy"></span>';
    capt.querySelector('.en').textContent = h.dataset.en;
    capt.querySelector('.hy').textContent = h.dataset.hy;
  }
  function activate(h) {
    document.querySelectorAll('.hot.on').forEach(function (x) { if (x !== h) x.classList.remove('on'); });
    h.classList.add('on'); current = h; show(h);
  }
  document.querySelectorAll('.hot').forEach(function (h) {
    h.addEventListener('pointerenter', function () { activate(h); });
    h.addEventListener('focus', function () { activate(h); });
    h.addEventListener('click', function () { activate(h); });
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(h); } });
  });
  // live opening status, Yerevan time (UTC+4)
  function yerevanNow() { var d = new Date(); var u = d.getTime() + d.getTimezoneOffset() * 60000; return new Date(u + 4 * 3600000); }
  function mins(t) { return parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3), 10); }
  var st = document.querySelector('.status'), sched = null, is247 = false;
  if (st) { try { sched = JSON.parse(st.dataset.sched); } catch (e) {} is247 = st.dataset['247'] === '1'; }
  function status(lang) {
    if (!st || !sched) return;
    var now = yerevanNow(), di = (now.getDay() + 6) % 7, m = now.getHours() * 60 + now.getMinutes();
    document.querySelectorAll('.hours li').forEach(function (li) { li.classList.toggle('today', +li.dataset.day === di); });
    var en, hy, open = false;
    if (is247) { open = true; en = 'Open now · 24/7'; hy = 'Հիմա բաց է · շուրջօրյա'; }
    else {
      var today = sched[DAYS[di]] || [];
      for (var i = 0; i < today.length; i++) { if (m >= mins(today[i][0]) && m < mins(today[i][1])) { open = true; en = 'Open now · until ' + today[i][1]; hy = 'Հիմա բաց է · մինչև ' + today[i][1]; } }
      if (!open) {
        for (var k = 0; k < 8; k++) {
          var dj = (di + k) % 7, slots = sched[DAYS[dj]] || [], found = null;
          for (var s = 0; s < slots.length; s++) { if (k > 0 || mins(slots[s][0]) > m) { found = slots[s][0]; break; } }
          if (found) {
            var when = k === 0 ? found : (k === 1 ? 'tomorrow ' + found : DAYS[dj] + ' ' + found);
            var whenh = k === 0 ? found : (k === 1 ? 'վաղը ' + found : DHY[dj] + ' ' + found);
            en = 'Closed now · opens ' + when; hy = 'Հիմա փակ է · կբացվի ' + whenh; break;
          }
        }
      }
    }
    if (!en) return;
    st.classList.toggle('open', open); st.classList.toggle('closed', !open);
    var t = st.querySelector('.stext');
    t.innerHTML = '<span class="en"></span><span class="hy" lang="hy"></span>';
    t.querySelector('.en').textContent = en; t.querySelector('.hy').textContent = hy;
    var big = document.querySelector('.bigstatus');
    if (big) { big.innerHTML = open ? '<span class="en">Open now</span><span class="hy" lang="hy">Բաց է հիմա</span>' : '<span class="en">Closed now</span><span class="hy" lang="hy">Հիմա փակ է</span>'; }
  }
  function setLang(l) {
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    document.title = body.dataset[l === 'hy' ? 'titleHy' : 'titleEn'];
    var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', body.dataset[l === 'hy' ? 'descHy' : 'descEn']);
    document.querySelectorAll('.hot').forEach(function (h) { h.setAttribute('aria-label', h.dataset[l]); });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  var saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
  setLang(saved === 'hy' ? 'hy' : 'en');
  status(); setInterval(status, 60000);
  var art = document.getElementById('art'), svg = art && art.querySelector('.art-svg');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (art && svg && !still) {
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      svg.style.setProperty('--rx', (x * 8).toFixed(2) + 'deg'); svg.style.setProperty('--ry', (-y * 6).toFixed(2) + 'deg');
    });
    art.addEventListener('pointerleave', function () { svg.style.setProperty('--rx', '0deg'); svg.style.setProperty('--ry', '0deg'); });
  }
})();
