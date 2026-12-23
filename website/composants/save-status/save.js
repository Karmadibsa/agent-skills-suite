// Enregistrement automatique : l'état dit ce qui est parti, ce qui attend et ce qui a échoué.
// Définissez element.send = async (valeurs) => { … } : une promesse rejetée déclenche la reprise.
document.querySelectorAll('[data-save-status]').forEach((root) => {
  const q = (s) => root.querySelector(s);
  const fields = [...root.querySelectorAll('select, input, textarea')];
  const state = q('[data-state]'), label = q('[data-label]'), fail = q('[data-fail]'), live = q('[data-live]');
  const key = root.dataset.draftKey || 'brouillon-ruche-4';
  const hour = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const read = () => Object.fromEntries(fields.map((f) => [f.name, f.value]));
  const demoSend = () => new Promise((r) => setTimeout(r, 600));
  let sent = read(), savedAt = '', timer = 0, running = false, failed = false;

  const pending = () => fields.filter((f) => f.value !== sent[f.name]).map((f) => f.name);
  const store = () => {
    try { pending().length ? localStorage.setItem(key, JSON.stringify(read())) : localStorage.removeItem(key); }
    catch { /* stockage indisponible : la saisie reste dans la page */ }
  };

  function show(name, text) {
    state.dataset.state = name;
    label.textContent = text;
  }
  const saved = () => show('saved', savedAt ? `Enregistré à ${savedAt}` : 'Enregistré');

  const mark = (names) => fields.forEach((f) => f.closest('label').classList.toggle('is-unsent', names.includes(f.name)));

  function describe() {
    mark(pending());
    q('[data-fail-what]').textContent = `Non envoyé : ${pending().join(', ').toLowerCase()}${savedAt ? ` (dernier envoi réussi à ${savedAt})` : ''}.`;
  }

  function recovered() {
    failed = false;
    // Le bouton « Réessayer » va disparaître : le focus ne doit pas se perdre.
    if (fail.contains(document.activeElement)) fields.at(-1).focus();
    fail.hidden = true;
    mark([]);
  }

  async function save() {
    clearTimeout(timer);
    if (running) return;
    if (!pending().length) { recovered(); saved(); return; }
    running = true;
    const values = read();
    const retrying = failed;
    show('saving', 'Enregistrement…');
    try {
      await (root.send || demoSend)(values);
      sent = values;
      savedAt = hour();
      running = false;
      recovered();
      store();
      if (retrying) live.textContent = `Enregistrement rétabli à ${savedAt}.`;
      if (pending().length) schedule(); else saved();
    } catch {
      running = false;
      store();
      show('failed', 'Non enregistré');
      describe();
      fail.hidden = false;
      live.textContent = retrying ? `Nouvel essai à ${hour()} : toujours en échec.` : 'L’enregistrement a échoué. Une copie reste sur cet appareil.';
      failed = true;
    }
  }

  function schedule() {
    clearTimeout(timer);
    if (failed) { describe(); return; } // après un échec, on attend un geste ou le retour du réseau
    show('dirty', 'À enregistrer');
    timer = setTimeout(save, 1200);
  }

  root.addEventListener('input', () => { store(); schedule(); });
  q('[data-retry]').addEventListener('click', save);
  addEventListener('online', () => { if (failed) save(); });
  addEventListener('beforeunload', (e) => { if (pending().length) e.preventDefault(); });

  // Brouillon non envoyé retrouvé à l'ouverture.
  try {
    const draft = JSON.parse(localStorage.getItem(key));
    if (draft) {
      fields.forEach((f) => { if (f.name in draft) f.value = draft[f.name]; });
      if (pending().length) schedule();
    }
  } catch { /* brouillon illisible : ignoré */ }
});

// Démonstration seulement : coupure simulée de l'envoi.
const cut = document.querySelector('#sv-cut');
if (cut) {
  document.querySelector('[data-save-status]').send = () => new Promise((ok, ko) => setTimeout(() => (cut.checked ? ko(new Error('coupure')) : ok()), 600));
}
