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
// Chaque case agit tout de suite ; aucune case d'un groupe cochée = pas de tri sur ce groupe.
(() => {
  const form = document.querySelector('.cote form'), produits = [...document.querySelectorAll('#produits > a')], titre = document.getElementById('combien'), groupes = [...form.querySelectorAll('fieldset')];
  const coches = (g) => [...g.querySelectorAll(':checked')].map((c) => c.value);
  const trier = () => {
    const [types, quand] = groupes.map(coches); produits.forEach((p) => { p.hidden = (types.length && !types.includes(p.dataset.type)) || (quand.length && !quand.includes(p.dataset.quand)); });
    const n = produits.filter((p) => !p.hidden).length; titre.textContent = n ? `${n} meuble${n > 1 ? 's' : ''}` : 'Aucun meuble : retirez un filtre';
  };
  form.addEventListener('change', trier); document.getElementById('effacer').addEventListener('click', () => { form.querySelectorAll(':checked').forEach((c) => { c.checked = false; }); trier(); }); trier();
})();
