// Comparaison honnête : la colonne mise en avant est celle qui coûte le moins pour l'usage saisi.
document.querySelectorAll('[data-pricing]').forEach((root) => {
  const form = root.querySelector('form');
  const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  const NAMES = ['payer à la course', 'l’abonnement au mois', 'l’abonnement à l’année'];
  const cells = root.querySelectorAll('.prc-cost td');
  const make = (tag, className) => Object.assign(document.createElement(tag), { className });
  cells.forEach((td) => {
    const bar = make('span', 'prc-bar');
    bar.setAttribute('aria-hidden', 'true');
    td.append(make('strong', ''), bar, make('span', 'prc-flag'));
  });

  function update() {
    const rides = Number(form.elements.rides.value), months = Number(form.elements.months.value), elec = form.elements.elec.checked;
    root.querySelector('[data-out="rides"]').textContent = rides;
    root.querySelector('[data-out="months"]').textContent = months;
    const n = rides * months;
    // En centimes pour éviter les écarts d'arrondi.
    const costs = [n * (170 + (elec ? 100 : 0)), months * 900 + (elec ? n * 50 : 0), 7900 + (elec ? n * 50 : 0)];
    const low = Math.min(...costs), max = Math.max(...costs);
    const best = costs.indexOf(low);
    cells.forEach((td, i) => {
      td.querySelector('strong').textContent = euro.format(costs[i] / 100);
      td.querySelector('.prc-bar').style.transform = `scaleX(${costs[i] / max})`;
      td.querySelector('.prc-flag').textContent = costs[i] === low ? 'le moins cher' : `+ ${euro.format((costs[i] - low) / 100)}`;
    });
    root.querySelectorAll('[data-col]').forEach((c) => c.classList.toggle('is-best', Number(c.dataset.col) === best));
    const gap = (Math.min(...costs.filter((_, i) => i !== best)) - low) / 100;
    const trips = `Avec ${n} trajet${n > 1 ? 's' : ''} par an`;
    root.querySelector('[data-verdict]').textContent = !gap
      ? `${trips}, deux formules coûtent le même prix : ${euro.format(low / 100)}.`
      : best === 0
        ? `${trips}, ne vous abonnez pas : payer à la course coûte ${euro.format(gap)} de moins.`
        : `${trips}, ${NAMES[best]} revient le moins cher : ${euro.format(gap)} de moins que la suivante.`;
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  root.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]');
    if (!pick) return;
    root.querySelector('[data-picked]').textContent = `Formule « ${pick.dataset.pick} » choisie. Démonstration : rien n’est souscrit.`;
    root.dispatchEvent(new CustomEvent('pricing:choice', { bubbles: true, detail: { plan: pick.dataset.pick } }));
  });
  update();
});
