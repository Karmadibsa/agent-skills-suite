// Messages dans la page : ils restent là où ils concernent, rien ne disparaît tout seul.
document.querySelectorAll('[data-alerts]').forEach((root) => {
  const q = (s) => root.querySelector(s);
  const live = q('[data-live]'), note = q('[data-hidden]'), file = q('[data-file]');
  const items = () => [...root.querySelectorAll('[data-alert]')];

  function tally() {
    const shown = items().filter((i) => !i.hidden);
    const blocking = shown.filter((i) => i.dataset.level === 'danger').length;
    q('[data-tally]').textContent = blocking
      ? `${blocking} message bloque la réservation.`
      : 'Rien ne bloque : vous pouvez réserver.';
    const hidden = items().length - shown.length;
    note.hidden = !hidden;
    note.querySelector('span').textContent = `${hidden} message${hidden > 1 ? 's' : ''} masqué${hidden > 1 ? 's' : ''}.`;
  }

  // La fiche jointe remplace le message bloquant par une confirmation, au même endroit.
  function resolve(name) {
    const item = q('[data-level="danger"]');
    if (!item) return;
    item.dataset.level = 'success';
    item.classList.add('is-new');
    item.tabIndex = -1;
    item.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12.5 3.5 3.5L17 8.5"/></svg><div><h2><span>Fait :</span> fiche sanitaire jointe</h2><p></p></div>';
    item.querySelector('p').textContent = `${name} · la réservation est ouverte.`;
    live.textContent = 'Fiche sanitaire jointe. La réservation est ouverte.';
    tally();
    item.focus();
  }

  root.addEventListener('click', (e) => {
    const dismiss = e.target.closest('[data-dismiss]');
    if (dismiss) {
      dismiss.closest('[data-alert]').hidden = true;
      live.textContent = 'Message masqué.';
      tally();
      q('[data-restore]').focus();
    } else if (e.target.closest('[data-restore]')) {
      const back = items().filter((i) => i.hidden);
      back.forEach((i) => { i.hidden = false; });
      tally();
      live.textContent = 'Messages réaffichés.';
      back[0].querySelector('[data-dismiss]').focus();
    } else if (e.target.closest('[data-fix]')) {
      file.click();
    }
  });
  // Le fichier reste dans le navigateur : la démo ne lit que son nom.
  file.addEventListener('change', () => { if (file.files[0]) resolve(file.files[0].name); });
  root.resolveBlocking = resolve;
  tally();
});
