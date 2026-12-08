/* Total décomposable : ouverture sur place, tri par part et contrôle de somme. */
(() => {
  const DISPLAYED_TOTAL = 4860;
  const PARTS = [
    { label: 'Hébergement et base de données', amount: 2140 },
    { label: 'Stockage fichiers et sauvegardes', amount: 1120 },
    { label: 'Trafic sortant et CDN', amount: 790 },
    { label: 'Envois d’e-mails transactionnels', amount: 520 },
    { label: 'Autres options', amount: 290 },
  ];
  const nf = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-total-breakdown]').forEach((root) => {
    const trigger = root.querySelector('[data-trigger]');
    const panel = root.querySelector('[data-panel]');
    const closeBtn = root.querySelector('[data-close]');
    const table = root.querySelector('[data-table]');
    const checkEl = root.querySelector('[data-check]');

    const sorted = PARTS.slice().sort((a, b) => b.amount - a.amount);
    const maxPart = sorted[0].amount || 1;
    const sum = sorted.reduce((a, p) => a + p.amount, 0);
    const diff = DISPLAYED_TOTAL - sum;

    table.innerHTML = `<thead><tr><th>Poste</th><th class="tb-bar-cell">Part</th><th>Montant</th></tr></thead>
      <tbody>${sorted.map((p) => {
        const share = Math.round((p.amount / DISPLAYED_TOTAL) * 100);
        const ratio = (p.amount / maxPart).toFixed(3);
        return `<tr>
          <td>${p.label}</td>
          <td class="tb-bar-cell"><div class="tb-bar-track" aria-hidden="true"><div class="tb-bar-fill" style="transform:scaleX(${ratio})"></div></div></td>
          <td><strong>${nf.format(p.amount)} €</strong> (${share} %)</td>
        </tr>`;
      }).join('')}</tbody>
      <tfoot><tr><th>Total</th><th class="tb-bar-cell"></th><th>${nf.format(sum)} €</th></tr></tfoot>`;

    checkEl.textContent = diff === 0
      ? `Somme exacte vérifiée (${nf.format(sum)} €). Échap pour refermer.`
      : `Somme des postes : ${nf.format(sum)} € (écart d'arrondi de ${diff} €).`;

    const setOpen = (open) => {
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) trigger.focus();
    };

    trigger.addEventListener('click', () => setOpen(panel.hidden));
    closeBtn.addEventListener('click', () => setOpen(false));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        setOpen(false);
      }
    });
  });
})();
