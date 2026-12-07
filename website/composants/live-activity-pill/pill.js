/* Pastille d'activité : déploiement accessible + simulation de progression contrôlable. */
(() => {
  document.querySelectorAll('[data-activity-pill]').forEach((root) => {
    const pill = root.querySelector('.lap-pill');
    const trigger = root.querySelector('.lap-trigger');
    const panel = root.querySelector('.lap-panel');
    const summary = root.querySelector('.lap-summary');
    const chev = root.querySelector('.lap-chev');
    const track = root.querySelector('.lap-track');
    const fill = root.querySelector('.lap-fill');
    const pauseBtn = root.querySelector('[data-toggle-run]');
    const finishBtn = root.querySelector('[data-finish]');
    const live = root.querySelector('.lap-live');

    let pct = 64;
    let paused = false;
    let done = false;

    function sync() {
      track.setAttribute('aria-valuenow', String(pct));
      fill.style.setProperty('--lap-p', String(pct / 100));
      pill.classList.toggle('is-done', done);
      if (done) {
        summary.innerHTML = 'Export terminé · <strong>Prêt</strong>';
        pauseBtn.textContent = 'Relancer';
        finishBtn.hidden = true;
        live.textContent = 'Export du rapport terminé à 100 %.';
      } else {
        summary.innerHTML = `${paused ? 'Export en pause' : 'Export du rapport'} · <strong>${pct} %</strong>`;
        pauseBtn.textContent = paused ? 'Reprendre' : 'Mettre en pause';
        finishBtn.hidden = false;
        live.textContent = paused ? `Tâche mise en pause à ${pct} %.` : `Tâche en cours : ${pct} % effectués.`;
      }
    }

    trigger.addEventListener('click', () => {
      const next = trigger.getAttribute('aria-expanded') !== 'true';
      trigger.setAttribute('aria-expanded', String(next));
      pill.dataset.expanded = String(next);
      panel.hidden = !next;
      chev.textContent = next ? 'Fermer' : 'Détails';
    });

    pauseBtn.addEventListener('click', () => {
      if (done) {
        pct = 25;
        done = false;
        paused = false;
      } else {
        paused = !paused;
        if (!paused && pct < 92) pct += 8;
      }
      sync();
    });

    finishBtn.addEventListener('click', () => {
      pct = 100;
      done = true;
      paused = false;
      sync();
    });

    sync();
  });
})();
