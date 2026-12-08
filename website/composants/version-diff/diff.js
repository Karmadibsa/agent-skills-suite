/* Comparateur de versions : signes + / - en textContent et navigation N / P. */
(() => {
  const LINES = [
    { type: 'same', left: '1. Objet : livraison et maintenance du portail client.', right: '1. Objet : livraison et maintenance du portail client.' },
    { type: 'changed', left: '2. Délai de paiement : 45 jours fin de mois.', right: '2. Délai de paiement : 30 jours à réception de facture.' },
    { type: 'same', left: '3. Hébergement : serveur situé en Union européenne.', right: '3. Hébergement : serveur situé en Union européenne.' },
    { type: 'changed', left: '4. Disponibilité garantie : 99,0 % hors week-end.', right: '4. Disponibilité garantie : 99,9 % sept jours sur sept.' },
    { type: 'added', left: '', right: '5. Réversibilité : export complet sous 15 jours ouvrés.' },
    { type: 'removed', left: '6. Pénalité forfaitaire automatique de 5 %.', right: '' },
    { type: 'same', left: '7. Loi applicable : droit français.', right: '7. Loi applicable : droit français.' },
  ];

  const makeCell = (sign, text, cls) => {
    const box = document.createElement('div');
    box.className = `vd-cell ${cls}`;
    const s = document.createElement('span');
    s.className = 'vd-sign';
    s.textContent = sign;
    const t = document.createElement('span');
    t.textContent = text;
    box.append(s, t);
    return box;
  };

  document.querySelectorAll('[data-version-diff]').forEach((root) => {
    const summaryEl = root.querySelector('[data-summary]');
    const rowsEl = root.querySelector('[data-rows]');
    const liveEl = root.querySelector('[data-live]');
    const prevBtn = root.querySelector('[data-prev]');
    const nextBtn = root.querySelector('[data-next]');

    let adds = 0;
    let dels = 0;
    const changeRows = [];

    LINES.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'vd-row';

      if (line.type === 'same') {
        row.append(
          makeCell(' ', line.left, ''),
          makeCell(' ', line.right, 'is-same-new')
        );
      } else if (line.type === 'changed') {
        adds++;
        dels++;
        row.append(
          makeCell('−', line.left, 'is-del'),
          makeCell('+', line.right, 'is-add')
        );
        changeRows.push({ row, desc: `modifié : ${line.right}` });
      } else if (line.type === 'added') {
        adds++;
        row.append(
          makeCell(' ', '—', ''),
          makeCell('+', line.right, 'is-add')
        );
        changeRows.push({ row, desc: `ajouté : ${line.right}` });
      } else {
        dels++;
        row.append(
          makeCell('−', line.left, 'is-del'),
          makeCell(' ', '—', '')
        );
        changeRows.push({ row, desc: `supprimé : ${line.left}` });
      }
      rowsEl.append(row);
    });

    summaryEl.textContent = `${adds} ajout${adds > 1 ? 's' : ''}, ${dels} suppression${dels > 1 ? 's' : ''}`;

    let activeIdx = 0;

    const focusChange = (idx, scroll) => {
      if (!changeRows.length) return;
      activeIdx = (idx + changeRows.length) % changeRows.length;
      changeRows.forEach((c, i) => c.row.classList.toggle('is-active', i === activeIdx));
      const item = changeRows[activeIdx];
      if (scroll) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        item.row.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
      }
      liveEl.textContent = `Changement ${activeIdx + 1} sur ${changeRows.length} — ${item.desc}`;
    };

    prevBtn.addEventListener('click', () => focusChange(activeIdx - 1, true));
    nextBtn.addEventListener('click', () => focusChange(activeIdx + 1, true));

    root.addEventListener('keydown', (e) => {
      if (e.key === 'n' || e.key === 'N') { e.preventDefault(); focusChange(activeIdx + 1, true); }
      else if (e.key === 'p' || e.key === 'P') { e.preventDefault(); focusChange(activeIdx - 1, true); }
    });

    focusChange(0, false);
  });
})();
