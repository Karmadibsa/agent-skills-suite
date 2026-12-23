// Un bouton [data-ouvre="id"] montre ou cache l'élément ; Échap referme ; [data-un] ne garde qu'un choix courant.
document.querySelectorAll('.sq').forEach((sq) => {
  const regler = (b, ouvert) => { b.setAttribute('aria-expanded', ouvert); sq.querySelector('#' + b.dataset.ouvre).hidden = !ouvert; };
  sq.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ouvre]'); if (b) { const ouvert = b.getAttribute('aria-expanded') !== 'true'; sq.querySelectorAll('[data-ouvre][data-seul]').forEach((x) => x !== b && regler(x, false)); regler(b, ouvert); return; }
    const f = e.target.closest('[data-ferme]'); if (f) { const o = sq.querySelector(`[data-ouvre="${f.dataset.ferme}"]`); regler(o, false); o.focus(); return; }
    const u = e.target.closest('[data-un] a, [data-un] button'); if (u) { if (u.matches('a')) e.preventDefault(); u.closest('[data-un]').querySelectorAll('[aria-current]').forEach((x) => x.removeAttribute('aria-current')); u.setAttribute('aria-current', 'page'); return; }
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });
  sq.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const o = [...sq.querySelectorAll('[data-ouvre][aria-expanded=true]')].pop(); if (o) { regler(o, false); o.focus(); } });
  sq.addEventListener('submit', (e) => e.preventDefault());
});
// Les propriétés suivent l'objet choisi sur la toile, et chaque champ le modifie aussitôt.
(() => {
  const page = document.querySelector('.insp .page'), [nom, largeur, opacite] = ['i1', 'i2', 'i3'].map((i) => document.getElementById(i)); let choisi = page.querySelector('.sel'), n = 1;
  const lire = () => { nom.value = choisi.dataset.nom; largeur.value = choisi.dataset.largeur; opacite.value = choisi.dataset.opacite; };
  const poser = () => { Object.assign(choisi.dataset, { nom: nom.value, largeur: largeur.value, opacite: opacite.value }); choisi.style.width = `${Math.max(80, Math.min(600, +largeur.value || 80)) * .675}px`; choisi.style.opacity = opacite.value / 100; choisi.setAttribute('aria-label', nom.value); };
  const choisir = (o) => { page.querySelectorAll('.objet').forEach((x) => { x.classList.toggle('sel', x === o); x.setAttribute('aria-pressed', x === o); }); choisi = o; lire(); };
  page.addEventListener('click', (e) => { const o = e.target.closest('.objet'); if (o) choisir(o); }); [nom, largeur, opacite].forEach((c) => c.addEventListener('input', poser));
  document.getElementById('dupliquer').addEventListener('click', () => { if (page.children.length > 3) page.firstElementChild.remove(); const c = choisi.cloneNode(true); c.dataset.nom = `Copie ${n++}`; page.append(c); choisir(c); largeur.value = 200; poser(); }); lire(); poser();
})();
