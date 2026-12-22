document.querySelectorAll('[data-stepper]').forEach((root, block) => {
  const output = root.querySelector('output');
  const message = root.querySelector('[role="status"]');
  const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const rows = [...root.querySelectorAll('li')];

  const total = () => {
    output.textContent = euros.format(rows.reduce((sum, li) => sum + Number(li.dataset.value) * Number(li.dataset.price), 0));
  };
  rows.forEach((li, i) => {
    const { name, unit, rule } = li.dataset;
    const step = Number(li.dataset.step);
    const max = Number(li.dataset.max);
    const id = 'qty-' + block + '-' + i;
    const text = document.createElement('label');
    text.htmlFor = id;
    text.innerHTML = '<span class="qty-label"></span><span class="qty-rule"></span>';
    text.children[0].textContent = name;
    text.children[1].textContent = euros.format(li.dataset.price) + (unit === 'kg' ? ' le kg, ' : ' pièce, ') + rule;
    const control = document.createElement('div');
    control.className = 'qty-control';
    const button = (sign, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = sign;
      b.setAttribute('aria-label', label);
      return b;
    };
    const less = button('−', 'Retirer, ' + name);
    const more = button('+', 'Ajouter, ' + name);
    const input = document.createElement('input');
    input.id = id;
    input.type = 'text';
    input.inputMode = step % 1 ? 'decimal' : 'numeric';
    input.autocomplete = 'off';
    input.setAttribute('role', 'spinbutton');
    input.setAttribute('aria-valuemin', '0');
    input.setAttribute('aria-valuemax', String(max));
    control.append(less, input, more);
    li.append(text, control);

    const spoken = (v) => number.format(v) + ' ' + (unit === 'pièce' && v > 1 ? 'pièces' : unit === 'œufs' && v < 2 ? 'œuf' : unit);
    function paint() {
      const v = Number(li.dataset.value);
      input.value = number.format(v);
      input.setAttribute('aria-valuenow', String(v));
      input.setAttribute('aria-valuetext', spoken(v));
      less.setAttribute('aria-disabled', String(v <= 0));
      more.setAttribute('aria-disabled', String(v >= max));
      total();
    }
    // La saisie libre est acceptée puis ramenée à l'unité de vente, en disant pourquoi.
    function set(wanted) {
      const rounded = Math.ceil(wanted / step - 1e-9) * step;
      const next = Math.min(max, Math.max(0, rounded));
      li.dataset.value = String(next);
      paint();
      if (rounded > max) message.textContent = name + ' : ' + spoken(max) + ' au plus cette semaine.';
      else if (next !== wanted && wanted > 0) message.textContent = name + ' : vendu ' + rule + ', quantité portée à ' + spoken(next) + '.';
      else message.textContent = name + ' : ' + spoken(next) + '.';
    }
    less.addEventListener('click', () => { if (Number(li.dataset.value) > 0) set(Number(li.dataset.value) - step); });
    more.addEventListener('click', () => {
      if (Number(li.dataset.value) < max) set(Number(li.dataset.value) + step);
      else message.textContent = name + ' : ' + spoken(max) + ' au plus cette semaine.';
    });
    input.addEventListener('change', () => {
      const typed = Number(input.value.replace(/\s/g, '').replace(',', '.'));
      if (input.value.trim() === '' || !Number.isFinite(typed) || typed < 0) {
        paint();
        message.textContent = name + ' : saisissez un nombre.';
      } else set(typed);
    });
    input.addEventListener('keydown', (e) => {
      const v = Number(li.dataset.value);
      const targets = { ArrowUp: v + step, ArrowDown: v - step, Home: 0, End: max };
      if (e.key in targets) { e.preventDefault(); set(Math.max(0, targets[e.key])); }
    });
    paint();
  });
});
