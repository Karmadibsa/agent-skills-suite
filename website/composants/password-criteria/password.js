document.querySelectorAll('[data-password]').forEach((form) => {
  const input = form.querySelector('input[autocomplete="new-password"]');
  const show = form.querySelector('.pwd-show');
  const ruler = form.querySelector('.pwd-ruler');
  const count = form.querySelector('.pwd-count');
  const message = form.querySelector('[role="status"]');
  const min = Number(form.dataset.min);
  const names = form.querySelector('[autocomplete="username"]').value.toLowerCase().split('@')[0].split(/[._-]+/).filter((n) => n.length > 2);
  // Liste courte de démonstration : en production, vérifier côté serveur contre les mots de passe divulgués.
  const common = ['password', 'motdepasse', 'azerty', 'qwerty', '123456', 'soleil', 'bonjour', 'iloveyou', 'doudou', 'loulou'];
  const rules = {
    length: [min + ' caractères ou plus', (v) => v.length >= min],
    common: ['Pas un mot de passe trop courant', (v) => v.length > 0 && !common.some((c) => v.toLowerCase().replace(/[^a-z0-9]/g, '').replace(c, '').length < 4 && v.toLowerCase().includes(c))],
    name: ['Sans votre nom ni votre prénom', (v) => v.length > 0 && !names.some((n) => v.toLowerCase().includes(n))],
  };
  for (let i = 0; i < min; i++) ruler.append(document.createElement('span'));
  const items = [...form.querySelectorAll('[data-rule]')];
  items.forEach((li) => {
    const text = document.createElement('span');
    text.textContent = rules[li.dataset.rule][0];
    li.append(text, document.createElement('b'));
  });
  let previous = '';

  function check(announce) {
    const v = input.value;
    const results = items.map((li) => {
      const ok = rules[li.dataset.rule][1](v);
      li.classList.toggle('is-ok', ok);
      li.classList.toggle('is-bad', !ok && v.length > 0 && li.dataset.rule !== 'length');
      li.querySelector('b').textContent = ok ? 'Rempli' : v ? (li.dataset.rule === 'length' ? 'Pas encore' : 'À changer') : 'À remplir';
      return ok;
    });
    [...ruler.children].forEach((seg, i) => seg.classList.toggle('is-on', i < v.length));
    count.textContent = v.length >= min ? v.length + ' caractères' : v.length + ' sur ' + min + ' caractères';
    // Annoncer seulement quand un critère change d'état, pas à chaque frappe.
    const state = results.join();
    if (announce && state !== previous) {
      const left = results.filter((ok) => !ok).length;
      message.textContent = left ? left + (left > 1 ? ' critères restent à remplir.' : ' critère reste à remplir.') : 'Les trois critères sont remplis.';
    }
    previous = state;
    return results;
  }
  input.addEventListener('input', () => { input.removeAttribute('aria-invalid'); check(true); });
  const caps = (e) => { if (e.getModifierState && e.getModifierState('CapsLock')) message.textContent = 'Verrouillage des majuscules activé.'; };
  input.addEventListener('keydown', caps);
  show.addEventListener('click', () => {
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(visible));
    show.textContent = visible ? 'Masquer' : 'Afficher';
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = check(false);
    const failed = items.filter((li, i) => !results[i]);
    if (failed.length) {
      input.setAttribute('aria-invalid', 'true');
      message.textContent = 'Compte non créé. Il reste : ' + failed.map((li) => li.querySelector('span').textContent.toLowerCase()).join(' ; ') + '.';
      input.focus();
    } else {
      message.textContent = 'Compte créé (démonstration, rien n’est envoyé).';
    }
  });
  check(false);
});
