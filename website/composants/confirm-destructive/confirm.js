document.querySelectorAll('[data-confirm]').forEach((root) => {
  const dialog = root.querySelector('dialog');
  const form = dialog.querySelector('form');
  const input = dialog.querySelector('input');
  const error = dialog.querySelector('[role="alert"]');
  const opener = root.querySelector('.cfm-open');
  const status = root.querySelector('[role="status"]');
  const name = root.dataset.name;
  const clean = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();

  opener.addEventListener('click', () => {
    form.reset();
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    status.textContent = '';
    dialog.returnValue = '';
    dialog.showModal();
  });
  dialog.querySelector('.cfm-keep').addEventListener('click', () => dialog.close());
  input.addEventListener('input', () => {
    if (clean(input.value) === clean(name)) { error.textContent = ''; input.removeAttribute('aria-invalid'); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (clean(input.value) !== clean(name)) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = 'Écrivez « ' + name + ' » pour confirmer la suppression.';
      input.focus();
      return;
    }
    dialog.close('deleted');
  });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'deleted') {
      status.textContent = 'Rien n’a été supprimé.';
      opener.focus();
      return;
    }
    root.querySelector('.cfm-target').remove();
    status.textContent = '« ' + name + ' » est supprimé (démonstration).';
    root.querySelector('h2').focus();
    root.dispatchEvent(new CustomEvent('confirm:delete', { bubbles: true, detail: { name } }));
  });
});
