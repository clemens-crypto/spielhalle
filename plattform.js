{
const $ = i => document.getElementById(i);
const farben = ['#1467d8', '#d6122b', '#2f6a3c', '#8a2f7d'];
let rahmen = null, offen = null;
function el(t, text, k) { const e = document.createElement(t); if (text) e.textContent = text; if (k) e.className = k; return e; }
$('liste').replaceChildren(...SPIELE.map((s, i) => {
  const a = el('article'), b = el('div', '', 'bild'), z = el('div', '', 'zeile'), k = el('button', 'Spielen');
  if (s.id === 'bergring') { const c = $('szene').cloneNode(true); c.removeAttribute('id'); c.removeAttribute('fetchpriority'); c.alt = ''; c.sizes = '640px'; b.append(c); }
  else { b.textContent = s.name.slice(0, 1).toUpperCase(); b.style.background = farben[i % 4]; }
  k.dataset.spiel = s.id; z.append(k); a.append(b, el('h3', s.name), el('p', s.info), z); return a;
}));
function schliessen() { rahmen?.remove(); rahmen = null; offen = null; $('spieler').hidden = true; document.body.style.overflow = ''; }
function starten(s) {
  schliessen(); offen = s.id; $('titel').textContent = s.name; $('spieler').hidden = false; document.body.style.overflow = 'hidden';
  rahmen = document.createElement('iframe'); rahmen.title = s.name; rahmen.allow = 'fullscreen; gamepad; autoplay';
  rahmen.onload = () => rahmen?.focus(); rahmen.src = s.datei; $('spieler').append(rahmen);
}
function weg() { const s = SPIELE.find(x => x.id === location.hash.slice(1)); if (s) { if (offen !== s.id) starten(s); } else if (offen) schliessen(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-spiel]'); if (b) location.hash = b.dataset.spiel; });
addEventListener('hashchange', weg);
$('zu').onclick = () => { schliessen(); location.hash = 'spiele'; };
$('voll').onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : $('spieler').requestFullscreen?.())?.catch(() => {}); rahmen?.focus(); };
weg();
}
