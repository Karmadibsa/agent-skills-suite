/* Bascule entre squelette, état vide, erreur avec réessai et données réelles. */
(() => {
  document.querySelectorAll('[data-states]').forEach((root) => {
    const stage = root.querySelector('[data-stage]');
    const live = root.querySelector('.st-live');
    const buttons = [...root.querySelectorAll('[data-mode]')];
    let timer = null;

    const ROWS = [
      ['F-2026-041 · Hébergement annuel', '144,00 €'],
      ['F-2026-042 · Nom de domaine .fr', '14,40 €'],
      ['F-2026-043 · Sauvegarde chiffrée', '29,00 €'],
    ];

    function setPressed(mode) {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    }

    function renderLoading() {
      stage.setAttribute('aria-busy', 'true');
      stage.innerHTML = `<ul class="st-skel" aria-label="Chargement en cours">
        <li><span class="st-line st-w70"></span><span class="st-line st-w35"></span></li>
        <li><span class="st-line st-w55"></span><span class="st-line st-w30"></span></li>
        <li><span class="st-line st-w65"></span><span class="st-line st-w25"></span></li>
      </ul>`;
      live.textContent = 'Chargement des factures en cours…';
    }

    function renderEmpty() {
      stage.removeAttribute('aria-busy');
      stage.innerHTML = `<div class="st-notice">
        <h3>Aucune facture pour ce mois</h3>
        <p>Ajoutez votre première dépense pour suivre vos échéances au même endroit.</p>
        <button type="button" class="st-cta" data-action="seed">Charger 3 exemples</button>
      </div>`;
      live.textContent = 'Liste vide : aucune facture disponible.';
    }

    function renderError() {
      stage.removeAttribute('aria-busy');
      stage.innerHTML = `<div class="st-notice is-error">
        <h3>Impossible de joindre le serveur</h3>
        <p>La connexion a expiré après 5 secondes. Vos modifications locales sont conservées.</p>
        <button type="button" class="st-cta" data-action="retry">Réessayer</button>
      </div>`;
      live.textContent = 'Erreur de chargement. Un bouton Réessayer est disponible.';
    }

    function renderReady() {
      stage.removeAttribute('aria-busy');
      const items = ROWS.map(([name, val]) => `<li><span>${name}</span><span class="st-amount">${val}</span></li>`).join('');
      stage.innerHTML = `<ul class="st-list">${items}</ul>`;
      live.textContent = `${ROWS.length} factures affichées.`;
    }

    function show(mode) {
      clearTimeout(timer);
      setPressed(mode);
      if (mode === 'loading') renderLoading();
      else if (mode === 'empty') renderEmpty();
      else if (mode === 'error') renderError();
      else renderReady();
    }

    buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.mode)));
    stage.addEventListener('click', (e) => {
      const act = e.target.closest('[data-action]')?.dataset.action;
      if (act === 'seed') show('ready');
      if (act === 'retry') {
        show('loading');
        timer = setTimeout(() => show('ready'), 450);
      }
    });
  });
})();
