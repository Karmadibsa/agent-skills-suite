// Récapitulatif : montants en centimes, recalculés à chaque choix. Aucun champ bancaire ici.
document.querySelectorAll('[data-order]').forEach((root) => {
  const FIXED = 4800 + 1950 + 800;
  const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  const form = root.querySelector('[data-options]');
  const msg = root.querySelector('[data-msg]');
  let total = 0;

  function update(announce) {
    const picked = {};
    for (const name of ['glass', 'ship', 'gift']) picked[name] = form.querySelector(`input[name="${name}"]:checked`);
    let sum = FIXED;
    for (const [name, input] of Object.entries(picked)) {
      if (!input) continue;
      const cents = Number(input.value);
      sum += cents;
      const label = root.querySelector(`[data-label="${name}"]`);
      if (label) label.textContent = input.dataset.line;
      root.querySelector(`[data-amount="${name}"]`).textContent = cents ? euro.format(cents / 100) : 'gratuit';
    }
    root.querySelector('[data-row="gift"]').hidden = !picked.gift;
    root.querySelector('[data-frame]').dataset.glass = picked.glass.value === '900' ? 'standard' : 'matte';
    root.querySelector('[data-total]').textContent = euro.format(sum / 100);
    // Prix TTC : la TVA est la part comprise dans le total.
    root.querySelector('[data-vat]').textContent = euro.format((sum - sum / 1.2) / 100);
    if (announce) {
      const delta = sum - total;
      msg.textContent = `Total : ${euro.format(sum / 100)} (${delta >= 0 ? '+' : '−'} ${euro.format(Math.abs(delta) / 100)})`;
    }
    total = sum;
  }

  form.addEventListener('change', () => update(true));
  form.addEventListener('submit', (e) => e.preventDefault());
  root.querySelector('[data-pay]').addEventListener('click', () => {
    msg.textContent = `Démonstration : aucun paiement. L’étape suivante demanderait comment régler ${euro.format(total / 100)}.`;
    root.dispatchEvent(new CustomEvent('order:pay', { bubbles: true, detail: { cents: total } }));
  });
  update(false);
});
