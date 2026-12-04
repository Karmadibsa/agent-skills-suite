/* Message « Annuler » (snackbar) — sans dépendance.
   window.snackbar({ message, action: 'Annuler', onAction, duration: 6000 }) affiche un message dans la zone
   [data-snackbar] (role="status", annoncé par les lecteurs d'écran). Le délai se met en pause au survol et au focus,
   un seul message à la fois (le suivant remplace le précédent, qui est alors validé).
   Règle : l'action est réellement exécutée au départ du message (ou différée) ; « Annuler » la défait vraiment. */
(() => {
  const region = document.querySelector('[data-snackbar]');
  if (!region) return;
  let current = null;

  window.snackbar = ({ message, action = 'Annuler', onAction, onTimeout, duration = 6000 }) => {
    if (current) current.close(false);
    const el = document.createElement('div');
    el.className = 'sb';
    const msg = document.createElement('span'); msg.className = 'sb-msg'; msg.textContent = message;
    el.append(msg);
    let actBtn = null;
    if (onAction) {
      actBtn = document.createElement('button'); actBtn.type = 'button'; actBtn.textContent = action;
      el.append(actBtn);
    }
    const close = document.createElement('button'); close.type = 'button'; close.className = 'sb-close'; close.setAttribute('aria-label', 'Fermer le message');
    close.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    el.append(close);
    region.append(el);

    let left = duration, started = performance.now(), timer = 0, done = false;
    const finish = (acted) => {
      if (done) return; done = true;
      clearTimeout(timer);
      if (acted) onAction && onAction(); else onTimeout && onTimeout();
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
      if (current && current.el === el) current = null;
    };
    const run = () => { started = performance.now(); timer = setTimeout(() => finish(false), left); };
    const pause = () => { clearTimeout(timer); left -= performance.now() - started; };
    el.addEventListener('pointerenter', pause); el.addEventListener('pointerleave', run);
    el.addEventListener('focusin', pause); el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) run(); });
    actBtn && actBtn.addEventListener('click', () => finish(true));
    close.addEventListener('click', () => finish(false));
    run();
    current = { el, close: finish };
    return current;
  };
})();
