/* Filtres en pastilles combinables avec vues enregistrées et compteur en direct. */
(() => {
  const ITEMS = [
    { titre: 'Bouton Valider tronqué sur 320 px', statut: 'Ouvert', priorite: 'Haute', zone: 'Mobile' },
    { titre: 'Contraste du texte secondaire', statut: 'Ouvert', priorite: 'Haute', zone: 'Desktop' },
    { titre: 'Ordre de tabulation du menu', statut: 'À relire', priorite: 'Moyenne', zone: 'Mobile' },
    { titre: 'Validation email au flou du champ', statut: 'À relire', priorite: 'Haute', zone: 'Desktop' },
    { titre: 'Libellé ambigu sur la case RGPD', statut: 'Ouvert', priorite: 'Moyenne', zone: 'Desktop' },
    { titre: 'Zone tactile de fermeture trop petite', statut: 'Ouvert', priorite: 'Haute', zone: 'Mobile' },
  ];

  const VIEWS = {
    all: [],
    urgent: [['statut', 'Ouvert'], ['priorite', 'Haute']],
    review: [['statut', 'À relire']],
  };

  document.querySelectorAll('[data-filters]').forEach((root) => {
    const chipsBox = root.querySelector('[data-chips]');
    const listBox = root.querySelector('[data-list]');
    const countEl = root.querySelector('[data-count]');
    const select = root.querySelector('[data-add-select]');
    const clearBtn = root.querySelector('[data-clear]');
    const viewBtns = [...root.querySelectorAll('[data-view]')];

    let active = [...VIEWS.urgent];

    function syncViews() {
      viewBtns.forEach((b) => {
        const target = VIEWS[b.dataset.view];
        const match = target.length === active.length && target.every(([k, v]) => active.some(([ak, av]) => ak === k && av === v));
        b.setAttribute('aria-pressed', String(match));
      });
    }

    function render() {
      chipsBox.innerHTML = active.length
        ? ''
        : '<span class="fc-meta">Aucun filtre actif</span>';
      active.forEach(([k, v], idx) => {
        const label = k === 'priorite' ? 'Priorité' : k.charAt(0).toUpperCase() + k.slice(1);
        const span = document.createElement('span');
        span.className = 'fc-chip';
        span.innerHTML = `<span>${label} : <strong>${v}</strong></span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.setAttribute('aria-label', `Retirer le filtre ${label} ${v}`);
        del.textContent = '×';
        del.addEventListener('click', () => {
          active.splice(idx, 1);
          render();
        });
        span.append(del);
        chipsBox.append(span);
      });

      clearBtn.hidden = active.length === 0;

      const filtered = ITEMS.filter((item) => active.every(([k, v]) => item[k] === v));
      listBox.innerHTML = filtered.length
        ? filtered.map((i) => `<li><strong>${i.titre}</strong><span class="fc-meta">${i.statut} · ${i.priorite} · ${i.zone}</span></li>`).join('')
        : '<li><span>Aucun résultat avec ces filtres.</span></li>';
      countEl.textContent = `${filtered.length} résultat${filtered.length > 1 ? 's' : ''} sur ${ITEMS.length}`;
      syncViews();
    }

    viewBtns.forEach((b) => b.addEventListener('click', () => {
      active = VIEWS[b.dataset.view].map((pair) => [...pair]);
      render();
    }));

    select.addEventListener('change', () => {
      if (!select.value) return;
      const [k, v] = select.value.split(':');
      active = active.filter(([ak]) => ak !== k);
      active.push([k, v]);
      select.value = '';
      render();
    });

    clearBtn.addEventListener('click', () => {
      active = [];
      render();
    });

    render();
  });
})();
