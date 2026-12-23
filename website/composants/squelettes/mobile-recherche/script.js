const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
// x et y : la place de l'épingle sur le dessin (en pour cent).
const lieux = [{ nom: 'La boulangerie', rue: '12 rue du Four', temps: 6, x: 27.8, y: 41.7 }, { nom: 'La médiathèque', rue: 'Place des Tanneurs', temps: 11, x: 65.6, y: 35, raccourci: 'Livres' }, { nom: 'La maison', rue: '4 quai Nord', temps: 14, x: 80, y: 61.7, raccourci: 'Maison' }];
const $ = (id) => document.getElementById(id), q = $('q'), liste = $('reponses'); let ici = lieux[0], choix = 0, trouves = [], route = false;
const sansAccent = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const epingles = lieux.map((l) => { const b = cree('button', { type: 'button', onclick: () => choisir(l) }); b.setAttribute('aria-label', l.nom); b.style.left = `${l.x}%`; b.style.top = `${l.y}%`; return b; }); $('points').append(...epingles);
const centrer = () => { const c = $('carte'), L = 1266, H = 844, k = Math.max(1, c.clientHeight / H, c.clientWidth / L), borne = (v, a) => Math.min(0, Math.max(v, a)); $('plan').style.transformOrigin = '0 0'; $('plan').style.transform = `translate(${borne(c.clientWidth / 2 - ici.x / 100 * L * k, c.clientWidth - L * k)}px, ${borne(c.clientHeight * .5 - ici.y / 100 * H * k, c.clientHeight - H * k)}px) scale(${k})`; };
function choisir(l) { ici = l; route = false; q.value = ''; fermer(); epingles.forEach((b, i) => b.setAttribute('aria-pressed', lieux[i] === l)); $('nom').textContent = l.nom; $('temps').textContent = `${l.rue}, à ${l.temps} min à pied`; $('yaller').textContent = 'Y aller'; centrer(); }
const fermer = () => { liste.hidden = true; $('raccourcis').hidden = false; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); };
const montrer = () => {
  const mot = sansAccent(q.value.trim()); trouves = lieux.filter((l) => sansAccent(`${l.nom} ${l.rue}`).includes(mot)); choix = Math.min(choix, Math.max(0, trouves.length - 1));
  liste.replaceChildren(...(trouves.length ? trouves.map((l, i) => { const li = cree('li', { id: `r${i}`, onpointerdown: (e) => { e.preventDefault(); choisir(l); } }, l.nom, cree('small', { textContent: `${l.rue}, ${l.temps} min` })); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i === choix); return li; }) : [(() => { const li = cree('li', { textContent: 'Aucun lieu à ce nom' }); li.setAttribute('role', 'option'); li.setAttribute('aria-disabled', 'true'); return li; })()]));
  liste.hidden = false; $('raccourcis').hidden = true; q.setAttribute('aria-expanded', 'true'); if (trouves.length) q.setAttribute('aria-activedescendant', `r${choix}`); else q.removeAttribute('aria-activedescendant');
};
q.addEventListener('input', () => { choix = 0; montrer(); }); q.addEventListener('focus', montrer); q.addEventListener('blur', fermer);
q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.value = ''; fermer(); } if (/^Arrow(Up|Down)$/.test(e.key) && trouves.length) { e.preventDefault(); choix = (choix + (e.key === 'ArrowDown' ? 1 : -1) + trouves.length) % trouves.length; montrer(); } });
$('form').addEventListener('submit', (e) => { e.preventDefault(); if (trouves[choix]) { choisir(trouves[choix]); $('yaller').focus(); } });
$('raccourcis').append(...lieux.filter((l) => l.raccourci).map((l) => cree('button', { type: 'button', textContent: l.raccourci, onclick: () => choisir(l) })));
$('yaller').addEventListener('click', () => { route = !route; const h = new Date(Date.now() + ici.temps * 60000); $('temps').textContent = route ? `En route. Arrivée vers ${h.getHours()} h ${String(h.getMinutes()).padStart(2, '0')}` : `${ici.rue}, à ${ici.temps} min à pied`; $('yaller').textContent = route ? 'Arrêter' : 'Y aller'; });
choisir(ici); addEventListener('resize', centrer);
