/* Liste de démarrage interactive : coche directe, action guidée, repli et masquage. */
(() => {
  const ITEMS = [
    { id: 'profil', title: 'Nommer votre espace', desc: 'Visible sur les rapports exportés', action: 'Configurer', done: true },
    { id: 'import', title: 'Importer un premier jeu', desc: 'CSV ou tableur jusqu’à 5 Mo', action: 'Importer', done: true },
    { id: 'equipe', title: 'Inviter une personne', desc: 'Pour relire les mêmes indicateurs', action: 'Inviter', done: false },
    { id: 'alerte', title: 'Régler un seuil d’alerte', desc: 'Notification discrète en cas de dérive', action: 'Régler', done: false },
    { id: 'partage', title: 'Publier un lien de lecture', desc: 'Vue figée sans compte requis', action: 'Créer', done: false },
  ];

  document.querySelectorAll('[data-onboarding]').forEach((root) => {
    const panel = root.querySelector('[data-panel]');
    const list = root.querySelector('[data-list]');
    const countEl = root.querySelector('[data-count]');
    const bar = root.querySelector('[data-progressbar]');
    const fill = root.querySelector('[data-progress-fill]');
    const collapseBtn = root.querySelector('[data-collapse]');
    const dismissBtn = root.querySelector('[data-dismiss]');
    const restoreBtn = root.querySelector('[data-restore]');

    const state = ITEMS.map((it) => ({ ...it }));

    const syncProgress = () => {
      const doneCount = state.filter((it) => it.done).length;
      const total = state.length;
      bar.setAttribute('aria-valuenow', String(doneCount));
      fill.style.transform = `scaleX(${(doneCount / total).toFixed(3)})`;
      countEl.textContent = doneCount === total
        ? `${total} / ${total} étapes terminées · Espace prêt`
        : `${doneCount} / ${total} étapes terminées`;
    };

    const render = () => {
      list.innerHTML = '';
      state.forEach((it) => {
        const li = document.createElement('li');
        li.className = 'ob-item' + (it.done ? ' is-done' : '');

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'ob-check';
        cb.id = `ob-cb-${it.id}`;
        cb.checked = it.done;
        cb.addEventListener('change', () => {
          it.done = cb.checked;
          render();
        });

        const label = document.createElement('label');
        label.className = 'ob-label';
        label.htmlFor = cb.id;
        label.innerHTML = `<span class="ob-title">${it.title}</span><span class="ob-desc">${it.desc}</span>`;

        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'ob-action';
        action.textContent = it.done ? 'Fait' : it.action;
        action.disabled = it.done;
        action.addEventListener('click', () => {
          it.done = true;
          render();
        });

        li.append(cb, label, action);
        list.append(li);
      });
      syncProgress();
    };

    collapseBtn.addEventListener('click', () => {
      const expanded = collapseBtn.getAttribute('aria-expanded') === 'true';
      collapseBtn.setAttribute('aria-expanded', String(!expanded));
      collapseBtn.textContent = expanded ? 'Déplier' : 'Replier';
      list.hidden = expanded;
    });

    dismissBtn.addEventListener('click', () => {
      panel.hidden = true;
      restoreBtn.hidden = false;
      restoreBtn.focus();
    });

    restoreBtn.addEventListener('click', () => {
      panel.hidden = false;
      restoreBtn.hidden = true;
      collapseBtn.focus();
    });

    render();
  });
})();
