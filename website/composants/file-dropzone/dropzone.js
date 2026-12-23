document.querySelectorAll('[data-dropzone]').forEach((root) => {
  const input = root.querySelector('input[type="file"]');
  const pick = root.querySelector('.drop-pick');
  const list = root.querySelector('.drop-list');
  const total = root.querySelector('[role="status"]');
  const max = Number(root.dataset.maxMb) * 1e6;
  const types = root.dataset.types.split(' ');
  const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const size = (bytes) => bytes >= 1e6 ? number.format(bytes / 1e6) + ' Mo' : number.format(Math.max(1, Math.round(bytes / 1000))) + ' ko';

  function refusal(name, bytes) {
    const ext = name.split('.').pop().toLowerCase();
    if (!types.includes(ext)) return 'Format .' + ext + ' refusé. Exportez-le en JPG ou en PDF.';
    if (bytes > max) return 'Trop lourd : ' + size(bytes) + '. Limite ' + size(max) + '.';
    return '';
  }
  function summary(prefix) {
    const ok = [...list.querySelectorAll('li.is-done')];
    const bad = list.querySelectorAll('li.is-error').length;
    const bytes = ok.reduce((sum, li) => sum + Number(li.dataset.size), 0);
    let text = ok.length
      ? ok.length + (ok.length > 1 ? ' justificatifs prêts, ' : ' justificatif prêt, ') + size(bytes)
      : 'Aucun justificatif prêt';
    if (bad) text += '. ' + bad + (bad > 1 ? ' fichiers à remplacer' : ' fichier à remplacer');
    total.textContent = (prefix ? prefix + ' ' : '') + text + '.';
  }
  function fill(li, instant) {
    const name = li.dataset.name;
    const bytes = Number(li.dataset.size);
    const title = document.createElement('span');
    title.className = 'drop-name';
    title.textContent = name;
    const state = document.createElement('span');
    state.className = 'drop-state';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'drop-remove';
    remove.textContent = 'Retirer';
    remove.setAttribute('aria-label', 'Retirer ' + name);
    li.append(title, state, remove);

    const why = refusal(name, bytes);
    let timer = 0;
    if (why) {
      li.className = 'is-error';
      state.textContent = why;
    } else if (instant) {
      li.className = 'is-done';
      state.textContent = size(bytes) + ', envoyé';
    } else {
      const bar = document.createElement('span');
      bar.className = 'drop-bar';
      bar.setAttribute('role', 'progressbar');
      bar.setAttribute('aria-label', 'Envoi de ' + name);
      bar.setAttribute('aria-valuemin', '0');
      bar.setAttribute('aria-valuemax', '100');
      const fillBar = document.createElement('span');
      bar.append(fillBar);
      li.append(bar);
      let done = 0;
      const step = () => {
        fillBar.style.transform = 'scaleX(' + done / 100 + ')';
        bar.setAttribute('aria-valuenow', String(done));
        state.textContent = 'Envoi : ' + done + ' % de ' + size(bytes);
        if (done >= 100) {
          clearInterval(timer);
          bar.remove();
          li.className = 'is-done';
          state.textContent = size(bytes) + ', envoyé';
          summary(name + ' envoyé.');
        } else done += 10;
      };
      step();
      timer = setInterval(step, 220);
    }
    remove.addEventListener('click', () => {
      clearInterval(timer);
      const next = li.nextElementSibling || li.previousElementSibling;
      li.remove();
      (next ? next.querySelector('button') : pick).focus();
      summary(name + ' retiré.');
    });
  }
  function add(files) {
    let refused = [];
    for (const file of files) {
      const li = document.createElement('li');
      li.dataset.name = file.name;
      li.dataset.size = file.size;
      list.append(li);
      fill(li, false);
      if (li.classList.contains('is-error')) refused.push(file.name + ' refusé. ' + li.querySelector('.drop-state').textContent);
    }
    summary(refused.join(' '));
  }
  list.querySelectorAll('li').forEach((li) => fill(li, true));
  summary('');
  pick.addEventListener('click', () => input.click());
  input.addEventListener('change', () => { add(input.files); input.value = ''; });
  let depth = 0;
  const hasFiles = (e) => e.dataTransfer && e.dataTransfer.types.includes('Files');
  root.addEventListener('dragenter', (e) => { if (hasFiles(e)) { e.preventDefault(); depth++; root.classList.add('is-over'); } });
  root.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  root.addEventListener('dragleave', () => { if (depth && !--depth) root.classList.remove('is-over'); });
  root.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    depth = 0;
    root.classList.remove('is-over');
    add(e.dataTransfer.files);
  });
});
