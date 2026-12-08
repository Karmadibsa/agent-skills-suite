/* Kanban interactif : glisser-déposer HTML5 + prise et dépôt au clavier annoncés. */
(() => {
  const COLS = [
    { id: 'todo', title: 'À faire', limit: 0 },
    { id: 'doing', title: 'En cours', limit: 2 },
    { id: 'done', title: 'Terminé', limit: 0 },
  ];
  const INITIAL_CARDS = [
    { id: 'c1', col: 'todo', title: 'Relire le devis #419', tag: 'Compta' },
    { id: 'c2', col: 'todo', title: 'Exporter les ventes Q4', tag: 'Admin' },
    { id: 'c3', col: 'doing', title: 'Préparer maquette accueil', tag: 'Design' },
    { id: 'c4', col: 'doing', title: 'Tester import CSV clients', tag: 'Produit' },
    { id: 'c5', col: 'done', title: 'Valider sauvegarde hebdo', tag: 'Ops' },
  ];

  document.querySelectorAll('[data-kanban]').forEach((root) => {
    const board = root.querySelector('[data-board]');
    const live = root.querySelector('[data-live]');

    let cards = INITIAL_CARDS.map((c) => ({ ...c }));
    let pickedId = null;
    let originCol = null;
    let draggedId = null;

    const announce = (msg) => { live.textContent = msg; };

    const moveCardToCol = (cardId, nextColId) => {
      const card = cards.find((c) => c.id === cardId);
      if (!card) return;
      card.col = nextColId;
      const colObj = COLS.find((c) => c.id === nextColId);
      const count = cards.filter((c) => c.col === nextColId).length;
      const wipNote = colObj.limit && count > colObj.limit ? ` (limite ${colObj.limit} dépassée)` : '';
      announce(`« ${card.title} » déplacée vers ${colObj.title}${wipNote}.`);
      render();
    };

    const render = () => {
      board.innerHTML = '';

      COLS.forEach((col, colIdx) => {
        const colCards = cards.filter((c) => c.col === col.id);
        const colEl = document.createElement('section');
        colEl.className = 'kb-col';
        colEl.setAttribute('aria-label', `${col.title} (${colCards.length})`);

        const overLimit = col.limit && colCards.length >= col.limit;
        const countLabel = col.limit ? `${colCards.length} / ${col.limit}` : String(colCards.length);

        const head = document.createElement('div');
        head.className = 'kb-col-head';
        head.innerHTML = `<strong>${col.title}</strong>
          <span class="kb-count${overLimit ? ' is-full' : ''}">${countLabel}</span>`;

        const list = document.createElement('ul');
        list.className = 'kb-cards';

        colEl.addEventListener('dragover', (e) => {
          e.preventDefault();
          colEl.classList.add('is-over');
        });
        colEl.addEventListener('dragleave', () => colEl.classList.remove('is-over'));
        colEl.addEventListener('drop', (e) => {
          e.preventDefault();
          colEl.classList.remove('is-over');
          if (draggedId) {
            moveCardToCol(draggedId, col.id);
            draggedId = null;
          }
        });

        colCards.forEach((card) => {
          const li = document.createElement('li');
          const isPicked = pickedId === card.id;
          li.className = 'kb-card' + (isPicked ? ' is-picked' : '');
          li.draggable = true;

          li.addEventListener('dragstart', () => { draggedId = card.id; });
          li.addEventListener('dragend', () => { draggedId = null; });

          const titleEl = document.createElement('span');
          titleEl.className = 'kb-card-title';
          titleEl.textContent = card.title;

          const metaEl = document.createElement('span');
          metaEl.className = 'kb-card-meta';
          metaEl.textContent = card.tag;

          const moveBtn = document.createElement('button');
          moveBtn.type = 'button';
          moveBtn.className = 'kb-move-btn';
          moveBtn.dataset.cardId = card.id;
          moveBtn.textContent = isPicked ? 'Poser (Entrée)' : 'Déplacer';
          moveBtn.setAttribute('aria-pressed', String(isPicked));

          moveBtn.addEventListener('click', () => {
            if (pickedId === card.id) {
              pickedId = null;
              originCol = null;
              announce(`« ${card.title} » posée dans ${col.title}.`);
              render();
              root.querySelector(`[data-card-id="${card.id}"]`)?.focus();
            } else {
              pickedId = card.id;
              originCol = card.col;
              announce(`« ${card.title} » saisie. Flèches gauche/droite pour changer de colonne, Entrée pour poser, Échap pour annuler.`);
              render();
              root.querySelector(`[data-card-id="${card.id}"]`)?.focus();
            }
          });

          moveBtn.addEventListener('keydown', (e) => {
            if (pickedId !== card.id) return;
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              const nextCol = COLS[(colIdx + (e.key === 'ArrowRight' ? 1 : -1) + COLS.length) % COLS.length];
              moveCardToCol(card.id, nextCol.id);
              root.querySelector(`[data-card-id="${card.id}"]`)?.focus();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              if (originCol) card.col = originCol;
              pickedId = null;
              originCol = null;
              announce('Déplacement annulé.');
              render();
              root.querySelector(`[data-card-id="${card.id}"]`)?.focus();
            }
          });

          li.append(titleEl, metaEl, moveBtn);
          list.append(li);
        });

        colEl.append(head, list);
        board.append(colEl);
      });
    };

    render();
  });
})();
