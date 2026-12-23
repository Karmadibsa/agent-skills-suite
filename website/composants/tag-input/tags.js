document.querySelectorAll('[data-tags]').forEach((form) => {
  const list = form.querySelector('ul');
  const input = form.querySelector('input');
  const report = form.querySelector('[role="status"]');
  const valid = (v) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i.test(v);
  const addresses = () => [...list.children].map((li) => li.dataset.value);

  function summary(prefix) {
    const all = addresses();
    const bad = all.filter((a) => !valid(a)).length;
    const ok = all.length - bad;
    let text = ok + (ok > 1 ? ' adresses prêtes' : ' adresse prête');
    if (bad) text += ', ' + bad + ' à corriger';
    report.textContent = (prefix ? prefix + ' ' : '') + text + '.';
  }
  function row(value) {
    const li = document.createElement('li');
    li.dataset.value = value;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'tags-edit';
    edit.textContent = value;
    edit.setAttribute('aria-label', 'Modifier ' + value);
    if (!valid(value)) {
      li.className = 'is-bad';
      const why = document.createElement('span');
      why.className = 'tags-why';
      why.textContent = value.includes('@') ? 'Il manque la fin, par exemple .org' : 'Il manque le @';
      edit.append(' ', why);
      edit.setAttribute('aria-label', 'Modifier ' + value + ' ' + why.textContent);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'tags-remove';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Retirer ' + value);
    // « Modifier » remet l'adresse dans le champ plutôt que d'ouvrir un second champ.
    edit.addEventListener('click', () => {
      if (input.value.trim()) add(input.value);
      li.remove();
      input.value = value;
      input.focus();
      summary(value + ' revient dans le champ.');
    });
    remove.addEventListener('click', () => {
      const next = li.nextElementSibling || li.previousElementSibling;
      li.remove();
      (next ? next.querySelector('.tags-remove') : input).focus();
      summary(value + ' retirée.');
    });
    li.append(edit, remove);
    return li;
  }
  function add(raw) {
    // « Nom <adresse> », virgules, points-virgules, espaces et retours à la ligne.
    const parts = raw.split(/[,;\n]+/).flatMap((chunk) => {
      const inside = chunk.match(/<([^>]+)>/);
      return inside ? [inside[1]] : chunk.split(/\s+/);
    }).map((p) => p.trim()).filter(Boolean);
    const known = new Set(addresses().map((a) => a.toLowerCase()));
    let added = 0;
    let twice = 0;
    for (const part of parts) {
      if (known.has(part.toLowerCase())) { twice++; continue; }
      known.add(part.toLowerCase());
      list.append(row(part));
      added++;
    }
    input.value = '';
    list.scrollTop = list.scrollHeight;
    let text = added + (added > 1 ? ' ajoutées.' : ' ajoutée.');
    if (twice) text += ' ' + twice + (twice > 1 ? ' doublons ignorés.' : ' doublon ignoré.');
    summary(text);
  }
  const initial = [...list.children].map((li) => li.textContent.trim());
  list.textContent = '';
  initial.forEach((v) => list.append(row(v)));
  summary('');

  input.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ',' || e.key === ';') && input.value.trim()) {
      e.preventDefault();
      add(input.value);
    } else if (e.key === 'Backspace' && !input.value && list.lastElementChild) {
      // Un premier retour arrière vise la dernière adresse, sans la perdre.
      e.preventDefault();
      list.lastElementChild.querySelector('.tags-remove').focus();
    }
  });
  input.addEventListener('paste', (e) => {
    const text = e.clipboardData.getData('text');
    if (!/[,;\n<\s]/.test(text.trim())) return;
    e.preventDefault();
    add(input.value + ' ' + text);
  });
  input.addEventListener('blur', () => { if (input.value.trim()) add(input.value); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) add(input.value);
    const bad = list.querySelector('.is-bad .tags-edit');
    if (bad) { summary('Message non envoyé : corrigez les adresses marquées.'); bad.focus(); }
    else if (!list.children.length) { report.textContent = 'Ajoutez au moins une adresse.'; input.focus(); }
    else report.textContent = 'Message prêt pour ' + list.children.length + (list.children.length > 1 ? ' personnes' : ' personne') + ' (démonstration, rien n’est envoyé).';
  });
});
