document.querySelectorAll('[data-combobox]').forEach((root) => {
  const input = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const clear = root.querySelector('.cbx-clear');
  const status = root.querySelector('[role="status"]');
  const stops = JSON.parse(root.querySelector('.cbx-data').textContent);
  const intro = status.textContent;
  // Une lettre accentuée devient sa lettre nue : « hotel » retrouve « Hôtel ».
  const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/-/g, ' ');
  let found = [];
  let active = -1;

  function close() {
    list.hidden = true;
    active = -1;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }
  function highlight(name, query) {
    const at = plain(name).indexOf(query);
    const frag = document.createDocumentFragment();
    if (at < 0 || !query) { frag.append(name); return frag; }
    const mark = document.createElement('mark');
    mark.textContent = name.slice(at, at + query.length);
    frag.append(name.slice(0, at), mark, name.slice(at + query.length));
    return frag;
  }
  function lines(numbers) {
    const box = document.createElement('span');
    box.className = 'cbx-lines';
    for (const n of numbers) {
      const line = document.createElement('span');
      line.className = 'cbx-line';
      line.textContent = n;
      box.append(line);
    }
    box.setAttribute('aria-label', (numbers.length > 1 ? 'lignes ' : 'ligne ') + numbers.join(', '));
    box.setAttribute('role', 'img');
    return box;
  }
  function open() {
    const query = plain(input.value.trim());
    found = stops.filter(([name]) => plain(name).includes(query));
    list.textContent = '';
    found.forEach(([name, numbers], i) => {
      const li = document.createElement('li');
      li.id = list.id + '-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      const label = document.createElement('span');
      label.append(highlight(name, query));
      li.append(label, lines(numbers));
      // pointerdown : garder le focus dans le champ.
      li.addEventListener('pointerdown', (e) => e.preventDefault());
      li.addEventListener('click', () => choose(i));
      list.append(li);
    });
    active = -1;
    input.removeAttribute('aria-activedescendant');
    list.hidden = found.length === 0;
    input.setAttribute('aria-expanded', String(found.length > 0));
    status.textContent = found.length
      ? found.length + (found.length > 1 ? ' arrêts proposés.' : ' arrêt proposé.')
      : 'Aucun arrêt ne contient « ' + input.value.trim() + ' ». Essayez un nom plus court.';
  }
  function move(step) {
    if (list.hidden) open();
    if (!found.length) return;
    active = active < 0 ? (step > 0 ? 0 : found.length - 1) : (active + step + found.length) % found.length;
    [...list.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', list.children[active].id);
    list.children[active].scrollIntoView({ block: 'nearest' });
  }
  function choose(i) {
    const [name, numbers, wait] = found[i];
    input.value = name;
    clear.hidden = false;
    close();
    status.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = name;
    status.append(strong, 'Prochain passage dans ' + wait + ' min, ' + (numbers.length > 1 ? 'lignes ' : 'ligne ') + numbers.join(', ') + '.');
    root.dispatchEvent(new CustomEvent('combobox:choose', { bubbles: true, detail: { value: name } }));
  }
  // Raccourcis : de vrais boutons, avec les mêmes lignes que dans la liste.
  const recent = root.querySelector('[data-recent]');
  for (const name of recent ? recent.dataset.recent.split('|') : []) {
    const stop = stops.find((s) => s[0] === name);
    if (!stop) continue;
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const label = document.createElement('span');
    label.textContent = name;
    button.append(label, lines(stop[1]));
    button.addEventListener('click', () => { found = [stop]; choose(0); });
    li.append(button);
    recent.append(li);
  }
  input.addEventListener('input', () => {
    clear.hidden = !input.value;
    if (input.value.trim()) open();
    else { close(); status.textContent = intro; }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (e.altKey && e.key === 'ArrowDown') open();
      else move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Enter' && !list.hidden) {
      e.preventDefault();
      if (active >= 0) choose(active);
      else if (found.length === 1) choose(0);
    } else if (e.key === 'Escape') {
      if (!list.hidden) { e.preventDefault(); close(); }
      else if (input.value) { e.preventDefault(); input.value = ''; clear.hidden = true; status.textContent = intro; }
    }
  });
  input.addEventListener('blur', close);
  clear.addEventListener('click', () => {
    input.value = '';
    clear.hidden = true;
    close();
    status.textContent = intro;
    input.focus();
  });
});
