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
// Le premier rail choisit le domaine ; la seconde colonne propose alors ses propres listes.
(() => {
  const LISTES = { Messages: ['Tous', 'Non lus', 'Envoyés', 'Archivés'], Dossiers: ['En cours', 'Terminés'], Réglages: ['Général', 'Rappels'] }, nav = document.querySelector('.cote nav');
  document.querySelectorAll('.rail2 button').forEach((b) => b.addEventListener('click', () => {
    const nom = b.getAttribute('aria-label'); nav.previousElementSibling.textContent = nom; nav.setAttribute('aria-label', nom);
    nav.replaceChildren(...LISTES[nom].map((t, i) => { const a = Object.assign(document.createElement('a'), { textContent: t }); a.setAttribute('href', '#'); if (!i) a.setAttribute('aria-current', 'page'); return a; }));
  }));
})();
