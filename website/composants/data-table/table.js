/* Tableau dense : tri aria-sort, sélection groupée, densité, et simulation des états vide/chargement/erreur. */
(() => {
  const ROWS = [
    { id: 1, client: 'Atelier Loire', status: 'Réglée', amount: 4280, date: '12/12/2026' },
    { id: 2, client: 'Maison Perrin', status: 'En attente', amount: 3150, date: '18/12/2026' },
    { id: 3, client: 'Coopérative Sud', status: 'En retard', amount: 2890, date: '02/12/2026' },
    { id: 4, client: 'Imprimerie Nord', status: 'Réglée', amount: 1940, date: '08/12/2026' },
    { id: 5, client: 'Boulangerie Val', status: 'En attente', amount: 1420, date: '21/12/2026' },
    { id: 6, client: 'Librairie Quai', status: 'Réglée', amount: 980, date: '05/12/2026' },
  ];
  const nf = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-data-table]').forEach((root) => {
    const tbody = root.querySelector('[data-tbody]');
    const scrollBox = root.querySelector('[data-scroll]');
    const stateBox = root.querySelector('[data-state]');
    const batchBar = root.querySelector('[data-batch]');
    const batchCount = root.querySelector('[data-batch-count]');
    const selectAll = root.querySelector('[data-select-all]');
    const markPaidBtn = root.querySelector('[data-mark-paid]');
    const clearSelBtn = root.querySelector('[data-clear-sel]');
    const detailBox = root.querySelector('[data-detail]');
    const detailTitle = root.querySelector('[data-detail-title]');
    const detailBody = root.querySelector('[data-detail-body]');
    const detailClose = root.querySelector('[data-detail-close]');
    const sortBtns = [...root.querySelectorAll('[data-sort-col]')];
    const densityBtns = [...root.querySelectorAll('[data-density]')];
    const viewBtns = [...root.querySelectorAll('[data-view]')];

    let data = ROWS.map((r) => ({ ...r }));
    let selected = new Set();
    let sortCol = 'amount';
    let sortDir = 'desc';
    let view = 'ready';

    const updateBatch = () => {
      const n = selected.size;
      batchBar.hidden = n === 0 || view !== 'ready';
      batchCount.textContent = `${n} ligne${n > 1 ? 's' : ''} sélectionnée${n > 1 ? 's' : ''}`;
      selectAll.checked = n > 0 && n === data.length;
    };

    const renderBody = () => {
      if (view !== 'ready') {
        scrollBox.hidden = true;
        batchBar.hidden = true;
        stateBox.hidden = false;
        if (view === 'empty') {
          stateBox.innerHTML = '<strong>Aucune commande trouvée</strong><span>Ajustez vos filtres ou créez une première commande.</span>';
        } else if (view === 'loading') {
          stateBox.innerHTML = '<strong>Chargement des commandes…</strong><div class="dt-skel"></div><div class="dt-skel"></div>';
        } else {
          stateBox.innerHTML = '<strong>Impossible de charger le tableau</strong><span>Vérifiez votre connexion et réessayez.</span>';
        }
        return;
      }

      scrollBox.hidden = false;
      stateBox.hidden = true;
      tbody.innerHTML = '';

      const sorted = data.slice().sort((a, b) => {
        const av = a[sortCol];
        const bv = b[sortCol];
        const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'fr');
        return sortDir === 'asc' ? cmp : -cmp;
      });

      sorted.forEach((r) => {
        const tr = document.createElement('tr');
        const checkCell = document.createElement('td');
        checkCell.className = 'dt-sticky dt-col-check';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = selected.has(r.id);
        cb.setAttribute('aria-label', `Sélectionner ${r.client}`);
        cb.addEventListener('change', () => {
          if (cb.checked) selected.add(r.id);
          else selected.delete(r.id);
          updateBatch();
        });
        checkCell.append(cb);

        const clientCell = document.createElement('td');
        clientCell.className = 'dt-sticky dt-col-main';
        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = 'dt-row-btn';
        rowBtn.textContent = r.client;
        rowBtn.addEventListener('click', () => {
          detailTitle.textContent = r.client;
          detailBody.textContent = `Statut : ${r.status} · Montant : ${nf.format(r.amount)} € · Échéance : ${r.date}`;
          detailBox.hidden = false;
        });
        clientCell.append(rowBtn);

        const statusCell = document.createElement('td');
        statusCell.innerHTML = `<span class="dt-status" data-s="${r.status}">${r.status}</span>`;

        const amountCell = document.createElement('td');
        amountCell.className = 'dt-hide-sm dt-num';
        amountCell.textContent = `${nf.format(r.amount)} €`;

        const dateCell = document.createElement('td');
        dateCell.className = 'dt-hide-sm';
        dateCell.textContent = r.date;

        tr.append(checkCell, clientCell, statusCell, amountCell, dateCell);
        tbody.append(tr);
      });

      updateBatch();
    };

    sortBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const col = btn.dataset.sortCol;
        if (sortCol === col) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
        else { sortCol = col; sortDir = col === 'amount' ? 'desc' : 'asc'; }
        sortBtns.forEach((b) => {
          const th = b.closest('th');
          th.setAttribute('aria-sort', b === btn ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none');
        });
        renderBody();
      });
    });

    densityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        root.dataset.density = btn.dataset.density;
        densityBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        view = btn.dataset.view;
        viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderBody();
      });
    });

    selectAll.addEventListener('change', () => {
      selected = selectAll.checked ? new Set(data.map((r) => r.id)) : new Set();
      renderBody();
    });

    markPaidBtn.addEventListener('click', () => {
      data.forEach((r) => { if (selected.has(r.id)) r.status = 'Réglée'; });
      selected.clear();
      renderBody();
    });

    clearSelBtn.addEventListener('click', () => {
      selected.clear();
      renderBody();
    });

    detailClose.addEventListener('click', () => { detailBox.hidden = true; });

    renderBody();
  });
})();
