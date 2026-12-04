/* Bannière hors ligne — sans dépendance.
   [data-offline-banner] suit navigator.onLine (événements online / offline). Hors ligne : bannière persistante qui dit
   combien d'actions attendent. Retour du réseau : « De nouveau en ligne » pendant 3 s, et l'événement « offline:back ».
   API : element.queue(n) indique le nombre d'actions en attente (enregistrées localement par l'appli). */
(() => {
  document.querySelectorAll('[data-offline-banner]').forEach((bar) => {
    const msg = bar.querySelector('.off-msg');
    const retry = bar.querySelector('.off-retry');
    let pending = 0, timer = 0;
    const text = () => {
      if (navigator.onLine) return 'De nouveau en ligne' + (pending ? ' : envoi de ' + pending + ' action' + (pending > 1 ? 's' : '') + ' en attente.' : '.');
      return 'Hors connexion. Vous pouvez continuer : ' + (pending ? pending + ' action' + (pending > 1 ? 's' : '') + ' partira' + (pending > 1 ? 'nt' : '') + ' au retour du réseau.' : 'vos changements seront envoyés au retour du réseau.');
    };
    function render(fromEvent) {
      clearTimeout(timer);
      msg.textContent = text();
      if (!navigator.onLine) {
        bar.hidden = false; bar.classList.remove('is-back');
        requestAnimationFrame(() => bar.classList.add('is-shown'));
        retry.hidden = false;
      } else if (fromEvent) {
        bar.hidden = false; bar.classList.add('is-back', 'is-shown'); retry.hidden = true;
        bar.dispatchEvent(new CustomEvent('offline:back', { detail: { pending } }));
        timer = setTimeout(() => { bar.classList.remove('is-shown'); }, 3000);
      } else {
        bar.classList.remove('is-shown');
      }
    }
    bar.queue = (n) => { pending = Math.max(0, n | 0); render(false); };
    retry.addEventListener('click', () => { msg.textContent = 'Vérification de la connexion…'; setTimeout(() => render(false), 600); });
    addEventListener('online', () => render(true));
    addEventListener('offline', () => render(true));
    render(false);
  });
})();
