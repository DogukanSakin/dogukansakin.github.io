// Dil: İngilizce metin sayfada, Türkçesi data-tr içinde
const nodes = [...document.querySelectorAll('[data-tr]')], button = document.getElementById('lang');
nodes.forEach(n => n.dataset.en = n.textContent);
let lang = 'en';
function show(to) {
  lang = to;
  document.documentElement.lang = to;
  nodes.forEach(n => n.textContent = n.dataset[to]);
  button.textContent = to === 'tr' ? 'EN' : 'TR';
  button.setAttribute('aria-label', to === 'tr' ? 'English' : 'Türkçe');
}
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
show(saved || ((navigator.language || '').startsWith('tr') ? 'tr' : 'en'));
button.onclick = () => { show(lang === 'tr' ? 'en' : 'tr'); try { localStorage.setItem('lang', lang); } catch {} };

// Fragman: video dosyası ancak düğmeye basılınca yüklenir
const player = document.getElementById('player'), stage = player.querySelector('div');
document.querySelectorAll('.watch').forEach(b => b.onclick = () => {
  const v = document.createElement('video');
  v.src = `video/${b.dataset[lang + 'Video']}.mp4`;
  v.controls = v.autoplay = v.playsInline = true;
  v.setAttribute('aria-label', b.dataset.name);
  stage.replaceChildren(v); player.showModal();
});
player.querySelector('button').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => stage.replaceChildren();

// Bölüm görünürken açılır, üst çubuktaki simgesi işaretlenir
document.documentElement.classList.add('js');
const games = document.querySelectorAll('.game'), dock = [...document.querySelectorAll('#dock a')];
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
const current = new IntersectionObserver(es => es.forEach(e => {
  const a = dock.find(d => d.hash === '#' + e.target.id);
  a.classList.toggle('on', e.isIntersecting);
  e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}), { rootMargin: '-50% 0px -50% 0px' });
games.forEach(g => { reveal.observe(g); current.observe(g); });
