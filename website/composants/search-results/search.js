// Résultats de recherche : filtres cumulés, et en cas de zéro résultat le gain de chaque critère retiré.
document.querySelectorAll('[data-search]').forEach((root) => {
  // Données fictives : [nom, km, montée m, car, chiens, boucle, altitudes relevées]
  const TRAILS = [
    ['Tour de la tourbière', 4.2, 60, true, false, true, [610, 622, 618, 640, 655, 628, 615, 610]],
    ['Chemin du moulin noyé', 7.8, 140, false, true, true, [605, 640, 668, 650, 690, 662, 630, 605]],
    ['Crête des Trois Fayards', 13.5, 520, false, true, false, [620, 700, 810, 905, 1010, 980, 1080, 1140]],
    ['Rive nord jusqu’au barrage', 9.1, 110, true, true, false, [612, 618, 640, 630, 655, 648, 690, 722]],
    ['Puy du Chevreuil', 11.4, 430, true, false, true, [615, 720, 860, 985, 1045, 900, 740, 615]],
    ['Sentier des charbonniers', 16.2, 610, false, true, true, [600, 760, 900, 1120, 1005, 1150, 860, 600]],
    ['Boucle de la chapelle Sainte-Orse', 5.6, 230, false, false, true, [630, 700, 790, 860, 790, 720, 660, 630]],
    ['De la gare au belvédère', 8.3, 310, true, true, false, [590, 640, 700, 720, 790, 850, 870, 900]],
  ];
  const FILTERS = {
    short: ['Moins de 10 km', (t) => t[1] < 10],
    flat: ['Moins de 250 m de montée', (t) => t[2] < 250],
    bus: ['Départ desservi par le car', (t) => t[3]],
    dog: ['Chiens admis', (t) => t[4]],
    loop: ['En boucle', (t) => t[5]],
  };
  const LOW = 580, HIGH = 1180;
  const q = (s) => root.querySelector(s);
  const input = q('#srch-q'), list = q('[data-list]'), empty = q('[data-empty]'), active = q('[data-active]');
  const boxes = [...root.querySelectorAll('input[type="checkbox"]')];
  const fold = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const km = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const match = (keys, text) => TRAILS.filter((t) => fold(t[0]).includes(fold(text)) && keys.every((k) => FILTERS[k][1](t)));
  const plural = (n) => `${n} balade${n > 1 ? 's' : ''}`;

  function profile(alts) {
    const pts = alts.map((a, i) => `${(i / (alts.length - 1) * 200).toFixed(1)},${(50 - (a - LOW) / (HIGH - LOW) * 48).toFixed(1)}`);
    const line = 'M' + pts.join(' L');
    return `<svg viewBox="0 0 200 52" preserveAspectRatio="none" role="img" aria-label="Profil : départ à ${alts[0]} m, point haut ${Math.max(...alts)} m, arrivée à ${alts.at(-1)} m"><path d="${line} L200,52 L0,52 Z"/><path d="${line}"/></svg>`;
  }

  function title(name, text) {
    const at = text ? fold(name).indexOf(fold(text)) : -1;
    const h = document.createElement('h2');
    if (at < 0) { h.textContent = name; return h; }
    const mark = document.createElement('mark');
    mark.textContent = name.slice(at, at + text.length);
    h.append(name.slice(0, at), mark, name.slice(at + text.length));
    return h;
  }

  function row(t, text) {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const facts = document.createElement('p');
    facts.className = 'srch-facts';
    facts.textContent = `${km.format(t[1])} km · ${t[2]} m de montée · ${t[5] ? 'boucle' : 'aller simple'}`;
    const access = document.createElement('p');
    access.textContent = `${t[3] ? 'Car au départ' : 'Sans car'} · ${t[4] ? 'chiens admis' : 'chiens interdits'}`;
    info.append(title(t[0], text), facts, access);
    const chart = document.createElement('div');
    chart.innerHTML = profile(t[6]);
    li.append(info, chart);
    return li;
  }

  function chip(key) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'srch-chip';
    b.dataset.remove = key;
    b.setAttribute('aria-label', `Retirer le filtre ${FILTERS[key][0]}`);
    b.innerHTML = '<span></span><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9"/></svg>';
    b.querySelector('span').textContent = FILTERS[key][0];
    return b;
  }

  function render() {
    const keys = boxes.filter((b) => b.checked).map((b) => b.value);
    const text = input.value.trim();
    const found = match(keys, text);
    list.replaceChildren(...found.map((t) => row(t, text)));
    active.hidden = !keys.length;
    active.replaceChildren(...keys.map(chip));
    q('[data-badge]').textContent = keys.length ? `(${keys.length})` : '';
    q('[data-count]').textContent = `${plural(found.length)} sur ${TRAILS.length}`;
    empty.hidden = found.length > 0;
    if (found.length) return;
    // Chaque proposition dit ce qu'on récupère en lâchant un seul critère.
    const options = keys.map((k) => ({ key: k, label: `Sans « ${FILTERS[k][0]} »`, n: match(keys.filter((x) => x !== k), text).length }));
    if (text) options.push({ key: 'text', label: `Sans le texte « ${text} »`, n: match(keys, '').length });
    const useful = options.filter((o) => o.n).sort((a, b) => b.n - a.n);
    q('[data-empty-lead]').textContent = useful.length
      ? 'Lâcher un seul critère suffit :'
      : 'Retirer un seul critère ne suffit pas. Repartez de la liste complète.';
    q('[data-relax]').replaceChildren(...useful.map((o) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.remove = o.key;
      b.append(Object.assign(document.createElement('span'), { textContent: o.label }), Object.assign(document.createElement('b'), { textContent: plural(o.n) }));
      li.append(b);
      return li;
    }));
  }

  root.addEventListener('click', (e) => {
    const remove = e.target.closest('[data-remove]');
    const reset = e.target.closest('[data-reset]');
    if (!remove && !reset) return;
    if (reset) { boxes.forEach((b) => { b.checked = false; }); input.value = ''; }
    else if (remove.dataset.remove === 'text') input.value = '';
    else boxes.find((b) => b.value === remove.dataset.remove).checked = false;
    render();
    // Le bouton activé disparaît : le focus suit ce qui reste.
    (active.querySelector('button') || input).focus();
  });
  root.addEventListener('change', (e) => { if (e.target.matches('[type="checkbox"]')) render(); });
  input.addEventListener('input', render);
  q('form').addEventListener('submit', (e) => e.preventDefault());

  const narrow = matchMedia('(max-width: 700px)');
  const adapt = () => { q('details').open = !narrow.matches; };
  narrow.addEventListener('change', adapt);
  adapt();
  render();
});
