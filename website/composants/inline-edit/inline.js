document.querySelectorAll('[data-inline-edit]').forEach((root, block) => {
  const status = root.querySelector('[role="status"]');
  const undo = root.querySelector('.ied-undo');
  let last = null;
  let open = null;

  function button(text, cls) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    if (cls) b.className = cls;
    return b;
  }
  root.querySelectorAll('[data-field]').forEach((row, i) => {
    const name = row.dataset.field;
    const value = row.querySelector('.ied-value');
    const edit = button('Modifier', 'ied-edit');
    edit.setAttribute('aria-label', 'Modifier : ' + name.toLowerCase());
    row.append(edit);

    edit.addEventListener('click', () => {
      // Une seule ligne ouverte : l'autre est refermée sans rien enregistrer.
      if (open) open.cancel(false);
      const input = document.createElement('input');
      input.type = 'text';
      input.value = value.textContent;
      input.setAttribute('aria-label', name);
      const actions = document.createElement('span');
      actions.className = 'ied-actions';
      const save = button('Enregistrer', 'ied-save');
      const cancel = button('Abandonner');
      actions.append(save, cancel);
      const error = document.createElement('p');
      error.className = 'ied-error';
      error.id = 'ied-error-' + block + '-' + i;
      error.hidden = true;
      value.hidden = true;
      edit.hidden = true;
      row.append(input, actions, error);
      input.focus();
      input.select();

      function close(refocus) {
        input.remove(); actions.remove(); error.remove();
        value.hidden = false;
        edit.hidden = false;
        open = null;
        if (refocus) edit.focus();
      }
      function commit() {
        const next = input.value.trim();
        if (!next) {
          error.textContent = name + ' ne peut pas rester vide.';
          error.hidden = false;
          input.setAttribute('aria-invalid', 'true');
          input.setAttribute('aria-describedby', error.id);
          status.textContent = error.textContent;
          input.focus();
          return;
        }
        const before = value.textContent;
        value.textContent = next;
        close(true);
        if (next === before) { status.textContent = 'Aucun changement.'; return; }
        last = { value, before, name };
        undo.hidden = false;
        status.textContent = name + ' enregistré. Avant : « ' + before + ' ».';
      }
      save.addEventListener('click', commit);
      cancel.addEventListener('click', () => open.cancel(true));
      row.onkeydown = (e) => {
        if (!open) return;
        if (e.key === 'Escape') { e.preventDefault(); open.cancel(true); }
        if (e.key === 'Enter' && e.target === input && !e.isComposing) { e.preventDefault(); commit(); }
      };
      open = { cancel(refocus) { close(refocus); status.textContent = name + ' inchangé.'; } };
    });
  });
  undo.addEventListener('click', () => {
    if (!last) return;
    if (open) open.cancel(false);
    last.value.textContent = last.before;
    status.textContent = last.name + ' rétabli : « ' + last.before + ' ».';
    const row = last.value.closest('[data-field]');
    last = null;
    undo.hidden = true;
    row.querySelector('.ied-edit').focus();
  });
});
