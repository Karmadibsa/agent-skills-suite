const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
const mur = document.getElementById('mur'), gros = document.getElementById('gros'), actions = document.getElementById('actions'), dit = document.getElementById('dit');
const photo = (nom, h) => { const f = cree('div', {}, cree('img', { src: `../images/${nom}.svg`, alt: '', width: 900, height: 600 })); f.style.setProperty('--h', `${h}px`); return f; };
mur.append(photo('concert', 250), photo('plat', 160), photo('table', 210), photo('montagne', 270), photo('poterie', 170), photo('legumes', 230));
const reserve = [['plantes', 200], ['chaise', 240], ['cuisine-apres', 170]]; let n = 0;
const regler = (ouvert) => { actions.hidden = !ouvert; gros.setAttribute('aria-expanded', ouvert); };
gros.addEventListener('click', () => { regler(actions.hidden); if (!actions.hidden) actions.lastElementChild.focus({ preventScroll: true }); });
const FAIRE = {
  photo: () => photo(...reserve[n++ % reserve.length]), lieu: () => photo('plan', 180),
  mot: () => { const t = cree('textarea', { placeholder: 'Écrivez ici', maxLength: 90 }); t.setAttribute('aria-label', 'Votre mot'); return cree('div', {}, t); },
};
actions.addEventListener('click', (e) => { const b = e.target.closest('[data-ajoute]'); if (!b) return; const neuf = FAIRE[b.dataset.ajoute](); neuf.classList.add('neuf'); mur.prepend(neuf); document.querySelector('.vue').scrollTop = 0; regler(false); dit.textContent = 'Souvenir ajouté en haut'; (neuf.querySelector('textarea') || gros).focus({ preventScroll: true }); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !actions.hidden) { regler(false); gros.focus(); } });
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#flot')) regler(false); });
