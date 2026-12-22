// Session qui expire : prévenir assez tôt, prolonger d'un geste, ne jamais perdre la saisie.
// data-duration et data-warn en secondes. Définissez element.extend et element.login pour brancher le serveur.
document.querySelectorAll('[data-session]').forEach((root) => {
  const q = (s) => root.querySelector(s);
  const dialog = q('[data-dialog]'), count = q('[data-count]'), live = q('[data-live]');
  const warning = q('[data-warning]'), login = q('[data-login]'), pass = q('[data-pass]');
  const duration = Number(root.dataset.duration) || 900;
  const warn = Number(root.dataset.warn) || 120;
  let end = 0, phase = 'open', back = null, said = 0;

  const clock = (s) => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}`;
  const spoken = (s) => [Math.floor(s / 60) ? `${Math.floor(s / 60)} minute${s >= 120 ? 's' : ''}` : '', s % 60 ? `${s % 60} secondes` : ''].filter(Boolean).join(' ');

  function restart(seconds = duration) {
    end = Date.now() + seconds * 1000;
    phase = 'open';
    q('[data-gone]').hidden = true;
    root.querySelector('[data-gauge]').style.transform = `scaleX(${Math.min(1, seconds / duration)})`;
    const at = new Date(end).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    q('[data-clock]').textContent = `Session ouverte jusqu’à ${at}. Chaque saisie la prolonge.`;
  }

  const gauge = q('[data-gauge]');
  const fill = (left) => { gauge.style.transform = `scaleX(${Math.min(1, left / duration)})`; };
  q('[data-notch]').style.left = `${Math.min(100, warn / duration * 100)}%`;

  function open() {
    if (dialog.open) return;
    back = root.contains(document.activeElement) ? document.activeElement : null;
    dialog.showModal();
  }
  function close() {
    if (dialog.open) dialog.close();
    if (back?.isConnected) back.focus();
  }

  function filled() {
    const n = [...q('[data-request]').querySelectorAll('input, textarea')].filter((f) => f.value.trim()).length;
    return n > 1 ? `${n} champs remplis` : `${n} champ rempli`;
  }

  function warningView(left) {
    phase = 'warning';
    q('[data-d-title]').textContent = 'Toujours là ?';
    q('[data-d-text]').textContent = `Sans réponse, la session se ferme. Votre saisie (${filled()}) reste dans la page.`;
    warning.hidden = false;
    login.hidden = true;
    count.textContent = clock(left);
    said = left;
    open();
    q('[data-extend]').focus();
    live.textContent = `Fin de session dans ${spoken(left)}.`;
  }

  function goneView() {
    phase = 'gone';
    fill(0);
    q('[data-d-title]').textContent = 'Session fermée';
    q('[data-d-text]').textContent = `Reconnectez-vous pour envoyer. Votre saisie (${filled()}) n’a pas bougé.`;
    count.textContent = '';
    warning.hidden = true;
    login.hidden = false;
    q('[data-pass-err]').hidden = true;
    pass.removeAttribute('aria-invalid');
    q('[data-clock]').textContent = 'Session fermée.';
    open();
    pass.focus();
    live.textContent = 'Session fermée. Votre saisie est conservée.';
  }

  setInterval(() => {
    if (phase === 'gone') return;
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    fill(left);
    if (!left) { goneView(); return; }
    if (phase === 'open' && left <= warn) warningView(left);
    else if (phase === 'warning') {
      count.textContent = clock(left);
      // Annonces aux seuils seulement, pas à chaque seconde.
      const mark = [60, 30, 10].find((m) => left <= m && said > m);
      if (mark) { said = left; live.textContent = `Plus que ${spoken(mark)}.`; }
    }
  }, 250);

  async function extend() {
    await root.extend?.();
    restart();
    close();
  }
  function later() {
    q('[data-gone]').hidden = false;
    close();
  }
  q('[data-extend]').addEventListener('click', extend);
  q('[data-later]').addEventListener('click', later);
  q('[data-quit]').addEventListener('click', () => { end = Date.now(); goneView(); });
  q('[data-reopen]').addEventListener('click', goneView);
  // Échap : prolonge pendant l'avertissement, referme sans reconnecter après expiration.
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (phase === 'warning') extend(); else later();
  });
  dialog.addEventListener('cancel', (e) => e.preventDefault());
  login.addEventListener('submit', async (e) => {
    e.preventDefault();
    const empty = !pass.value;
    q('[data-pass-err]').hidden = !empty;
    pass.setAttribute('aria-invalid', String(empty));
    if (empty) { pass.focus(); return; }
    await root.login?.(pass.value);
    pass.value = '';
    restart();
    close();
  });
  q('[data-request]').addEventListener('input', () => { if (phase === 'open') restart(); });
  q('[data-request]').addEventListener('submit', (e) => {
    e.preventDefault();
    if (phase === 'gone') { goneView(); return; }
    q('[data-sent]').textContent = 'Demande prête. Démonstration : rien n’est envoyé.';
  });
  root.restart = restart;
  restart();
});

document.querySelector('#ses-sim')?.addEventListener('click', () => document.querySelector('[data-session]').restart(20));
