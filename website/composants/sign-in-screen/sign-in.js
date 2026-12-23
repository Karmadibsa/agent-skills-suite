// Connexion : aucune donnée n'est envoyée. Définissez element.check(mail, motDePasse) pour brancher votre serveur.
document.querySelectorAll('[data-sign-in]').forEach((root) => {
  const q = (s) => root.querySelector(s);
  const mail = q('#sgn-mail'), pass = q('#sgn-pass'), recover = q('#sgn-recover');
  const alertBox = q('[data-alert]'), submit = q('[data-submit]'), show = q('[data-show]');
  const label = submit.textContent;
  const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  // Démonstration seulement.
  const demoCheck = async (m, p) => { await new Promise((r) => setTimeout(r, 500)); return p === 'maree-haute'; };
  let busy = false;

  function setError(input, message) {
    const err = q('#' + input.id + '-err');
    err.textContent = message || '';
    err.hidden = !message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', err.id);
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }

  function go(name) {
    root.querySelectorAll('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== name; });
    if (name === 'forgot') recover.value = mail.value;
    q(`[data-view="${name}"] .sgn-title`).focus();
  }

  root.addEventListener('click', (e) => {
    const target = e.target.closest('[data-go]');
    if (target) go(target.dataset.go);
  });

  show.addEventListener('click', () => {
    const visible = pass.type === 'password';
    pass.type = visible ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(visible));
  });

  q('[data-form]').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    alertBox.hidden = true;
    const address = mail.value.trim();
    setError(mail, !address ? 'Saisissez votre adresse e-mail.' : valid(address) ? '' : 'Il manque une partie de l’adresse, par exemple nom@domaine.fr.');
    setError(pass, pass.value ? '' : 'Saisissez votre mot de passe.');
    const wrong = root.querySelector('[data-view="form"] [aria-invalid="true"]');
    if (wrong) { wrong.focus(); return; }
    busy = true;
    submit.setAttribute('aria-disabled', 'true');
    submit.textContent = 'Vérification…';
    let ok = false, failed = false;
    try { ok = await (root.check || demoCheck)(address, pass.value); } catch { failed = true; }
    busy = false;
    submit.removeAttribute('aria-disabled');
    submit.textContent = label;
    if (ok) { pass.value = ''; go('done'); return; }
    // On ne dit pas lequel des deux est faux ; l'adresse reste saisie.
    alertBox.textContent = failed
      ? 'Le service ne répond pas. Vérifiez votre connexion puis réessayez.'
      : 'Adresse ou mot de passe incorrect. Votre adresse est conservée.';
    alertBox.hidden = false;
    pass.focus();
    pass.select();
  });

  q('[data-forgot]').addEventListener('submit', (e) => {
    e.preventDefault();
    const value = recover.value.trim();
    setError(recover, valid(value) ? '' : 'Saisissez une adresse complète, par exemple nom@domaine.fr.');
    if (!valid(value)) { recover.focus(); return; }
    // Même réponse que le compte existe ou non.
    q('[data-sent-to]').textContent = value;
    go('sent');
  });
});
