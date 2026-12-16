// Le Studio ne conserve que des identifiants validés, jamais de CSS arbitraire.
(() => {
  const root = document.documentElement;
  const styles = window.DESIGN_STYLES;
  const storeKey = 'ass-studio-v1';
  const query = new URLSearchParams(location.search);
  const preset = id => styles.find(s => s.id === id);
  const standalone = !preset(query.get('da'));
  const defaults = { palette: 'default', letter: '', shape: '', motion: '' };
  const faces = { serif: 'Fraunces', sans: 'Atkinson Hyperlegible', mono: 'JetBrains Mono' };
  const curves = { sharp: 'Angles droits', soft: 'Arrondis amples', cut: 'Coins adoucis' };
  const motions = {
    guided: 'Transitions + cascade (à valider)',
    expressive: 'Mouvement expressif',
    minimal: 'Immédiat / sans animation'
  };
  const panel = document.createElement('section');
  panel.id = 'mix';
  panel.setAttribute('popover', 'auto');
  panel.setAttribute('aria-label', 'Studio de styles');
  panel.innerHTML = `
    <h2>Studio de styles</h2>
    <div class="mix-swatches" role="group" aria-label="Aperçu rapide des directions artistiques"></div>
    <label>Direction artistique<select name="palette"><option value="default">Original</option></select></label>
    <label>Typographie des titres<select name="letter"><option value="">Celle du style</option></select></label>
    <label>Formes<select name="shape"><option value="">Celles du style</option></select></label>
    <label>Intention de mouvement<select name="motion"><option value="">Selon le projet</option></select></label>
    <p>Essayez les mélanges sur la page et les composants. Vos réglages restent dans ce navigateur.</p>
    <div class="mix-buttons">
      <button type="button" popovertarget="mix" popovertargetaction="hide">Terminer</button>
      <button type="button" data-reset>Réinitialiser</button>
    </div>`;
  document.body.append(panel);

  const fields = Object.fromEntries([...panel.querySelectorAll('select')].map(e => [e.name, e]));
  const swatchBox = panel.querySelector('.mix-swatches');
  const swatchButtons = new Map();

  for (const style of styles) {
    const shortName = style.nom.split(' (')[0];
    fields.palette.add(new Option(shortName, style.id));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mix-swatch-btn';
    btn.setAttribute('aria-pressed', 'false');
    const dots = document.createElement('span');
    dots.className = 'mix-swatch-dots';
    dots.setAttribute('aria-hidden', 'true');
    if (style.swatches?.length >= 2) {
      dots.style.setProperty('--sw-a', style.swatches[0]);
      dots.style.setProperty('--sw-b', style.swatches[1]);
    }
    const lbl = document.createElement('span');
    lbl.className = 'mix-swatch-lbl';
    lbl.textContent = shortName;
    btn.append(dots, lbl);
    btn.onclick = () => apply({ ...mix, palette: mix.palette === style.id ? 'default' : style.id });
    swatchButtons.set(style.id, btn);
    swatchBox.append(btn);
  }
  for (const [id, label] of Object.entries(faces)) fields.letter.add(new Option(label, id));
  for (const [id, label] of Object.entries(curves)) fields.shape.add(new Option(label, id));
  for (const [id, label] of Object.entries(motions)) fields.motion.add(new Option(label, id));

  let originalTheme = root.dataset.theme;
  let mix = { ...defaults };

  function customizeFrame(frame) {
    const doc = frame.contentDocument;
    if (!doc?.documentElement) return;
    const style = doc.documentElement.style;
    if (mix.letter) style.setProperty('--ui-font-display', '"' + faces[mix.letter] + '", system-ui');
    else style.removeProperty('--ui-font-display');
    const radii = { sharp: [0, 0, 0], soft: [16, 24, 32], cut: [4, 6, 8] }[mix.shape];
    ['s', 'm', 'l'].forEach((size, i) => {
      if (radii) style.setProperty('--ui-radius-' + size, radii[i] + 'px');
      else style.removeProperty('--ui-radius-' + size);
    });
  }

  function apply(next, save = true) {
    for (const key of Object.keys(defaults)) {
      const field = fields[key];
      field.value = next?.[key] || defaults[key];
      if (field.selectedIndex < 0) field.value = defaults[key];
      mix[key] = field.value;
    }
    const da = preset(mix.palette);
    if (da) root.dataset.daPreview = da.id;
    else delete root.dataset.daPreview;
    swatchButtons.forEach((btn, id) => btn.setAttribute('aria-pressed', String(id === mix.palette)));
    root.dataset.theme = da?.mode || originalTheme;
    for (const key of ['letter', 'shape']) {
      if (mix[key]) root.dataset[key] = mix[key];
      else delete root.dataset[key];
    }
    if (standalone && save) {
      try { localStorage.setItem(storeKey, JSON.stringify(mix)); } catch {}
    }
    document.querySelectorAll('.know-frame').forEach(frame => {
      const target = frame.contentDocument?.documentElement;
      if (!target) return;
      if (da) target.dataset.da = da.id;
      else delete target.dataset.da;
      target.style.colorScheme = root.dataset.theme;
      customizeFrame(frame);
    });
    window.dispatchEvent(new CustomEvent('studio-change', { detail: { ...mix } }));
  }

  function brief() {
    return [
      mix.letter && 'Titres en ' + faces[mix.letter],
      mix.shape && curves[mix.shape],
      mix.motion && 'Mouvement : ' + motions[mix.motion]
    ].filter(Boolean).join(' · ');
  }

  window.studio = {
    palette: () => mix.palette,
    motion: () => mix.motion,
    customizeFrame,
    brief,
    choose: id => apply({ ...mix, palette: id })
  };

  panel.onchange = event => apply({ ...mix, [event.target.name]: event.target.value });
  panel.querySelector('[data-reset]').onclick = () => apply(defaults);
  document.addEventListener('load', event => {
    const f = event.target;
    if (!f.matches?.('.know-frame')) return;
    if (preset(mix.palette)) f.contentDocument.documentElement.dataset.da = mix.palette;
    customizeFrame(f);
  }, true);
  window.addEventListener('ass:theme-change', e => {
    originalTheme = e.detail.theme;
    apply({ ...mix, palette: 'default' });
  });
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storeKey)); } catch {}
  apply(standalone ? saved : { palette: query.get('da') }, false);
  for (const link of document.querySelectorAll('.edition-nav a')) {
    if (link.pathname === location.pathname && !link.hash) link.setAttribute('aria-current', 'page');
  }
})();
