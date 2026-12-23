document.querySelectorAll('[data-otp]').forEach((root) => {
  const form = root.querySelector('form');
  const input = form.querySelector('input');
  const slots = root.querySelectorAll('.otp-slots i');
  const message = root.querySelector('[role="status"]');
  const wall = root.querySelector('.otp-wall');
  const mine = root.dataset.locker;

  for (let n = 7; n <= 21; n++) {
    const door = document.createElement('span');
    door.dataset.n = n;
    if (String(n) === mine) {
      door.className = 'is-mine';
      const panel = document.createElement('b');
      panel.textContent = n;
      door.append(panel);
    }
    wall.append(door);
  }

  function paint() {
    slots.forEach((slot, i) => {
      slot.textContent = input.value[i] || '';
      slot.classList.toggle('is-next', i === Math.min(input.value.length, 5));
    });
  }
  function reset() {
    input.removeAttribute('aria-invalid');
    message.classList.remove('is-error');
    message.textContent = '';
    root.classList.remove('is-open');
  }
  function fail(text) {
    input.setAttribute('aria-invalid', 'true');
    message.classList.add('is-error');
    message.textContent = text;
    input.focus();
  }
  // « Votre code : 482 913 » collé tel quel : garder le dernier groupe de six chiffres.
  const extract = (text) => {
    const groups = text.match(/(?<!\d)\d(?:[ .-]?\d){5}(?!\d)/g);
    return (groups ? groups[groups.length - 1] : text).replace(/\D/g, '').slice(0, 6);
  };
  input.addEventListener('paste', (e) => {
    e.preventDefault();
    input.value = extract(e.clipboardData.getData('text'));
    input.dispatchEvent(new Event('input'));
  });
  input.addEventListener('input', () => {
    const clean = extract(input.value);
    if (clean !== input.value) input.value = clean;
    reset();
    paint();
    if (input.value.length === 6) message.textContent = 'Six chiffres saisis. Vous pouvez ouvrir le casier.';
  });
  // Le curseur reste en fin de saisie : les cases montrent exactement où l'on écrit.
  input.addEventListener('focus', () => input.setSelectionRange(input.value.length, input.value.length));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    reset();
    if (input.value.length < 6) {
      const missing = 6 - input.value.length;
      fail('Il manque ' + missing + (missing > 1 ? ' chiffres.' : ' chiffre.'));
    } else if (input.value !== root.dataset.code) {
      fail('Ce code n’ouvre pas le casier ' + mine + '. Vérifiez le dernier SMS reçu.');
    } else {
      root.classList.add('is-open');
      message.textContent = 'Casier ' + mine + ' ouvert. Refermez la porte après avoir pris le colis.';
      root.dispatchEvent(new CustomEvent('otp:success', { bubbles: true }));
    }
  });
  paint();
});
