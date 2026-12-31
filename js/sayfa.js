const $ = s => document.querySelector(s), veri = JSON.parse($('#veri').textContent), pen = $('#pencere'), vid = $('#p-video');
// video penceresi
let acan = null;
function ac(ad, dugme) {
  const v = veri[ad]; if (!v) return; acan = dugme;
  $('#p-ad').textContent = v.ad; $('#p-not').textContent = v.not; $('#p-wa').href = v.wa;
  vid.poster = `video/${ad}.webp`; vid.src = `video/${ad}.mp4`; vid.muted = false; pen.showModal(); vid.play().catch(() => {});
}
document.addEventListener('click', e => { const d = e.target.closest('[data-video]'); if (d) ac(d.dataset.video, d); });
pen.addEventListener('click', e => { if (e.target === pen || e.target.closest('.kapat')) pen.close(); });
pen.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.load(); acan?.focus({ preventScroll: true }); });

// 3D vitrin
const kap = $('#tuval'), yer = $('#yer'), img = yer.querySelector('img'), q = new URLSearchParams(location.search);
const acikResim = () => { img.src = 'gorsel/vitrin-acik.webp'; };
const olur = (() => { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch { return false; } })();
if (!olur || navigator.connection?.saveData) acikResim();
else import('./vitrin.js').then(async m => {
  const dugmeler = {}; kap.querySelectorAll('.urun').forEach(d => { dugmeler[d.dataset.u] = d; });
  const v = await m.baslat({ tuval: kap.querySelector('canvas'), kap, yer, dugmeler, poz: q.get('poz'), durgun: matchMedia('(prefers-reduced-motion:reduce)').matches, hazir: () => { kap.dataset.hazir = ''; } });
  if (q.has('dene')) window.vitrin = v;
}).catch(h => { console.error(h); acikResim(); });
