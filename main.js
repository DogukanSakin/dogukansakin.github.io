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

// Fragman: YouTube ancak düğmeye basılınca yüklenir
const player = document.getElementById('player'), stage = player.querySelector('div');
document.querySelectorAll('.watch').forEach(b => b.onclick = () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset[lang + 'Id']}?autoplay=1&rel=0`;
  f.allow = 'autoplay; fullscreen; encrypted-media'; f.title = b.dataset.name; f.referrerPolicy = 'strict-origin-when-cross-origin';
  stage.replaceChildren(f); player.showModal();
});
player.querySelector('button').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => stage.replaceChildren();
